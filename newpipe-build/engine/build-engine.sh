#!/bin/bash
# Costruisce il modulo YouTube di PodGB: it.podgb.yt.Engine + NewPipe Extractor, in un jar con classes.dex
# che l'app carica a parte (DexClassLoader). Lo usano build.sh (modulo incluso nell'APK) e la GitHub Action
# che pubblica da sola i moduli aggiornati quando esce un nuovo NewPipe Extractor.
# Uso: build-engine.sh <newpipe-android.jar> <versione extractor> <codice modulo> <cartella di uscita>
set -euo pipefail
H="$(cd "$(dirname "$0")" && pwd)"
NP=$(realpath "$1"); VER=$2; CODE=$3; OUT=$(mkdir -p "$4" && realpath "$4")
JAR=${ANDROID_JAR:-/tmp/claude-0/sdk/android-34.jar}
D8=${D8_JAR:-/tmp/claude-0/android_prebuilts_r8/r8.jar}
ASM="$H/../newpipe/tools/asm-9.7.1.jar"
W=$(mktemp -d)
trap 'rm -rf "$W"' EXIT
mkdir -p "$W/gen/it/podgb/yt" "$W/cls" "$W/rw" "$W/tools" "$W/compat" "$W/dex"
printf 'package it.podgb.yt;\nfinal class EngineVersion { static final String EXTRACTOR = "%s"; private EngineVersion() { } }\n' "$VER" > "$W/gen/it/podgb/yt/EngineVersion.java"
javac -nowarn -Xlint:-options --release 8 -XDstringConcat=inline -encoding UTF-8 -cp "$JAR:$NP" -d "$W/cls" \
  $(find "$H/src" -name '*.java') "$W/gen/it/podgb/yt/EngineVersion.java" 2>&1 | grep -v -e '^Picked up' -e 'bootstrap class path' -e '^1 warning' || true
[ -f "$W/cls/it/podgb/yt/Engine.class" ] || { echo "javac del modulo fallito"; exit 1; }
javac -nowarn -cp "$ASM" -d "$W/tools" "$H/../newpipe/tools/Rewrite.java" 2>&1 | grep -v '^Picked up' || true
javac -nowarn --release 8 -d "$W/compat" "$H/../newpipe/compat/it/podgb/compat/J.java" 2>&1 | grep -v -e '^Picked up' -e warning || true
java -cp "$W/tools:$ASM" Rewrite "$W/compat/it/podgb/compat/J.class" "$W/rw" "$W/cls" 2>&1 | grep -v '^Picked up' || true
java -Xmx3g -cp "$D8" com.android.tools.r8.D8 --release --min-api 26 --lib "$JAR" --output "$W/dex" \
  $(find "$W/rw" -name '*.class') "$NP" 2>&1 | grep -v '^Picked up' || true
[ -f "$W/dex/classes.dex" ] || { echo "d8 del modulo fallito"; exit 1; }
rm -f "$OUT/engine.jar"
(cd "$W/dex" && zip -q -X "$OUT/engine.jar" classes*.dex)
printf '{"api": 1, "code": %s, "extractor": "%s"}\n' "$CODE" "$VER" > "$OUT/engine.json"
echo "modulo: $OUT/engine.jar ($(du -k "$OUT/engine.jar" | cut -f1) KB, NewPipe Extractor $VER, codice $CODE)"
