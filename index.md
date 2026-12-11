---
layout: default
title: "Riconoscimento adattivo della scrittura a mano e serious game: uno strumento compensativo e riabilitativo per ragazzi con difficoltà di scrittura"
---

# Riconoscimento adattivo della scrittura a mano e serious game: uno strumento compensativo e riabilitativo per ragazzi con difficoltà di scrittura

Pietro De Giglio · versione dell'11 dicembre 2026

**Indice**

* TOC
{:toc}

Proposta di tesi magistrale in Informatica e base del progetto di dottorato.

**Sintesi.** Il progetto sviluppa una web app per chi scrive a mano con difficoltà: ragazzi con disturbi specifici dell'apprendimento (disgrafia, disortografia), con disturbi motori o della coordinazione, e in generale chiunque abbia una scrittura poco leggibile. L'app ha tre funzioni:

1. un **riconoscitore della scrittura a mano** che si adatta alla grafia del singolo studente e trasforma gli appunti in testo digitale;
2. **serious game**, costruiti su attività di rieducazione della scrittura già validate in letteratura e rivisti con i professionisti, che portano a casa, ogni giorno, le attività della riabilitazione;
3. un **motore dei progressi** che misura nel tempo leggibilità, ortografia e grammatica, e restituisce i risultati allo studente, al professionista che lo segue, ai genitori, ai tutor del doposcuola e agli insegnanti.

La ricerca si articola in quattro linee: **B1** riconoscimento adattivo, **B2** progressi e serious game, **B3** HCI per chi segue lo studente, **B4** vissuto dello studente. Ogni linea confronta anche condizioni diverse tra loro. La tesi magistrale costruisce l'app e ne valida il riconoscimento senza coinvolgere minori. Il dottorato porta l'app ai ragazzi seguiti da un professionista per le difficoltà di scrittura, con un unico protocollo di raccolta dati.

## 1. Contesto e motivazione

### 1.1 Il problema

Chi ha difficoltà di scrittura produce appunti che spesso non riesce a rileggere né a condividere con compagni e insegnanti. Le cause sono diverse: disgrafia e disortografia, disturbo della coordinazione motoria, altri disturbi motori, un apprendimento della scrittura più lento. Le conseguenze però sono simili: studio più faticoso, dipendenza dagli appunti altrui, minore autostima. L'autore della proposta è disgrafico e conosce il problema per esperienza diretta.

La [Legge 170/2010](https://www.normattiva.it/eli/id/2010/10/18/010G0192/CONSOLIDATED/) distingue, per i DSA, gli strumenti **compensativi**, che aggirano la difficoltà, dagli interventi **riabilitativi**, che la riducono. L'app offre entrambi, tenuti separati, e li estende a chi ha difficoltà di scrittura per cause diverse dai DSA.

### 1.2 Limiti degli strumenti attuali

- **Riconoscitori commerciali** (ad esempio Windows Ink, Samsung Notes, Apple Scribble, la scrittura a mano di Gboard). Sono addestrati su grafie adulte e regolari e non si adattano al singolo scrittore. Inoltre correggono le parole con un modello linguistico: così nascondono proprio gli errori di ortografia e di grammatica che chi segue il ragazzo deve vedere.
- **Strumenti di rieducazione.** Il CHILI Lab dell'EPFL ha mostrato che i dati della penna su tablet bastano per riconoscere la disgrafia ([Asselborn et al., 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6550155)) e ne ha ricavato un'app di rieducazione ([Dynamilis/Dynamico](https://www.epfl.ch/labs/chili/Dynamilis)). Queste app non rendono gli appunti utilizzabili per studiare.
- **Ricerca sull'adattamento allo scrittore** (MetaHTR, MetaWriter, in-context learning). È condotta su dataset di adulti, non su ragazzi con difficoltà, e non in un ciclo reale di uso quotidiano con le correzioni dell'utente.

Nessun sistema unisce un riconoscitore personalizzato, utile per studiare, alla riabilitazione e alla misura dei progressi.

### 1.3 Contributi attesi

1. Un riconoscitore online che si adatta al singolo scrittore con una calibrazione breve e con le correzioni dello studente, e una stima sperimentale di quanto deve durare la calibrazione.
2. Una modalità diagnostica che conserva gli errori, accanto alla modalità compensativa che li corregge.
3. Serious game riabilitativi ed educativi costruiti su attività già validate in letteratura, rivisti con i professionisti e assegnati da chi segue il ragazzo.
4. Nuove misure dei progressi ricavate dal riconoscitore: l'errore del modello generico come misura di leggibilità e la distanza tra modello personalizzato e modello generico.
5. Uno studio sui ragazzi che misura l'effetto dei giochi, compresi l'apprendimento dentro il gioco, il trasferimento alla scrittura e il ruolo del feedback sonoro, insieme al vissuto di ragazzi, famiglie e professionisti. Usa un protocollo dati unico e strumenti di misura gratuiti, quindi è replicabile.

## 2. Il sistema

### 2.1 Utenti e ruoli

| Utente | Cosa fa | Cosa vede |
| --- | --- | --- |
| Studente | scrive gli appunti, conferma o corregge le trascrizioni, gioca | i suoi appunti trascritti, il recap dei suoi errori e progressi |
| Professionista di riferimento | assegna i giochi e il loro livello, accetta o modifica i suggerimenti dell'AI | dashboard completa: progressi, errori per categoria, uso dell'app |
| Genitori | seguono il percorso e aiutano il ragazzo nello studio a casa | dashboard semplificata: progressi e costanza d'uso |
| Tutor del doposcuola, facoltativo | aiutano il ragazzo nei compiti e nello studio | la stessa vista dei genitori, se la famiglia lo autorizza |
| Insegnanti | seguono l'uso a scuola | sintesi dei progressi e uso dell'app come strumento compensativo |

Ogni ruolo vede solo ciò che la famiglia ha autorizzato. Con «professionista di riferimento» il documento indica chi segue il ragazzo per le difficoltà di scrittura: logopedista, terapista della neuro e psicomotricità dell'età evolutiva, terapista occupazionale, educatore professionale o tutor dell'apprendimento. Il progetto non dipende da una sola figura.

### 2.2 Architettura

L'app dello studente e le dashboard condividono un unico motore AI: il riconoscitore adattivo e il motore dei progressi.

![Architettura: un unico motore dei progressi alimenta l'app dello studente e le dashboard](img/architettura.png)

### 2.3 Riconoscitore adattivo

- **Modello di partenza.** Un modello di riconoscimento online (tratti con coordinate e tempo) pre-addestrato su dataset pubblici.
- **Calibrazione al primo avvio.** Lo studente scrive lettere, parole e frasi note, presentate come un gioco. Il testo noto fornisce gli esempi già etichettati per il primo adattamento. La durata non si fissa a priori: la stabilisce lo studio della magistrale su RQ1.2 (ipotesi: circa 10 minuti).
- **Apprendimento continuo.** Dopo ogni sessione il modello si aggiorna con le parole confermate. Tecniche candidate: adattamento leggero (LoRA), meta-learning, in-context learning, con tecniche contro la perdita di ciò che il modello ha già imparato (catastrophic forgetting).
- **Feedback dello studente.** L'app evidenzia solo le parole su cui è incerta (apprendimento attivo). Lo studente le conferma o le corregge con un tocco, e ogni correzione diventa un nuovo esempio di addestramento.
- **Due modalità.** La modalità *compensativa* usa un modello linguistico e produce testo corretto, esportabile in PDF o Word. La modalità *diagnostica* non corregge nulla e conserva gli errori di ortografia e di grammatica. L'app non analizza mai il contenuto degli appunti, solo come sono scritti.
- **Modello generico congelato.** Una copia del modello non adattato, fissata a una sola versione per tutto lo studio, serve da metro per la leggibilità (sezione 2.5).

### 2.4 Serious game

- **Contenuto.** Attività di rieducazione della scrittura già validate in letteratura (rassegne e meta-analisi sugli interventi per la scrittura a mano), trasformate in giochi leggeri: forma delle lettere, fluidità del tratto, spaziatura, scrittura di parole sotto dettatura. Partire da attività validate evita di inventarle da zero; i professionisti le adattano e scelgono il set definitivo.
- **Assegnazione.** Il professionista che segue il ragazzo assegna un set di giochi e il loro livello. Lo studente li usa quando vuole, ogni giorno, a casa e a distanza, cosa che con le sole sedute non è possibile.
- **Consigli personalizzati.** L'app consiglia allo studente i giochi più utili in base ai suoi errori e suggerisce al professionista quali assegnare. Decide sempre il professionista; suggerimenti e decisioni si registrano (RQ3.4).
- **Feedback.** Ogni gioco dà un riscontro visivo. Il feedback sonoro sul tratto c'è solo nei giochi, perché a scuola sarebbe fastidioso. Il suono si studia con due gruppi, con e senza feedback sonoro (RQ2.9); il momento del riscontro, subito o a fine gioco, si alterna invece per ogni ragazzo (RQ2.10).

### 2.5 Motore dei progressi e recap

Il motore calcola in automatico, senza compiti aggiuntivi:

- **Leggibilità:** il tasso di errore sui caratteri (CER) del modello generico congelato sulla scrittura dello studente. Se la grafia diventa più leggibile per un lettore qualunque, il CER del modello generico cala.
- **Distanza tra i modelli:** quanto il modello personalizzato si allontana da quello generico. Se la grafia migliora, il modello personalizzato dovrebbe riavvicinarsi.
- **Ortografia e grammatica:** gli errori rilevati in modalità diagnostica, classificati per categoria (fonologici, non fonologici, accenti e doppie, grammaticali).
- **Tratto:** velocità, fluidità, pause; pressione e inclinazione quando il dispositivo le fornisce.
- **Giochi:** punteggio, precisione e tempo per ogni tentativo, per seguire l'apprendimento dentro ogni gioco.

Il **recap** mostra allo studente i suoi progressi e i suoi errori più frequenti, con un linguaggio positivo e non giudicante, per motivarlo.

### 2.6 Dashboard

Le dashboard mostrano a ogni ruolo le informazioni della tabella 2.1. Se il check-in emotivo dello studente resta negativo per 3 sessioni di fila, la dashboard avvisa il professionista di riferimento.

### 2.7 Piattaforma e accessibilità

- **Web app installabile (PWA).** Un solo codice per iPad, Android, PC Windows con tavoletta grafica e Chromebook; funziona anche offline e non passa dagli app store.
- **Acquisizione del tratto** con le Pointer Events del browser, leggendo anche i punti intermedi (`getCoalescedEvents`) per avere la massima risoluzione. La penna si distingue dal dito, così il palmo appoggiato non disturba.
- **Accessibilità** fin dalla progettazione, con lettore vocale per tutte le funzioni.

## 3. Linee di ricerca e domande di ricerca

Il progetto ha quattro linee di ricerca (B1–B4) e un confronto trasversale tra condizioni. Ogni domanda di ricerca (RQ) ha un codice, un'ipotesi (assente nelle domande esplorative), le misure con cui si risponde e la fase in cui si affronta.

| Linea | Tema | Ambiti | Magistrale | Dottorato |
| --- | --- | --- | --- | --- |
| B1 | Riconoscimento adattivo | AI, informatica | RQ1.1–RQ1.4, RQ1.7, RQ1.8 | RQ1.1–RQ1.8 sui ragazzi |
| B2 | Progressi e serious game | serious game, e-learning, AI | progettazione dei giochi | RQ2.1–RQ2.12 |
| B3 | Professionisti, famiglie, doposcuola, scuola | HCI | RQ3.1 | RQ3.2–RQ3.7 |
| B4 | Vissuto dello studente | HCI, psicologia | — | RQ4.1–RQ4.9 |
| C | Confronto tra condizioni | trasversale | — | RQ-C |

### 3.1 B1 – Riconoscimento adattivo

| RQ | Domanda | Ipotesi | Misure | Fase |
| --- | --- | --- | --- | --- |
| RQ1.1 | Il riconoscitore adattato riconosce la scrittura meglio dei riconoscitori commerciali più diffusi, dei modelli open-source e del modello non adattato? | H1.1: CER e WER più bassi per la maggior parte degli scrittori, anche con grafie poco leggibili | CER e WER per scrittore | M, D |
| RQ1.2 | Quanto deve durare la calibrazione? Dopo quanti minuti di scrittura, e dopo quante epoche di addestramento, il modello smette di migliorare in modo significativo rispetto al modello generico? | H1.2: il CER cala rapidamente nei primi minuti e poi si stabilizza; esiste una durata, attesa intorno ai 10 minuti, oltre la quale il guadagno non è significativo | CER dopo 5, 10, 15, 20, 25 e 30 minuti e a ogni epoca, rispetto al modello generico | M; in D si verifica la durata scelta |
| RQ1.3 | Dopo la calibrazione, quanto contribuiscono le correzioni e l'uso nel tempo? Dopo quante parole il riconoscimento si stabilizza? | H1.3: dopo la calibrazione il CER continua a calare con le correzioni e poi si stabilizza | curva del CER in funzione delle parole viste | M, D |
| RQ1.4 | La modalità diagnostica conserva gli errori di ortografia e grammatica che la modalità compensativa corregge? | H1.4: accordo almeno sostanziale (kappa di Cohen ≥ 0,61) con gli errori segnati da un professionista esperto | errori rilevati contro errori segnati a mano | M, D |
| RQ1.5 | Le correzioni dei ragazzi sono affidabili? | H1.5: accordo sostanziale con le correzioni di un professionista; le correzioni sbagliate calano nel tempo | correzioni registrate, verifica su un sottoinsieme | D |
| RQ1.6 | L'apprendimento continuo resta stabile nel tempo, senza dimenticare? | H1.6: il CER sui campioni delle prime settimane non peggiora | CER su campioni vecchi, per versione del modello | D |
| RQ1.7 | Quando la scrittura peggiora, per stanchezza durante la sessione o da un giorno all'altro, il riconoscimento peggiora? Il modello adattato resiste meglio di quello generico? | H1.7: il CER cresce con il deterioramento della scrittura, ma meno per il modello adattato che per quello generico | CER sulla frase fissa dei blocchi di controllo; deterioramento misurato dal tratto (velocità, dimensione e regolarità delle lettere, pause); nel dottorato anche la stanchezza dichiarata nel check-in | M, D |
| RQ1.8 | Il dispositivo (tablet con penna, tavoletta grafica collegata al PC, PC touchscreen) influisce sul riconoscimento e sulla scrittura? Un modello calibrato su un dispositivo funziona anche su un altro? Quale dispositivo conviene consigliare? | H1.8: il CER e le caratteristiche del tratto cambiano tra dispositivi; con la tavoletta grafica, dove non si vede il tratto sotto la penna, la scrittura è meno regolare e il CER più alto; il modello calibrato perde precisione su un dispositivo diverso | CER del modello generico e di quello adattato per dispositivo; caratteristiche del tratto; CER del modello su un dispositivo diverso da quello della calibrazione; comodità e preferenza dichiarate; nel dottorato anche risultati dei giochi e progressi per dispositivo | M, D |

### 3.2 B2 – Progressi e serious game

| RQ | Domanda | Ipotesi | Misure | Fase |
| --- | --- | --- | --- | --- |
| RQ2.1 | Il CER del modello generico è una misura valida della leggibilità? | H2.1: correla (Spearman ρ ≥ 0,5) con la leggibilità valutata alla cieca con la scala HLS | CER generico, HLS | D |
| RQ2.2 | La distanza tra modello personalizzato e generico segue i progressi? | H2.2: cala quando la leggibilità migliora | distanza tra i modelli, CER generico, HLS | D |
| RQ2.3 | I serious game migliorano la leggibilità? | H2.3: la leggibilità migliora dopo l'inizio dei giochi (fase B), non prima | CER generico nelle prove settimanali; HLS a T0, T1, T2 | D |
| RQ2.4 | I serious game migliorano la velocità e la fluidità del tratto? | H2.4: velocità e fluidità aumentano dopo l'inizio dei giochi, senza perdita di leggibilità | lettere al minuto, pause, fluidità del tratto | D |
| RQ2.5 | I serious game riducono gli errori di ortografia e di grammatica? In quali categorie? | H2.5: gli errori calano dopo l'inizio dei giochi, soprattutto nelle categorie allenate dai giochi | errori per categoria nel dettato e nella scrittura spontanea | D |
| RQ2.6 | I risultati nello stesso gioco migliorano nel tempo? Dopo quante sessioni si stabilizzano? | H2.6: per ogni gioco il punteggio cresce e poi si stabilizza; la curva cambia tra giochi e livelli | punteggio, precisione e tempo per ogni tentativo | D |
| RQ2.7 | I progressi nei giochi si trasferiscono alla scrittura fuori dai giochi, nelle prove e negli appunti? | H2.7: chi migliora di più nei giochi migliora di più nelle prove settimanali e negli appunti | progressi nei giochi, prove settimanali, CER generico sugli appunti | D |
| RQ2.8 | Le curve di miglioramento di chi inizia i giochi dopo 3, 4 o 5 settimane hanno la stessa forma? Quando si uniformano? | H2.8: allineate all'inizio dei giochi, le curve hanno la stessa forma; le differenze dovute alla data d'inizio si annullano durante la fase B | curve di leggibilità, velocità ed errori per gruppo di inizio | D |
| RQ2.9 | Il feedback sonoro migliora i progressi e li rende più rapidi? | H2.9: con il suono la curva sale più in fretta e si stabilizza prima; la sicurezza percepita è più alta | curve di miglioramento e domanda sulla sicurezza, gruppo con suono contro gruppo senza | D |
| RQ2.10 | Il momento del feedback, subito o a fine gioco, cambia i progressi? | H2.10: il feedback a fine gioco migliora la ritenzione da una sessione all'altra | risultati alla sessione successiva, per tipo di feedback | D |
| RQ2.11 | I giochi piacciono più delle attività tradizionali, e il gradimento resta nel tempo? | H2.11: gradimento più alto delle attività in seduta, senza un calo marcato con l'abitudine | gradimento con le faccine a T0 e a campione dopo i giochi, anche dopo T2 | D |
| RQ2.12 | Il recap e i consigli personalizzati aumentano l'uso dell'app? | H2.12: chi consulta il recap usa l'app con più continuità; i giochi consigliati sono scelti più spesso | dati d'uso, motivazione | D |

### 3.3 B3 – Professionisti, famiglie, doposcuola e scuola

| RQ | Domanda | Ipotesi | Misure | Fase |
| --- | --- | --- | --- | --- |
| RQ3.1 | Di cosa hanno bisogno i professionisti che seguono le difficoltà di scrittura, e come vanno adattate le attività validate per farne serious game utili al loro lavoro? | esplorativa | interviste e workshop di co-progettazione | M |
| RQ3.2 | Quali informazioni servono a professionisti, genitori, tutor del doposcuola e insegnanti, e in che forma? | esplorativa | interviste, SUS, uso della dashboard per ruolo | D |
| RQ3.3 | L'app riduce il carico di lavoro del professionista e i costi della riabilitazione? | H3.3: il carico percepito cala; diminuiscono sedute e spostamenti necessari | NASA-TLX, registro di sedute e spostamenti | D |
| RQ3.4 | Il professionista accetta i suggerimenti dell'AI sui giochi da assegnare? Quando li modifica? Cambia tra figure professionali diverse? | H3.4: la maggior parte dei suggerimenti è accettata; le modifiche si concentrano su casi riconoscibili | registro di suggerimenti e decisioni, interviste | D |
| RQ3.5 | Come si integra l'app a scuola come strumento compensativo previsto dal PDP, anche nelle verifiche? | esplorativa | interviste agli insegnanti, uso dell'app a scuola | D |
| RQ3.6 | L'app aiuta i genitori e i tutor del doposcuola a seguire il ragazzo nello studio a casa? Ad esempio leggendo gli appunti trascritti e sapendo su cosa lavorare | H3.6: genitori e tutor riferiscono meno fatica nel seguire lo studio e più autonomia del ragazzo tra T0 e T2 | domande su sostegno allo studio a T0 e T2, interviste, uso della dashboard | D |
| RQ3.7 | Vedere i progressi nella dashboard rassicura genitori e tutor? | H3.7: la preoccupazione per la scrittura del ragazzo cala tra T0 e T2, di più in chi consulta la dashboard con regolarità | domande su preoccupazione e fiducia a T0 e T2, frequenza di consultazione della dashboard, interviste | D |

### 3.4 B4 – Vissuto dello studente

| RQ | Domanda | Ipotesi | Misure | Fase |
| --- | --- | --- | --- | --- |
| RQ4.1 | Quanto i ragazzi percepiscono le proprie difficoltà di scrittura (leggibilità, tempi, stato fisico ed emotivo mentre scrivono), e come cambia questa percezione con l'uso dell'app? | H4.1: il punteggio di difficoltà percepita cala tra T0 e T2 | questionario HPSQ-C a T0 e T2; interviste come approfondimento | D |
| RQ4.2 | Poter rileggere e condividere i propri appunti cambia l'autostima e l'ansia verso la scrittura? | H4.2: tra T0 e T2 l'ansia cala e l'autostima cresce | scala di Rosenberg o domande con le faccine per l'autostima, domande sull'ansia, a T0 e T2; riletture e condivisioni | D |
| RQ4.3 | Il monitoraggio continuo è vissuto come un aiuto o come un controllo? | esplorativa | check-in delle sessioni, interviste | D |
| RQ4.4 | Il ragazzo si sente più capace di scrivere (autoefficacia nella scrittura)? | H4.4: l'autoefficacia nella scrittura cresce tra T0 e T2 | scala di autoefficacia nella scrittura per bambini a T0 e T2 | D |
| RQ4.5 | Usare l'app in classe mette a disagio davanti ai compagni? Il ragazzo condivide di più i propri appunti? | H4.5: il disagio è basso e cala nel tempo; le condivisioni con i compagni aumentano | domande con le faccine a T0 e T2, condivisioni registrate dall'app, interviste | D |
| RQ4.6 | Quando il riconoscitore sbaglia, il ragazzo si frustra o perde fiducia? La fiducia cresce man mano che il modello impara la sua grafia? | H4.6: la fiducia cresce e la frustrazione cala man mano che il CER personale scende | 3 domande con le faccine dopo la calibrazione, a T1 e a T2; soddisfazione dopo i testi, a campione; correzioni registrate; CER personale | D |
| RQ4.7 | Il ragazzo diventa più autonomo nello studio, con meno bisogno degli appunti dei compagni o dell'aiuto degli adulti? | H4.7: il ragazzo riferisce più autonomia tra T0 e T2, e genitori e tutor lo confermano | domande con le faccine a T0 e T2; domande ai genitori e ai tutor (RQ3.6); riletture degli appunti | D |
| RQ4.8 | Quanto pesano fatica e dolore alla mano mentre si scrive, e cambiano nel tempo? | esplorativa | domande dell'HPSQ-C sullo stato fisico; una domanda settimanale sulla mano; durata delle sessioni | D |
| RQ4.9 | Nel lungo periodo, anche dopo la fine dello studio, gradimento, soddisfazione per il riconoscimento e stato del ragazzo si mantengono? Quando e perché smette di usare l'app? | esplorativa | domande a campione dopo giochi e testi, check-in, uso dell'app e risposte saltate in fase C; abbandono con data e motivo | D |

### 3.5 Confronto tra condizioni

Ogni partecipante indica la propria condizione, come riferita dalla famiglia o dal professionista; lo studio non fa diagnosi. Le categorie sono: DSA (con il tipo), disturbo della coordinazione motoria, altro disturbo motorio, altro, nessuna difficoltà (gruppo di controllo). Si registra anche la figura professionale che segue il ragazzo.

**RQ-C.** In ciascuna linea, i risultati cambiano tra condizioni? Ad esempio: quanto guadagna il riconoscimento con l'adattamento (B1), quanto aiutano i giochi (B2), come cambia il vissuto (B4). La condizione entra nelle analisi come moderatore, e allo stesso modo il dispositivo usato (RQ1.8). Con sottogruppi piccoli i confronti sono esplorativi e descrittivi; il gruppo di controllo fornisce i valori di riferimento per età, che per la scrittura su tablet in Italia oggi mancano.

## 4. Tesi magistrale

### 4.1 Obiettivo e perimetro

La magistrale progetta e costruisce l'app e ne valida il riconoscimento. Risponde a RQ1.1–RQ1.4, RQ1.7 e RQ1.8 su adulti e a RQ3.1 con i professionisti. Non coinvolge minori, quindi non richiede il comitato etico; resta da verificare se il dipartimento chiede una revisione semplificata per i test con adulti volontari. Negli ultimi mesi si prepara la pratica per il comitato etico del dottorato.

### 4.2 Attività e risultati attesi

| Attività | Metodo | Risultato |
| --- | --- | --- |
| Analisi della letteratura | rassegna su riconoscimento online, adattamento allo scrittore, serious game per la scrittura | capitolo sullo stato dell'arte |
| Requisiti con i professionisti | interviste semistrutturate e workshop con almeno 3 professionisti di figure diverse (ad esempio logopedista, terapista della neuro e psicomotricità, terapista occupazionale) | documento dei requisiti (RQ3.1) |
| Intenti compensativi ed educativi | analisi dei requisiti | regole su quando l'app compensa e quando riabilita |
| Progettazione dei serious game | selezione di attività già validate in letteratura, adattate con i professionisti | un documento di progettazione per gioco, eventualmente un prototipo |
| Sviluppo dell'app | web app installabile | riconoscitore adattivo, calibrazione, feedback, due modalità, accessibilità, registrazione dei dati del protocollo; una calibrazione lunga di 30 minuti con blocchi di controllo, per lo studio su RQ1.2 |
| Valutazione del riconoscimento | i test della sezione 4.3; per ogni volontario una sola sessione | risposte a RQ1.1–RQ1.4, RQ1.7 e RQ1.8; prime indicazioni sui dispositivi da consigliare |
| Pratica etica del dottorato | protocollo, moduli di consenso, valutazione d'impatto (DPIA) | pratica pronta da presentare |

### 4.3 Valutazione del riconoscimento

I sistemi di confronto si fissano prima di vedere i risultati: modello non adattato, migliore modello open-source disponibile e i riconoscitori commerciali più diffusi che si possono usare nei test (ad esempio Windows Ink, Samsung Notes, Apple Scribble, la scrittura a mano di Gboard). Le metriche sono CER e WER; l'unità di analisi è lo scrittore.

| Test | Dati | Procedura | RQ |
| --- | --- | --- | --- |
| Adattamento simulato | dataset pubblici che indicano chi ha scritto ogni testo (ad esempio IAM-OnDB, in inglese) | per ogni scrittore il modello si adatta su 1, 5, 10 e 20 righe e si valuta sulle righe restanti | RQ1.1, RQ1.3 |
| Durata della calibrazione | la grafia dell'autore e adulti volontari, con consenso e dati anonimi | un'unica sessione di calibrazione di 30 minuti; modelli addestrati a posteriori sui primi 5, 10, 15, 20, 25 e 30 minuti e confrontati con il modello generico (procedura sotto) | RQ1.2, RQ1.7 |
| Uso reale dell'app | la grafia dell'autore, nell'uso quotidiano; i volontari, nella sessione unica | l'autore usa l'app per più settimane, con appunti e correzioni; i volontari scrivono testi che contengono errori noti, per la modalità diagnostica | RQ1.3, RQ1.4 |
| Confronto con gli strumenti attuali | gli stessi testi scritti dai volontari | trascrizione con i riconoscitori commerciali scelti, il modello open-source e il sistema adattato | RQ1.1 |
| Confronto tra dispositivi | i volontari, su tablet con penna, tavoletta grafica collegata al PC e PC touchscreen | ogni volontario svolge la sessione su un dispositivo assegnato per sorteggio bilanciato; alla fine riscrive un blocco di controllo sugli altri due | RQ1.8 |

**Sessione unica.** Ogni volontario viene una sola volta, per circa un'ora con le pause, e svolge le prove sempre nello stesso ordine:

1. calibrazione di 30 minuti con i blocchi di controllo (RQ1.2, RQ1.7);
2. testi con errori noti, trascritti in modalità diagnostica (RQ1.4);
3. testi per il confronto con i riconoscitori commerciali scelti e il modello open-source (RQ1.1);
4. un blocco di controllo sugli altri due dispositivi (RQ1.8).

La calibrazione viene per prima perché le prove successive usano il modello già adattato. L'ordine fisso rende le sessioni confrontabili; la stanchezza accumulata si misura con la frase fissa dei blocchi di controllo.

**Studio sulla durata della calibrazione (RQ1.2).** Ogni partecipante svolge una sola sessione di calibrazione di 30 minuti, con lo stesso materiale per tutti. L'app registra ogni punto del tratto con il suo istante, quindi tutte le durate si ricavano a posteriori dalla stessa sessione.

1. **Frasi di controllo.** Ogni 5 minuti il partecipante scrive un breve blocco di controllo, che non si usa mai per l'addestramento. Il partecipante non sa quali frasi sono di controllo: per lui sono frasi da copiare come le altre; il modulo di consenso spiega in generale che alcune frasi servono a valutare il sistema. Ogni blocco contiene una frase fissa, identica in tutti i blocchi, che misura come cambia la scrittura durante la sessione (stanchezza, riscaldamento), e due frasi nuove, diverse in ogni blocco ma di difficoltà simile, che servono a testare i modelli su testi mai visti. Una parte dei blocchi serve da validazione per le epoche, l'altra da test per i risultati.
2. **Un modello per ogni durata.** Dopo la sessione, per ogni partecipante si addestrano sei modelli, sui primi 5, 10, 15, 20, 25 e 30 minuti di scrittura. Tutti partono dallo stesso modello generico, con gli stessi iperparametri, e ognuno si valuta su tutti i blocchi di controllo, anche su quelli scritti dopo i suoi minuti di addestramento.
3. **Epoche.** Ogni modello salva un checkpoint e il CER di validazione a ogni epoca, e si ferma quando il CER non migliora per un numero di epoche fissato prima. Si può così risalire al punto in cui il modello smette di imparare, sia in minuti di scrittura sia in epoche.
4. **Scelta della durata.** Per ogni durata si calcola il miglioramento del CER rispetto al modello generico sulle stesse frasi di test. Si sceglie la durata più breve che non è peggiore dei 30 minuti oltre un margine fissato prima (ad esempio 2 punti di CER), verificata con un test di non inferiorità. Si stima anche la curva di apprendimento e il punto in cui si appiattisce. Ad esempio, se il miglioramento rispetto al modello generico è del 50% con 5 minuti, dell'80% con 10, dell'82% con 20 e dell'85% con 30, si sceglie 10 minuti: i minuti in più non danno un guadagno significativo.
5. **Deterioramento della scrittura (RQ1.7).** La frase fissa, scritta 6 volte nella sessione, mostra quanto peggiora la scrittura con la stanchezza. Il deterioramento si misura dal tratto, indipendentemente dai modelli: velocità, dimensione e regolarità delle lettere, pause. Poi si verifica se il CER del modello adattato e di quello generico cresce quando la scrittura peggiora, e quale dei due resiste meglio.

6. **Dispositivi (RQ1.8).** I volontari sono divisi per sorteggio bilanciato tra tablet con penna, tavoletta grafica collegata al PC e PC touchscreen, e calibrano sul dispositivo assegnato. Alla fine della sessione scrivono lo stesso blocco di controllo sugli altri due. Si confrontano così il CER del modello generico su ogni dispositivo, le caratteristiche del tratto e quanto il modello calibrato perde passando a un dispositivo diverso. Una breve domanda finale raccoglie comodità e preferenza. I risultati portano a un'indicazione su quale dispositivo consigliare; nel dottorato si verificano sui ragazzi.

### 4.4 Piano di lavoro

![Piano di lavoro della magistrale, gennaio–giugno, consegna a inizio luglio](img/piano-di-lavoro.png)

La magistrale dura sei mesi, da gennaio alla consegna di inizio luglio. Il punto critico è lo sviluppo dell'app, da febbraio ad aprile. Da aprile l'autore usa l'app ogni giorno; a maggio ogni volontario svolge la sua sessione unica, e a giugno restano l'analisi, la pratica etica e la chiusura della tesi. L'adattamento simulato sui dataset pubblici non richiede l'app finita e si svolge in parallelo, tra marzo e aprile.

### 4.5 Limiti

- I test coinvolgono adulti: mostrano che il sistema funziona su grafie adulte, anche poco leggibili, non ancora sui ragazzi. La conferma sui ragazzi è il primo obiettivo del dottorato.
- I dataset pubblici sono in inglese: servono a valutare l'adattamento, non il riconoscimento dell'italiano, che si valuta con l'autore e i volontari.
- La durata di calibrazione scelta sugli adulti va verificata sui ragazzi, nel dottorato.
- Con pochi volontari per dispositivo, il confronto tra dispositivi è esplorativo; il blocco scritto su tutti e tre i dispositivi permette comunque un confronto dentro la stessa persona.

## 5. Progetto di dottorato

### 5.1 Partecipanti

- **Inclusione.** Ragazzi seguiti da un professionista per difficoltà di scrittura (logopedista, terapista della neuro e psicomotricità, terapista occupazionale, educatore o tutor dell'apprendimento), qualunque ne sia la causa, senza vincoli di età o di diagnosi. I disturbi motori non escludono.
- **Esclusione.** Solo chi non può dare l'assenso o non riesce a usare una penna digitale.
- **Dispositivo.** Un tablet con penna, un PC con tavoletta grafica o un PC touchscreen di proprietà della famiglia; basta anche un tablet economico con penna capacitiva. Il dispositivo si registra, non si impone: il confronto tra dispositivi nel dottorato è quindi osservazionale (RQ1.8) e si legge insieme a quello, controllato, della magistrale.
- **Numero.** Almeno 20, con reclutamento aperto tramite i professionisti, i centri partner e i doposcuola specializzati.
- **Gruppo di controllo.** Coetanei senza difficoltà di scrittura, che svolgono le prove complete a T0 e a T2. Forniscono i valori di riferimento per età e un termine di confronto per RQ-C.

### 5.2 Disegno dello studio

Disegno a caso singolo ripetuto con linee di base multiple: ogni ragazzo è il controllo di sé stesso.

| Momento | Cosa succede |
| --- | --- |
| T0 | misura iniziale completa, poi calibrazione dell'app e 3 domande sulla fiducia nel riconoscimento |
| Fase A: 3, 4 o 5 settimane | lo studente usa l'app per gli appunti, senza giochi, e continua le normali sedute. La durata si sorteggia per ogni ragazzo |
| T1 | fine della fase A: prove di scrittura complete e domande sulla fiducia nel riconoscimento |
| Fase B | il professionista assegna i giochi. Durata uguale per tutti, da fissare con il pilota, indicativamente 8–12 settimane |
| T2 | fine della fase B: misura completa e interviste |
| Fase C: uso libero, senza scadenza | lo studente continua a usare l'app e i giochi; l'app continua a raccogliere i dati automatici e le brevi domande, finché la famiglia non ferma la raccolta |
| Follow-up | uno o più, senza date fissate in anticipo: si decidono in base ai risultati e alle nuove domande, e ripetono le prove complete; solo per chi ha dato il consenso al ricontatto |

La durata della fase A, 3, 4 o 5 settimane, si sorteggia per ogni ragazzo, con gruppi bilanciati. Il sorteggio rende il disegno solido: se ognuno migliora proprio quando partono i suoi giochi, in settimane diverse, il merito è dei giochi e non del tempo che passa. La fase B dura invece lo stesso per tutti, così le curve di miglioramento dei tre gruppi di inizio si confrontano a parità di durata (RQ2.8).

All'inizio della fase B i ragazzi si dividono a caso in due gruppi, con e senza feedback sonoro, bilanciati per durata della fase A e, dove possibile, per condizione (RQ2.9). Il momento del feedback cambia invece per ogni ragazzo: in ordine casuale, alcune sessioni danno il riscontro subito e altre a fine gioco, così ognuno fa da confronto a sé stesso (RQ2.10). In entrambe le fasi una prova breve settimanale fornisce la serie di misure ripetute che il disegno richiede.

Lo studio non finisce con T2. T0, T1, T2 e il follow-up restano le misure complete, uguali per tutti; tra una misura e l'altra, e dopo T2 senza una scadenza, l'app raccoglie dati e opinioni del ragazzo con domande brevi legate a ciò che ha appena fatto (sezione 5.3). Così si vede come cambiano nel lungo periodo gradimento, stato e soddisfazione, e quando e perché un ragazzo smette di usare l'app (RQ4.9).

Se i risultati lo giustificano, uno studio successivo può essere randomizzato con due gruppi e misure a 6 e 12 mesi.

### 5.3 Come si raccolgono i dati

La maggior parte dei dati si raccoglie **in automatico** mentre lo studente usa l'app (sezione 5.5). Allo studente si chiedono solo poche azioni brevi, legate a ciò che ha appena fatto; i questionari veri e propri si compilano due volte in tutto lo studio. Dopo T2 restano solo le domande brevi nell'app.

**Carico per lo studente**

| Quando | Cosa fa lo studente | Durata |
| --- | --- | --- |
| Dopo la calibrazione, a T1 e a T2 | 3 domande con le faccine su fiducia e frustrazione verso il riconoscimento | meno di 1 minuto |
| Ogni sessione | all'inizio: umore e stanchezza con una faccina, e dove si trova (casa o scuola); alla fine: umore | meno di 10 secondi |
| Durante l'uso | conferma o corregge le parole incerte | parte del normale uso |
| Ogni settimana | prova breve fissa: copia di una frase e dettato di poche parole, poi «Ti fa male la mano?» con una faccina | 2–3 minuti |
| Dopo un gioco, a campione (fase B e fase C) | 3–4 domande con le faccine: gradimento del gioco e «Ti sei sentito sicuro di aver fatto la cosa giusta?» | meno di 1 minuto |
| Dopo aver finito un testo, a campione (tutte le fasi) | 3 domande con le faccine sulla soddisfazione per il riconoscimento: quanto l'app ha capito, quanto è servito correggere, quanto è contento del risultato | meno di 1 minuto |
| T0 e T2 | prove di scrittura complete e questionari | circa 35 minuti |
| T1 | solo prove di scrittura complete | circa 15 minuti |
| Fine dello studio, facoltativo | intervista | 15–20 minuti |
| Fase C, dopo T2 | check-in, domande a campione dopo giochi e testi, domanda sulla mano ogni tanto; nessuna prova fissa | pochi secondi a sessione |

Le domande nell'app seguono regole fisse, perché non diventino un peso:

- compaiono subito dopo l'attività a cui si riferiscono, finché il ricordo è fresco;
- si estraggono a campione: al massimo un gruppo di domande per sessione e un limite settimanale fissato con il pilota;
- si possono sempre saltare con «Non ora»; una domanda saltata si registra, perché anche questo è un dato;
- le domande restano le stesse nel tempo, così le risposte si confrontano; se le risposte saltate aumentano, la frequenza si riduce.

**Carico per gli adulti**

| Chi | Cosa fa | Quando |
| --- | --- | --- |
| Professionista di riferimento | NASA-TLX sul carico di lavoro | T0 e T2 |
| Professionista di riferimento | registro di sedute e spostamenti nella dashboard, circa 2 minuti | ogni mese |
| Professionista di riferimento | SUS e intervista | T2 |
| Due valutatori esperti, ad esempio logopediste o terapisti della neuro e psicomotricità | leggibilità di campioni anonimi con la scala HLS, senza sapere a quale fase appartengono | dopo T2 |
| Genitori | dati del ragazzo, condizione, consensi; 6 domande su preoccupazione e sostegno allo studio | T0 |
| Genitori | SUS, le stesse 6 domande, intervista facoltativa | T2 |
| Tutor del doposcuola, facoltativo | le stesse 6 domande dei genitori; a T2 anche SUS e intervista facoltativa | T0 e T2 |
| Insegnanti, facoltativo | SUS, uso a scuola e nel PDP, intervista | T2 |

Le prove complete di T0, T1 e T2 si svolgono nell'app e su carta; le può guidare il ricercatore o il professionista, anche durante una seduta.

### 5.4 Strumenti di misura

Tutti gli strumenti sono gratuiti e non richiedono qualifiche particolari per la somministrazione. Fa eccezione l'HPSQ-C: è scaricabile gratuitamente, ma i diritti sono riservati alle autrici, a cui si chiede il permesso d'uso per la ricerca.

| Costrutto | Strumento | Chi | Quando | RQ |
| --- | --- | --- | --- | --- |
| Leggibilità valutata da persone | scala HLS, gratuita, tradotta in italiano | due valutatrici alla cieca | T0, T1, T2 | RQ2.1, RQ2.3, RQ2.8 |
| Leggibilità automatica | CER del modello generico congelato | automatico | ogni sessione e prova | RQ2.1, RQ2.3, RQ2.7–RQ2.9 |
| Distanza tra i modelli | confronto tra modello personalizzato e generico | automatico | ogni settimana | RQ2.2 |
| Velocità | lettere al minuto in un compito di copia | automatico | ogni settimana, T0–T2 | RQ2.4, RQ2.8, RQ2.9 |
| Ortografia e grammatica | dettato costruito a partire da materiali già validati, rivisto con i professionisti, e scrittura spontanea; errori per categoria | automatico, verificato da un professionista su un sottoinsieme | ogni settimana, T0–T2 | RQ1.4, RQ2.5, RQ2.8 |
| Autostima | scala di Rosenberg per i più grandi, domande con le faccine per i più piccoli | studente | T0, T2 | RQ4.2 |
| Ansia verso la scrittura | domande con le faccine, costruite con lo psicologo | studente | T0, T2 | RQ4.2 |
| Motivazione | Intrinsic Motivation Inventory, forma breve | studente | T0, T2 | RQ2.12 |
| Gradimento | Fun Toolkit (scala a faccine) | studente | T0, poi a campione dopo i giochi, anche dopo T2 | RQ2.11, RQ4.9 |
| Sicurezza percepita | domanda generica uguale per tutti | studente | a campione dopo i giochi, in fase B | RQ2.9, RQ2.10 |
| Stato della sessione | check-in con faccina | studente | ogni sessione | RQ4.3 |
| Usabilità | SUS | adulti | T2 | RQ3.2 |
| Carico di lavoro | NASA-TLX | professionista | T0, T2 | RQ3.3 |
| Costi | registro di sedute e spostamenti | professionista | ogni mese | RQ3.3 |
| Preoccupazione e sostegno allo studio | 6 domande costruite con lo psicologo e verificate nel pilota | genitori e tutor | T0, T2 | RQ3.6, RQ3.7 |
| Difficoltà di scrittura percepita | HPSQ-C, 10 domande con punteggio da 0 a 4, tradotto in italiano con il permesso delle autrici | studente | T0, T2 | RQ4.1 |
| Autoefficacia nella scrittura | scala di Bruning et al. (2013) nella versione per bambini, con punteggio da 0 a 4, tradotta in italiano; da verificare la disponibilità delle domande | studente | T0, T2 | RQ4.4 |
| Inclusione e autonomia | domande con le faccine costruite con lo psicologo e verificate nel pilota | studente | T0, T2 | RQ4.5, RQ4.7 |
| Fiducia e frustrazione verso l'AI | 3 domande con le faccine; dopo i testi, 3 domande sulla soddisfazione | studente | dopo la calibrazione, T1, T2; a campione dopo i testi, anche dopo T2 | RQ4.6, RQ4.9 |
| Dolore alla mano | una domanda con le faccine | studente | ogni settimana | RQ4.8 |
| Esperienza | interviste semistrutturate | tutti | T2 | RQ3.2, RQ3.5–RQ3.7, RQ4.1, RQ4.3, RQ4.5 |

### 5.5 Dati registrati in automatico

| Dato | Contenuto | RQ |
| --- | --- | --- |
| Tratto della penna | coordinate e tempo; pressione e inclinazione quando il dispositivo le fornisce | B1, B2 |
| Contesto della sessione | ora, durata, dispositivo, versioni di app e modello, luogo dichiarato | tutte, come variabili di controllo; il dispositivo anche RQ1.8 |
| Trascrizioni e correzioni | testo riconosciuto, confidenza del modello, parole corrette, tempo per correggere | RQ1.3, RQ1.5, RQ4.6 |
| Versioni del modello | ogni aggiornamento del modello personalizzato, con il checkpoint e il CER di ogni epoca di addestramento | RQ1.2, RQ1.6, RQ2.2 |
| Giochi | giochi assegnati, consigliati e giocati; per ogni tentativo livello, punteggio, precisione e tempo; gruppo di feedback sonoro e momento del feedback | RQ2.6–RQ2.12 |
| Risposte nell'app | domanda, risposta o «Non ora», momento, gioco o testo che la precede | RQ2.9–RQ2.11, RQ4.5–RQ4.9 |
| Suggerimenti dell'AI | suggerimento, decisione del professionista, eventuale modifica | RQ3.4 |
| Uso | sessioni, riletture, condivisioni, esportazioni, recap consultato, uso della dashboard per ruolo | RQ2.12, RQ3.2, RQ3.7, RQ4.2, RQ4.5, RQ4.7 |
| Abbandono | data e motivo, con un breve questionario all'uscita | tutte |

Il protocollo segue alcuni principi:

1. **Un solo protocollo, completo fin dal primo giorno.** Raccoglie i dati utili alle domande di oggi e a quelle prevedibili di domani, così una ricerca nuova richiede al più un emendamento al comitato etico.
2. **Dati grezzi mai modificati.** Il tratto si salva così com'è; modelli e misure derivate hanno una versione.
3. **Compiti fissi.** Le prove settimanali e quelle di T0–T2 usano sempre gli stessi testi.
4. **Solo dati con uno scopo dichiarato.** Niente video, audio, fotocamera o posizione. Degli appunti si analizzano solo grafia, ortografia e grammatica, mai il contenuto.
5. **Documentazione.** Un dizionario dei dati versionato e la pre-registrazione su [OSF](https://osf.io) prima di iniziare.

### 5.6 Analisi

Pochi partecipanti, molte misure ripetute e dati spesso non normali portano a usare test non parametrici, modelli a effetti misti e metodi per i disegni a caso singolo. Per i confronti multipli si applica la correzione di Holm.

| Linea | Analisi |
| --- | --- |
| B1 | test di Wilcoxon tra sistemi, con lo scrittore come unità; per la durata della calibrazione, test di Friedman tra le durate, confronti a coppie di Wilcoxon e test di non inferiorità rispetto ai 30 minuti; per RQ1.7, modello a effetti misti del CER in funzione del deterioramento della scrittura e del tipo di modello; curve di apprendimento con modelli a effetti misti; kappa di Cohen per la modalità diagnostica e per le correzioni |
| B2 | analisi visiva dei grafici per ragazzo, Tau-U tra fase A e fase B e test di randomizzazione sulla durata sorteggiata della fase A (RQ2.3–RQ2.5); curve di crescita con modelli multilivello non lineari, che stimano per ogni ragazzo la velocità di miglioramento, il livello raggiunto e il momento in cui la curva si stabilizza, confrontati tra i gruppi di inizio (RQ2.8) e tra i gruppi con e senza suono (RQ2.9); curve di apprendimento per gioco e correlazione tra progressi nei giochi e nelle prove (RQ2.6, RQ2.7); confronto entro lo stesso ragazzo tra feedback subito e a fine gioco (RQ2.10); correlazioni di Spearman e ICC tra le due valutatrici (RQ2.1, RQ2.2); gradimento con Wilcoxon e nel tempo (RQ2.11) |
| B3 | analisi tematica delle interviste (Braun e Clarke); NASA-TLX tra T0 e T2 con Wilcoxon; tasso di accettazione dei suggerimenti; per genitori e tutor, domande tra T0 e T2 con Wilcoxon e relazione con la frequenza di consultazione della dashboard, letta come associazione e non come causa, perché chi la consulta di più può essere anche il genitore più coinvolto (RQ3.6, RQ3.7) |
| B4 | analisi tematica delle interviste; questionari tra T0 e T2 con Wilcoxon; check-in con modelli a effetti misti; HPSQ-C, autoefficacia, inclusione e autonomia tra T0 e T2 con Wilcoxon (RQ4.1, RQ4.4, RQ4.5, RQ4.7); fiducia verso l'AI messa in relazione con il CER personale e con le correzioni in un modello a effetti misti (RQ4.6); dolore alla mano descritto nel tempo e messo in relazione con la durata delle sessioni (RQ4.8); andamento delle risposte nel lungo periodo con modelli a effetti misti e tempo fino all'abbandono con curve di sopravvivenza di Kaplan-Meier (RQ4.9) |
| RQ-C | condizione come moderatore nei modelli multilivello; confronti descrittivi con i valori del gruppo di controllo |

Pressione e inclinazione si analizzano solo per i ragazzi il cui dispositivo le fornisce, come indicatori aggiuntivi.

### 5.7 Etica e procedure

- **Dati sanitari di minori** (art. 9 GDPR): servono parere del comitato etico, valutazione d'impatto (DPIA) e codici al posto dei nomi.
- **Consenso a livelli:** un modulo base e moduli facoltativi (interviste, scansioni dei quaderni, risultati scolastici, raccolta continua dopo T2), più il consenso al riuso dei dati per ricerche future nello stesso ambito, al ricontatto per uno o più follow-up futuri e alla visione dei campioni da parte di valutatori esterni. Conservazione dichiarata, ad esempio 10 anni. L'assenso del ragazzo si raccoglie con un linguaggio adatto all'età. I tutor del doposcuola che partecipano firmano un loro consenso, e vedono la dashboard solo se la famiglia lo autorizza. Nella fase C l'app ricorda ogni 6 mesi alla famiglia cosa raccoglie, e la raccolta si può fermare in ogni momento senza smettere di usare l'app.
- **Segnali di disagio:** se il check-in resta negativo per 3 sessioni di fila, la dashboard avvisa il professionista di riferimento, che valuta se coinvolgere uno psicologo.
- **Nessuna diagnosi:** a chi usa l'app senza essere seguito, in un uso futuro, l'app mostra solo un invito a rivolgersi a un professionista.
- **Dopo lo studio** i partecipanti continuano a usare l'app; se diventasse a pagamento, per loro resta gratuita.
- **Regole europee:** un software che dichiara di riabilitare o di individuare un disturbo può rientrare tra i dispositivi medici (Regolamento MDR), e l'AI Act considera ad alto rischio alcuni sistemi di AI usati nell'istruzione. Per la ricerca non cambia nulla: l'app si descrive come supporto al lavoro del professionista, e la questione si valuta prima di un eventuale prodotto.

### 5.8 Prima di iniziare

1. Permesso delle autrici e traduzione in italiano, con i professionisti, della scala HLS, del questionario HPSQ-C e della scala di autoefficacia, se non ne esiste già una versione.
2. Costruzione con lo psicologo delle domande con le faccine (ansia, inclusione, autonomia, fiducia verso l'AI, dolore alla mano) e delle 6 domande per genitori e tutor.
3. Pilota del protocollo su adulti, poi su 2–3 ragazzi, per fissare la durata della fase B, provare le domande costruite ad hoc e verificare i tempi della tabella 5.3.
4. Pre-registrazione su OSF di domande, ipotesi e analisi, e pubblicazione del dizionario dei dati.

## 6. Sviluppi futuri

- **Dal tablet alla carta:** i miglioramenti si vedono anche sui quaderni?
- **Studio e apprendimento:** gli appunti trascritti, anche ascoltati con il lettore vocale, aiutano a studiare?
- **AI affidabile:** addestramento sul dispositivo per la privacy, equità tra età e condizioni diverse.
- **Screening esplorativo:** i dati del tratto come segnale di rischio, che porta solo a un invito a rivolgersi a un professionista.
- **Altre popolazioni:** adulti con difficoltà di scrittura (Parkinson, tremori, esiti di ictus), con una nuova approvazione etica.
- **Giochi adattivi** che regolano da soli la difficoltà, e un **dataset aperto** di scrittura di ragazzi italiani.
- **Studio randomizzato** con due gruppi e misure a 6 e 12 mesi, utile anche a verificare se è davvero la dashboard a rassicurare i genitori (RQ3.7).

## 7. Punti aperti

| Punto | Da decidere entro |
| --- | --- |
| Dove si adatta il modello: sul server (più semplice, più impegnativo per la privacy) o nel browser (più rispettoso della privacy, più difficile) | sviluppo, magistrale |
| Esistenza di un dataset online in italiano che indichi chi ha scritto ogni testo | analisi della letteratura |
| Quali riconoscitori commerciali confrontare, e come dar loro la stessa scrittura: farla scrivere direttamente sui loro dispositivi o inviare il tratto già registrato, dove è possibile | sviluppo, magistrale |
| Permessi d'uso di HLS e HPSQ-C, e disponibilità delle domande della scala di autoefficacia | prima della pratica etica |
| Durata della fase B | pilota del dottorato |
| Dispositivi per la sessione dei volontari: modelli precisi e dove trovarli (prestito dal dipartimento o da volontari) | inizio dei test, magistrale |
| Eventuale revisione etica del dipartimento per i test con adulti volontari | inizio dei test, magistrale |
| Composizione del gruppo di ricerca, in particolare lo psicologo dell'età evolutiva | pratica etica |
| Riviste e conferenze per le pubblicazioni | fine magistrale |

## 8. Rischi e mitigazioni

| Fase | Rischio | Mitigazione |
| --- | --- | --- |
| Magistrale | i test su adulti non rappresentano i ragazzi | dichiararlo come limite; la conferma sui ragazzi è il primo studio del dottorato |
| Magistrale | nessun dataset online italiano con l'identità dello scrittore | adattamento simulato su dataset in altre lingue; l'italiano si valuta con l'autore e i volontari |
| Magistrale | la durata di calibrazione scelta sugli adulti non basta per i ragazzi | verificare la durata sui ragazzi nel dottorato; l'apprendimento continuo con le correzioni compensa una calibrazione breve |
| Magistrale | i professionisti hanno poco tempo | incontri brevi, materiali preparati prima, attività di partenza già validate, più professionisti di figure diverse |
| Magistrale | sei mesi sono pochi, e un ritardo nello sviluppo dell'app sposta tutti i test di maggio | adattamento simulato in parallelo allo sviluppo; serious game consegnati come documenti di progettazione, il prototipo solo se c'è tempo; scrittura della tesi iniziata ad aprile |
| Dottorato | approvazione del comitato etico in ritardo | pratica preparata negli ultimi mesi della magistrale |
| Dottorato | scoprire tardi che un dato non è stato raccolto | protocollo unico, T0 completo, pilota, consenso al riuso e al ricontatto |
| Dottorato | meno di 20 ragazzi, o sottogruppi per condizione troppo piccoli | più centri partner; il disegno a caso singolo dà risultati validi anche con pochi ragazzi; RQ-C dichiarata esplorativa |
| Dottorato | partecipa solo chi possiede un dispositivo | dichiararlo come limite; basta un tablet economico |
| Dottorato | le prove non sono normate come i test commerciali | ogni ragazzo si confronta con sé stesso; gruppo di controllo per i valori di riferimento |
| Dottorato | pochi ragazzi per ogni combinazione di data d'inizio e gruppo di suono | gli effetti principali sono confermativi, le interazioni esplorative |
| Dottorato | permesso negato per un questionario (HPSQ-C, autoefficacia) | domande sostitutive costruite con lo psicologo e provate nel pilota |
| Dottorato | lo studente vive il monitoraggio come un controllo | spiegare cosa osserva l'app, mostrargli i suoi dati, linguaggio non giudicante; studiato in RQ4.3 |
| Entrambe | la modalità compensativa riduce lo stimolo a migliorare | tenere separati studio e riabilitazione, d'accordo con il professionista |

## 9. Bibliografia

I riferimenti con link sono verificati; gli altri vanno controllati sulle fonti originali.

**Difficoltà di scrittura e tablet**

- Asselborn T. et al. (2018). [Automated human-level diagnosis of dysgraphia using a consumer tablet](https://pmc.ncbi.nlm.nih.gov/articles/PMC6550155). npj Digital Medicine.
- EPFL CHILI Lab, [progetto Dynamilis/Dynamico](https://www.epfl.ch/labs/chili/Dynamilis).
- Gargot T. et al. (2020). Acquisition of handwriting in children with and without dysgraphia: a computational approach. PLOS ONE.
- Danna J., Velay J.-L. (2015). Basic and supplementary sensory feedback in handwriting. Frontiers in Psychology.
- Santangelo T., Graham S. (2016). A comprehensive meta-analysis of handwriting instruction. Educational Psychology Review.
- Hoy M.M.P., Egan M.Y., Feder K.P. (2011). A systematic review of interventions to improve handwriting. Canadian Journal of Occupational Therapy.

**Riconoscimento e adattamento allo scrittore**

- Carbune V. et al. (2020). [Fast multi-language LSTM-based online handwriting recognition](https://arxiv.org/abs/1902.10525). IJDAR.
- Bhunia A.K. et al. (2021). [MetaHTR: Towards Writer-Adaptive Handwritten Text Recognition](https://arxiv.org/abs/2104.01876). CVPR.
- [MetaWriter: Personalized Handwritten Text Recognition Using Meta-Learned Prompt Tuning](https://arxiv.org/abs/2505.20513) (2025).
- Simon et al. [Few-shot Writer Adaptation via Multimodal In-Context Learning](https://arxiv.org/abs/2603.29450) (2026).
- Hu E. et al. (2021). [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685).
- Liwicki M., Bunke H. (2005). IAM-OnDB, an on-line English sentence database. ICDAR.
- Kirkpatrick J. et al. (2017). Overcoming catastrophic forgetting in neural networks. PNAS.
- Settles B. (2009). Active Learning Literature Survey.

**Strumenti di misura**

- Barnett A.L., Prunty M., Rosenblum S. (2018). Development of the Handwriting Legibility Scale (HLS): a preliminary examination of reliability and validity. Research in Developmental Disabilities. [Scala scaricabile gratuitamente](https://www.brookes.ac.uk/research/units/hls/centres/centre-for-psychological-research/resources/handwriting-legibility-scale).
- Bruning R. et al. (2013). Examining dimensions of self-efficacy for writing. Journal of Educational Psychology.
- Rosenblum S., Gafni-Lachter L. (2015). Handwriting Proficiency Screening Questionnaire for Children (HPSQ-C): development, reliability, and validity. American Journal of Occupational Therapy. [Questionario scaricabile](https://chap.haifa.ac.il/wp-content/uploads/2024/12/HPSQ-C.English_2024.pdf).
- Cornoldi C., Ferrara R., Re A.M. (2022). BVSCO-3. Giunti Psychometrics. Citata solo per le categorie di errore ortografico, non usata come test.
- Rosenberg M. (1965). Society and the adolescent self-image (Rosenberg Self-Esteem Scale).
- Ryan R.M., Deci E.L. (2000). Self-Determination Theory; Intrinsic Motivation Inventory.
- Read J.C., MacFarlane S. (2006). Using the Fun Toolkit and other survey methods to gather opinions in child computer interaction.
- Brooke J. (1996). SUS: a quick and dirty usability scale.
- Hart S.G., Staveland L.E. (1988). Development of NASA-TLX.

**Metodi**

- Kratochwill T.R. et al. (2010). Single-case designs technical documentation.
- Parker R.I. et al. (2011). Combining nonoverlap and trend for single-case research: Tau-U. Behavior Therapy.
- Salmoni A.W., Schmidt R.A., Walter C.B. (1984). Knowledge of results and motor learning: a review and critical reappraisal. Psychological Bulletin.
- Braun V., Clarke V. (2006). Using thematic analysis in psychology.

**Normativa**

- [Legge 8 ottobre 2010, n. 170](https://www.normattiva.it/eli/id/2010/10/18/010G0192/CONSOLIDATED/).
- Istituto Superiore di Sanità (2022). Linea guida sulla gestione dei disturbi specifici dell'apprendimento.
