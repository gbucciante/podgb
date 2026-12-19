# Modulo YouTube di PodGB (NewPipe Extractor)

PodGB usa [NewPipe Extractor](https://github.com/TeamNewPipe/NewPipeExtractor) (GPLv3) per cercare su YouTube e ascoltarne l'audio.
Dalla versione 1.44 l'estrattore non è nel codice principale dell'app ma in un modulo a parte
(`it.podgb.yt.Engine` + NewPipe Extractor, un jar con `classes.dex`) che l'app carica da sola.

- Nell'APK c'è sempre un modulo incluso, che funziona anche senza rete.
- Ogni giorno la GitHub Action `.github/workflows/newpipe.yml` controlla se è uscita una nuova versione di NewPipe Extractor.
  Se sì, costruisce il modulo con `ci-build.sh`
  e lo pubblica in `newpipe/` sul sito: `newpipe/engine.json` dice versione, codice e sha256.
- L'app controlla `newpipe/engine.json` ogni 12 ore e subito dopo un errore di YouTube (al massimo ogni 20 minuti),
  scarica solo da gbucciante.github.io, verifica lo sha256 e usa il modulo nuovo dalla ricerca o dal brano successivo.
  Se il modulo nuovo non si carica, torna da sola a quello incluso.

Codice del modulo: `major*1000000 + minor*10000 + patch*100 + revisione` (0.27.1 = 270100).
Per ricostruire a mano una versione: Actions → "Aggiorna NewPipe Extractor" → Run workflow (con "force" ricostruisce anche la stessa versione).

Sorgenti: `engine/src` (il ponte tra app e NewPipe), `newpipe/` (strumenti di build: Rewrite per le API Java 9+ assenti su Android 8, patch per i record).
Licenza: GPLv3 (`newpipe/LICENSE-GPL3.txt`).
