# Exposure Triangle Simulator

Simulatore didattico in tedesco per l'Interactive Design Learning Lab. Sito statico completo, senza installazioni, dipendenze esterne, account o servizi a pagamento.

## Provenienza

Ricostruito il 10 dicembre 2026 a partire dai testi e dallo screenshot recuperati dalla conversazione «⚮ Corso Fotografia e Video». Il sorgente originale del componente interattivo non era disponibile nei contenuti recuperabili. Questa non è quindi un'esportazione identica del codice originale.

Sono mantenuti: scena schematica con ciclista, testi tedeschi, tempo/diaframma/ISO. La vista predefinita bianca con arancione #E58A2C segue le ultime indicazioni della conversazione; il pulsante “Dunkle Ansicht” riprende la versione scura dello screenshot. La disposizione si adatta allo schermo e la modalità presentazione riduce il contenuto per le slide.

## Pubblicazione nel repository già creato

1. Estrai lo ZIP sul computer.
2. Nel tuo repository GitHub scegli **Add file → Upload files**.
3. Carica i file e la cartella `assets` nella radice del repository. `index.html` deve essere direttamente nella radice, non dentro un'ulteriore cartella. Non caricare lo ZIP come singolo file. Il README può sostituire quello iniziale se non contiene informazioni da conservare.
4. Conferma con **Commit changes**.
5. In **Settings → Pages → Build and deployment**, seleziona **Deploy from a branch**, il branch che contiene i file (normalmente `main`) e **/(root)**. Premi **Save**.
6. Attendi che GitHub mostri il sito pubblicato. Usa l'indirizzo HTTPS indicato nella stessa schermata.

Documentazione: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

L'indirizzo di un normale repository di progetto sarà `https://NOMEUTENTE.github.io/NOMEREPOSITORY/`. Usa sempre quello realmente mostrato da GitHub. Tutti i percorsi sono relativi, quindi il sito funziona anche in una sottocartella.

Il file nascosto `.nojekyll` è incluso per disattivare Jekyll. Se il caricamento via browser non lo include, puoi crearlo in GitHub tramite **Add file → Create new file**. Il sito non richiede una compilazione.

## Apertura locale e uso nelle slide

Per provarlo senza pubblicazione, apri `index.html` con un browser mantenendo gli altri file nella stessa cartella. Funziona anche offline: non carica font, immagini o librerie dalla rete.

Dopo la pubblicazione, inserisci l'URL HTTPS del sito nel Web Viewer già installato in PowerPoint. Usa “Präsentation” per la vista compatta. Se il contenitore non autorizza lo schermo intero, la vista compatta rimane disponibile. Il comportamento reale dell'add-in nella tua installazione di PowerPoint va verificato lì; la verifica del browser non dimostra la compatibilità dell'add-in.

## File

- `index.html`: pagina e contenuti in tedesco.
- `styles.css`: layout adattabile, vista chiara/scura e presentazione.
- `exposure.js`: calcolo di stop e alternative di compensazione.
- `app.js`: controlli, disegno della scena e interazioni.
- `assets/favicon.svg`: icona vettoriale locale.
- `.nojekyll`: configurazione GitHub Pages.
- `VERIFICA.txt`: risultati e limiti della verifica.

## Modello didattico

Riferimento: **1/250 s · f/4 · ISO 400 = 0 Stops = 100%**.

Gli indici rappresentano stop interi. Per i valori esatti non arrotondati:

`Δ = log2(t/t₀) − 2·log2(N/N₀) + log2(ISO/ISO₀)`

`luminosità relativa = 2^Δ`

Le etichette della fotocamera sono arrotondate (per esempio 1/60 s e f/5,6), mentre il calcolo usa la progressione ideale a stop interi. Il tempo è ordinato da lungo a breve; il diaframma da aperto a chiuso; ISO da basso ad alto.

Il valore percentuale è esatto nel modello; la luminosità sullo schermo è compressa per renderla osservabile. Schärfentiefe, scia di movimento e rumore sono effetti illustrativi, non una simulazione ottica o un modello fisico del sensore. Il soggetto resta a fuoco mentre cambia la sfocatura dello sfondo. Il rumore è rappresentato come indicatore didattico legato all'ISO: nella realtà dipende anche da luce raccolta, sensore e sviluppo.

Le alternative A e B usano solo il tempo scelto e riportano l'altro parametro al riferimento. Non vanno applicate insieme: ciascuna compensa da sola. I suggerimenti fuori dall'intervallo dei controlli sono disabilitati.

## Accessibilità e privacy

Controlli nativi utilizzabili con tastiera, etichette associate, valori leggibili dai lettori di schermo e focus visibile. Nessuna animazione continua. Nessun tracciamento, cookie, invio dati o richiesta esterna da parte del simulatore. L'hosting applica le proprie condizioni.

## Attribuzione suggerita

Quelle: Eigene Darstellung, entwickelt mithilfe von ChatGPT (OpenAI, 2026) [Interaktives Lernwerkzeug].
