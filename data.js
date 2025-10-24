// --- FILE DATI PWA VADEMECUM ---
//
// Per MODIFICARE o AGGIUNGERE un verbale (fax-simile) o un'info:
// 1. MODIFICARE: Trova la chiave (es. 'template-cnr') e modifica il testo HTML tra i backtick (`).
// 2. AGGIUNGERE:
//    a) Aggiungi una nuova coppia chiave-valore qui (es. 'template-mio-verbale': `...testo...`).
//    b) In index.html, aggiungi il pulsante per richiamarlo: <button onclick="showModal('template-mio-verbale')">...</button>
//
const modalInfos = {
    // --- INFORMAZIONI AMPLIATE ---
    'info-codice-rosso': `
        <h4 class='font-semibold text-lg mb-2'>Procedura d'Urgenza "Codice Rosso" (L. 69/2019)</h4>
        <p><strong>Riferimento Normativo:</strong> Art. 347 c.p.p. come modificato dalla L. 69/2019.</p>
        <p><strong>Azione Obbligatoria:</strong> Per i reati di maltrattamenti (572), violenza sessuale (609-bis ss), atti persecutori (612-bis), ecc., la P.G. ha l'obbligo di comunicare <strong>IMMEDIATAMENTE</strong>, anche in forma orale, la notizia di reato al PM di turno.</p>
        <p><strong>Competenza:</strong>
        <ul class='list-disc list-inside mt-2'>
            <!-- Suggerimento 1: Rimozione Competenza Hardcoded -->
            <li>Se l'autore è minorenne -> PM Minorile ([COMPETENTE PER TERRITORIO]).</li>
            <li>Se l'autore è maggiorenne -> PM Ordinario ([COMPETENTE PER TERRITORIO]).</li>
        </ul>
        </p>
        <p class='mt-2'><strong>Priorità:</strong> Questa comunicazione è prioritaria su ogni altro adempimento. L'operatore deve agire su direttiva del PM (es. per assunzione SIT urgenti della vittima, allontanamento d'urgenza dell'autore, ecc.).</p>
    `,
    // Suggerimento 3: Dettaglio Competenza PM Codice Rosso
    'info-codice-rosso-pm': `
        <h4 class='font-semibold text-lg mb-2'>Quale PM contattare per il "Codice Rosso"?</h4>
        <p>La competenza dipende dall'autore del reato (se noto o presunto):</p>
        <ul class='list-disc list-inside mt-2 space-y-1'>
            <li><strong>Autore MINORENNE:</strong> Contattare il PM di turno presso la <strong>Procura della Repubblica c/o Tribunale per i Minorenni</strong> [COMPETENTE PER TERRITORIO].</li>
            <li><strong>Autore MAGGIORENNE:</strong> Contattare il PM di turno presso la <strong>Procura della Repubblica Ordinaria</strong> [COMPETENTE PER TERRITORIO].</li>
        </ul>
        <p class='mt-2'>Nel dubbio, o se l'autore è ignoto ma la vittima è minorenne, contattare la Procura Minorile per coordinamento.</p>
    `,
    // --- NUOVA INFO AGGIUNTA ---
    'info-decreto-caivano': `
        <h4 class='font-semibold text-lg mb-2'>Approfondimento "Decreto Caivano" (D.L. 123/2023)</h4>
        <p>Il D.L. 123/2023 (conv. L. 159/2023) ha inasprito il trattamento sanzionatorio per i minori e ampliato i casi di applicazione delle misure precautelari.</p>
        <p><strong>Impatto su Arresto (Art. 16) e Accompagnamento (Art. 18-bis):</strong></p>
        <p>Questi reati (tra gli altri) ora consentono l'applicazione delle misure anche se non si raggiungono i limiti di pena standard:</p>
        <ul class='list-disc list-inside mt-2'>
            <li><strong>Spaccio lieve</strong> (Art. 73 c.5 DPR 309/90): Ora consente l'Arresto (Art. 16) e l'Accompagnamento (Art. 18-bis).</li>
            <li><strong>Violenza/Resistenza a P.U.</strong> (Art. 336, 337 c.p.): Ora consentono l'Arresto (Art. 16) e l'Accompagnamento (Art. 18-bis).</li>
            <li><strong>Porto d'armi/oggetti atti a offendere</strong> (Art. 4 L. 110/75): Ora consente l'Accompagnamento (Art. 18-bis).</li>
            <li><strong>Furto aggravato</strong> (Art. 625 c.p.): Ora consente l'Accompagnamento (Art. 18-bis).</li>
        </ul>
        <p class='mt-2'>La P.G. deve sempre valutare la discrezionalità della misura (gravità, personalità, età).</p>
    `,
    'info-non-imputabile': `
        <h4 class='font-semibold text-lg mb-2'>Non Imputabilità (Art. 97 c.p.)</h4>
        <p><strong>Riferimento Normativo:</strong> Art. 97 c.p. e Art. 26 D.P.R. 448/88.</p>
        <p><strong>Cosa significa:</strong> Chi, nel momento in cui ha commesso il fatto, non aveva compiuto i 14 anni, non è imputabile. È una presunzione assoluta, non ammette prova contraria.</p>
        <p><strong>Conseguenze Operative:</strong>
        <ul class='list-disc list-inside mt-2'>
            <li>NON si avvia un procedimento penale.</li>
            <li>NON si redige una CNR.</li>
            <li>NON si possono applicare misure precautelari (Arresto, Fermo, Accompagnamento).</li>
        </ul>
        </p>
        <p class='mt-2'><strong>Azione della P.G.:</strong> L'intervento è finalizzato alla <strong>tutela del minore</strong>. Il fatto-reato è visto come un <strong>indicatore di pregiudizio</strong>. La P.G. deve documentare l'accaduto e attivare l'Autorità Giudiziaria Minorile (Procura Minorenni) per l'apertura di un procedimento <strong>civile</strong> (es. limitazione responsabilità genitoriale, art. 330-333 c.c.) o <strong>amministrativo</strong> (misure rieducative, art. 25 R.D.L. 1404/1934).</p>
    `,
    'info-affidamento-infra14': `
        <h4 class='font-semibold text-lg mb-2'>Affidamento e Luogo Sicuro (Art. 403 c.c.)</h4>
        <p><strong>Riferimento Normativo:</strong> Art. 403 c.c. (Intervento della pubblica autorità a favore dei minori).</p>
        <p><strong>Procedura Standard:</strong> La regola è l'immediato affidamento ai genitori o agli esercenti la responsabilità genitoriale, previa loro identificazione e ammonizione sull'obbligo di vigilanza.</p>
        <p><strong>Procedura d'Emergenza (Art. 403 c.c.):</strong> Se il minore è "moralmente o materialmente abbandonato" o si trova in situazioni di grave pregiudizio (es. genitori irreperibili, palesemente inidonei come in stato di ebbrezza, violenti, o coinvolti essi stessi nell'illecito), la P.G. (quale "pubblica autorità") <strong>ha l'obbligo</strong> di collocarlo in un "luogo sicuro" (es. struttura di accoglienza, comunità, NON il CPA che è penale).</p>
        <p class='mt-2'><strong>Obblighi di Comunicazione (in caso di Art. 403):</strong>
        <ul class='list-disc list-inside mt-2'>
            <!-- Suggerimento 1: Rimozione Competenza Hardcoded -->
            <li>Informare <strong>immediatamente</strong> il PM Minorile (Procura Minorenni [COMPETENTE PER TERRITORIO]).</li>
            <li>Informare contestualmente i Servizi Sociali territoriali.</li>
        </ul>
        </p>
    `,
    'info-segnalazione-pregiudizio': `
        <h4 class='font-semibold text-lg mb-2'>Segnalazione di Pregiudizio</h4>
        <p><strong>Finalità:</strong> Non è un atto di accusa penale, ma un atto di <strong>impulso per la tutela civile/amministrativa</strong> del minore.</p>
        <p><strong>Contenuto Essenziale:</strong>
        <ul class='list-disc list-inside mt-2'>
            <li>Dati anagrafici completi del minore e del nucleo familiare.</li>
            <li>Descrizione dettagliata del fatto-reato, non in termini di qualificazione giuridica, ma come <strong>"indicatore di disagio"</strong> o di carenze educative.</li>
            <li>Descrizione del contesto familiare e sociale (es. condizioni abitazione, atteggiamento genitori, eventuale stato di abbandono).</li>
            <li>Indicazione degli interventi immediati posti in essere (es. affidamento ai genitori, collocamento ex art. 403 c.c., attivazione Servizi Sociali).</li>
        </ul>
        </p>
        <!-- Suggerimento 1: Rimozione Competenza Hardcoded -->
        <p class='mt-2'><strong>Autorità Competente:</strong> Procura della Repubblica presso il Tribunale per i Minorenni [COMPETENTE PER TERRITORIO].</p>
    `,
    'info-identificazione-cautele': `
        <h4 class='font-semibold text-lg mb-2'>Identificazione con Cautele</h4>
        <p><strong>Riferimento Normativo:</strong> Art. 349 c.p.p. e Art. 20 D.Lgs. 272/89 (Disp. Att. D.P.R. 448/88).</p>
        <p><strong>Procedura:</strong> Si applicano le normali procedure di identificazione. Se il minore rifiuta di fornire le generalità (reato ex Art. 651 c.p. se 14-17enne) o dà informazioni false, o se servono per la certa identificazione, si può procedere all'accompagnamento coattivo in ufficio (vedi info successiva).</p>
        <p class='mt-2'>Tutte le operazioni devono rispettare l'Art. 20 D.Lgs. 272/89: proteggere il minore dalla curiosità pubblica e ridurre al minimo il disagio psicologico.</p>
    `,
    'info-accompagnamento-ident': `
        <h4 class='font-semibold text-lg mb-2'>Accompagnamento per Identificazione (Art. 349 c.p.p.)</h4>
        <p><strong>Riferimento Normativo:</strong> Art. 349 c.p.p. e Art. 11 D.Lgs. 121/2018.</p>
        <p><strong>Differenza:</strong> Questo NON è l'accompagnamento ex Art. 18-bis (che presuppone flagranza di reato). Questo è un atto coattivo finalizzato alla <strong>certa identificazione</strong>.</p>
        <p><strong>Procedura:</strong> Se il minore (14-17 anni) rifiuta di farsi identificare o è necessario per l'identificazione, la P.G. può accompagnarlo in ufficio.</p>
        <p><strong>Obblighi di Avviso Immediati:</strong>
        <ul class='list-disc list-inside mt-2'>
            <!-- Suggerimento 1: Rimozione Competenza Hardcoded -->
            <li><strong>PM Minorile ([COMPETENTE PER TERRITORIO])</strong>.</li>
            <li><strong>Esercente resp. genitoriale</strong> (salvo che il PM lo vieti).</li>
            <li><strong>Difensore</strong> (d'ufficio dagli elenchi speciali), che ha diritto di assistere.</li>
        </ul>
        </p>
        <p class='mt-2'><strong>Durata:</strong> Il trattenimento dura il tempo necessario, ma <strong>non oltre 12 ore</strong> (o 24 ore previa autorizzazione scritta del PM).</p>
    `,
    'info-fotosegnalamento': `
        <h4 class='font-semibold text-lg mb-2'>Fotosegnalamento (14-17 anni)</h4>
        <p><strong>Riferimento Normativo:</strong> Art. 349 c.p.p., Art. 7-bis D.L. 144/2005.</p>
        <p><strong>Quando:</strong> È possibile procedere ai rilievi fotodattiloscopici e antropometrici nei confronti di un minore 14-17enne indagato, specialmente se necessario per l'identificazione certa o se si procede per reati di particolare allarme sociale (es. 'Decreto Caivano').</p>
        <p><strong>Cautele (Art. 20 D.Lgs. 272/89):</strong> L'atto deve essere compiuto con il massimo rispetto della dignità e riservatezza del minore, in locali idonei e separati, senza esposizione al pubblico.</p>
        <p><strong>Obblighi:</strong> L'atto si compie alla presenza del difensore (se nominato e presente) e previa comunicazione al PM.</p>
    `,
     'info-foto-infra14': `
        <h4 class='font-semibold text-lg mb-2'>Fotosegnalamento (< 14 anni)</h4>
        <p><strong>Estrema Cautela:</strong> Il minore non è imputabile, quindi i rilievi non possono avere finalità di "precedente penale" (AFIS).</p>
        <p><strong>Quando:</strong> È ammesso solo se è l'<strong>unico modo per ottenere l'identificazione certa</strong> del minore (es. MSNA senza documenti e non collaborante) e ai soli fini di accertarne l'identità per ricondurlo ai genitori o collocarlo in struttura.</p>
        <p><strong>Procedura:</strong> Deve essere data <strong>immediata notizia al PM Minorile ([COMPETENTE PER TERRITORIO])</strong>, che ne valuta la necessità e autorizza. L'atto va compiuto con le massime cautele possibili (Art. 20 D.Lgs. 272/89).</p>
    `,
    'info-assistenza-affettiva': `
        <h4 class='font-semibold text-lg mb-2'>Assistenza Affettiva (Art. 12 D.P.R. 448/88)</h4>
        <p><strong>Obbligo della P.G.:</strong> Avvisare <strong>immediatamente</strong> l'esercente la responsabilità genitoriale (o l'affidatario) dell'atto che si sta compiendo.</p>
        <p><strong>Diritto del Minore:</strong> Il minore ha diritto all'assistenza dei genitori (o di altra persona idonea da lui indicata) in ogni stato e grado del procedimento, inclusi gli atti di P.G. (come l'identificazione o l'assunzione di SIT).</p>
        <p><strong>Deroghe:</strong> La presenza può essere esclusa solo dal PM per "inderogabili esigenze processuali" (es. rischio inquinamento prove) o "nell'interesse del minorenne" (es. genitore è P.O. o coinvolto).</p>
    `,
    'info-difensore-specializzato': `
        <h4 class='font-semibold text-lg mb-2'>Difesa Specializzata (Art. 11 D.P.R. 448/88)</h4>
        <p><strong>Obbligo della P.G.:</strong> La P.G. deve invitare il minore a nominare un difensore di fiducia. In mancanza, la nomina d'ufficio è <strong>obbligatoria</strong>.</p>
        <p><strong>Specificità:</strong> Il difensore d'ufficio deve essere nominato attingendo dagli <strong>elenchi specifici</strong> dei difensori con preparazione nel diritto minorile, tenuti dai Consigli dell'Ordine (non tramite i call center ordinari). L'operatore deve contattare il nominativo fornito dalla Procura Minorile o dal Consiglio dell'Ordine locale.</p>
    `,
    'info-discrezionalita-misure': `
        <h4 class='font-semibold text-lg mb-2'>Facoltatività Misure Precautelari</h4>
        <p><strong>Principio Cardine:</strong> Arresto (Art. 16), Fermo (Art. 17) e Accompagnamento (Art. 18-bis) sono <strong>SEMPRE FACOLTATIVI</strong>, mai obbligatori.</p>
        <p><strong>Valutazione Discrezionale (Art. 16, c. 3):</strong> La P.G. deve decidere se applicare la misura basandosi su una valutazione concreta di:</p>
        <ul class='list-disc list-inside mt-2'>
            <li><strong>Gravità del fatto:</strong> Non il reato in astratto, ma la specifica modalità della condotta.</li>
            <li><strong>Età del minore:</strong> Un fatto può essere valutato diversamente se compiuto da un 14enne o da un 17enne.</li>
            <li><strong>Personalità del minore:</strong> Per quanto accertabile nell'immediatezza (contesto sociale, occasionalità del fatto, precedenti).</li>
        </ul>
        </p>
        <p class='mt-2'><strong>Obbligo di Motivazione:</strong> La scelta di procedere (o non procedere) alla misura, specialmente se afflittiva come l'arresto, deve essere esplicitata nel verbale.</p>
    `,
    'info-fermo': `
        <h4 class='font-semibold text-lg mb-2'>Fermo di Indiziato (Art. 17 D.P.R. 448/88)</h4>
        <p><strong>Presupposti (Cumulativi):</strong>
        <ul class='list-disc list-inside mt-2'>
            <li><strong>Gravi indizi</strong> di delitto.</li>
            <li><strong>Pericolo di fuga</strong> fondato.</li>
            <li><strong>Limiti di Pena:</strong> Delitto per cui può essere disposta la custodia cautelare (pena max >= 6 anni) E che prevede una pena minima non inferiore a 2 anni.</li>
        </ul>
        </p>
        <p><strong>Procedura:</strong> È una misura facoltativa. Si applicano gli stessi obblighi di avviso immediato dell'arresto (PM, Genitore, Difensore, USSM).</p>
    `,
    'info-perquisizione': `
        <h4 class='font-semibold text-lg mb-2'>Perquisizione d'Iniziativa (Art. 41 TULPS, Art. 352 c.p.p.)</h4>
        <p><strong>Quando:</strong> In caso di flagranza (o quasi-flagranza) di reato o evasione, la P.G. può procedere a perquisizione personale o locale.</p>
        <p><strong>Garanzie Obbligatorie (Art. 114 Disp. Att. c.p.p.):</strong>
        <ul class='list-disc list-inside mt-2'>
            <li>Informare l'indagato (e il titolare del luogo) della facoltà di farsi assistere da un difensore di fiducia <strong>immediatamente reperibile</strong>.</li>
            <li>Informare l'esercente resp. genitoriale (Art. 12) della facoltà di assistere.</li>
        </ul>
        </p>
        <p>L'atto si compie ugualmente se il difensore/genitore non è reperibile o non compare, menzionandolo nel verbale.</p>
    `,
    'info-sequestro': `
        <h4 class='font-semibold text-lg mb-2'>Sequestro (Art. 354 c.p.p.)</h4>
        <p><strong>Quando:</strong> La P.G. deve assicurare le cose e le tracce pertinenti al reato (corpo del reato). Se vi è pericolo che si alterino o disperdano, procede a sequestro.</p>
        <p><strong>Garanzie:</strong> Si applicano le stesse garanzie della perquisizione (avviso facoltà assistenza difensore e genitore). L'atto deve essere convalidato dal PM.</p>
    `,
    'info-sit-indagato': `
        <h4 class='font-semibold text-lg mb-2'>Assunzione Sommarie Informazioni (SIT) Indagato (Art. 350 c.p.p.)</h4>
        <p><strong>Riferimenti:</strong> Art. 350 c.p.p. e Art. 12 D.P.R. 448/88.</p>
        <p><strong>Garanzie Obbligatorie Inderogabili:</strong> Non si può procedere all'assunzione di SIT da un minore indagato senza la presenza necessaria:</p>
        <ul class='list-disc list-inside mt-2'>
            <li>Del <strong>Difensore</strong> (di fiducia o d'ufficio).</li>
            <li>Dell'<strong>Esercente la Responsabilità Genitoriale</strong> (salvo esclusione del PM ex Art. 12 c.2).</li>
        </ul>
        </p>
        <p>L'atto deve essere preceduto dagli avvisi ex Art. 64 c.p.p. (facoltà di non rispondere, ecc.).</p>
    `,
    'info-spontanee': `
        <h4 class='font-semibold text-lg mb-2'>Spontanee Dichiarazioni (Art. 350 c.7 c.p.p.)</h4>
        <p><strong>Definizione:</strong> Dichiarazioni rese dal minore indagato di propria iniziativa, senza che gli siano state poste domande.</p>
        <p><strong>Procedura:</strong> La P.G. non deve interrompere il minore. Deve redigere un verbale che documenti fedelmente le dichiarazioni.</p>
        <p><strong>Garanzie:</strong> È opportuno (anche se non obbligatorio come per le SIT) assicurare la presenza del difensore e del genitore, se presenti o immediatamente reperibili.</p>
        <p><strong>Utilizzabilità:</strong> Queste dichiarazioni <strong>non sono utilizzabili in dibattimento</strong>, ma solo nella fase delle indagini preliminari (es. per orientare le investigazioni).</p>
    `,
    'info-consegna-accompagnamento': `
        <h4 class='font-semibold text-lg mb-2'>Consegna (Art. 18-bis)</h4>
        <p><strong>Finalità:</strong> L'accompagnamento è un'alternativa all'arresto volta a un immediato "controllo" e riaffido del minore al suo contesto familiare.</p>
        <p><strong>Procedura:</strong> La P.G. invita i genitori/affidatari a presentarsi in ufficio (il trattenimento del minore non può superare le 12 ore). Al momento della consegna, si redige apposito verbale in cui i genitori/affidatari vengono formalmente avvertiti dell'obbligo di:</p>
        <ul class='list-disc list-inside mt-2'>
            <li>Tenere il minore a disposizione del PM.</li>
            <li>Vigilare sul suo comportamento.</li>
        </ul>
        </p>
        <p class='mt-2'><strong>Caso di Inidoneità:</strong> Se i genitori non si presentano, non sono reperibili o appaiono manifestamente inidonei a vigilare, la P.G. avvisa immediatamente il PM Minorile, il quale dispone il collocamento in CPA o comunità.</p>
    `,
    'info-tempistiche-cnr': `
        <h4 class='font-semibold text-lg mb-2'>Tempistiche CNR (Art. 347 c.p.p.)</h4>
        <!-- Suggerimento 1: Rimozione Competenza Hardcoded -->
        <p>La CNR va trasmessa alla Procura Minorile ([COMPETENTE PER TERRITORIO]):</p>
        <ul class='list-disc list-inside mt-2'>
            <li><strong>Immediatamente (anche orale):</strong> Se è stato eseguito Arresto o Fermo, o per reati di particolare gravità (es. Delitti "Codice Rosso", per i quali la comunicazione telefonica al PM è obbligatoria e immediata).</li>
            <li><strong>Entro 48 ore:</strong> Se sono stati compiuti atti per cui è prevista l'assistenza del difensore (es. perquisizione, sequestro, identificazione di indagato).</li>
            <li><strong>Senza ritardo:</strong> In tutti gli altri casi.</li>
        </ul>
    `,
    'info-eta-incerta-msna': `
        <h4 class='font-semibold text-lg mb-2'>Accertamento Età MSNA</h4>
        <p><strong>Riferimento Normativo:</strong> Art. 5, L. 47/2017 (Legge Zampa).</p>
        <p><strong>Procedura:</strong> L'identificazione avviene con l'ausilio di mediatori culturali. Se permangono dubbi sull'età (non fugati da documenti), si informa la Procura Minorile. Sarà il PM a disporre, se necessario, un <strong>accertamento socio-sanitario multidisciplinare</strong> (non solo esame auxologico/carpale, ma anche colloquio sociale e valutazione psicologica), svolto con modalità non invasive e rispettose della dignità.</p>
        <p>Fino a prova contraria (esito accertamento), il soggetto si presume minorenne (*favor minoris*).</p>
    `,
    'info-vittima-direttive-pm': `
        <h4 class='font-semibold text-lg mb-2'>Audizione Protetta (Art. 362 c.p.p.)</h4>
        <p><strong>Divieto di Iniziativa P.G.:</strong> La P.G. NON deve assumere Sommarie Informazioni Testimoniali (SIT) da un minore vittima di reato (specie se grave o vulnerabile) di propria iniziativa. Un'audizione non corretta può inquinare la prova e causare vittimizzazione secondaria.</p>
        <p><strong>Azione Corretta:</strong>
        <ul class='list-disc list-inside mt-2'>
            <li>Messa in sicurezza e accoglienza del minore.</li>
            <li>Contatto telefonico immediato con il PM di turno (Ordinario o Minorile, a seconda della competenza sull'autore).</li>
            <li>Attendere direttive.</li>
        </ul>
        </p>
        <p class='mt-2'><strong>Modalità di Audizione:</strong> Sarà il PM a disporre l'audizione, di norma con la modalità <strong>protetta</strong> (spesso in Incidente Probatorio, Art. 392 c.p.p.) che prevede l'ausilio di un esperto in psicologia o psichiatria infantile, l'uso di locali idonei e la video-registrazione (Art. 362 c.p.p. comma 1-ter).</p>
    `,
    'info-msna-doppia-segnalazione': `
        <h4 class='font-semibold text-lg mb-2'>Doppia Segnalazione MSNA</h4>
        <!-- Suggerimento 1: Rimozione Competenza Hardcoded -->
        <p><strong>Doppia Vulnerabilità:</strong> Il MSNA è un minore "straniero" e "privo di riferimenti familiari". La P.G. deve attivare simultaneamente due canali presso la Procura Minorile ([COMPETENTE PER TERRITORIO]):</p>
        <p><strong>1. Profilo Penale (se >14 anni e indagato):</strong>
        <ul class='list-disc list-inside mt-2'>
            <li>Trasmissione della CNR e degli atti (Verbale Identificazione, eventuale Arresto, ecc.) come per qualsiasi minore italiano.</li>
        </ul>
        </p>
        <p><strong>2. Profilo Civile/Tutela (Sempre):</strong>
        <ul class='list-disc list-inside mt-2'>
            <li>Trasmissione di una specifica <strong>Segnalazione per l'apertura della tutela</strong> (ai sensi della L. 47/2017). Questo atto è fondamentale per avviare la procedura di nomina di un Tutore Legale che rappresenti il minore in ogni procedimento, sia civile che penale.</li>
        </ul>
        </p>
    `,

    // --- TEMPLATES (FAX-SIMILE) ---

    'template-segnalazione-pregiudizio': `
        <h4 class='font-semibold text-lg mb-2'>Fax-Simile: Segnalazione di Pregiudizio (Art. 403 c.c. / R.D.L. 1404/1934)</h4>
            <pre>
[INTESTAZIONE UFFICIO/COMANDO]

ALLA PROCURA DELLA REPUBBLICA
PRESSO IL TRIBUNALE PER I MINORENNI
DI [COMPETENTE PER TERRITORIO]

OGGETTO: Segnalazione di situazione di pregiudizio ex art. 25 R.D.L. 1404/1934 (e/o art. 403 c.c.) a carico del minore:
- [COGNOME E NOME MINORE], nato a [LUOGO] il [DATA], residente a [INDIRIZZO], C.F. [CF]

Il sottoscritto Uff./Ag. di P.G. [NOME, GRADO, COMANDO] espone quanto segue:

In data odierna, alle ore [ORE], in [LUOGO INTERVENTO], questo Ufficio è intervenuto a seguito di [MOTIVO INTERVENTO, ES. CHIAMATA AL 112 PER FURTO].
Sul posto si accertava che autore del fatto era il minore in oggetto, il quale [DESCRIZIONE CONDOTTA MINORE].
Il minore, di anni [ETA] (nato il [DATA]), è pertanto non imputabile ai sensi dell'art. 97 c.p.

CONTESTO RILEVATO:
[Descrivere il contesto: Es. era solo, in stato di abbandono, condizioni igieniche precarie, reazione dei genitori, ecc.]
Il minore è stato identificato a mezzo [DOCUMENTO O DICHIARAZIONI GENITORI].

INTERVENTI IMMEDIATI:
Il minore veniva [SCEGLIERE OPZIONE]:
A) affidato ai genitori, Sigg.ri [NOMI GENITORI], identificati e formalmente resi edotti dell'obbligo di vigilanza.
B) collocato presso la struttura "[NOME STRUTTURA]" ai sensi dell'art. 403 c.c. in quanto i genitori risultavano [MOTIVO: irreperibili / palesemente inidonei perché [DESCRIVERE]].

Sono stati informati i Servizi Sociali di [COMUNE] per gli adempimenti di competenza.

Per quanto sopra, si segnala la situazione di pregiudizio del minore alla S.V. Ill.ma per le valutazioni di competenza ai fini dell'apertura di un procedimento civile/amministrativo a sua tutela.

Si allega:
1. Verbale di identificazione minore e genitori
2. Annotazione di servizio sull'intervento

[LUOGO], [DATA]
L'Ufficiale/Agente di P.G.
([FIRMA])
        </pre>
    `,

    'template-verbale-identificazione': `
        <h4 class='font-semibold text-lg mb-2'>Fax-Simile: Verbale di Identificazione, Elezione Domicilio e Nomina Difensore</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI IDENTIFICAZIONE DI PERSONA INDAGATA, ELEZIONE DI DOMICILIO E NOMINA DEL DIFENSORE
(Art. 349 c.p.p., Art. 12 D.P.R. 448/88)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO UFFICIO].
Noi sottoscritto Uff./Ag. di P.G. [NOMI, GRADO, COMANDO] diamo atto che dinanzi a noi è presente:

[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA], C.F. [CF], di anni [ETA],
residente a [INDIRIZZO], tel. [TELEFONO],
il quale risulta indagato per il reato p. e p. dall'art. [ARTICOLO REATO] perché [BREVE DESCRIZIONE FATTO].

Assistenza Affettiva (Art. 12 D.P.R. 448/88):
Si dà atto che è presente l'esercente la responsabilità genitoriale, Sig./Sig.ra [NOME GENITORE], nato/a a [LUOGO] il [DATA], tel. [TELEFONO], immediatamente avvisato/a.

Identificazione (Art. 349 c.p.p.):
Il minore, invitato a dichiarare le proprie generalità, conferma i dati sopra riportati. L'identificazione è avvenuta tramite [ES. CARTA IDENTITÀ / PASSAPORTO / DICHIARAZIONI RESE].
Si dà atto che, essendo privo di documenti, è stato sottoposto ai rilievi fotodattiloscopici (come da verbale separato).

Elezione di Domicilio (Art. 161 c.p.p.):
L'indagato viene avvisato che ha l'obbligo di comunicare ogni mutamento del domicilio dichiarato o eletto e che, in mancanza, le notificazioni verranno eseguite mediante consegna al difensore.
A tale proposito dichiara: "Eleggo domicilio presso l'abitazione di residenza" [O ALTRO].

Nomina Difensore (Art. 96 c.p.p.):
L'indagato viene informato del diritto alla difesa tecnica e invitato a nominare un difensore di fiducia.
A tale proposito dichiara: "Nomino mio difensore di fiducia l'Avv. [NOME AVVOCATO] del Foro di [FORO]"
[OPPURE]
"Non sono in grado di nominare un difensore di fiducia".
Si provvede pertanto alla nomina di un difensore d'ufficio, contattando [INDICARE CANALE, ES. UFFICI PROCURA MINORILE / ELENCHI DEDICATI], nella persona dell'Avv. [NOME DIFENSORE UFFICIO], iscritto nell'elenco dei difensori specializzati, al quale verrà data immediata comunicazione.

Diritti (D.Lgs. 121/2018):
Si dà atto che al minore viene consegnata comunicazione scritta e in lingua comprensibile dei suoi diritti.

Fatto, letto, confermato e sottoscritto.
L'indagato          L'esercente Resp. Gen.
[FIRMA]             [FIRMA]

I Verbali
[FIRME]
        </pre>
    `,

    'template-verbale-arresto': `
        <h4 class='font-semibold text-lg mb-2'>Fax-Simile: Verbale di Arresto in Flagranza di Minorenne</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI ARRESTO IN FLAGRANZA DI MINORENNE
(Art. 16 D.P.R. 448/88)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO ARRESTO].
Noi sottoscritti Uff./Ag. di P.G. [NOMI, GRADO, COMANDO] diamo atto di aver proceduto all'arresto in flagranza di reato del minore:

[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA], C.F. [CF], di anni [ETA],
residente a [INDIRIZZO].

DESCRIZIONE DEL FATTO E FLAGRANZA:
Alle ore [ORE], in [LUOGO], il minore veniva sorpreso nella quasi-flagranza del reato p. e p. dall'art. [ARTICOLO REATO] (pena max >= 6 anni / reato 'Caivano' specifico) perché [DESCRIZIONE DETTAGLIATA FATTO, ES. veniva visto cedere involucro in cambio di denaro / veniva bloccato dopo aver infranto finestrino auto e asportato borsa].
L'immediata perquisizione personale dava esito [POSITIVO/NEGATIVO], rinvenendo [DESCRIZIONE REPERTI E SEQUESTRO].

MOTIVAZIONE DELLA MISURA (Valutazione Discrezionale Art. 16 c.3):
Si procede all'arresto, sebbene misura facoltativa, in considerazione della:
1. Gravità del fatto: [ES. modalità particolarmente violente, uso di armi, ingente quantitativo sostanza].
2. Età e Personalità: [ES. minore quasi 18enne, già noto per fatti analoghi, atteggiamento ostile e non collaborativo, assenza di riferimenti familiari stabili].
Si ritiene pertanto la misura proporzionata e necessaria per [ES. interrompere l'attività criminosa / evitare pericolo di fuga].

ADEMPIMENTI E AVVISI:
L'arrestato veniva condotto presso questi Uffici e trattenuto in locali separati da maggiorenni.
Dell'avvenuto arresto è stato dato immediato avviso (telefonico, ore [ORE]):
<!-- Suggerimento 1: Rimozione Competenza Hardcoded -->
1. Al PM di turno c/o Procura Minorenni [COMPETENTE], Dott. [NOME PM], che disponeva [ES. la traduzione presso il CPA di...].
2. Agli esercenti resp. genitoriale, Sig.ri [NOMI], ore [ORE].
3. Al Difensore [DI FIDUCIA/D'UFFICIO], Avv. [NOME], ore [ORE].
4. Ai Servizi Minorili (USSM) di [CITTA'], ore [ORE].

Si redige il presente verbale che, previa lettura e conferma, viene sottoscritto.
L'arrestato [RIFIUTA / SOTTOSCRIVE]
I Verbali
[FIRME]
        </pre>
    `,

    'template-fermo': `
        <h4 class='font-semibold text-lg mb-2'>Fax-Simile: Verbale di Fermo di Indiziato di Delitto (Minorenne)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI FERMO DI MINORENNE INDIZIATO DI DELITTO
(Art. 17 D.P.R. 448/88)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO FERMO].
Noi sottoscritti Uff./Ag. di P.G. [NOMI, GRADO, COMANDO] diamo atto di aver proceduto al fermo del minore:

[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA], C.F. [CF], di anni [ETA],
residente a [INDIRIZZO].

PRESUPPOSTI DEL FERMO:
A carico del predetto minore sono emersi gravi indizi di colpevolezza in ordine al reato p. e p. dall'art. [ARTICOLO REATO] (pena max >= 6 anni E min >= 2 anni) perché [DESCRIZIONE GRAVI INDIZI, ES. testimonianze, immagini video, ecc.].

Sussiste inoltre un fondato pericolo di fuga, desunto da: [DESCRIZIONE ELEMENTI, ES. mancanza fissa dimora, biglietti pronti per l'estero, dichiarazioni di volersi allontanare].

MOTIVAZIONE DELLA MISURA (Valutazione Discrezionale Art. 16 c.3):
Si procede al fermo, sebbene misura facoltativa, in considerazione della gravità del fatto, dell'età e della personalità del minore, nonché del concreto ed attuale pericolo di fuga.

ADEMPIMENTI E AVVISI:
Il fermato veniva condotto presso questi Uffici e trattenuto in locali separati da maggiorenni.
Dell'avvenuto fermo è stato dato immediato avviso (telefonico, ore [ORE]):
<!-- Suggerimento 1: Rimozione Competenza Hardcoded -->
1. Al PM di turno c/o Procura Minorenni [COMPETENTE], Dott. [NOME PM], che disponeva [ES. la traduzione presso il CPA di...].
2. Agli esercenti resp. genitoriale, Sig.ri [NOMI], ore [ORE].
3. Al Difensore [DI FIDUCIA/D'UFFICIO], Avv. [NOME], ore [ORE].
4. Ai Servizi Minorili (USSM) di [CITTA'], ore [ORE].

Si redige il presente verbale che, previa lettura e conferma, viene sottoscritto.
Il fermato [RIFIUTA / SOTTOSCRIVE]
I Verbali
[FIRME]
        </pre>
    `,

    'template-verbale-accompagnamento': `
        <h4 class='font-semibold text-lg mb-2'>Fax-Simile: Verbale di Accompagnamento a seguito di Flagranza</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI ACCOMPAGNAMENTO A SEGUITO DI FLAGRANZA
(Art. 18-bis D.P.R. 448/88)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO FATTO].
Noi sottoscritti Uff./Ag. di P.G. [NOMI, GRADO, COMANDO] diamo atto che alle ore [ORE] il minore:

[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA], C.F. [CF], di anni [ETA],
residente a [INDIRIZZO].

è stato sorpreso in flagranza del reato p. e p. dall'art. [ARTICOLO REATO] (pena max >= 3 anni / reato 'Caivano' specifico) perché [BREVE DESCRIZIONE FATTO].

MOTIVAZIONE MISURA:
Valutati i presupposti dell'art. 18-bis e la gravità del fatto, si procedeva ad accompagnare il minore presso questi Uffici per l'identificazione e l'affidamento, trattenendolo per il tempo strettamente necessario (max 12 ore).

ADEMPIMENTI E AVVISI:
Dell'accompagnamento è stato dato immediato avviso (telefonico, ore [ORE]):
<!-- Suggerimento 1: Rimozione Competenza Hardcoded -->
1. Al PM di turno c/o Procura Minorenni [COMPETENTE], Dott. [NOME PM].
2. Agli esercenti resp. genitoriale, Sig.ri [NOMI], invitandoli a presentarsi per la consegna.
3. Al Difensore [DI FIDUCIA/D'UFFICIO], Avv. [NOME].

Il presente verbale è trasmesso al PM per la convalida.
Fatto, letto, confermato e sottoscritto.
Il minore           I Verbali
[FIRMA]             [FIRME]
        </pre>
    `,
    
    'template-verbale-consegna': `
        <h4 class='font-semibold text-lg mb-2'>Fax-Simile: Verbale di Consegna Minore (a seguito Accompagnamento)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI CONSEGNA DEL MINORE ALL'ESERCENTE LA RESPONSABILITÀ GENITORIALE
(Art. 18-bis c. 2 D.P.R. 448/88)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO UFFICIO].
Noi sottoscritti Uff./Ag. di P.G. [NOMI, GRADO, COMANDO] diamo atto che, a seguito del Verbale di Accompagnamento redatto in data odierna, il minore:

[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA]

viene in data odierna, alle ore [ORE], consegnato a:

[NOME GENITORE/AFFIDATARIO], nato a [LUOGO] il [DATA], residente a [INDIRIZZO], tel. [TELEFONO],
genitore/esercente la responsabilità genitoriale.

Il Sig./La Sig.ra [COGNOME GENITORE] viene formalmente avvertito/a, ai sensi dell'art. 18-bis c. 2 D.P.R. 448/88, dell'obbligo di:
<!-- Suggerimento 1: Rimozione Competenza Hardcoded -->
1. Tenere il minore a disposizione del Pubblico Ministero presso il Tribunale per i Minorenni [COMPETENTE].
2. Vigilare sul comportamento del minore.

Fatto, letto, confermato e sottoscritto.
L'Affidatario        I Verbali
[FIRMA]             [FIRME]
        </pre>
    `,

    'template-cnr': `
        <h4 class='font-semibold text-lg mb-2'>Fax-Simile: Comunicazione Notizia di Reato (Minorenne)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]
N. Prot. [NUMERO]
[LUOGO], [DATA]

ALLA PROCURA DELLA REPUBBLICA
PRESSO IL TRIBUNALE PER I MINORENNI
DI [COMPETENTE PER TERRITORIO]

OGGETTO: Comunicazione di Notizia di Reato
(Art. 347 c.p.p. / Art. 9 D.P.R. 448/88)

Indagato:
[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA], residente a [INDIRIZZO], C.F. [CF].
Genitori: [NOMI E RECAPITI GENITORI].
Difensore: Avv. [NOME DIFENSORE] (d'ufficio/fiducia).

Persona Offesa:
[COGNOME E NOME P.O.], nato a [LUOGO] il [DATA], residente a [INDIRIZZO], tel. [TELEFONO].

Reato:
Artt. [ARTICOLI] c.p. (Es. 624, 625 c.p. - Furto aggravato)

DESCRIZIONE SOMMARIA DEL FATTO:
In data [DATA], alle ore [ORE], in [LUOGO], il minore in oggetto [DESCRIZIONE FATTO].

FONTI DI PROVA E ATTIVITÀ SVOLTA:
[ES. Dichiarazioni P.O., visione immagini videosorveglianza, perquisizione, sequestro di...].

INFORMAZIONI SULLA PERSONALITÀ (Art. 9 D.P.R. 448/88):
[ES. Minore studente presso..., nucleo familiare stabile/con problematiche, precedenti di polizia, atteggiamento collaborativo/ostile].

Si trasmettono i seguenti atti:
1. Verbale di Arresto / Fermo / Accompagnamento (se effettuato)
2. Verbale di Identificazione, Elezione Domicilio e Nomina Difensore
3. Verbale di Fotosegnalamento (se effettuato)
4. Verbale di Perquisizione e Sequestro (se effettuati)
5. Verbale SIT / Spontanee Dichiarazioni (se effettuati)
6. Annotazione di servizio
7. [Altri atti]

L'Ufficiale di P.G.
([FIRMA])
        </pre>
    `,

    'template-msna-tutela': `
        <h4 class='font-semibold text-lg mb-2'>Fax-Simile: Segnalazione per Apertura Tutela (MSNA)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

ALLA PROCURA DELLA REPUBBLICA
PRESSO IL TRIBUNALE PER I MINORENNI
DI [COMPETENTE PER TERRITORIO]
(Ufficio Tutele / PM di turno Civile)

OGGETTO: Segnalazione per apertura tutela a favore di Minore Straniero Non Accompagnato (MSNA).
(Art. 343 c.c. / L. 47/2017)

Il sottoscritto Uff./Ag. di P.G. [NOME, GRADO, COMANDO] segnala alla S.V. Ill.ma che in data odierna, alle ore [ORE], in [LUOGO], è stato rintracciato il seguente minore straniero non accompagnato:

Minore:
Soggetto dichiarante [NOME DICHIARATO], nato presumibilmente il [DATA DICHIARATA], di nazionalità [NAZIONE DICHIARATA].
(Eventuale: Privo di documenti / In possesso di [DOCUMENTO]).

CIRCOSTANZE DEL RINTACCIO:
[ES. Rintracciato a seguito di controllo presso la stazione ferroviaria / Segnalato da un cittadino].
Il minore è stato assistito da mediatore culturale di lingua [LINGUA].

INTERVENTI IMMEDIATI:
Il minore è stato [ES. visitato da personale sanitario / rifocillato] e, non essendovi presupposti per misure penali, è stato collocato presso la struttura di prima accoglienza per minori "[NOME STRUTTURA]" in [INDIRIZZO STRUTTURA].

Si segnala quanto sopra per i provvedimenti di competenza relativi all'apertura della tutela e alla nomina di un tutore legale ai sensi della L. 47/2017.

(Eventuale, se anche indagato): Si fa presente che per il medesimo minore è stata redatta separata CNR per il reato di [REATO] (Proc. Pen. N. [NRG]).

[LUOGO], [DATA]
L'Ufficiale/Agente di P.G.
([FIRMA])
        </pre>
    `,

    'template-cnr-misto-minori': `
        <h4 class='font-semibold text-lg mb-2'>Fax-Simile: CNR (Gruppo Misto) - PROCURA MINORILE</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]
N. Prot. [NUMERO]
[LUOGO], [DATA]

ALLA PROCURA DELLA REPUBBLICA
PRESSO IL TRIBUNALE PER I MINORENNI
DI [COMPETENTE PER TERRITORIO]

OGGETTO: Comunicazione di Notizia di Reato (Art. 347 c.p.p.)
(Reato commesso in concorso con maggiorenni)

Indagato Minorenne:
[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA], residente a [INDIRIZZO], C.F. [CF].
Difensore: Avv. [NOME DIFENSORE] (d'ufficio/fiducia).

Indagati Maggiorenni (per conoscenza, stralciati):
1. [COGNOME NOME ADULTO 1]
2. [COGNOME NOME ADULTO 2]
(Per i quali si procede separatamente con CNR alla Procura [COMPETENTE])

Reato:
Artt. 110, [ARTICOLI] c.p. perché, in concorso tra loro, [DESCRIZIONE FATTO].

[...]

(Corpo della CNR come da template 'template-cnr')

[...]

L'Ufficiale di P.G.
([FIRMA])
        </pre>
    `,
    
    'template-cnr-misto-adulti': `
        <h4 class='font-semibold text-lg mb-2'>Fax-Simile: CNR (Gruppo Misto) - PROCURA ORDINARIA</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]
N. Prot. [NUMERO]
[LUOGO], [DATA]

ALLA PROCURA DELLA REPUBBLICA
PRESSO IL TRIBUNALE DI [COMPETENTE PER TERRITORIO]

OGGETTO: Comunicazione di Notizia di Reato (Art. 347 c.p.p.)
(Reato commesso in concorso con minorenne)

Indagati Maggiorenni:
1. [COGNOME NOME ADULTO 1], nato a [LUOGO] il [DATA], residente a [INDIRIZZO].
2. [COGNOME NOME ADULTO 2], nato a [LUOGO] il [DATA], residente a [INDIRIZZO].
Difensori: [INDICARE DIFENSORI ADULTI].

Indagato Minorenne (per conoscenza, stralciato):
1. [COGNOME NOME MINORE]
(Per il quale si procede separatamente con CNR alla Procura Minorenni [COMPETENTE])

Reato:
Artt. 110, [ARTICOLI] c.p. perché, in concorso tra loro, [DESCRIZIONE FATTO].

[...]

(Corpo della CNR standard per adulti)

[...]

L'Ufficiale di P.G.
([FIRMA])
        </pre>
    `,
    
    'template-fotosegnalamento': `
        <h4 class='font-semibold text-lg mb-2'>Fax-Simile: Verbale di Rilievi Fotodattiloscopici (Minore 14-17)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI RILIEVI FOTODATTILOSCOPICI
(Art. 349 c.p.p.)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO UFFICIO].
Noi sottoscritti Uff./Ag. di P.G. [NOMI, GRADO, COMANDO] diamo atto che si procede ai rilievi fotodattiloscopici e antropometrici nei confronti del minore indagato:

[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA], C.F. [CF], di anni [ETA],
residente a [INDIRIZZO].

MOTIVAZIONE:
Si procede ai rilievi in quanto [SCEGLIERE: il minore ha rifiutato di farsi identificare / ha fornito generalità palesemente false / vi sono sufficienti indizi per ritenere che le generalità fornite siano false / è necessario per l'identificazione certa / si procede per reato di particolare allarme sociale].

AVVISI:
Si dà atto che dell'operazione è stato dato avviso:
<!-- Suggerimento 1: Rimozione Competenza Hardcoded -->
1. Al PM di turno c/o Procura Minorenni [COMPETENTE], Dott. [NOME PM], alle ore [ORE].
2. Al Difensore, Avv. [NOME], alle ore [ORE], il quale [ES. presenzia / non presenzia].
3. All'esercente resp. genitoriale, Sig./Sig.ra [NOME], alle ore [ORE], il quale [ES. presenzia / non presenzia].

CAUTELE:
L'operazione si svolge nel rispetto dell'Art. 20 D.Lgs. 272/89, in locali idonei e separati, garantendo la riservatezza del minore.

Fatto, letto, confermato e sottoscritto.
L'indagato          L'esercente / Difensore
[FIRMA]             [FIRMA]

I Verbali
[FIRME]
        </pre>
    `,
    
    'template-fotosegnalamento-infra14': `
        <h4 class='font-semibold text-lg mb-2'>Fax-Simile: Verbale Rilievi Fotodattiloscopici (Minore < 14)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI RILIEVI FOTODATTILOSCOPICI
(Art. 349 c.p.p. - Fini Identificativi)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO UFFICIO].
Noi sottoscritti Uff./Ag. di P.G. [NOMI, GRADO, COMANDO] diamo atto che si procede ai rilievi fotodattiloscopici nei confronti del minore:

[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA], C.F. [CF], di anni [ETA].

MOTIVAZIONE:
Stante la non imputabilità del minore (Art. 97 c.p.), si procede ai rilievi ai <strong>soli fini della certa identificazione</strong>, essendo il minore [ES. privo di qualsiasi documento / MSNA non collaborante] e non essendo stato possibile identificarlo altrimenti.

AVVISI:
<!-- Suggerimento 1: Rimozione Competenza Hardcoded -->
Si dà atto che dell'operazione è stato dato immediato avviso al PM di turno c/o Procura Minorenni [COMPETENTE], Dott. [NOME PM], alle ore [ORE], il quale ne ha preso atto / ha autorizzato.
È presente l'esercente resp. genitoriale / il mediatore culturale, Sig./Sig.ra [NOME].

CAUTELE:
L'operazione si svolge nel massimo rispetto della dignità del minore (Art. 20 D.Lgs. 272/89). I dati raccolti saranno utilizzati esclusivamente per l'identificazione e la procedura civile/amministrativa.

Fatto, letto, confermato e sottoscritto.
L'esercente / Mediatore
[FIRMA]

I Verbali
[FIRME]
        </pre>
    `,
    
    'template-accompagnamento-ident': `
        <h4 class='font-semibold text-lg mb-2'>Fax-Simile: Verbale di Accompagnamento per Identificazione</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI ACCOMPAGNAMENTO IN UFFICIO PER IDENTIFICAZIONE
(Art. 349 c.p.p. / Art. 11 D.Lgs. 121/2018)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO CONTROLLO].
Noi sottoscritti Uff./Ag. di P.G. [NOMI, GRADO, COMANDO] diamo atto che in data odierna, alle ore [ORE], abbiamo proceduto a un controllo di identificazione nei confronti di un soggetto minore.

Il minore [ES. ha rifiutato di fornire le proprie generalità / ha fornito generalità palesemente false / era privo di documenti e l'identificazione appariva complessa].

Pertanto, si è proceduto ad accompagnare coattivamente il minore presso i nostri Uffici per la sua certa identificazione.

Il minore, giunto in Ufficio, è stato identificato (eventualmente tramite rilievi fotodattiloscopici) per:
[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA], di anni [ETA].

AVVISI OBBLIGATORI:
Dell'accompagnamento e del trattenimento (iniziato ore [ORE]) è stato dato immediato avviso:
<!-- Suggerimento 1: Rimozione Competenza Hardcoded -->
1. Al PM di turno c/o Procura Minorenni [COMPETENTE], Dott. [NOME PM], alle ore [ORE].
2. Al Difensore d'ufficio (elenchi speciali), Avv. [NOME], alle ore [ORE], che [ES. presenzia / non presenzia].
3. All'esercente resp. genitoriale, Sig./Sig.ra [NOME], alle ore [ORE].

Il trattenimento è terminato alle ore [ORE] [DATA], per una durata totale di [N] ore.
(Eventuale: Il PM ha autorizzato la prosecuzione oltre le 12 ore, fino a max 24 ore).

Il minore è stato [ES. affidato al genitore / denunciato per Art. 651 c.p. e affidato...].

Fatto, letto, confermato e sottoscritto.
Il minore           L'esercente / Difensore
[FIRMA]             [FIRMA]

I Verbali
[FIRME]
        </pre>
    `,

    'template-perquisizione': `
        <h4 class='font-semibold text-lg mb-2'>Fax-Simile: Verbale di Perquisizione (Personale/Locale)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI PERQUISIZIONE
(Art. 352 c.p.p. / Art. 41 TULPS)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO].
Noi sottoscritti Uff./Ag. di P.G. [NOMI, GRADO, COMANDO] diamo atto che, sussistendo [ES. lo stato di flagranza del reato di [REATO] / fondato motivo di ritenere che vi siano cose pertinenti al reato], si procede a perquisizione [SCEGLIERE: personale / locale] d'iniziativa per la ricerca di [COSA SI CERCA].

Nei confronti di:
[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA].
(Per locale): Presso [INDIRIZZO], luogo nella disponibilità di [NOME].

AVVISI E GARANZIE:
Si dà atto che il minore e le altre persone presenti sono state avvisate della facoltà di farsi assistere da un difensore di fiducia immediatamente reperibile.
Hanno dichiarato: [ES. "Rinuncio all'assistenza" / "Contattiamo l'Avv. [NOME]"].
(Se contattato): L'Avv. [NOME] [ES. presenzia / non presenzia].
Si dà atto altresì che è stato avvisato l'esercente resp. genitoriale, Sig./Sig.ra [NOME], il quale [presenzia / non presenzia].

ESITO DELL'OPERAZIONE:
La perquisizione [SCEGLIERE: personale / locale, descrivendo i locali ispezionati] ha dato il seguente esito:
[SCEGLIERE: NEGATIVO / POSITIVO]
In caso positivo: È stato rinvenuto [DESCRIZIONE DETTAGLIATA OGGETTI], occultato [DOVE].
Si procede pertanto al sequestro di quanto rinvenuto, come da verbale separato.

Copia del presente verbale viene consegnata a [NOME MINORE / GENITORE].
Fatto, letto, confermato e sottoscritto.
L'interessato        L'esercente / Difensore
[FIRMA]             [FIRMA]

I Verbali
[FIRME]
        </pre>
    `,
    
    'template-sequestro': `
        <h4 class='font-semibold text-lg mb-2'>Fax-Simile: Verbale di Sequestro</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI SEQUESTRO
(Art. 354 c.p.p.)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO].
Noi sottoscritti Uff./Ag. di P.G. [NOMI, GRADO, COMANDO] diamo atto che, a seguito di perquisizione [personale/locale] (come da verbale separato), si procede al sequestro delle seguenti cose pertinenti al reato di [REATO] e corpo del reato:

1. [DESCRIZIONE DETTAGLIATA OGGETTO 1, ES. un involucro in cellophane contenente sostanza verosimilmente stupefacente]
2. [DESCRIZIONE DETTAGLIATA OGGETTO 2]

Rinvenute [DOVE] e nella disponibilità del minore indagato [NOME MINORE].

AVVISI E GARANZIE:
Si dà atto che alle operazioni ha presenziato [ES. il difensore Avv. [NOME] / il genitore Sig. [NOME] / nessuno].

Le cose in sequestro vengono [ES. repertate e custodite presso questi Uffici] a disposizione dell'A.G.
Copia del presente verbale viene consegnata al minore e al genitore.
Il presente verbale sarà trasmesso senza ritardo (max 48h) al PM per la convalida.

Fatto, letto, confermato e sottoscritto.
L'interessato        L'esercente / Difensore
[FIRMA]             [FIRMA]

I Verbali
[FIRME]
        </pre>
    `,
    
    'template-sit-indagato': `
        <h4 class='font-semibold text-lg mb-2'>Fax-Simile: Verbale di Sommarie Informazioni (SIT) Indagato</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI SOMMARIE INFORMAZIONI RESE DA MINORE INDAGATO
(Art. 350 c.p.p. / Art. 12 D.P.R. 448/88)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO UFFICIO].
Noi sottoscritti Uff./Ag. di P.G. [NOMI, GRADO, COMANDO] diamo atto che si procede all'assunzione di sommarie informazioni da:

[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA], indagato per il reato di [REATO].

PRESENZE OBBLIGATORIE:
È presente il Difensore [DI FIDUCIA/D'UFFICIO], Avv. [NOME DIFENSORE].
È presente l'Esercente la Resp. Genitoriale, Sig./Sig.ra [NOME GENITORE].

AVVISI (Art. 64 c.p.p.):
Il minore, assistito dal difensore e dal genitore, viene avvisato che:
- Le sue dichiarazioni potranno essere utilizzate nei suoi confronti.
- Ha facoltà di non rispondere ad alcuna domanda (ma il procedimento seguirà il suo corso).
- Se renderà dichiarazioni su fatti concernenti la responsabilità di altri, assumerà l'ufficio di testimone.

A.D.R. (A Domanda Risponde):
... [TRASCRIZIONE DOMANDE E RISPOSTE] ...

Fatto, letto, confermato e sottoscritto.
L'indagato          Il Difensore
[FIRMA]             [FIRMA]
L'esercente Resp. Gen.
[FIRMA]

I Verbali
[FIRME]
        </pre>
    `,
    
    'template-spontanee': `
        <h4 class='font-semibold text-lg mb-2'>Fax-Simile: Verbale di Spontanee Dichiarazioni (Indagato)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI SPONTANEE DICHIARAZIONI RESE DA MINORE INDAGATO
(Art. 350 c. 7 c.p.p.)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO UFFICIO].
Noi sottoscritti Uff./Ag. di P.G. [NOMI, GRADO, COMANDO] diamo atto che il minore indagato:

[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA],

essendo presente presso questi Uffici per [MOTIVO, ES. identificazione], in presenza [ES. del genitore Sig. [NOME] e del difensore Avv. [NOME]], senza che gli venisse posta alcuna domanda in merito ai fatti per cui si procede, ha spontaneamente dichiarato quanto segue:

... [TRASCRIZIONE LETTERALE DELLA DICHIARAZIONE] ...

Si dà atto che le dichiarazioni non sono state sollecitate in alcun modo.
Fatto, letto, confermato e sottoscritto.
Il dichiarante       L'esercente / Difensore
[FIRMA]             [FIRMA]

I Verbali
[FIRME]
        </pre>
    `
};

