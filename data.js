// --- FILE DATI PWA VADEMECUM ---
//
// Per MODIFICARE o AGGIUNGERE un verbale (fax-simile) o un'info:
// 1. MODIFICARE: Trova la chiave (es. 'template-cnr') e modifica il testo HTML tra i backtick (`).
// 2. AGGIUNGERE:
//    a) Aggiungi una nuova coppia chiave-valore qui (es. 'template-mio-verbale': `...testo...`).
//    b) In index.html, aggiungi il pulsante per richiamarlo: <button onclick="showModal('template-mio-verbale')">...</button>
//
const modalInfos = {
    // --- QUADRO AGGIORNATO OTTOBRE 2026 ---
    'info-novita-2026': `
        <h4 class='font-semibold text-lg mb-2 text-indigo-800'>Novità Legislative 2026: D.L. 190/2026 e D.L. 100/2026</h4>
        <div class='bg-indigo-50 p-3 rounded-md border-l-4 border-indigo-600 mb-3 text-sm'>
            <p class='font-semibold text-indigo-900'>1. Decreto-Legge 22 ottobre 2026, n. 190 (In vigore dal 23/10/2026):</p>
            <p class='mt-1 text-gray-700'>Introduce la storica <strong>presunzione di imputabilità per i minori tra 14 e 18 anni</strong> e nuove misure di rigore contro la violenza giovanile.</p>
        </div>
        <ul class='list-disc list-inside space-y-2 text-sm text-gray-800'>
            <li><strong>Presunzione di Imputabilità (Art. 98 c.p.):</strong> È stato introdotto il principio secondo cui per i 14-17enni <em>«la capacità di intendere e di volere del minore si presume fino a prova contraria»</em>. Non è più l'accusa a dover dimostrare caso per caso la capacità, ma compete alla difesa fornire la prova contraria sull'immaturità. Rimane ferma la consueta diminuzione di pena.</li>
            <li><strong>Rimodulazione Art. 9 D.P.R. 448/88:</strong> L'acquisizione di elementi conoscitivi sulla personalità da parte del PM/Giudice diventa facoltativa (<em>«possono acquisire»</em>) e non più una condizione preliminare necessaria all'imputabilità.</li>
            <li><strong>Estensione Arresto in Flagranza Differita (entro 48h):</strong> Oltre ai reati di Codice Rosso (L. 168/2023), la flagranza differita su base video/fotografica/telematica è ora applicabile ai minori per i reati di violenza organizzata in manifestazioni pubbliche (art. 420-bis c.p.), devastazione, saccheggio e danneggiamento aggravato di gruppo.</li>
            <li><strong>Avviso Orale del Questore con divieto di radunarsi:</strong> Il Questore può irrogare l'avviso orale con divieto di radunarsi in luoghi pubblici (fino a 1 anno) ai minori dai 14 anni in su per condotte antisociali e violente.</li>
            <li><strong>Sanzioni ai Genitori:</strong> Sanzione amministrativa pecuniaria da 500 a 1.000 euro (da 1.000 a 2.000 in caso di recidiva) a carico di chi esercita la responsabilità genitoriale se il minore (anche non imputabile) partecipa a violenze o danneggiamenti di gruppo.</li>
        </ul>
        <div class='bg-gray-100 p-3 rounded-md border-l-4 border-gray-600 mt-3 text-sm'>
            <p class='font-semibold text-gray-900'>2. Competenze Autorità Giudiziaria (D.L. 12 giugno 2026, n. 100):</p>
            <p class='mt-1 text-gray-700'>L'entrata in funzione del nuovo <em>Tribunale per le persone, per i minorenni e per le famiglie</em> è stata <strong>prorogata al 17 ottobre 2027</strong>. Restano pertanto pienamente operative ed esclusive le competenze della <strong>Procura della Repubblica presso il Tribunale per i Minorenni</strong> e del <strong>Tribunale per i Minorenni</strong>.</p>
        </div>
    `,
    // --- INFORMAZIONI AMPLIATE E AGGIORNATE ---

    'info-codice-rosso': `
        <h4 class='font-semibold text-lg mb-2 text-red-700'>Procedura d'Urgenza "Codice Rosso" (L. 69/2019 e L. 168/2023)</h4>
        <p><strong>Riferimento Normativo:</strong> Art. 347 c.p.p. (modificato dalla L. 69/2019 e rafforzato dalla <strong>L. 168/2023</strong> in materia di contrasto della violenza sulle donne e domestica).</p>
        <p class='mt-2'><strong>Azione Obbligatoria Immediata:</strong> Per i reati di violenza domestica e di genere (artt. 572, 609-bis ss, 612-bis, 582/583-quinquies, ecc.), la P.G. ha l'obbligo di comunicare <strong>IMMEDIATAMENTE</strong>, anche in forma orale/telefonica, la notizia di reato al PM di turno.</p>
        <div class='bg-red-50 p-3 rounded-md border-l-4 border-red-500 mt-2'>
            <p><strong>Novità Legge 168/2023:</strong></p>
            <ul class='list-disc list-inside mt-1 space-y-1 text-sm'>
                <li><strong>Violenza Assistita:</strong> I minori che assistono a maltrattamenti o violenze in famiglia sono formalmente persone offese/danneggiate dal reato (aggravante specifica ex art. 572 c. 2 c.p. e 61 n. 11-quinquies c.p.).</li>
                <li><strong>Arresto in Flagranza Differita (Art. 382-bis c.p.p.):</strong> Per maltrattamenti (572), stalking (612-bis) e violazione allontanamento (387-bis), l'arresto è consentito <strong>entro 48 ore</strong> dal fatto sulla base di documentazione video-fotografica, chat o tracce telematiche inequivocabili.</li>
                <li><strong>Allontanamento d'urgenza (Art. 384-bis c.p.p.):</strong> Su autorizzazione del PM (anche orale), la PG può allontanare immediatamente l'autore maggiorenne con divieto di avvicinarsi ai luoghi frequentati dalla vittima e dai minori.</li>
            </ul>
        </div>
        <p class='mt-2'><strong>Competenza Territoriale e Funzionale:</strong>
        <ul class='list-disc list-inside mt-1'>
            <li>Autore <strong>MINORENNE</strong> -> PM c/o Procura della Repubblica presso il Tribunale per i Minorenni [COMPETENTE PER TERRITORIO].</li>
            <li>Autore <strong>MAGGIORENNE</strong> -> PM c/o Procura della Repubblica Ordinaria [COMPETENTE PER TERRITORIO].</li>
        </ul>
        </p>
        <p class='mt-2'><strong>Priorità Assoluta:</strong> La comunicazione al PM precede qualsiasi altro atto. L'operatore agisce su direttiva del PM (audizione protetta, sequestri d'urgenza dei dispositivi, collocamento in struttura protetta).</p>
    `,

    'info-codice-rosso-pm': `
        <h4 class='font-semibold text-lg mb-2'>Quale PM contattare per il "Codice Rosso"?</h4>
        <p>La competenza funzionale è determinata esclusivamente dall'autore del reato al momento del fatto:</p>
        <ul class='list-disc list-inside mt-2 space-y-2'>
            <li><strong>Autore MINORENNE (14-17 anni):</strong> Contattare immediatamente il PM di turno presso la <strong>Procura della Repubblica c/o Tribunale per i Minorenni</strong> [COMPETENTE PER TERRITORIO]. I minori infraquattordicenni non sono imputabili penalmente.</li>
            <li><strong>Autore MAGGIORENNE (vittima minore o adulta):</strong> Contattare il PM di turno presso la <strong>Procura della Repubblica Ordinaria</strong> [COMPETENTE PER TERRITORIO]. La tutela penale è ordinaria, ma se la vittima o i figli conviventi sono minori, la PG attiva parallelamente la Procura Minorile per il profilo civile (tutela e vigilanza ex art. 403 c.c. / 330 c.c.).</li>
            <li><strong>Autore IGNOTO (vittima minorenne):</strong> Contattare la Procura Ordinaria territorialmente competente per il reato, informando tempestivamente anche la Procura Minorile per la protezione civile.</li>
        </ul>
    `,

    'info-flagranza-differita': `
        <h4 class='font-semibold text-lg mb-2 text-red-700'>Arresto in Flagranza Differita (Art. 382-bis c.p.p. - L. 168/2023)</h4>
        <p><strong>Natura dell'Istituto:</strong> Introdotto dalla L. 168/2023 per garantire una risposta immediata e stringente nelle ipotesi di violenza di genere e domestica.</p>
        <p class='mt-2'><strong>Reati per cui è ammesso:</strong></p>
        <ul class='list-disc list-inside mt-1 space-y-1 text-sm'>
            <li>Maltrattamenti contro familiari e conviventi (Art. 572 c.p.);</li>
            <li>Atti persecutori / Stalking (Art. 612-bis c.p.);</li>
            <li>Violazione dei provvedimenti di allontanamento dalla casa familiare o del divieto di avvicinamento (Art. 387-bis c.p.);</li>
            <li><strong>Estensione D.L. 190/2026:</strong> Violenza organizzata in manifestazioni pubbliche (Art. 420-bis c.p.), devastazione, saccheggio e danneggiamento aggravato di gruppo commessi da minori.</li>
        </ul>
        <p class='mt-2'><strong>Presupposti Tassativi:</strong></p>
        <ul class='list-disc list-inside mt-1 space-y-1'>
            <li>Esistenza di <strong>documentazione video-fotografica, informatica o telematica</strong> (messaggi WhatsApp, registrazioni audio/video, post o messaggi social, localizzazioni GPS) dalla quale emerga inequivocabilmente il fatto;</li>
            <li>L'arresto deve essere eseguito <strong>non oltre il tempo necessario alla sua identificazione e comunque entro 48 ore dal fatto</strong>.</li>
        </ul>
        <div class='bg-yellow-50 p-3 rounded-md border-l-4 border-yellow-500 mt-2 text-sm'>
            <p><strong>Applicabilità ai minorenni (14-17 anni):</strong> L'istituto della flagranza differita si applica anche ai minori imputabili per i reati che rispettano la soglia dell'Art. 16 DPR 448/88 (reclusione max non inferiore a 6 anni, pienamente integrata per l'art. 572 c.p. e per il 612-bis c.p. aggravato). Resta obbligatoria la <strong>valutazione discrezionale della PG ex art. 16 c. 3</strong> (gravità, età, personalità) e l'immediato avviso al PM Minorile.</p>
        </div>
    `,

    'info-decreto-caivano': `
        <h4 class='font-semibold text-lg mb-2'>Quadro Normativo "Decreto Caivano" (D.L. 123/2023 conv. L. 159/2023)</h4>
        <p>Il D.L. 123/2023 (conv. in Legge 159/2023) ha profondamente rimodellato la disciplina delle misure precautelari, cautelari e di prevenzione minorili per contrastare la criminalità giovanile.</p>
        
        <p class='mt-3 font-semibold text-blue-900'>1. Arresto Facoltativo in Flagranza (Art. 16 DPR 448/88):</p>
        <p>La soglia edittale per la custodia cautelare (Art. 23) a cui rinvia l'art. 16 è stata abbassata da 9 a <strong>6 anni nel massimo</strong>. Inoltre l'arresto è consentito per:</p>
        <ul class='list-disc list-inside mt-1 text-sm space-y-1'>
            <li><strong>Spaccio di lieve entità</strong> (Art. 73 comma 5 D.P.R. 309/90);</li>
            <li><strong>Violenza o minaccia a Pubblico Ufficiale aggravata</strong> (Art. 336 comma 2 c.p.);</li>
            <li><strong>Resistenza a Pubblico Ufficiale</strong> (Art. 337 c.p.);</li>
            <li>Delitti di cui all'art. 380 c. 2 lett. e), f), g), h) c.p.p. (furto in abitazione/strappo, rapina, estorsione, armi).</li>
        </ul>

        <p class='mt-3 font-semibold text-blue-900'>2. Accompagnamento a seguito di Flagranza (Art. 18-bis DPR 448/88):</p>
        <p>Misura precautelare attenuata (trattenimento max 12 ore finalizzato alla consegna agli esercenti la potestà):</p>
        <ul class='list-disc list-inside mt-1 text-sm space-y-1'>
            <li>La soglia edittale generale è scesa da 5 a <strong>3 anni nel massimo</strong>;</li>
            <li>È espressamente applicabile per: <strong>Porto di armi o oggetti atti ad offendere</strong> (Art. 4 L. 110/1975), <strong>Spaccio lieve</strong> (Art. 73 c. 5), <strong>Furto</strong> (Artt. 624 e 625 c.p.), <strong>Violenza/Minaccia a P.U.</strong> (Art. 336 c. 1 c.p.), <strong>Lesioni personali</strong> (Art. 582 c.p.).</li>
        </ul>

        <p class='mt-3 font-semibold text-blue-900'>3. Fermo di Indiziato di Delitto (Art. 17 DPR 448/88):</p>
        <p class='text-sm'>Ammesso per i delitti con pena non inferiore nel massimo a 6 anni (nuovo limite art. 23) E con pena minima non inferiore a 2 anni, in presenza di gravi indizi e fondato pericolo di fuga.</p>
    `,

    'info-ammonimento-questore': `
        <h4 class='font-semibold text-lg mb-2 text-purple-800'>Misure di Prevenzione del Questore per Minori (D.L. 123/2023)</h4>
        <p>Il Decreto Caivano ha istituito un potente canale amministrativo-preventivo di competenza del <strong>Questore</strong>, azionabile direttamente su segnalazione della Polizia Giudiziaria:</p>
        
        <div class='bg-purple-50 p-3 rounded-md border-l-4 border-purple-600 mt-2'>
            <p class='font-semibold text-purple-900'>A. Ammonimento Minori 12-14 anni (Art. 5 D.L. 123/2023):</p>
            <p class='text-sm mt-1'>Se un minore tra i <strong>12 e i 14 anni non compiuti</strong> commette un fatto previsto dalla legge come <strong>delitto punito con la reclusione non inferiore nel massimo a 5 anni</strong> (es. rapina, estorsione, furto aggravato, lesioni gravi, spaccio, porto abusivo armi):</p>
            <ul class='list-disc list-inside mt-1 text-xs space-y-1 text-gray-800'>
                <li>La P.G. inoltra formale Segnalazione alla Divisione Polizia Anticrimine della Questura;</li>
                <li>Il Questore convoca il minore insieme ad almeno un genitore / esercente la potestà;</li>
                <li><strong>Sanzione pecuniaria da 200 a 1.000 euro</strong> a carico dei genitori/esercenti per mancata vigilanza, salvo che provino di non aver potuto impedire il fatto;</li>
                <li>Cessa al compimento della maggiore età.</li>
            </ul>
        </div>

        <div class='bg-blue-50 p-3 rounded-md border-l-4 border-blue-600 mt-3'>
            <p class='font-semibold text-blue-900'>B. Ammonimento per Bullismo / Reati tra Pari 14-17 anni (Art. 3 e 5 D.L. 123/2023):</p>
            <p class='text-sm mt-1'>Applicabile nei confronti di minorenni ultraquattordicenni per fatti di: <strong>percosse (581), lesioni (582), violenza privata (610), minaccia (612), danneggiamento (635 c.p.)</strong> commessi a danno di altro minore:</p>
            <ul class='list-disc list-inside mt-1 text-xs space-y-1 text-gray-800'>
                <li>Presupposto: <strong>finché non è proposta querela o presentata denuncia</strong>;</li>
                <li>La persona offesa / genitori possono richiedere l'ammonimento al Questore, o la PG segnala;</li>
                <li>Se il minore commette nuovi fatti dopo l'ammonimento, la procedibilità per i reati successivi diventa d'ufficio e la pena è aumentata.</li>
            </ul>
        </div>

        <div class='bg-gray-50 p-3 rounded-md border-l-4 border-gray-600 mt-3'>
            <p class='font-semibold text-gray-900'>C. Avviso Orale, Divieti Dispositivi e DASPO Willy (Art. 4 D.L. 123/2023 e D.L. 190/2026):</p>
            <p class='text-sm mt-1'>Estesi ai minori dai 14 anni in su: il Questore può disporre l'avviso orale con <strong>divieto di radunarsi o frequentare determinate persone in luoghi pubblici per un anno (D.L. 190/2026)</strong> e, con autorizzazione del Tribunale, vietare il possesso e l'utilizzo di telefoni cellulari, dispositivi informatici e social. Ammesso anche il divieto di accesso a locali pubblici, scuole e stazioni (DASPO Willy/Urbano).</p>
        </div>
        <div class='bg-yellow-50 p-3 rounded-md border-l-4 border-yellow-600 mt-3'>
            <p class='font-semibold text-yellow-900'>D. Sanzioni Amministrative ai Genitori per Danneggiamenti/Violenze (D.L. 190/2026):</p>
            <p class='text-sm mt-1'>Sanzione pecuniaria da <strong>500 a 1.000 euro</strong> (da 1.000 a 2.000 per recidiva) a carico di chi esercita la responsabilità genitoriale se il minore partecipa a reati di violenza o danneggiamento di gruppo, salvo prova di non aver potuto impedire il fatto.</p>
        </div>
    `,

    'info-non-imputabile': `
        <h4 class='font-semibold text-lg mb-2'>Non Imputabilità (Art. 97 c.p.) e Intervento di Tutela</h4>
        <p><strong>Riferimento Normativo:</strong> Art. 97 c.p. e Art. 26 D.P.R. 448/88.</p>
        <p class='mt-2'><strong>Principio Fondamentale:</strong> Chi, al momento del fatto, non aveva compiuto i 14 anni, non è imputabile. È una presunzione assoluta che non ammette prova contraria.</p>
        <p class='mt-2'><strong>Cosa NON si deve fare:</strong>
        <ul class='list-disc list-inside mt-1 space-y-1 text-sm'>
            <li>NON si instaura procedimento penale ordinario né si iscrive notizia di reato penale a carico;</li>
            <li>NON si redige una Comunicazione Notizia di Reato penale (CNR);</li>
            <li>NON si possono applicare misure precautelari (niente arresto, niente fermo, niente accompagnamento ex art. 18-bis).</li>
        </ul>
        </p>
        <p class='mt-2'><strong>Cosa la P.G. DEVE fare (Doppio Binario):</strong></p>
        <ul class='list-disc list-inside mt-1 space-y-1 text-sm'>
            <li><strong>1. Tutela Civile/Amministrativa:</strong> Il fatto-reato è indicatore primario di pregiudizio/abbandono. La P.G. redige la <strong>Segnalazione di Pregiudizio</strong> alla Procura della Repubblica c/o Tribunale per i Minorenni (per misure ex art. 330-333 c.c. o misure rieducative ex art. 25 R.D.L. 1404/1934). Se vi è urgenza o inidoneità dei genitori, collocamento in luogo sicuro ex <strong>Art. 403 c.c.</strong></li>
            <li><strong>2. Misura di Prevenzione del Questore (Novità D.L. 123/2023 Art. 5):</strong> Se il minore ha tra i <strong>12 e i 14 anni non compiuti</strong> e ha commesso un delitto punito con la reclusione non inferiore nel massimo a 5 anni (es. rapina, estorsione, lesioni aggravate, spaccio, porto armi), la P.G. segnala il fatto al <strong>Questore</strong> per l'apertura del procedimento di Ammonimento con sanzione pecuniaria a carico dei genitori.</li>
        </ul>
    `,

    'info-affidamento-infra14': `
        <h4 class='font-semibold text-lg mb-2'>Affidamento e Collocamento d'Urgenza (Art. 403 c.c. post Riforma Cartabia)</h4>
        <p><strong>Riferimento Normativo:</strong> Art. 403 c.c. (come riformato dalla L. 206/2021 e D.Lgs. 149/2022).</p>
        <p class='mt-2'><strong>Regola Generale:</strong> Immediata riconsegna del minore ai genitori o agli esercenti la responsabilità genitoriale, identificandoli e diffidandoli sui doveri di vigilanza e custodia.</p>
        <div class='bg-yellow-50 p-3 rounded-md border-l-4 border-yellow-500 mt-2'>
            <p class='font-semibold text-yellow-900'>Collocamento d'Urgenza in Luogo Sicuro (Art. 403 c.c.):</p>
            <p class='text-sm mt-1'>Se il minore è moralmente o materialmente abbandonato, o si trova esposto a grave pregiudizio/pericolo per l'incolumità psicofisica (es. genitori irreperibili, in stato di grave ebbrezza o alterazione, violenti, coinvolti nell'illecito):</p>
            <ul class='list-disc list-inside mt-1 text-xs space-y-1'>
                <li>La P.G. colloca il minore in luogo sicuro (struttura residenziale per minori, comunità, parenti idonei, MAI in celle o CPA che sono strutture penali);</li>
                <li><strong>TERMINE PERENTORIO:</strong> La P.G. deve trasmettere il provvedimento/verbale motivato al PM Minorile entro <strong>24 ORE</strong> dall'avvenuto collocamento;</li>
                <li>Il PM Minorile, entro le successive <strong>72 ore</strong>, chiede la convalida al Tribunale per i Minorenni;</li>
                <li>Il Tribunale per i Minorenni emette decreto di convalida entro <strong>48 ore</strong>;</li>
                <li>La P.G. informa contestualmente i Servizi Sociali territorialmente competenti.</li>
            </ul>
        </div>
    `,

    'info-segnalazione-pregiudizio': `
        <h4 class='font-semibold text-lg mb-2'>Segnalazione di Situazione di Pregiudizio al PM Minorile</h4>
        <p><strong>Finalità:</strong> Atto di impulso civile/amministrativo per attivare la potestà tutelare del Tribunale per i Minorenni (limitazione/decadenza responsabilità genitoriale ex artt. 330-333 c.c., affidamento ai Servizi, misure rieducative ex art. 25 R.D.L. 1404/1934).</p>
        <p class='mt-2'><strong>Contenuto Essenziale:</strong></p>
        <ul class='list-disc list-inside mt-1 space-y-1 text-sm'>
            <li>Generalità complete del minore e dei genitori/conviventi;</li>
            <li>Ricostruzione oggettiva del fatto-reato compiuto dal minore infraquattordicenne come sintomo di grave disagio o carenza educativa;</li>
            <li>Descrizione dell'ambiente familiare e delle condizioni di vita rilevate;</li>
            <li>Provvedimenti d'urgenza adottati (affidamento ai genitori con prescrizioni, ovvero collocamento ex art. 403 c.c. con indicazione della struttura);</li>
            <li>Attivazione dei Servizi Sociali del Comune di residenza/dimora.</li>
        </ul>
        <p class='mt-2 text-sm'><strong>Destinatario:</strong> Procura della Repubblica presso il Tribunale per i Minorenni [COMPETENTE PER TERRITORIO].</p>
    `,

    'info-identificazione-cautele': `
        <h4 class='font-semibold text-lg mb-2'>Identificazione con Cautele (Art. 349 c.p.p., Riforma Cartabia e D.Lgs. 31/2024)</h4>
        <p><strong>Riferimento Normativo:</strong> Art. 349 c.p.p., Art. 161 c.p.p. (come integrato dal D.Lgs. 150/2022 e dal <strong>D.Lgs. 31/2024 c.d. Correttivo Cartabia</strong>), Art. 20 D.Lgs. 272/89.</p>
        <p class='mt-2'><strong>Cautele Minorili Speciali:</strong> Tutte le attività devono svolgersi proteggendo il minore da qualsiasi curiosità pubblica, in locali riservati e con modalità che non turbino la sua personalità.</p>
        <div class='bg-blue-50 p-3 rounded-md border-l-4 border-blue-600 mt-2 text-sm'>
            <p><strong>Novità Notifiche e Domicilio (Art. 161 c.p.p. e D.Lgs. 31/2024):</strong></p>
            <ul class='list-disc list-inside mt-1 space-y-1'>
                <li>L'indagato è invitato a dichiarare o eleggere domicilio e a fornire un recapito telefonico o un indirizzo di posta elettronica certificata (PEC) / servizio elettronico di recapito qualificato;</li>
                <li><strong>Avvertimento sul "Doppio Binario":</strong> Viene espressamente reso edotto che le notificazioni degli atti successivi alla prima notificazione (diverse dall'atto di citazione a giudizio) <strong>saranno eseguite mediante consegna al difensore di fiducia o d'ufficio</strong>;</li>
                <li>Obbligo di comunicare ogni successivo mutamento del domicilio dichiarato/eletto o dei recapiti.</li>
            </ul>
        </div>
        <div class='bg-green-50 p-3 rounded-md border-l-4 border-green-600 mt-2 text-sm'>
            <p><strong>Informativa Giustizia Riparativa (Artt. 90-bis, 90-ter c.p.p. e D.Lgs. 150/2022):</strong></p>
            <p>È obbligatorio fornire all'indagato e all'esercente la potestà formale comunicazione circa la facoltà di accedere in ogni stato e grado del procedimento a programmi di giustizia riparativa presso i Centri accreditati.</p>
        </div>
    `,

    'info-accompagnamento-ident': `
        <h4 class='font-semibold text-lg mb-2'>Accompagnamento per Identificazione (Art. 349 c.p.p.)</h4>
        <p><strong>Riferimento Normativo:</strong> Art. 349 commi 4 e 5 c.p.p., Art. 11 D.Lgs. 121/2018.</p>
        <p class='mt-2'><strong>Natura:</strong> Misura coercitiva finalizzata esclusivamente all'accertamento dell'identità personale dell'indagato o di persona informata quando questa rifiuta di farsi identificare o fornisce generalità false / dubbie.</p>
        <p class='mt-2'><strong>Avvisi e Comunicazioni Immediati:</strong></p>
        <ul class='list-disc list-inside mt-1 space-y-1 text-sm'>
            <li>Immediato avviso al <strong>PM Minorile di turno</strong>;</li>
            <li>Immediato avviso agli <strong>esercenti la responsabilità genitoriale</strong>;</li>
            <li>Immediato avviso al <strong>Difensore</strong> (di fiducia o d'ufficio dagli elenchi dedicati minorili), che ha diritto di assistere alle operazioni.</li>
        </ul>
        <p class='mt-2 text-sm'><strong>Limiti di Durata:</strong> Il trattenimento presso gli uffici di PG può durare per il tempo strettamente necessario e <strong>non oltre 12 ore</strong> (estendibile fino a 24 ore solo con autorizzazione scritta o per via telematica del PM Minorile in caso di eccezionale complessità).</p>
    `,

    'info-fotosegnalamento': `
        <h4 class='font-semibold text-lg mb-2'>Fotosegnalamento Minore Imputabile (14-17 anni)</h4>
        <p><strong>Riferimento Normativo:</strong> Art. 349 c.p.p., Art. 7-bis D.L. 144/2005 conv. L. 155/2005, D.P.R. 448/88.</p>
        <p class='mt-2'><strong>Presupposti:</strong> Rilievi fotodattiloscopici e antropometrici per l'inserimento in AFIS nei confronti di minori indagati quando l'identità sia incerta o per delitti di particolare allarme sociale (es. reati Decreto Caivano, delitti contro il patrimonio o la persona).</p>
        <p class='mt-2'><strong>Garanzie e Cautele (Art. 20 D.Lgs. 272/89):</strong></p>
        <ul class='list-disc list-inside mt-1 space-y-1 text-sm'>
            <li>Esecuzione in locali separati e riservati, con divieto di esposizione a persone estranee o curiosità pubblica;</li>
            <li>Diritto di presenza del difensore e del genitore (se prontamente reperibili);</li>
            <li>Divieto assoluto di pubblicazione o diffusione delle immagini (Art. 114 c. 6 c.p.p. e Art. 13 D.P.R. 448/88).</li>
        </ul>
    `,

    'info-foto-infra14': `
        <h4 class='font-semibold text-lg mb-2'>Rilievi Fotodattiloscopici Minore Infraquattordicenne (< 14 anni)</h4>
        <p><strong>Divieto di Profilazione Penale:</strong> Il minore di 14 anni non è imputabile. È vietato procedere a fotosegnalamento per finalità di schedatura penale o inserimento in casellari dei precedenti penali.</p>
        <p class='mt-2'><strong>Eccezione Tassativa per Sola Identificazione Certa:</strong> Ammesso solo ed esclusivamente quando sia l'<strong>unico strumento disponibile per risalire alla certa identità</strong> del minore (es. bambino privo di documenti, non collaborante o MSNA) al fine di affidarlo alla famiglia o collocarlo in struttura di accoglienza.</p>
        <p class='mt-2 text-sm'><strong>Obbligo di Autorizzazione del PM Minorile:</strong> È indispensabile il previo contatto con il PM di turno presso la Procura Minorile, operando con le massime tutele psicologiche e alla presenza di un mediatore o operatore sociale.</p>
    `,

    'info-assistenza-affettiva': `
        <h4 class='font-semibold text-lg mb-2'>Assistenza Affettiva e Psicologica (Art. 12 D.P.R. 448/88)</h4>
        <p><strong>Principio Cardine:</strong> In ogni stato e grado del procedimento il minore ha diritto all'assistenza affettiva e psicologica dei genitori o dell'esercente la responsabilità genitoriale.</p>
        <p class='mt-2'><strong>Doveri della Polizia Giudiziaria:</strong></p>
        <ul class='list-disc list-inside mt-1 space-y-1 text-sm'>
            <li>Dare immediata notizia ai genitori di ogni atto di indagine o misura adottata a carico del minore;</li>
            <li>Consentire ai genitori di presenziare agli atti (identificazione, elezione di domicilio, spontanee dichiarazioni, perquisizioni), salvo deroga;</li>
            <li><strong>Deroga Straordinaria:</strong> La presenza può essere esclusa solo con provvedimento motivato del PM o del Giudice per inderogabili esigenze processuali (es. pericolo di inquinamento probatorio) o quando sia contrario all'interesse supremo del minore (es. genitore indagato in concorso o persona offesa).</li>
        </ul>
    `,

    'info-difensore-specializzato': `
        <h4 class='font-semibold text-lg mb-2'>Difesa Tecnica Specializzata (Art. 11 D.P.R. 448/88)</h4>
        <p><strong>Obbligo Inderogabile:</strong> Nel processo penale minorile la difesa tecnica è presidio inderogabile. Se il minore non nomina un difensore di fiducia, la nomina d'ufficio è obbligatoria.</p>
        <p class='mt-2'><strong>Elenchi Speciali Difensori Minorili:</strong> Il difensore d'ufficio non può essere nominato dai call center ordinari generali. Deve essere individuato obbligatoriamente attingendo dagli elenchi speciali dei difensori idonei per il rito minorile tenuti dai Consigli dell'Ordine o comunicati dalla Procura Minorile.</p>
    `,

    'info-discrezionalita-misure': `
        <h4 class='font-semibold text-lg mb-2 text-red-700'>Facoltatività e Discrezionalità delle Misure Precautelari (Art. 16 c. 3 DPR 448/88)</h4>
        <p><strong>Nessun Obbligo di Arresto:</strong> Nel processo minorile le misure precautelari (Arresto, Fermo, Accompagnamento) sono <strong>SEMPRE FACOLTATIVE</strong>. Non esiste l'arresto obbligatorio in flagranza.</p>
        <p class='mt-2'><strong>Criteri di Valutazione Obbligatori (Art. 16 comma 3):</strong> Gli ufficiali e agenti di PG, nel decidere se procedere o meno alla misura, devono valutare congiuntamente:</p>
        <ul class='list-disc list-inside mt-1 space-y-1 text-sm'>
            <li><strong>Gravità del fatto:</strong> Non solo la qualificazione giuridica, ma le concrete modalità della condotta, l'eventuale uso di armi, la violenza alle persone o l'intensità del danno;</li>
            <li><strong>Età del minore:</strong> La diversa maturità psicofisica tra un quattordicenne appena compiuto e un diciassettenne prossimo alla maggiore età;</li>
            <li><strong>Personalità del minore:</strong> Condizioni familiari, inserimento scolastico/lavorativo, eventuale occasionalità della devianza, precedenti interventi educativi o di polizia.</li>
        </ul>
        <p class='mt-2 text-sm'><strong>Obbligo di Motivazione:</strong> La specifica motivazione sui tre criteri deve essere espressamente verbalizzata a pena di illegittimità della misura.</p>
    `,

    'info-fermo': `
        <h4 class='font-semibold text-lg mb-2'>Fermo di Indiziato di Delitto di Minorenne (Art. 17 D.P.R. 448/88)</h4>
        <p><strong>Presupposti Tassativi Cumulativi:</strong></p>
        <ul class='list-disc list-inside mt-1 space-y-1 text-sm'>
            <li><strong>Gravi indizi di delitto;</strong></li>
            <li><strong>Fondato pericolo di fuga;</strong></li>
            <li><strong>Limiti di Pena Edittale:</strong> Delitto non colposo per cui può essere disposta la custodia cautelare a norma dell'art. 23 (pena max <strong>non inferiore a 6 anni</strong> post Caivano) E che preveda una pena minima non inferiore a 2 anni.</li>
        </ul>
        <p class='mt-2 text-sm'><strong>Adempimenti:</strong> Misura facoltativa motivata ex art. 16 c. 3. Immediato avviso a: PM Minorile, Esercente potestà, Difensore, USSM.</p>
    `,

    'info-perquisizione': `
        <h4 class='font-semibold text-lg mb-2'>Perquisizione d'Iniziativa (Art. 352 c.p.p., Art. 41 TULPS, Art. 103 DPR 309/90)</h4>
        <p><strong>Presupposti:</strong> Flagranza o quasi-flagranza di reato, evasione, o ricerca di armi/esplosivi (41 TULPS) o stupefacenti (103 DPR 309/90).</p>
        <p class='mt-2'><strong>Avvisi e Garanzie Obbligatori (Art. 114 Disp. Att. c.p.p. e Art. 12 DPR 448/88):</strong></p>
        <ul class='list-disc list-inside mt-1 space-y-1 text-sm'>
            <li>Avvisare il minore della facoltà di farsi assistere da un difensore di fiducia immediatamente reperibile;</li>
            <li>Avvisare l'esercente la responsabilità genitoriale della facoltà di assistere;</li>
            <li>L'atto si compie comunque se difensore o genitore non sono immediatamente reperibili, dandone atto a verbale;</li>
            <li>Trasmissione verbale al PM Minorile entro 48 ore per la convalida.</li>
        </ul>
    `,

    'info-sequestro': `
        <h4 class='font-semibold text-lg mb-2'>Sequestro Probatorio d'Iniziativa (Art. 354 c.p.p.)</h4>
        <p><strong>Finalità:</strong> Assicurare il corpo del reato e le cose pertinenti al reato se vi è pericolo che si alterino, disperdano o vengano modificate.</p>
        <p class='mt-2 text-sm'><strong>Garanzie:</strong> Consegna immediata di copia del verbale al minore e all'esercente la potestà presente. Trasmissione entro 48 ore al PM Minorile per la convalida.</p>
    `,

    'info-sit-indagato': `
        <h4 class='font-semibold text-lg mb-2 text-red-700'>Sommarie Informazioni (SIT) Indagato (Art. 350 c.p.p. e Art. 12 DPR 448/88)</h4>
        <p><strong>DIVIETO ASSOLUTO DI INTERROGATORIO IN ASSENZA DI GARANZIE:</strong> È radicalmente nullo e inutilizzabile l'atto assunto senza la presenza del difensore.</p>
        <p class='mt-2'><strong>Presenze Necessarie Obbligatorie:</strong></p>
        <ul class='list-disc list-inside mt-1 space-y-1 text-sm'>
            <li><strong>Difensore di fiducia o d'ufficio</strong> abilitato;</li>
            <li><strong>Esercente la responsabilità genitoriale</strong> (salvo esclusione formale del PM ex art. 12 c. 2).</li>
        </ul>
        <p class='mt-2 text-sm'><strong>Avvisi Preliminari (Art. 64 c.p.p.):</strong> Facoltà di non rispondere, le dichiarazioni potranno essere utilizzate contro di lui, se rende dichiarazioni su fatti altrui assumerà la veste di testimone.</p>
    `,

    'info-spontanee': `
        <h4 class='font-semibold text-lg mb-2'>Dichiarazioni Spontanee dell'Indagato (Art. 350 comma 7 c.p.p.)</h4>
        <p><strong>Natura:</strong> Dichiarazioni rese dal minore indagato di propria ed esclusiva iniziativa, in assenza di domande o sollecitazioni da parte della PG.</p>
        <p class='mt-2 text-sm'><strong>Utilizzabilità Limitata:</strong> Non possono essere utilizzate nel dibattimento, ma sono pienamente utilizzabili nella fase delle indagini preliminari per indirizzare le investigazioni o per l'adozione di misure precautelari.</p>
    `,

    'info-consegna-accompagnamento': `
        <h4 class='font-semibold text-lg mb-2'>Verbale di Consegna Minore (Art. 18-bis comma 2 DPR 448/88)</h4>
        <p><strong>Natura dell'Accompagnamento:</strong> La PG trattiene il minore il tempo strettamente necessario per la consegna (max 12 ore) e lo affida all'esercente la responsabilità genitoriale o all'affidatario.</p>
        <p class='mt-2'><strong>Obblighi Formali del Genitore:</strong> All'atto della consegna, il genitore/affidatario sottoscrive formale impegno ad adempiere a due obblighi di legge:</p>
        <ol class='list-decimal list-inside mt-1 space-y-1 text-sm'>
            <li><strong>Tenere il minore a disposizione del Pubblico Ministero</strong> minorile;</li>
            <li><strong>Vigilare sul comportamento del minore</strong>.</li>
        </ol>
        <p class='mt-2 text-sm'><strong>Inidoneità o irreperibilità dei genitori:</strong> Se non compaiono o appaiono inidonei, la PG avverte subito il PM Minorile, che dispone la collocazione in CPA o in comunità.</p>
    `,

    'info-tempistiche-cnr': `
        <h4 class='font-semibold text-lg mb-2'>Termini di Trasmissione della Notizia di Reato (Art. 347 c.p.p.)</h4>
        <p>La CNR e i relativi atti vanno trasmessi alla Procura della Repubblica c/o Tribunale per i Minorenni [COMPETENTE]:</p>
        <ul class='list-disc list-inside mt-2 space-y-2 text-sm'>
            <li><strong>IMMEDIATAMENTE (anche orale/telefonica):</strong> Se è stato eseguito Arresto o Fermo, o per i delitti da "Codice Rosso" (L. 69/2019 e L. 168/2023);</li>
            <li><strong>ENTRO 24 ORE:</strong> Trasmissione del verbale di arresto o fermo per la convalida del PM (art. 386 c.p.p.); trasmissione del provvedimento di collocamento d'urgenza ex art. 403 c.c.;</li>
            <li><strong>ENTRO 48 ORE:</strong> Se sono stati compiuti atti per cui è prevista l'assistenza difensiva (perquisizioni, sequestri, accertamenti urgenti);</li>
            <li><strong>SENZA RITARDO:</strong> In tutti gli altri casi ordinari.</li>
        </ul>
    `,

    'info-eta-incerta-msna': `
        <h4 class='font-semibold text-lg mb-2'>Accertamento dell'Età e MSNA (L. 47/2017 e D.L. 133/2023 conv. L. 176/2023)</h4>
        <p><strong>Presunzione di Minore Età (Favor Minoris - Art. 8 DPR 448/88):</strong> Se l'età è incerta, il soggetto è presunto e trattato a tutti gli effetti come minorenne fino ad accertamento contrario.</p>
        <div class='bg-yellow-50 p-3 rounded-md border-l-4 border-yellow-500 mt-2 text-sm'>
            <p><strong>Procedura ex Art. 19-bis D.Lgs. 142/2015 (modificato dal D.L. 133/2023):</strong></p>
            <ul class='list-disc list-inside mt-1 space-y-1'>
                <li>In mancanza di documenti o in presenza di dubbi fondati sull'età, la P.G. informa la Procura della Repubblica presso il Tribunale per i Minorenni;</li>
                <li>Il PM autorizza l'accertamento socio-sanitario multidisciplinare (colloquio psicologico, visita auxologica e, ove necessario, esame radiografico con margini di errore);</li>
                <li>Il soggetto è assistito obbligatoriamente da un mediatore culturale;</li>
                <li><strong>Attenzione al reato di False Dichiarazioni (Art. 495 c.p.):</strong> Il D.L. 133/2023 ha previsto che chi, essendo maggiorenne, dichiari falsamente a P.U. di essere minore per beneficiare delle tutele minorili risponde di falso ex 495 c.p., con facoltà di applicazione dell'espulsione come sanzione sostitutiva.</li>
            </ul>
        </div>
    `,

    'info-vittima-direttive-pm': `
        <h4 class='font-semibold text-lg mb-2 text-purple-800'>Minore Persona Offesa o Testimone Vulnerabile (Art. 351 e 362 c.p.p.)</h4>
        <p><strong>DIVIETO DI ASSUNZIONE SIT D'INIZIATIVA:</strong> La PG non deve assumere sommarie informazioni testimoniali dal minore vittima o testimone di reati violenti o a sfondo sessuale senza previa direttiva del PM.</p>
        <p class='mt-2'><strong>Garanzie di Legge Obbligatorie:</strong></p>
        <ul class='list-disc list-inside mt-1 space-y-1 text-sm'>
            <li>Presenza indispensabile di un <strong>esperto in psicologia o psichiatria infantile</strong> nominato dal PM o dalla PG delegata (Art. 351 c. 1-ter c.p.p.);</li>
            <li>Obbligo di <strong>fonoregistrazione o videoregistrazione</strong> dell'atto a pena di inutilizzabilità o nullità;</li>
            <li>Evitare domande suggestive e contatti diretti con l'indagato per scongiurare la vittimizzazione secondaria.</li>
        </ul>
    `,

    'info-msna-doppia-segnalazione': `
        <h4 class='font-semibold text-lg mb-2'>Doppia Segnalazione Obbligatoria per MSNA</h4>
        <p>Il Minore Straniero Non Accompagnato si trova in una condizione di doppia vulnerabilità (privo di rappresentanza legale in Italia e potenziale vittima di tratta o sfruttamento). La P.G. attiva due canali contestuali:</p>
        <ol class='list-decimal list-inside mt-2 space-y-2 text-sm'>
            <li><strong>Canale Civile/Tutela (Sempre Obbligatorio):</strong> Segnalazione immediata alla Procura Minorile e al Tribunale per i Minorenni per l'apertura della tutela e la nomina del Tutore Volontario ex L. 47/2017 (Legge Zampa), nonché collocamento presso strutture autorizzate e inserimento nel SIM (Sistema Informativo Minori);</li>
            <li><strong>Canale Penale (Solo se autore di reato e imputabile 14-17 anni):</strong> CNR ordinaria alla Procura Minorile con nomina difensore specializzato e ausilio costante del mediatore culturale.</li>
        </ol>
    `,

    // --- TEMPLATES FAX-SIMILE VERBALI AGGIORNATI E NUOVI ---

    'template-segnalazione-ammonimento-12-14': `
        <h4 class='font-semibold text-lg mb-2 text-purple-800'>Fax-Simile: Segnalazione al Questore per Ammonimento Minore 12-14 anni</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]
Prot. N. [NUMERO]                                        [LUOGO], [DATA]

AL SIGNOR QUESTORE DELLA PROVINCIA DI [PROVINCIA]
DIVISIONE POLIZIA ANTICRIMINE - UFFICIO MISURE DI PREVENZIONE

E, p.c.
ALLA PROCURA DELLA REPUBBLICA
PRESSO IL TRIBUNALE PER I MINORENNI DI [COMPETENTE]

OGGETTO: Segnalazione per l'applicazione della misura di prevenzione dell'AMMONIMENTO DEL QUESTORE
(Art. 5 Decreto-Legge 15 settembre 2023, n. 123, convertito con modificazioni dalla Legge 13 novembre 2023, n. 159).

A carico del minore:
- [COGNOME E NOME], nato a [LUOGO] il [DATA], residente a [INDIRIZZO], C.F. [CODICE FISCALE], di anni [ETA: COMPRESA TRA 12 E 14 ANNI NON COMPIUTI].

Esercenti la responsabilità genitoriale:
- Padre: [NOME COGNOME], nato a [LUOGO] il [DATA], residente a [INDIRIZZO], tel. [TELEFONO];
- Madre: [NOME COGNOME], nato a [LUOGO] il [DATA], residente a [INDIRIZZO], tel. [TELEFONO].

Il sottoscritto Uff./Ag. di P.G. [GRADO NOME COGNOME COMANDO], segnala quanto segue:

In data [DATA], alle ore [ORE], in [LUOGO INTERVENTO], questo Comando interveniva per [DESCRIVERE FATTO: es. aggressione, estorsione tra pari, rapina di smartphone, lesioni aggravate, porto ingiustificato di coltello, spaccio].
Dagli accertamenti esperiti e dalle fonti di prova acquisite emergeva la responsabilità del minore sopra generalizzato.

PRESUPPOSTO NORMATIVO:
Il fatto commesso integra gli estremi del delitto p. e p. dall'art. [INDICARE ARTICOLO: es. 628, 629, 582/585, 73 DPR 309/90, 4 L. 110/75], per il quale la legge prevede la pena della reclusione non inferiore nel massimo a 5 anni.
Il minore, avendo un'età compresa tra i 12 e i 14 anni non compiuti, non è imputabile penalmente ex art. 97 c.p.

RICHIAMO ALLA RESPONSABILITÀ GENITORIALE:
Si segnalano le seguenti risultanze relative all'ambiente familiare e alle condotte di vigilanza: [DESCRIVERE COMPORTAMENTO GENITORI, EVENTUALE MANCATA SORVEGLIANZA].
Si rammenta che l'art. 5 c. 2 D.L. 123/2023 prevede l'irrogazione della sanzione amministrativa pecuniaria da 200 a 1.000 euro nei confronti dei soggetti tenuti alla sorveglianza del minore.

Tanto si segnala alla S.V. per l'adozione del formale provvedimento di Ammonimento del Questore nei confronti del minore e per le conseguenti determinazioni di legge.

Si allegano:
1. Annotazione di polizia giudiziaria sui fatti;
2. Dichiarazioni testimoniali o della persona offesa;
3. Verbale di identificazione minore e genitori.

L'Ufficiale/Agente di P.G.
([FIRMA E QUALIFICA])
        </pre>
    `,

    'template-segnalazione-ammonimento-bullismo': `
        <h4 class='font-semibold text-lg mb-2 text-purple-800'>Fax-Simile: Segnalazione / Istanza per Ammonimento per Bullismo (14-17 anni)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]
Prot. N. [NUMERO]                                        [LUOGO], [DATA]

AL SIGNOR QUESTORE DELLA PROVINCIA DI [PROVINCIA]
DIVISIONE POLIZIA ANTICRIMINE

OGGETTO: Segnalazione/Richiesta di Ammonimento del Questore per condotte di bullismo/violenze tra minori.
(Art. 3 e 5 D.L. 123/2023 conv. L. 159/2023 / Art. 8 D.L. 11/2009 / L. 71/2017).

Minore autore del fatto (di età compresa tra 14 e 17 anni):
- [COGNOME E NOME], nato a [LUOGO] il [DATA], residente a [INDIRIZZO].
Esercente potestà: [NOME GENITORI], tel. [TELEFONO].

Minore persona offesa:
- [COGNOME E NOME], nato a [LUOGO] il [DATA], residente a [INDIRIZZO].
Esercente potestà: [NOME GENITORI], tel. [TELEFONO].

ESPOSIZIONE DEI FATTI:
In data [DATA], presso [LUOGO: es. plesso scolastico, parco pubblico], il minore in oggetto poneva in essere reiterate condotte consistite in [DESCRIVERE: percosse art. 581 c.p. / lesioni art. 582 c.p. / minacce art. 612 c.p. / violenza privata art. 610 c.p. / danneggiamento art. 635 c.p. / cyberbullismo].

CONDIZIONE DI PROCEDIBILITÀ:
Si dà atto che per i predetti fatti non è stata formalizzata querela né presentata denuncia penale da parte della persona offesa o dei suoi legali rappresentanti, i quali richiedono espressamente l'ammonimento del Questore quale misura preventiva e dissuasiva.

Si trasmettono gli atti per l'emissione del decreto di Ammonimento e la convocazione del minore e dei genitori.

Si allega:
1. Dichiarazioni rese dalla persona offesa e dai genitori;
2. Documentazione medica/fotografica/messaggistica;
3. Verbale identificazione parti.

L'Ufficiale/Agente di P.G.
([FIRMA E QUALIFICA])
        </pre>
    `,

    'template-verbale-identificazione': `
        <h4 class='font-semibold text-lg mb-2 text-blue-900'>Fax-Simile: Verbale di Identificazione, Domicilio, Difensore e Avvisi (Post Cartabia e D.Lgs. 31/2024)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI IDENTIFICAZIONE DI PERSONA INDAGATA MINORENNE, ELEZIONE/DICHIARAZIONE DI DOMICILIO,
NOMINA DEL DIFENSORE ED INFORMATIVA SUI DIRITTI E SULLA GIUSTIZIA RIPARATIVA
(Art. 349 c.p.p., Art. 161 c.p.p. mod. D.Lgs. 150/2022 e D.Lgs. 31/2024, Art. 11 e 12 D.P.R. 448/88, Artt. 90-bis e 90-ter c.p.p.)

L'anno [ANNO], addì [GIORNO] del mese di [MESE], alle ore [ORE], in [LUOGO UFFICIO].
I sottoscritti Ufficiali/Agenti di P.G. [NOMI, QUALIFICHE, COMANDO] danno atto che dinanzi a loro è presente:

INDAGATO: [COGNOME E NOME], nato a [LUOGO] il [DATA], C.F. [CODICE FISCALE], di anni [ETA: 14-17],
cittadinanza [NAZIONALITÀ], residente a [INDIRIZZO], tel. [CELLULARE], PEC/recapito telematico [EMAIL/PEC],
indagato in ordine al reato p. e p. dall'art. [ARTICOLO REATO] commesso in [LUOGO E DATA].

ASSISTENZA AFFETTIVA (Art. 12 D.P.R. 448/88):
Si dà atto che è presente l'esercente la responsabilità genitoriale:
Sig./Sig.ra [NOME COGNOME], nato/a a [LUOGO] il [DATA], residente a [INDIRIZZO], tel. [TELEFONO], C.F. [CF],
il/la quale viene reso/a edotto/a del motivo dell'intervento e assiste al compimento del presente atto.

IDENTIFICAZIONE (Art. 349 c.p.p.):
L'indagato conferma le generalità di cui sopra, accertate mediante [CARTA IDENTITÀ / PASSAPORTO N. ... / RILIEVI AFIS].

DICHIARAZIONE O ELEZIONE DI DOMICILIO E AVVISI NOTIFICHE (Art. 161 c.p.p. post D.Lgs. 31/2024):
L'indagato e l'esercente potestà vengono formalmente avvertiti che:
1. Ha l'obbligo di comunicare ogni mutamento del domicilio dichiarato o eletto, nonché dei recapiti telefonici e telematici forniti;
2. Le notificazioni successive alla prima (diverse dalla notificazione della citazione a giudizio) SARANNO ESEGUITE MEDIANTE CONSEGNA AL DIFENSORE (di fiducia o d'ufficio nominato);
3. Si invita a dichiarare o eleggere domicilio per le notificazioni.
A tale proposito dichiara: "Dichiaro domicilio presso la mia abitazione di residenza in [INDIRIZZO]" oppure "Eleggo domicilio presso lo studio del difensore nominato".

NOMINA DEL DIFENSORE (Art. 96 c.p.p. e Art. 11 D.P.R. 448/88):
Invitato a nominare un difensore di fiducia, dichiara:
[ ] "Nomino quale difensore di fiducia l'Avv. [NOME COGNOME] del Foro di [FORO], con studio in [INDIRIZZO], tel. [TEL], PEC [PEC]";
[ ] "Non potendo o non intendendo nominare un difensore di fiducia, chiedo che mi venga designato un difensore d'ufficio".
Si procede pertanto alla nomina del difensore d'ufficio attingendo dagli elenchi speciali dei difensori minorili, individuato nell'Avv. [NOME DIFENSORE UFFICIO] del Foro di [FORO], tel. [TEL], PEC [PEC], il quale viene tempestivamente avvisato.

INFORMATIVA SUI DIRITTI (D.Lgs. 121/2018):
Si dà atto che all'indagato e all'esercente potestà viene consegnata comunicazione scritta recante l'elenco dei diritti della persona sottoposta ad indagini nel processo penale minorile.

AVVISO SULLA GIUSTIZIA RIPARATIVA (Artt. 90-bis, 90-ter c.p.p. e Titolo VI D.Lgs. 150/2022):
L'indagato e l'esercente potestà vengono formalmente informati della facoltà di accedere, in ogni stato e grado del procedimento, a percorsi e programmi di giustizia riparativa promossi da appositi Centri pubblici e accreditati, senza che ciò comporti ammissione di colpevolezza.

Fatto, letto, confermato e sottoscritto.
L'Indagato               L'Esercente Potestà             I Verbalizzanti
[FIRMA]                 [FIRMA]                         [FIRME]
        </pre>
    `,

    'template-verbale-arresto': `
        <h4 class='font-semibold text-lg mb-2 text-red-700'>Fax-Simile: Verbale di Arresto in Flagranza / Flagranza Differita di Minorenne</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI ARRESTO FACOLTATIVO IN FLAGRANZA DI MINORENNE
(Art. 16 D.P.R. 448/88 mod. D.L. 123/2023 conv. L. 159/2023, Art. 382 o Art. 382-bis c.p.p. mod. L. 168/2023)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO ARRESTO].
I sottoscritti Uff./Ag. di P.G. [NOMI, QUALIFICHE, COMANDO] danno atto di aver proceduto all'arresto in flagranza di reato del minore:

[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA], C.F. [CF], di anni [ETA: 14-17], residente a [INDIRIZZO].

TITOLO DI REATO E PRESUPPOSTO GIURIDICO:
Arresto eseguito in ordine al delitto p. e p. dall'art. [INDICARE ARTICOLO]:
[ ] Reato punito con la reclusione non inferiore nel massimo a 6 anni (ex art. 23 e 16 c. 1 D.P.R. 448/88 mod. D.L. 123/2023);
[ ] Delitto speciale ammesso ex lege: Art. 73 c. 5 D.P.R. 309/90 (Spaccio lieve) / Art. 336 c. 2 c.p. / Art. 337 c.p. / Art. 380 c. 2 c.p.p.;
[ ] Arresto in FLAGRANZA DIFFERITA ex art. 382-bis c.p.p. (introdotto da L. 168/2023) per il reato di cui all'art. [572 / 612-bis / 387-bis c.p.], compiuto entro le 48 ore precedenti e documentato inequivocabilmente da supporti video/fotografici/telematici repertati.

DESCRIZIONE DEL FATTO E MODALITÀ DELLA CONDOTTA:
Alle ore [ORE], in [LUOGO], il minore [DESCRIZIONE DETTAGLIATA CONDOTTA, PERQUISIZIONE PERSONALE, REPERTI RINVENUTI E SEQUESTRATI].

MOTIVAZIONE DELLA MISURA PRECAUTELARE (Art. 16 comma 3 D.P.R. 448/88):
Si procede alla misura precautelare dell'arresto, sebbene facoltativa per legge, all'esito di puntuale valutazione discrezionale:
1. Gravità del fatto: [specificare concrete modalità lesive, eventuale uso di armi, pervicacia, allarme sociale generato];
2. Età del minore: [anni compiuti, grado di sviluppo cognitivo e comprensione del disvalore];
3. Personalità: [precedenti specifici di polizia, inserimento nel contesto sociale, assenza di controllo genitoriale, condotta aggressiva e non collaborativa].

ADEMPIMENTI E COMUNICAZIONI OBBLIGATORIE:
Il minore è stato condotto presso questi Uffici e collocato in locali idonei e rigorosamente separati dai maggiorenni (art. 20 D.Lgs. 272/89).
Dell'avvenuto arresto è stato dato IMMEDIATO avviso telefonico:
1. Al PM di turno c/o Procura della Repubblica presso il Tribunale per i Minorenni [COMPETENTE], Dott. [NOME PM], alle ore [ORE], il quale disponeva [es. traduzione presso il Centro di Prima Accoglienza (CPA) di... / permanenza a casa];
2. Agli esercenti la potestà genitoriale, Sig.ri [NOMI GENITORI], alle ore [ORE];
3. Al Difensore [DI FIDUCIA / D'UFFICIO], Avv. [NOME DIFENSORE], alle ore [ORE];
4. Ai Servizi Minorili dell'Amministrazione della Giustizia (USSM) di [SEDE], alle ore [ORE].

Copia del presente verbale è trasmessa al PM Minorile entro 24 ore dall'arresto per la richiesta di convalida al GIP minorile.

Fatto, letto, confermato e sottoscritto.
L'Arrestato [Sottoscrive/Rifiuta]         I Verbalizzanti
[FIRMA]                                  [FIRME]
        </pre>
    `,

    'template-fermo': `
        <h4 class='font-semibold text-lg mb-2 text-red-700'>Fax-Simile: Verbale di Fermo di Minorenne Indiziato di Delitto</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI FERMO DI MINORENNE INDIZIATO DI DELITTO
(Art. 17 D.P.R. 448/88, Art. 384 c.p.p., mod. D.L. 123/2023)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO FERMO].
I sottoscritti Uff./Ag. di P.G. [NOMI, QUALIFICHE, COMANDO] danno atto di aver proceduto al fermo del minore:

[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA], C.F. [CF], di anni [ETA: 14-17], residente a [INDIRIZZO].

PRESUPPOSTI DI LEGGE DEL FERMO:
1. Gravi indizi di colpevolezza in ordine al delitto p. e p. dall'art. [ARTICOLO REATO] (pena reclusione max >= 6 anni e min >= 2 anni), emergenti da: [DESCRIZIONE ELEMENTI PROBATORI: rilievi, testimonianze, telecamere, riconoscimenti];
2. Concreto e attuale pericolo di fuga, desunto da: [assenza fissa dimora, possesso di titoli di viaggio per l'estero, condotte volte a rendersi irreperibile];
3. Valutazione discrezionale ex art. 16 c. 3 DPR 448/88 fondata sulla gravità del reato, sull'età e sulla spiccata pericolosità desunta dalla personalità del minore.

ADEMPIMENTI E AVVISI:
Il fermato è stato trattenuto in camera di sicurezza idonea e separata da adulti.
Dato immediato avviso (telefonico):
1. Al PM di turno c/o Procura Minorenni [COMPETENTE], Dott. [NOME PM], ore [ORE], che disponeva [collocamento in CPA / Comunità];
2. Ai genitori, Sig.ri [NOMI], ore [ORE];
3. Al Difensore [FIDUCIA/UFFICIO], Avv. [NOME], ore [ORE];
4. Ai Servizi Minorili della Giustizia (USSM), ore [ORE].

Verbale trasmesso al PM entro 24 ore.
Fatto, letto, confermato e sottoscritto.
Il Fermato                               I Verbalizzanti
[FIRMA]                                  [FIRME]
        </pre>
    `,

    'template-verbale-accompagnamento': `
        <h4 class='font-semibold text-lg mb-2 text-orange-700'>Fax-Simile: Verbale di Accompagnamento a seguito di Flagranza (Art. 18-bis DPR 448/88)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI ACCOMPAGNAMENTO A SEGUITO DI FLAGRANZA
(Art. 18-bis D.P.R. 448/88 mod. D.L. 123/2023 conv. L. 159/2023)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO FATTO].
I sottoscritti Uff./Ag. di P.G. [NOMI, QUALIFICHE, COMANDO] danno atto che alle ore [ORE] il minore:

[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA], C.F. [CF], di anni [ETA: 14-17], residente a [INDIRIZZO],

è stato sorpreso in stato di flagranza del delitto non colposo p. e p. dall'art. [ARTICOLO REATO]:
[ ] Delitto punito con la reclusione non inferiore nel massimo a 3 ANNI;
[ ] Delitto speciale: Art. 4 L. 110/1975 (Porto oggetti atti ad offendere/armi) / Art. 73 c. 5 D.P.R. 309/90 (Spaccio lieve) / Art. 624-625 c.p. (Furto) / Art. 336 c. 1 c.p. (Violenza/Minaccia P.U.) / Art. 582 c.p. (Lesioni personali).

DESCRIZIONE CONDOTTA:
[Descrivere sinteticamente il fatto accertato sul posto].

MOTIVAZIONE DELL'ACCOMPAGNAMENTO:
Valutati i presupposti dell'art. 18-bis D.P.R. 448/88, non ricorrendo le condizioni per procedere all'arresto facoltativo ma rendendosi indispensabile assicurare la pronta riconsegna del minore alla famiglia per l'interruzione della condotta illecita, si è proceduto ad accompagnare il minore presso questi Uffici per la redazione degli atti e l'affidamento agli esercenti la potestà (trattenimento per il tempo strettamente necessario e non oltre 12 ore).

COMUNICAZIONI IMMEDIATE:
1. PM di turno c/o Procura della Repubblica presso il Tribunale per i Minorenni [COMPETENTE], Dott. [NOME PM], notiziato alle ore [ORE];
2. Esercenti la responsabilità genitoriale invitati immediatamente a presentarsi per la presa in consegna;
3. Difensore [di fiducia/d'ufficio specializzato], Avv. [NOME].

Il presente verbale è trasmesso senza ritardo al PM per la richiesta di convalida.
Fatto, letto, confermato e sottoscritto.
Il Minore                                I Verbalizzanti
[FIRMA]                                  [FIRME]
        </pre>
    `,

    'template-verbale-consegna': `
        <h4 class='font-semibold text-lg mb-2 text-orange-700'>Fax-Simile: Verbale di Consegna Minore con Diffida (Art. 18-bis c. 2 DPR 448/88)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI CONSEGNA DEL MINORE ALL'ESERCENTE LA RESPONSABILITÀ GENITORIALE
(Art. 18-bis comma 2 D.P.R. 448/88)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO UFFICIO].
I sottoscritti Uff./Ag. di P.G. [NOMI, QUALIFICHE, COMANDO] danno atto che, a seguito di accompagnamento a seguito di flagranza ex art. 18-bis D.P.R. 448/88, il minore:

[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA],

viene in data odierna, alle ore [ORE], formalmente consegnato a:
Sig./Sig.ra [NOME COGNOME], nato/a a [LUOGO] il [DATA], residente a [INDIRIZZO], tel. [TELEFONO],
in qualità di [genitore / esercente la responsabilità genitoriale / affidatario].

DIFFIDA ED AVVERTIMENTI DI LEGGE:
Il Sig./La Sig.ra sopra generalizzato/a viene formalmente e solennemente avvertito/a, ai sensi dell'art. 18-bis comma 2 D.P.R. 448/88, dei seguenti specifici obblighi di legge:
1. TENERE IL MINORE A COSTANTE DISPOSIZIONE DEL PUBBLICO MINISTERO presso il Tribunale per i Minorenni [COMPETENTE];
2. VIGILARE ATTIVAMENTE SUL COMPORTAMENTO DEL MINORE.

L'affidatario dichiara: "Prendo in consegna il minore e mi impegno a rispettare gli obblighi di vigilanza impostimi dalla legge".

Fatto, letto, confermato e sottoscritto.
L'Affidatario Consegna                   I Verbalizzanti
[FIRMA]                                  [FIRME]
        </pre>
    `,

    'template-segnalazione-pregiudizio': `
        <h4 class='font-semibold text-lg mb-2 text-blue-900'>Fax-Simile: Segnalazione di Pregiudizio e Collocamento d'Urgenza (Art. 403 c.c. / Art. 25 RDL 1404/34)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]
Prot. N. [NUMERO]                                        [LUOGO], [DATA]

ALLA PROCURA DELLA REPUBBLICA
PRESSO IL TRIBUNALE PER I MINORENNI DI [COMPETENTE]
(Ufficio Civile / Trattazione Minori)

E, per opportuna conoscenza e competenza:
AI SERVIZI SOCIALI DEL COMUNE DI [COMUNE COMPETENTE]

OGGETTO: Segnalazione motivata di grave situazione di pregiudizio e provvedimento urgente di collocamento
(Art. 403 c.c. novellato da L. 206/2021 e D.Lgs. 149/2022 / Art. 25 R.D.L. 1404/1934).

Minore:
- [COGNOME E NOME], nato a [LUOGO] il [DATA], C.F. [CF], di anni [ETA: INFRAQUATTORDICENNE], residente a [INDIRIZZO].
Nucleo Familiare:
- Padre: [NOME], nato a [LUOGO] il [DATA];
- Madre: [NOME], nato a [LUOGO] il [DATA].

ESPOSIZIONE DEI FATTI E CONDOTTA RILEVATA:
In data odierna, alle ore [ORE], questo Ufficio interveniva in [LUOGO INTERVENTO] per [MOTIVO: es. furto, danneggiamenti, rissa, stato di abbandono].
Dagli accertamenti risultava che il minore infraquattordicenne [NOME] poneva in essere la condotta di [DESCRIVERE].
Stante l'età inferiore ai 14 anni, il minore NON è imputabile ai sensi dell'art. 97 c.p.

QUADRO DI PREGIUDIZIO ED INIDONEITÀ GENITORIALE:
Sul posto e nell'immediatezza si constatava una situazione di grave pericolo per l'incolumità psicofisica ed evolutiva del minore in quanto:
[Descrivere puntualmente: genitori irreperibili / palesemente inidonei perché in stato di ebbrezza alcolica o stupefacenti / abitazione fatiscente / violenza domestica / coinvolgimento del minore in attività illecite su induzione familiare].

PROVVEDIMENTI URGENTI ADOTTATI:
[ ] Affidamento temporaneo ai genitori previa formale diffida ai doveri di sorveglianza e contestuale segnalazione ai Servizi Sociali;
[ ] COLLOCAMENTO IN LUOGO SICURO EX ART. 403 C.C.: ravvisandosi un concreto ed imminente pericolo, la P.G. provvedeva al collocamento provvisorio del minore presso [NOME COMUNITÀ / STRUTTURA RESIDENZIALE PER MINORI], sita in [INDIRIZZO].

SI TRASMETTE IL PRESENTE ATTO ENTRO IL TERMINE PERENTORIO DI 24 ORE DALL'AVVENUTO COLLOCAMENTO per la convalida del Pubblico Ministero e la successiva pronuncia del Tribunale per i Minorenni.

Si allega:
1. Verbale di identificazione e accertamento fatti;
2. Annotazione di servizio con documentazione fotografica;
3. Verbale di avvenuto collocamento in luogo sicuro.

L'Ufficiale/Agente di P.G.
([FIRMA E QUALIFICA])
        </pre>
    `,

    'template-cnr': `
        <h4 class='font-semibold text-lg mb-2 text-blue-900'>Fax-Simile: Comunicazione Notizia di Reato a carico di Minorenne (Art. 347 c.p.p. / Art. 9 DPR 448/88)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]
Prot. N. [NUMERO]                                        [LUOGO], [DATA]

ALLA PROCURA DELLA REPUBBLICA
PRESSO IL TRIBUNALE PER I MINORENNI DI [COMPETENTE]

OGGETTO: Comunicazione di Notizia di Reato a carico di persona minorenne
(Art. 347 c.p.p., Art. 9 D.P.R. 448/88).

INDAGATO:
- [COGNOME E NOME], nato a [LUOGO] il [DATA], C.F. [CF], di anni [ETA], residente a [INDIRIZZO], tel. [TEL].
- Esercenti la potestà genitoriale: Sigg.ri [NOMI, RECAPITI TELEFONICI E INDIRIZZI].
- Difensore: Avv. [NOME COGNOME] del Foro di [FORO] (di fiducia/d'ufficio dagli elenchi dedicati minorili).

PERSONA OFFESA:
- [COGNOME E NOME], nato a [LUOGO] il [DATA], residente a [INDIRIZZO], tel. [TEL].
(Specificare se anch'essa minorenne o soggetto vulnerabile).

REATO PER CUI SI PROCEDE:
Delitto p. e p. dall'art. [ARTICOLO/I] c.p. [es. 624-625 c.p. Furto aggravato / 73 DPR 309/90 / 337 c.p.] perché [SINTESI FATTO].

FATTO E FONTI DI PROVA:
In data [DATA], alle ore [ORE], in [LUOGO], il minore [DESCRIZIONE DETTAGLIATA].
Attività svolta ed elementi probatori: [immagini videosorveglianza, rilievi perquisizione/sequestro, dichiarazioni persone informate].

CONDIZIONI PERSONALI E AMBIENTALI DEL MINORE (Art. 9 D.P.R. 448/88):
In ottemperanza all'obbligo di fornire al PM elementi sulla personalità del minore e sul contesto sociale:
- Condizione di scolarizzazione / occupazione: [studente presso...];
- Condizione del nucleo familiare: [stabile, assente, conflittuale];
- Condotta di vita e precedenti di polizia: [prima devianza / recidiva / legami con gruppi devianti];
- Comportamento tenuto durante l'intervento di PG: [collaborativo, dispiaciuto, ostile, aggressivo].

MISURE PRECAUTELARI ADOTTATE:
[ ] Nessuna (indagato in stato di libertà);
[ ] Arresto facoltativo in flagranza (verbale allegato);
[ ] Accompagnamento a seguito di flagranza e consegna ai genitori (verbale allegato);
[ ] Fermo di indiziato di delitto (verbale allegato).

Si allegano i seguenti atti:
1. Verbale di Identificazione, Elezione Domicilio, Nomina Difensore e Avviso Giustizia Riparativa;
2. Eventuale Verbale di Perquisizione e Sequestro con allegato repertorio cose;
3. Annotazione dettagliata di servizio;
4. Supporti ottici/informatici contenenti registrazioni o rilievi.

L'Ufficiale di P.G.
([FIRMA E QUALIFICA])
        </pre>
    `,

    'template-msna-tutela': `
        <h4 class='font-semibold text-lg mb-2 text-yellow-800'>Fax-Simile: Segnalazione per Apertura Tutela Minore Straniero Non Accompagnato</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]
Prot. N. [NUMERO]                                        [LUOGO], [DATA]

ALLA PROCURA DELLA REPUBBLICA
PRESSO IL TRIBUNALE PER I MINORENNI DI [COMPETENTE]
(Ufficio Tutele Civili)

AL TRIBUNALE PER I MINORENNI DI [COMPETENTE] - UFFICIO TUTELE
E AI SERVIZI SOCIALI DEL COMUNE DI [COMUNE]

OGGETTO: Segnalazione di rintraccio di Minore Straniero Non Accompagnato (MSNA) e richiesta apertura tutela
(Art. 343 c.c., Legge 7 aprile 2017 n. 47 c.d. Legge Zampa, D.Lgs. 142/2015).

Il sottoscritto Uff./Ag. di P.G. [GRADO NOME COGNOME COMANDO] segnala che in data odierna, alle ore [ORE], in [LUOGO RINTRACCIO], è stato rintracciato il seguente soggetto:

Dati Dichiarati:
- Soggetto dichiarante il nome di: [NOME DICHIARATO],
- Nato presumibilmente il [DATA DICHIARATA], a [LUOGO/STATO DICHIARATO],
- Nazionalità: [NAZIONALITÀ DICHIARATA],
- Stato Documentale: [PRIVATO DI DOCUMENTI / DICHIARA DI NON AVER MAI AVUTO PASSAPORTO].

ASSISTENZA LINGUISTICA E CULTURALE:
Tutte le operazioni si sono svolte con l'assistenza del mediatore culturale qualificato di lingua [LINGUA], Sig. [NOME MEDIATORE].

ACCERTAMENTI E PROVVEDIMENTI IMMEDIATI:
Il minore dichiarante è stato sottoposto a visita medica di primo soccorso e rifocillato.
Non sussistendo elementi contrari e vigendo il principio del favor minoris (Art. 8 DPR 448/88), il soggetto è stato collocato presso la struttura governativa/comunale di prima accoglienza per minori denominata "[NOME STRUTTURA]", sita in [INDIRIZZO], tel. [TEL].

Si richiede alla S.V. l'apertura della tutela civile e la nomina di un tutore legale ai sensi della Legge 47/2017.

(Eventuale dubbio sull'età ex art. 19-bis D.Lgs. 142/2015 mod. D.L. 133/2023):
Si fa presente che permangono fondati dubbi sulla minore età del soggetto per i seguenti elementi fisici ed antropometrici: [DESCRIVERE]. Si richiede al PM Minorile autorizzazione per accertamento socio-sanitario multidisciplinare.

L'Ufficiale/Agente di P.G.
([FIRMA E QUALIFICA])
        </pre>
    `,

    'template-cnr-misto-minori': `
        <h4 class='font-semibold text-lg mb-2 text-red-700'>Fax-Simile: CNR (Concorso Gruppo Misto) - PROCURA MINORILE</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]
Prot. N. [NUMERO]                                        [LUOGO], [DATA]

ALLA PROCURA DELLA REPUBBLICA
PRESSO IL TRIBUNALE PER I MINORENNI DI [COMPETENTE]

OGGETTO: Comunicazione Notizia di Reato (Art. 347 c.p.p., Art. 14 c.p.p.)
(Fatto commesso in concorso con soggetti maggiorenni - Fascicolo Stralciato Minori).

INDAGATO MINORENNE (Procedimento a carico):
- [COGNOME E NOME], nato a [LUOGO] il [DATA], residente a [INDIRIZZO], C.F. [CF].
Genitori: [NOMI E CONTATTI].
Difensore: Avv. [NOME DIFENSORE] (di fiducia/ufficio elenchi minorili).

CO-INDAGATI MAGGIORENNI (Indicati ai soli fini di completezza storica):
1. [COGNOME E NOME ADULTO], nato a [LUOGO] il [DATA];
2. [COGNOME E NOME ADULTO], nato a [LUOGO] il [DATA].
(Per i quali si procede SEPARATAMENTE con distinta CNR trasmessa in pari data alla Procura Ordinaria di [COMPETENTE]).

REATO IN CONCORSO:
Artt. 110, [ARTICOLI REATO] c.p. perché in concorso materiale tra loro [DESCRIZIONE CONDOTTA].

SEPARAZIONE OBBLIGATORIA (Art. 14 c.p.p.):
Si dà atto che, in ossequio al principio inderogabile del divieto di connessione tra procedimenti a carico di minori e procedimenti a carico di maggiorenni, gli atti vengono trasmessi a codesta Autorità limitatamente alla posizione del minore.

Si allegano tutti i verbali concernenti il minore.

L'Ufficiale di P.G.
([FIRMA])
        </pre>
    `,

    'template-cnr-misto-adulti': `
        <h4 class='font-semibold text-lg mb-2 text-red-700'>Fax-Simile: CNR (Concorso Gruppo Misto) - PROCURA ORDINARIA</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]
Prot. N. [NUMERO]                                        [LUOGO], [DATA]

ALLA PROCURA DELLA REPUBBLICA
PRESSO IL TRIBUNALE ORDINARIO DI [COMPETENTE]

OGGETTO: Comunicazione Notizia di Reato (Art. 347 c.p.p., Art. 14 c.p.p.)
(Fatto commesso in concorso con soggetto minorenne - Fascicolo Ordinario Adulti).

INDAGATI MAGGIORENNI (Procedimento a carico):
1. [COGNOME E NOME], nato a [LUOGO] il [DATA], residente a [INDIRIZZO];
2. [COGNOME E NOME], nato a [LUOGO] il [DATA], residente a [INDIRIZZO].

CO-INDAGATO MINORENNE (Ai soli fini di contestualizzazione del concorso):
- [COGNOME E NOME MINORE], nato a [LUOGO] il [DATA].
(La cui posizione è stata formalmente stralciata ed è oggetto di separata CNR trasmessa in pari data alla Procura della Repubblica presso il Tribunale per i Minorenni di [COMPETENTE]).

REATO:
Artt. 110, [ARTICOLI] c.p. (eventuale art. 111 o 112 c.p. per determinazione/concorso del minore).

Si allegano gli atti relativi agli indagati maggiorenni.

L'Ufficiale di P.G.
([FIRMA])
        </pre>
    `,

    'template-fotosegnalamento': `
        <h4 class='font-semibold text-lg mb-2 text-blue-900'>Fax-Simile: Verbale Rilievi Fotodattiloscopici e Segnalamento (14-17 anni)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI RILIEVI FOTODATTILOSCOPICI ED ANTROPOMETRICI
(Art. 349 c.p.p., Art. 7-bis D.L. 144/2005 conv. L. 155/2005, Art. 20 D.Lgs. 272/89)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO UFFICIO].
I sottoscritti Uff./Ag. di P.G. [NOMI, QUALIFICHE, COMANDO] danno atto di aver proceduto ai rilievi fotodattiloscopici, descrittivi ed antropometrici a carico del minore:

[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA], C.F. [CF], di anni [ETA: 14-17].

MOTIVO:
Si procede ai rilievi in quanto:
[ ] Indispensabile per la certa identificazione del minore;
[ ] Rifiuto o fornitura di generalità dubbie o false;
[ ] Procedimento per reato di particolare allarme sociale (D.L. 123/2023).

AVVISI E GARANZIE:
1. Notiziato il PM di turno c/o Procura Minorenni [COMPETENTE], Dott. [NOME PM], ore [ORE];
2. Avvisato l'esercente potestà genitoriale Sig./Sig.ra [NOME], ore [ORE], presente/assente;
3. Avvisato il Difensore Avv. [NOME], ore [ORE], presente/assente.

CAUTELE RISERVATEZZA:
I rilievi si sono svolti in locali interni riservati, senza esposizione a curiosità pubblica o a soggetti estranei, con l'osservanza delle cautele a tutela della personalità del minore ex art. 20 D.Lgs. 272/89.

Fatto, letto, confermato e sottoscritto.
L'Indagato               L'Esercente Potestà / Difensore           I Verbalizzanti
[FIRMA]                 [FIRMA]                                   [FIRME]
        </pre>
    `,

    'template-fotosegnalamento-infra14': `
        <h4 class='font-semibold text-lg mb-2 text-yellow-800'>Fax-Simile: Verbale Rilievi Dattiloscopici a Sola Finalità Identificativa (Minore < 14 anni)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI RILIEVI DATTILOSCOPICI A FINI ESCLUSIVAMENTE IDENTIFICATIVI
(Art. 349 c.p.p., Principi di Tutela del Minore non Imputabile)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO UFFICIO].
I sottoscritti Uff./Ag. di P.G. [NOMI, QUALIFICHE, COMANDO] danno atto di procedere ai rilievi dattiloscopici nei confronti di:

Minore dichiaratosi per [COGNOME E NOME], nato presumibilmente a [LUOGO] il [DATA], di anni [ETA < 14].

PRESUPPOSTO ECCEZIONALE:
Stante la non imputabilità assoluta del minore (art. 97 c.p.), i rilievi NON hanno finalità di polizia giudiziaria penale né di inserimento in banche dati di pregiudicati, bensì vengono svolti quale UNICO MEZZO UTILE E STRAORDINARIO PER L'IDENTIFICAZIONE CERTA ai fini della riconsegna alla famiglia o della tutela civile ex art. 403 c.c.

AUTORIZZAZIONE PM MINORILE:
Delle operazioni è stato dato preventivo avviso al PM di turno c/o Procura della Repubblica presso il Tribunale per i Minorenni [COMPETENTE], Dott. [NOME PM], che ne ha preso atto autorizzandone lo svolgimento per le esclusive finalità tutelari.

È presente l'esercente potestà o il mediatore culturale Sig./Sig.ra [NOME].
I rilievi si svolgono con modalità rassicuranti e con la massima salvaguardia psicologica del fanciullo.

Fatto, letto, confermato e sottoscritto.
L'Esercente / Mediatore                  I Verbalizzanti
[FIRMA]                                  [FIRME]
        </pre>
    `,

    'template-accompagnamento-ident': `
        <h4 class='font-semibold text-lg mb-2 text-yellow-800'>Fax-Simile: Verbale di Accompagnamento Coattivo per Identificazione (Art. 349 c.p.p.)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI ACCOMPAGNAMENTO COATTIVO IN UFFICIO PER IDENTIFICAZIONE
(Art. 349 commi 4 e 5 c.p.p., Art. 11 D.Lgs. 121/2018)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO CONTROLLO].
I sottoscritti Uff./Ag. di P.G. [NOMI, QUALIFICHE, COMANDO] danno atto che nel corso di un controllo di polizia sul soggetto minore:

[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA], residente a [INDIRIZZO],

quest'ultimo:
[ ] Rifiutava categoricamente di fornire le proprie generalità;
[ ] Forniva generalità palesemente false o prive di riscontro documentale;
[ ] Era sprovvisto di qualsiasi documento identificativo in circostanze sospette.

Pertanto, si procedeva ad accompagnarlo coattivamente presso gli Uffici del Comando per procedere alla sua certa identificazione mediante rilievi e riscontri.

COMUNICAZIONI OBBLIGATORIE:
Dell'accompagnamento (iniziato alle ore [ORE]) è stato dato immediato avviso:
1. Al PM di turno c/o Procura Minorenni [COMPETENTE], Dott. [NOME PM], ore [ORE];
2. Al Difensore d'ufficio (elenchi minorili specializzati), Avv. [NOME], ore [ORE];
3. Agli esercenti la responsabilità genitoriale, Sig.ri [NOMI], ore [ORE].

CESSAZIONE DEL TRATTENIMENTO:
Il trattenimento in ufficio (durato complessivamente ore [N], nel limite inderogabile delle 12 ore) cessava alle ore [ORE] a seguito di compiuta identificazione, e il minore veniva affidato ai genitori.

Fatto, letto, confermato e sottoscritto.
Il Minore               L'Esercente Potestà             I Verbalizzanti
[FIRMA]                 [FIRMA]                         [FIRME]
        </pre>
    `,

    'template-perquisizione': `
        <h4 class='font-semibold text-lg mb-2 text-blue-900'>Fax-Simile: Verbale di Perquisizione Personale o Locale (Art. 352 c.p.p., Art. 41 TULPS)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI PERQUISIZIONE PERSONALE / LOCALE D'INIZIATIVA
(Art. 352 c.p.p., Art. 41 T.U.L.P.S., Art. 103 D.P.R. 309/90, Art. 114 Disp. Att. c.p.p., Art. 12 D.P.R. 448/88)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO].
I sottoscritti Uff./Ag. di P.G. [NOMI, QUALIFICHE, COMANDO] danno atto che, sussistendo:
[ ] Stato di flagranza del delitto di [REATO];
[ ] Fondato motivo di ritenere che sul minore o nei luoghi si trovino occultate armi, munizioni o esplosivi (ex art. 41 TULPS);
[ ] Fondato motivo di ritenere che siano occultate sostanze stupefacenti (ex art. 103 DPR 309/90).

Si procedeva a perquisizione:
[ ] PERSONALE a carico di: [COGNOME E NOME MINORE], nato a [LUOGO] il [DATA];
[ ] LOCALE presso: [INDIRIZZO, VEICOLO O LOCALE NELLA DISPONIBILITÀ DEL MINORE].

AVVISI E GARANZIE:
Prima di iniziare le operazioni, il minore è stato avvisato della facoltà di farsi assistere da un difensore di fiducia immediatamente reperibile e dall'esercente la responsabilità genitoriale (Art. 12 DPR 448/88).
Dichiarazioni in merito: [Rinuncia / Contattato genitore o difensore che presenziava o non presenziava].

ESITO:
[ ] NEGATIVO: nulla di illecito o attinente al reato è stato rinvenuto.
[ ] POSITIVO: è stato rinvenuto quanto segue: [DESCRIVERE DETTAGLIATAMENTE COSE RINVENUTE, QUANTITÀ, LUOGO ESATTO DI OCCULTAMENTO].
Le cose rinvenute sono sottoposte a sequestro giudiziario con separato verbale.

Copia del presente verbale è rilasciata al minore e all'esercente potestà presente.
Verbale trasmesso al PM Minorile entro 48 ore per la convalida.

Fatto, letto, confermato e sottoscritto.
L'Indagato               L'Esercente / Difensore          I Verbalizzanti
[FIRMA]                 [FIRMA]                         [FIRME]
        </pre>
    `,

    'template-sequestro': `
        <h4 class='font-semibold text-lg mb-2 text-blue-900'>Fax-Simile: Verbale di Sequestro Penale (Art. 354 c.p.p.)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI SEQUESTRO PROBATORIO D'INIZIATIVA
(Art. 354 c.p.p., Art. 355 c.p.p.)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO].
I sottoscritti Uff./Ag. di P.G. [NOMI, QUALIFICHE, COMANDO] danno atto che, in relazione al reato p. e p. dall'art. [ARTICOLO REATO], a carico del minore [COGNOME E NOME], a seguito di [perquisizione / rinvenimento], si procede al sequestro delle sottoelencate cose costituenti corpo del reato o cose pertinenti al reato:

1. [DESCRIZIONE DETTAGLIATA REPERTO N. 1: marca, matricola, colore, peso, stato di conservazione];
2. [DESCRIZIONE DETTAGLIATA REPERTO N. 2];

Le cose sequestrate vengono debitamente numerate, descritte, custodite in buste di sicurezza antieffrazione sigillate e depositate presso l'Ufficio Corpi di Reato a disposizione dell'A.G. minorile.
Copia del verbale viene rilasciata all'interessato.
Trasmesso al PM Minorile entro 48 ore per la convalida.

Fatto, letto, confermato e sottoscritto.
L'Interessato            L'Esercente / Difensore          I Verbalizzanti
[FIRMA]                 [FIRMA]                         [FIRME]
        </pre>
    `,

    'template-sit-indagato': `
        <h4 class='font-semibold text-lg mb-2 text-red-700'>Fax-Simile: Verbale di Sommarie Informazioni Minore Indagato (Art. 350 c.p.p. e Art. 12 DPR 448/88)</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI ASSUNZIONE DI SOMMARIE INFORMAZIONI DA MINORE INDAGATO
(Art. 350 c.p.p., Art. 12 D.P.R. 448/88, Art. 64 c.p.p.)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO UFFICIO].
I sottoscritti Uff./Ag. di P.G. [NOMI, QUALIFICHE, COMANDO] danno atto che si procede ad assumere sommarie informazioni da:

[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA], indagato in ordine al reato di cui all'art. [ARTICOLO].

PRESENZE OBBLIGATORIE A PENA DI NULLITÀ ASSOLUTA:
1. È presente il Difensore dell'indagato: Avv. [NOME COGNOME] (di fiducia / d'ufficio nominato);
2. È presente l'esercente la responsabilità genitoriale: Sig./Sig.ra [NOME GENITORE].

AVVERTIMENTI EX ART. 64 C.P.P.:
Il minore, assistito dal difensore e dal genitore, viene espressamente e chiaramente reso edotto che:
a) Le sue dichiarazioni potranno sempre essere utilizzate nei suoi confronti;
b) Ha facoltà di non rispondere ad alcuna domanda, ma il procedimento seguirà in ogni caso il suo corso;
c) Se renderà dichiarazioni su fatti che concernono la responsabilità di altri, assumerà, in ordine a tali fatti, l'ufficio di testimone.

Il minore dichiara: "Ho compreso gli avvertimenti e intendo rispondere alle domande / intendo avvalermi della facoltà di non rispondere".

A DOMANDA RISPONDE:
... [TRASCRIZIONE LETTERALE DI DOMANDE E RISPOSTE] ...

Fatto, letto, confermato e sottoscritto.
L'Indagato               Il Difensore                    L'Esercente Potestà        I Verbalizzanti
[FIRMA]                 [FIRMA]                         [FIRMA]                    [FIRME]
        </pre>
    `,

    'template-spontanee': `
        <h4 class='font-semibold text-lg mb-2'>Fax-Simile: Verbale di Dichiarazioni Spontanee Rese dal Minore Indagato</h4>
        <pre>
[INTESTAZIONE UFFICIO/COMANDO]

VERBALE DI RICEZIONE DI SPONTANEE DICHIARAZIONI RESE DA MINORE INDAGATO
(Art. 350 comma 7 c.p.p.)

L'anno [ANNO], addì [GIORNO] [MESE], alle ore [ORE], in [LUOGO UFFICIO].
I sottoscritti Uff./Ag. di P.G. [NOMI, QUALIFICHE, COMANDO] danno atto che il minore indagato:

[COGNOME E NOME MINORE], nato a [LUOGO] il [DATA],

trovandosi presso questi uffici per [INDICARE ATTO: es. identificazione], spontaneamente e di propria iniziativa, in presenza [del genitore / del difensore se presente], senza che gli sia stata formulata alcuna domanda o contestazione sui fatti, ha dichiarato quanto segue:

"[TRASCRIZIONE INTEGRALE DELLE PAROLE RESE SPONTANEAMENTE DAL MINORE]"

I verbalizzanti attestano che le dichiarazioni non sono state in alcun modo sollecitate né provocate.
Fatto, letto, confermato e sottoscritto.
Il Dichiarante           L'Esercente / Difensore          I Verbalizzanti
[FIRMA]                 [FIRMA]                         [FIRME]
        </pre>
    `
};
