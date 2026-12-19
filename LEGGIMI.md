# PodGB

App di podcast che funziona nel browser e si installa sul telefono come un'app.

## Cosa fa
- **Cerca** podcast per nome (catalogo Apple Podcasts) e mostra i più ascoltati in Italia.
- **Iscriviti** e trovi le nuove puntate in **Novità**, con "Da finire" in cima.
- **Player** con velocità da 0,8× a 3×, salto -15 s / +30 s, timer di spegnimento, controlli nella schermata di blocco.
- **Riprende** ogni episodio dal punto in cui l'avevi lasciato.
- **Coda** di ascolto: gli episodi partono uno dopo l'altro, puoi riordinarli.
- **Scaricati**: salva gli episodi per ascoltarli senza connessione.
- **Feed RSS** e **OPML**: aggiungi un feed a mano, importa/esporta le iscrizioni da e verso altre app.

Tutti i dati restano sul tuo dispositivo, non c'è nessun account.

## Come metterla online (5 minuti, gratis)
Serve un indirizzo https per usarla dal telefono. Il modo più semplice:
1. Scompatta `podgb.zip` sul computer.
2. Apri https://app.netlify.com/drop e trascina la cartella `podgb` nella pagina.
3. Crea l'account gratuito quando te lo chiede, così il sito resta online.
4. Apri il link che ti dà Netlify dal telefono.

In alternativa va bene GitHub Pages o qualsiasi hosting di file statici.

## Installarla sul telefono
- **Android (Chrome):** menu ⋮ → "Installa app" (o "Aggiungi a schermata Home").
- **iPhone (Safari):** pulsante Condividi → "Aggiungi alla schermata Home".

## Limiti da sapere
- Alcuni podcast non permettono il download dal browser: in quel caso li ascolti in streaming.
- Per leggere i feed che bloccano i browser, l'app passa da un servizio pubblico gratuito (allorigins, corsproxy). Se quei servizi sono giù, quei feed non si aggiornano.
- Su iPhone l'audio in background funziona, ma iOS può fermare l'app se resta inattiva a lungo.

## App Android (PodGB.apk) – v1.9: YouTube con NewPipe Extractor
Solo nell'app Android (non nella versione browser):
- In **Cerca** c'è il selettore **Podcast / YouTube**. Su YouTube trovi canali e video.
- Tocca un **canale** e iscriviti come a un podcast: i nuovi video arrivano in Novità.
- Il pulsante ▶ su un video YouTube ora **ascolta l'audio** nel player di PodGB (schermo spento, notifica, Android Auto). "Guarda" apre ancora il video.
- I canali YouTube compaiono anche in **Android Auto**.
- Solo streaming: i video YouTube non si scaricano.
- Dal menu di un video YouTube: **Riproduci dopo questo**, **Aggiungi in coda**, **Aggiungi a playlist**.
- **Playlist** (Coda → Playlist): crea, rinomina, elimina, riordina; "Riproduci tutto" mette la playlist in coda. Anche in Android Auto, cartella Playlist. Le playlist restano sul telefono (non vanno nella sincronizzazione Gist).
- **Ricerca vocale in Android Auto**: "Ok Google, riproduci <nome> su PodGB". Cerca prima tra iscrizioni, coda e playlist, poi su YouTube. I risultati restano nella cartella "Ricerca: …".
- **Ricerca scritta in Android Auto** (lente nella schermata di PodGB): stessi risultati della ricerca vocale.
- **Telecomando del passeggero** (Iscrizioni → ⋮): il passeggero, con PodGB sul suo telefono, cerca con la tastiera e manda Ascolta / In coda / Pausa al telefono collegato all'auto via Bluetooth. I due telefoni vanno associati una volta dalle impostazioni Bluetooth.
- **Precarico**: mentre un brano suona, il prossimo della coda o della playlist viene già caricato e parte subito. I link YouTube e i redirect dei podcast dei primi brani vengono preparati in anticipo.
- **Importa da NewPipe: playlist e canali** (Iscrizioni → ⋮): in NewPipe Impostazioni → Backup e ripristino → Esporta database, poi scegli quel file .zip in PodGB. Importa le playlist locali, le playlist YouTube salvate (fino a 300 video l'una) e le iscrizioni.
- **Importa canali da NewPipe** (Iscrizioni → ⋮): in NewPipe vai su Abbonamenti → ⋮ → Importa/Esporta → Esporta su file, poi scegli quel file .json in PodGB.

Da sapere:
- Serve Android 8.0 o più recente (prima bastava il 7.0).
- YouTube cambia spesso il suo sito: se un giorno l'audio non parte più, serve aggiornare NewPipe Extractor e ricompilare.
- I Termini di servizio di YouTube non permettono questo uso. È per uso personale, non va pubblicata su Google Play.

## Novità v1.18: coda riorganizzata e audio YouTube più veloce
- **Audio YouTube che parte subito**: YouTube rallenta di proposito chi scarica l'audio "tutto in una volta", ed è quello che faceva il player. Ora PodGB lo scarica a pezzi da 512 KB tramite un piccolo server interno al telefono: il primo pezzo arriva in un attimo e il buffer resta circa 5 MB (alcuni minuti) avanti. Se un link scade, l'app ne prende uno nuovo e riparte dal punto in cui era.
- **Mettere in coda**: da YouTube (menu del video: "Aggiungi in coda (solo audio)" o "(da guardare)"), da una playlist (pulsante in coda su ogni riga) o da un podcast (menu dell'episodio).
- **Riordinare la coda**: tieni premuto ⠿ a sinistra e trascina su o giù. Oppure **Ordina** per Tipo (Audio, Video, Podcast), Nome o Data; tocca di nuovo per invertire.
- **Audio o Video**: sui video YouTube in coda tocca l'etichetta Audio/Video per scegliere se ascoltarlo o guardarlo. Quando tocca a un video e l'app è aperta, si apre il player video; a schermo spento o in Android Auto si ascolta l'audio.
- **Play** in cima alla coda fa partire tutto, uno dopo l'altro.
- **Finito = tolto dalla coda**, subito. Solo i brani segnati da tenere restano (vedi v1.20).

## Novità v1.19: coda
- **Ordina → Come inseriti**: rimette la coda nell'ordine in cui hai aggiunto i brani (tocca di nuovo per invertire).
- **Azzera** (cestino in alto nella Coda): svuota la coda, azzera i brani ascoltati (tornano da ascoltare) oppure tutte e due le cose.
- **Tieni premuto sul nome** di un brano in coda: "Non cancellarlo: lascialo in coda dopo l'ascolto" (icona a puntina). Dallo stesso menu: Riproduci ora, Sposta in cima, Togli dalla coda.

## Novità v1.28: coda in Android Auto

Nel player di Android Auto la riga piccola sotto il titolo mostra il brano successivo, i minuti totali della coda e quelli che restano (alla velocità attuale). Il pulsante della coda in alto a destra apre la lista dei prossimi episodi, con gli stessi minuti nel titolo.

## Novità v1.20: brani ascoltati
- Un brano ascoltato (o un video visto) **si cancella da solo dalla coda**.
- Fanno eccezione solo i brani con la **puntina** (tieni premuto sul nome): finiti, tornano in fondo alla coda segnati "Ascoltato" e la coda li salta, così non si ripetono all'infinito. Per riascoltarli toccali, oppure usa Azzera → "Azzera i brani ascoltati".
- Tolta l'opzione generale "Gli elementi finiti restano in coda" e la sezione "Già ascoltati e visti": i brani con la puntina che erano lì tornano in coda.

## Novità v1.21: player
- **Svuota la coda** (cestino nella Coda → Azzera) toglie anche il brano in ascolto.
- Nel player: **⟲ 10 s / ⟳ 10 s** (dalla v1.23 tutti i tasti stanno nella larghezza dello schermo; velocità fino a 2×). Tenendo premuto il numero diventa 15 e poi 30: il salto si fa quando alzi il dito.
- **Brano precedente** e **brano successivo** ai lati. Col precedente, quello che stavi ascoltando torna in cima alla coda. Anche "indietro" in Android Auto e sulle cuffie torna al brano precedente.
- **Elimina questo brano** (tocca due volte): lo toglie dal player, dalla coda e dai download; se stava suonando parte il prossimo della coda.
- Corretto: il brano in ascolto non compare più anche nella lista "A seguire".

## Novità v1.22: icona
- Icona adattiva di Android: il cerchio (o la forma scelta dal telefono) è tutto verde, senza più il quadrato dentro il bordo bianco. Su Android 13+ funziona anche con le icone a tema.

## Novità v1.24: link della sincronizzazione
- Iscrizioni → ⋮ → Sincronizzazione: ora mostra il link del file su GitHub (un Gist privato, podgb-sync.json) con i pulsanti **Apri su GitHub** e **Copia link**. Lo vedi solo tu, entrando su GitHub con il tuo account.

## Novità v1.26: lista di Android Auto

Corretta la schermata nera con la rotella che gira quando da Android Auto si torna alla lista: ora Novità, Coda, Iscrizioni, Playlist e Scaricati si aprono di nuovo.

## Novità v1.25: timer, silenzi, download automatici, statistiche, widget
- **Timer di spegnimento** (c'era già): nell'app ora lo gestisce Android, quindi funziona anche a schermo spento. Negli ultimi 10 secondi il volume si abbassa piano. Nuove durate: 5 minuti e 1 ora e mezza, oltre a "Fine episodio".
- **Salta i silenzi** (player → Voce, solo app Android): PodGB ascolta in anticipo l'audio e salta le pause più lunghe di circa un secondo. Funziona con podcast scaricati, in streaming e audio YouTube. In streaming usa un po' più di dati, perché l'analisi legge l'audio fino a 3 minuti avanti.
- **Voci più forti** (player → Voce, solo app Android): alza il volume del parlato di circa 7 dB senza distorcere.
- **Download automatico dei nuovi episodi, solo con Wi-Fi**: apri un podcast → ⋮ → "Scarica da solo i nuovi episodi". Vale per gli episodi usciti da quel momento, al massimo 2 per podcast a ogni controllo. Nell'app Android controlla ogni 3 ore circa anche ad app chiusa e mostra una notifica; nel browser scarica quando apri l'app e aggiorni i feed.
- **Playlist sincronizzate**: con la sincronizzazione attiva, le playlist ora passano tra app e browser. Se modifichi la stessa playlist su due dispositivi vince l'ultima modifica; una playlist eliminata sparisce ovunque.
- **Statistiche di ascolto** (Iscrizioni → ⋮ → Statistiche): oggi, ultimi 7 e 30 giorni, totale, grafico per giorno o per mese, i podcast più ascoltati e il tempo risparmiato saltando i silenzi. Con la sincronizzazione attiva somma tutti i dispositivi.
- **Widget per la schermata Home**: tieni premuto sulla Home → Widget → PodGB. Mostra copertina e titolo dell'episodio, con indietro 15 s, play/pausa e avanti 30 s.

## Novità v1.27: come scorre la coda
- Nella Coda, sotto "Ordina", scegli cosa succede quando fai partire un brano dalla coda:
  - **Continua dal brano scelto in giù**: dopo quello scelto suonano i brani sotto, poi quelli che erano sopra.
  - **Riparte dall'inizio della coda** (come prima): dopo quello scelto si riparte dal primo della coda.
- Vale anche quando scegli un brano della coda da Android Auto.

## Novità v1.29: playlist rimandata in coda
- "Aggiungi in coda" di una playlist ora mette **tutti** i suoi brani in fondo alla coda, nell'ordine della playlist: anche quelli già ascoltati (tornano da ascoltare) e quelli che erano già in coda (vengono spostati). Prima i brani già sentiti venivano saltati e la coda ripartiva da brani rimasti da prima.
- Lo stesso vale quando fai partire una playlist, anche da Android Auto.

## Novità v1.30: spostare un brano tra playlist
- In una playlist, il pulsante ≡→ su ogni brano apre "Sposta in un'altra playlist": scegli la playlist di arrivo (il brano va in fondo) oppure creane una nuova al volo. Se il brano c'è già nell'altra playlist, viene solo tolto da quella di partenza.

## Novità v1.31: ripetere un brano
- Per ogni brano scegli quante volte ascoltarlo di fila: 1 volta (normale), da ×2 a ×9, oppure ∞ (all'infinito).
- Dalla Coda: tieni premuto sul nome del brano → "Quante volte ascoltarlo". Dal player: riga "Ripeti questo brano".
- Nella coda il brano mostra l'etichetta ×3, ∞ ecc. Funziona anche a schermo spento e in Android Auto. Con ∞ si passa al prossimo con ⏭. Finite le ripetizioni l'impostazione torna a "1 volta".

## Novità v1.32: aggiornamenti dall'app
- Da questa versione PodGB controlla da sola (all'avvio, al massimo ogni 6 ore) se sul sito https://gbucciante.github.io/podgb/ c'è una versione nuova. Se c'è, propone **Aggiorna ora**: scarica l'APK e apre l'installazione di Android, che la mette sopra quella attuale (dati, coda e playlist restano).
- La prima volta Android chiede di consentire a PodGB l'installazione di app: attivalo e torna indietro.
- Controllo a mano: Iscrizioni → ⋮ → Controlla aggiornamenti.
- La v1.32 va installata a mano un'ultima volta; dalle successive basta toccare "Aggiorna ora".
- Per chi sviluppa: dopo `build.sh`, `bash pubblica-aggiornamento.sh <clone di gbucciante/podgb> "note"` copia l'APK e scrive `version.json`, poi commit e push.

## Novità v1.33: anteprima dei brani
- In Coda e in ogni playlist c'è la riga **Anteprima**: scegli 10, 15, 20, 30, 40 o 60 secondi e tocca **Avvia anteprima**.
- Nella riga **Parti da** scegli da dove inizia ogni brano: dall'inizio, 0:10 (predefinito), 0:15, 0:20, 0:30, 0:40 o 1:00 (v1.34).
- Di ogni brano senti quei secondi partendo da lì, con 3 s di dissolvenza in entrata e 2 s in uscita, poi passa da solo al successivo, fino alla fine della coda o della playlist.
- **Ascolta tutto** (nel player, e in Android Auto) fa sentire intero il brano in corso; finito quello, l'anteprima riprende col successivo. **Stop anteprima** torna all'ascolto normale.
- L'anteprima non cambia il punto di ascolto e non segna i brani come ascoltati. Come sempre, i brani già passati escono dalla coda (le playlist restano intatte).

## Novità v1.35: playlist e anteprima
- Nelle playlist l'ordine dei brani si cambia trascinandoli con la maniglia a sinistra (come nella coda).
- Anteprima: la durata e il "Parti da" sono due menu a discesa. Un tocco apre il menu, un tocco sceglie i secondi e il menu si chiude mostrando il valore scelto.
- Anteprima: un brano che non parte, è difettoso o non si trova in rete viene saltato e si passa al successivo (anche se resta in caricamento per più di 15 secondi).

### Licenza
L'app include NewPipe Extractor v0.27.1 (GPLv3), nanojson, jsoup (MIT), Rhino (MPL 2.0) e protobuf-javalite (BSD).
Per questo l'APK è distribuito sotto **GPLv3**: se la dai a qualcuno, devi dargli anche i sorgenti (cartella `android-sorgente`).
Le modifiche fatte all'Extractor per farlo girare su Android sono in `android-sorgente/newpipe/` (patch, shim `J.java`, `Rewrite.java`, `prepara-newpipe.sh`).

### Ricompilare
`KS_PASS=<password in FIRMA.txt> ANDROID_JAR=<android-34.jar> D8_JAR=<r8.jar 3.1.14> ./build.sh`

## Novità v1.36: Iscrizioni e dissolvenza incrociata
- La scheda **Abbonamenti** ora si chiama **Iscrizioni**, nell'app, nella versione web e in Android Auto.
- **Anteprima** di coda e playlist: nuovo menu **Transizione** per scegliere come si passa da un brano all'altro. **Fade in / out** (come prima: il brano sfuma, poi il successivo entra piano) oppure **Dissolvenza incrociata** (il brano finisce di sfumare in 3 secondi mentre il successivo è già partito).

## Novità v1.37: anteprima
- La dissolvenza tra un brano e l'altro dura 4 secondi (prima 3). Nel menu Transizione si chiama semplicemente **Dissolvenza**.
- Il pulsante "Ferma anteprima" ora si chiama **Stop anteprima**.
- Durata dell'anteprima: aggiunti **90** e **120 secondi**.

## Novità v1.38: anteprima
- L'ultimo brano dell'anteprima sfuma con un fade out di 6 secondi, così la fine non è brusca.

## Novità v1.39: condividere una playlist e ordine casuale
- **Condividi playlist**: apri una playlist → ⋮ → **Condividi playlist**. Si apre il menu di condivisione di Android: scegli **Bluetooth**, WhatsApp, email o Quick Share. Parte un piccolo file `Nome.podgb.txt` con i titoli e i link dei brani (non l'audio).
- **Ricevere una playlist**: chi la riceve tocca il file (nella notifica del Bluetooth, in WhatsApp o in File) e sceglie **PodGB**. La playlist compare in Coda → Playlist. Se ha già una playlist con lo stesso nome, vengono aggiunti solo i brani che mancano. In alternativa: Coda → Playlist → **Importa playlist** e scegli il file.
- Nel browser, "Condividi playlist" scarica il file (o apre la condivisione del telefono), e "Importa playlist" lo legge.
- **Casuale**: nella playlist il pulsante **Casuale** (anche nel ⋮) la riproduce in ordine casuale senza cambiare l'ordine salvato. In Coda il pulsante **Mescola** rimescola la coda.

## Novità v1.40: volume costante ed equalizzatore (solo app Android)
- **Volume costante**: chip in Coda, in ogni playlist e nel player (riga Suono). Un compressore sull'uscita abbassa i brani forti e alza quelli deboli, così tutta la playlist suona allo stesso livello. Serve Android 9 o più recente.
- **Equalizzatore**: chip accanto a Volume costante. Apre un equalizzatore a bande con i preset del telefono (Rock, Classica…), "Piatto" per azzerare e "Attivo" per accenderlo o spegnerlo. Se il telefono ha un suo equalizzatore (per esempio Samsung o Dolby), c'è anche **Apri l'equalizzatore del telefono**.
- Valgono per tutto quello che PodGB riproduce, anche in Android Auto. Nel browser non ci sono.

## Novità v1.41: dividere e unire le playlist
- **Dividi in più playlist** (playlist → ⋮): in parti uguali (2-6), a blocchi di N brani (5, 10, 20…) oppure tagliando dopo un brano scelto. Vedi l'anteprima del risultato prima di confermare. Le nuove si chiamano "Nome 1", "Nome 2"… Di base l'originale viene sostituita; con **Tieni anche la playlist originale** resta.
- **Unisci playlist** (playlist → ⋮ → Unisci con altre playlist, oppure il pulsante in fondo all'elenco delle playlist): tocca le playlist nell'ordine in cui le vuoi, scegli il nome e premi Unisci. I doppioni compaiono una volta sola. Di base le playlist di partenza vengono tolte; con **Tieni anche le playlist di partenza** restano.

## Novità v1.42: volume costante più morbido
- Tolto il colpo forte tra una canzone e l'altra con **Volume costante** acceso: gli effetti ora si agganciano prima che il brano parta, ogni brano entra con una dissolvenza di 0,8 secondi e il compressore è più delicato (+6 dB invece di +9, non rialza il fruscio nel silenzio tra due brani).

## Novità v1.43: telecomando del passeggero più affidabile
- **Funziona anche solo con Android Auto**: sul telefono dell'auto "Ricevi comandi dal passeggero" resta attivo anche se non apri PodGB sul telefono; basta che PodGB sia aperto in Android Auto.
- **Bluetooth spento e riacceso**: prima il telecomando smetteva di funzionare fino al riavvio dell'app (e con il Bluetooth spento all'apertura l'opzione si spegneva da sola). Ora resta acceso e riparte da solo quando il Bluetooth si riaccende.
- **Collegamento**: il telefono del passeggero prova 3 volte prima di arrendersi, e i telefoni compaiono in cima alla lista, prima di auto e cuffie.
- **Ordine dei comandi**: mandando una playlist dal telefono del passeggero, i brani arrivano in coda nell'ordine giusto (prima potevano mescolarsi).
- **Permesso Bluetooth**: se manca, il pannello lo dice e c'è il pulsante "Consenti", invece della scritta sbagliata "Nessun dispositivo associato".

## Novità v1.44: capitoli, ricerca, impostazioni per podcast, backup, notifiche, YouTube aggiornabile, Android Auto
- **Capitoli e trascrizioni**: se il podcast li pubblica (Podcasting 2.0 o Podlove), nel player compaiono il capitolo in corso e i pulsanti capitolo precedente/successivo; dalla scheda dell'episodio si apre l'elenco dei capitoli o la trascrizione, con ricerca nel testo, tocco su una frase per saltare lì e "Segui l'audio".
- **Ricerca nei tuoi episodi**: in Cerca, il chip "Nei miei episodi" cerca in titoli e note di tutte le iscrizioni, con filtri non ascoltati/in corso/scaricati, durata e podcast.
- **Per singolo podcast** (menu ⋮ del podcast → "Velocità e salta sigla/finale"): velocità ricordata, secondi da saltare all'inizio (sigla) e alla fine. Nel player c'è anche "Ricorda per questo podcast".
- **Backup locale** (Iscrizioni ⋮ → Backup): esporta un file con iscrizioni, coda, playlist, progressi e impostazioni (in Download/PodGB sul telefono), lo condivide o fa un backup automatico settimanale. Il ripristino unisce o sostituisce. L'OPML resta per le sole iscrizioni.
- **Notifiche nuovi episodi**: per podcast (menu ⋮) o per tutti (Iscrizioni ⋮). Il telefono controlla ogni 2 ore circa e la notifica ha "Aggiungi alla coda" e "Ascolta".
- **YouTube più robusto**: NewPipe Extractor ora è un modulo separato. Ogni giorno una GitHub Action del repository controlla se esce una nuova versione, la compila e la pubblica; l'app la scarica da sola (verifica l'impronta SHA-256) e torna a quella inclusa se qualcosa non va. Versione in uso: Iscrizioni ⋮, in fondo.
- **Android Auto**: nuove sezioni "Continua ad ascoltare" (episodi iniziati, con barra di avanzamento) e "Nuovi episodi" (raggruppati per Oggi/Ieri/Questa settimana). Comandi vocali: "riprendi", "la coda", "le novità", "playlist <nome>", "l'ultimo episodio di <podcast>".
