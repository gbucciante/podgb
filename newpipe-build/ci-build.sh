#!/bin/bash
# Costruisce il modulo YouTube di PodGB per una versione di NewPipe Extractor (usato dalla GitHub Action newpipe.yml).
# Uso: ci-build.sh <tag, es. v0.27.2> <codice modulo> <cartella di uscita>
# Serve: git, curl, unzip, zip, javac 17+, ANDROID_JAR e D8_JAR (vedi la workflow).
set -euo pipefail
H="$(cd "$(dirname "$0")" && pwd)"
TAG=$1; CODE=$2; OUT=$(mkdir -p "$3" && realpath "$3"); VER=${TAG#v}
W=${WORK:-$(mktemp -d)}
cd "$W"
git clone -q --depth 1 --branch "$TAG" https://github.com/TeamNewPipe/NewPipeExtractor npe
TOML=npe/gradle/libs.versions.toml
v() { sed -n "s/^$1 *= *\"\([^\"]*\)\".*/\1/p" "$TOML" | head -1; }
JSOUP=$(v jsoup); RHINO=$(v rhino); NANO=$(v teamnewpipe-nanojson)
echo "NewPipe Extractor $VER: jsoup $JSOUP, rhino $RHINO, nanojson $NANO"
[ -n "$JSOUP" ] && [ -n "$RHINO" ] && [ -n "$NANO" ] || { echo "versioni delle dipendenze non trovate in $TOML"; exit 1; }
git clone -q https://github.com/TeamNewPipe/nanojson && git -C nanojson checkout -q "$NANO"
mkdir -p libs
M=https://repo1.maven.org/maven2
# protobuf-javalite resta 3.21.12 (con protoc 3.21.12): le 4.x usano API Java che Android 8 non ha
for a in org/jsoup/jsoup/$JSOUP/jsoup-$JSOUP org/mozilla/rhino/$RHINO/rhino-$RHINO \
         com/google/protobuf/protobuf-javalite/3.21.12/protobuf-javalite-3.21.12 com/google/code/findbugs/jsr305/3.0.2/jsr305-3.0.2; do
  curl -sfL --retry 6 --retry-delay 5 --retry-all-errors -o libs/$(basename $a).jar $M/$a.jar
done
curl -sfL --retry 6 --retry-delay 5 --retry-all-errors -o protoc.zip https://github.com/protocolbuffers/protobuf/releases/download/v21.12/protoc-21.12-linux-x86_64.zip
mkdir -p protoc && unzip -qo protoc.zip -d protoc
rm -rf gen cls compat rw tools && mkdir gen cls compat rw tools
./protoc/bin/protoc --java_out=lite:gen -I npe/extractor/src/main/proto $(find npe/extractor/src/main/proto -name '*.proto')
find npe/extractor/src/main/java npe/timeago-parser/src/main/java nanojson/src/main/java gen -name '*.java' > all.txt
# D8 3.1 non conosce i record: quelli noti sono riscritti come classi in patch/, altri nuovi fermano la build
grep -lE '^\s*(public\s+)?(final\s+)?record\s+\w+' $(cat all.txt) > records.txt || true
EXCL=""
for f in $(cat records.txt); do
  case "$f" in
    */stream/Description.java|*/subscription/SubscriptionItem.java) EXCL="$EXCL -e $(basename "$f")";;
    *) echo "nuovo record da riscrivere a mano: $f"; exit 2;;
  esac
done
cp all.txt srcs.txt
if [ -n "$EXCL" ]; then
  grep -v $EXCL all.txt > srcs.txt || true
  for f in $(cat records.txt); do find "$H/newpipe/patch" -name "$(basename "$f")" >> srcs.txt; done
fi
javac -nowarn --release 17 -XDstringConcat=inline -encoding UTF-8 -cp "libs/*" -d cls @srcs.txt
ASM="$H/newpipe/tools/asm-9.7.1.jar"
javac -nowarn --release 8 -d compat "$H/newpipe/compat/it/podgb/compat/J.java"
javac -nowarn -cp "$ASM" -d tools "$H/newpipe/tools/Rewrite.java"
java -cp "tools:$ASM" Rewrite compat/it/podgb/compat/J.class rw cls libs/jsoup-$JSOUP.jar libs/protobuf-javalite-3.21.12.jar libs/rhino-$RHINO.jar compat
(cd rw && zip -qr -X "$W/newpipe-android.jar" .)
bash "$H/engine/build-engine.sh" "$W/newpipe-android.jar" "$VER" "$CODE" "$OUT"
cp "$W/newpipe-android.jar" "$OUT/newpipe-android.jar"
