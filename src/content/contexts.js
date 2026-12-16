export const CONTEXTS = [
  /* =========================================================================
     1. OGGETTO DI DESIGN — LAMPADA IN OTTONE (lamp)
     ========================================================================= */
  {
    id: 'lamp',
    icon: 'bi-lamp',
    palette: {
      accent: '#8A6B3F',
      deep: '#231F1A',
      surface: '#F7F4EE',
      border: '#E5DEC9',
      soft: '#EFE7D8',
    },
    it: {
      tabLabel: 'Oggetto di design',
      lockedPrice: '€ 680',
      brandName: 'Atelier Solis',
      functional: {
        brandMeta: 'Illuminazione · Catalogo 2026',
        navLinks: ['Catalogo', 'Tavolo', 'Specifiche', 'Assistenza'],
        headerUtility: 'Carrello (0)',
        headerUtilityIcon: 'bi-bag',
        visualBadge: 'Disponibile · 5 gg',
        visualDimensions: 'H 34 cm · Ø 19 cm · 2,4 kg',
        visualTags: ['Ottone massiccio', 'LED 2700K CRI 95', 'Dimmer integrato'],
        eyebrow: 'Lampada da tavolo · Cod. SL-04',
        title: 'Solis 04 — Lampada da tavolo in ottone e vetro opalino',
        description:
          'Lampada da tavolo con corpo in ottone massiccio spazzolato e diffusore in vetro opalino soffiato. Sorgente LED calda (2700K) con dimmer integrato, pensata per scrivanie, comodini e zone lettura.',
        priceAmount: '€ 680',
        priceUnit: 'IVA inclusa',
        priceTerms: [
          'Spedizione tracciata gratuita (5 gg lavorativi)',
          'Garanzia 5 anni · Reso entro 30 giorni',
        ],
        specsTitle: 'Specifiche tecniche',
        specs: [
          { label: 'Materiali', value: 'Ottone massiccio · Vetro soffiato' },
          { label: 'Sorgente', value: 'LED integrato 2700K · CRI 95' },
          { label: 'Dimensioni', value: 'H 34 cm · Ø 19 cm · 2,4 kg' },
          { label: 'Produzione', value: 'Vicenza · Serie numerata' },
        ],
        primaryCta: 'Aggiungi al carrello',
        primaryCtaIcon: 'bi-bag-plus',
        secondaryCta: 'Scarica scheda tecnica',
        ctaMicroNote: 'Pagamento sicuro · Fatturazione aziendale disponibile',
      },
      editorial: {
        brandMeta: 'Vicenza · Edizione permanente',
        navLinks: ['Collezione', 'Bottega', 'Archivio'],
        editionCode: 'OGGETTO N° 04 · OTTONE E VETRO SOFFIATO',
        visualCaption: 'Solis N° 04 — Ottone massiccio tornito a Vicenza, diffusore soffiato a bocca',
        headline: 'Una luce pensata per accompagnare la sera,',
        headlineItalic: 'non per invadere la stanza.',
        lead:
          'Tornita a Vicenza da un blocco pieno di ottone spazzolato a mano e completata da un vetro opalino soffiato a bocca, Solis N° 04 diffonde una luce calda a 2700K fedele ai colori naturali (CRI 95). L’ottone lasciato al naturale si scurisce lentamente con l’uso, rendendo ogni lampada diversa col passare degli anni.',
        rtbs: [
          { label: 'Lavorazione', value: 'Ottone tornito e rifinito a mano a Vicenza, con numero progressivo inciso sotto la base' },
          { label: 'Luce', value: 'Vetro opalino soffiato a bocca, LED 2700K (CRI 95) con regolatore d’intensità' },
          { label: 'Dimensioni', value: 'Altezza 34 cm, diametro 19 cm, peso 2,4 kg' },
        ],
        priceLabel: 'Edizione permanente',
        priceAmount: '€ 680',
        priceDetail: 'IVA inclusa · Consegna assicurata in 5 giorni lavorativi · Garanzia 5 anni',
        primaryCta: 'Ordina Solis N° 04',
        secondaryCta: 'Dettagli tecnici e misure',
        ctaMicroNote: 'Consegnata con certificato di numerazione e guida alla cura dell’ottone.',
      },
      rationale: {
        functional: {
          '01': {
            title: 'Prezzo isolato in un blocco transazionale',
            text: 'I € 680 sono messi in forte evidenza dentro un riquadro dedicato, affiancati da IVA, spedizione, garanzia e reso. L’interfaccia risponde in anticipo alle obiezioni d’acquisto più comuni.',
            note: 'Riduce l’incertezza operativa, ma crea un ancoraggio immediato sul costo e spinge a confrontare la lampada con alternative più economiche.',
          },
          '02': {
            title: 'Stessa foto, compressa in una scheda informativa',
            text: 'La fotografia della lampada è identica all’altra vista, ma qui è ritagliata in un formato compatto tra badge di disponibilità, misure e tag tecnici, con la tabella specifiche subito sotto.',
            note: 'Agevola la scansione rapida dei dati, ma la densità di elementi intorno alla foto riduce lo spazio visivo e la presenza scenica dell’oggetto.',
          },
          '03': {
            title: 'Titolo descrittivo orientato alla classificazione',
            text: 'Un carattere sans-serif netto e il codice modello in apertura identificano subito categoria e materiali, seguendo le convenzioni tipiche dell’e-commerce.',
            note: 'Comunica ordine e affidabilità, ma posiziona mentalmente il prodotto come una referenza di catalogo tra molte altre.',
          },
          '04': {
            title: 'Linguaggio informativo centrato sull’uso',
            text: 'Il testo descrive materiali, temperatura luce e contesti d’impiego in modo lineare e neutrale, privilegiando la comprensione immediata rispetto all’immaginario.',
            note: 'Spiega bene cosa compri e come funziona, ma non costruisce ancora un motivo emotivo o culturale per desiderare proprio questo pezzo.',
          },
          '05': {
            title: 'CTA progettata per la conversione immediata',
            text: '“Aggiungi al carrello” e il download della scheda tecnica parlano a un utente già deciso, abbassando la frizione con microcopy rassicurante su pagamento e fatturazione.',
            note: 'Massimizza l’efficienza per chi è pronto all’acquisto, ma spinge alla transazione prima che si sia costruito un vero senso di valore.',
          },
        },
        editorial: {
          '01': {
            title: 'Il prezzo arriva dopo la costruzione del valore',
            text: 'Gli stessi € 680 compaiono senza riquadro né enfasi promozionale, integrati in una riga sobria dopo il racconto di lavorazione, luce e dimensioni.',
            note: 'Invertendo l’ordine di lettura, il costo smette di sembrare un ostacolo da giustificare e viene percepito come conseguenza coerente della qualità.',
          },
          '02': {
            title: 'Stessa foto, valorizzata da cornice e respiro',
            text: 'La fotografia è esattamente la stessa, ma qui viene liberata da badge, misure e tag. Il formato pieno dentro un passe-partout scuro e una sola didascalia le danno il peso di una tavola espositiva.',
            note: 'Lo spazio negativo attorno all’immagine segnala sicurezza e prestigio: in UI, togliere rumore visivo aumenta l’importanza di ciò che resta al centro.',
          },
          '03': {
            title: 'Tipografia editoriale che cambia il ritmo di lettura',
            text: 'Il titolo in serif con contrasto corsivo e la dicitura di edizione in monospace rallentano la scansione veloce e introducono una voce autoriale.',
            note: 'Senza alterare alcuna caratteristica del prodotto, la gerarchia sposta la percezione da “articolo in vendita” a “oggetto da collezione”.',
          },
          '04': {
            title: 'Credibilità basata su dettagli verificabili',
            text: 'Nessun aggettivo enfatico: la tornitura a Vicenza, la patina naturale dell’ottone e il numero inciso sotto la base trasformano le specifiche in prove concrete di cura.',
            note: 'Nel copywriting di posizionamento, un fatto preciso e misurabile genera molta più fiducia e desiderio di qualsiasi slogan autocelebrativo.',
          },
          '05': {
            title: 'Un invito coerente che chiama il pezzo per nome',
            text: '“Ordina Solis N° 04” sostituisce il generico “Aggiungi al carrello”, affiancato da un link testuale discreto per i dettagli tecnici e una nota finale sulla numerazione.',
            note: 'Mantiene intatta la semplicità d’uso ma protegge il posizionamento del brand fino all’ultimo clic, trasformando l’acquisto in una scelta consapevole.',
          },
        },
      },
    },
    en: {
      tabLabel: 'Design Object',
      lockedPrice: '€ 680',
      brandName: 'Atelier Solis',
      functional: {
        brandMeta: 'Lighting · 2026 Catalog',
        navLinks: ['Catalog', 'Table', 'Specifications', 'Support'],
        headerUtility: 'Cart (0)',
        headerUtilityIcon: 'bi-bag',
        visualBadge: 'In stock · 5 days',
        visualDimensions: 'H 34 cm · Ø 19 cm · 2.4 kg',
        visualTags: ['Solid brass', '2700K LED CRI 95', 'Built-in dimmer'],
        eyebrow: 'Table Lamp · SKU SL-04',
        title: 'Solis 04 — Solid Brass & Opaline Glass Table Lamp',
        description:
          'Table lamp crafted with a brushed solid brass body and mouth-blown opaline glass diffuser. Warm dimmable LED source (2700K) suited for desks, bedside tables, and reading corners.',
        priceAmount: '€ 680',
        priceUnit: 'VAT included',
        priceTerms: [
          'Complimentary tracked shipping (5 business days)',
          '5-year warranty · 30-day returns',
        ],
        specsTitle: 'Technical specifications',
        specs: [
          { label: 'Materials', value: 'Solid brass · Mouth-blown glass' },
          { label: 'Light source', value: 'Integrated 2700K LED · CRI 95' },
          { label: 'Dimensions', value: 'H 34 cm · Ø 19 cm · 2.4 kg' },
          { label: 'Origin', value: 'Vicenza, Italy · Numbered series' },
        ],
        primaryCta: 'Add to cart',
        primaryCtaIcon: 'bi-bag-plus',
        secondaryCta: 'Download spec sheet',
        ctaMicroNote: 'Secure checkout · Trade invoicing available',
      },
      editorial: {
        brandMeta: 'Vicenza · Permanent edition',
        navLinks: ['Collection', 'Workshop', 'Archive'],
        editionCode: 'OBJECT N° 04 · BRASS & BLOWN GLASS',
        visualCaption: 'Solis N° 04 — Solid brass turned in Vicenza, mouth-blown opaline diffuser',
        headline: 'A light shaped to accompany the evening,',
        headlineItalic: 'not to overpower the room.',
        lead:
          'Turned in Vicenza from a solid bar of hand-brushed brass and completed with mouth-blown opaline glass, Solis N° 04 casts a warm 2700K glow true to natural colors (CRI 95). Left uncoated, the brass deepens gently with everyday use, giving each lamp its own character over the years.',
        rtbs: [
          { label: 'Craft', value: 'Turned and finished by hand in Vicenza, individually numbered beneath the base' },
          { label: 'Light', value: 'Mouth-blown opaline glass, 2700K LED (CRI 95) with smooth dimmer control' },
          { label: 'Dimensions', value: 'Height 34 cm, diameter 19 cm, weight 2.4 kg' },
        ],
        priceLabel: 'Permanent edition',
        priceAmount: '€ 680',
        priceDetail: 'VAT included · Insured delivery in 5 business days · 5-year warranty',
        primaryCta: 'Order Solis N° 04',
        secondaryCta: 'Technical notes & dimensions',
        ctaMicroNote: 'Delivered with a numbered studio card and brass care guide.',
      },
      rationale: {
        functional: {
          '01': {
            title: 'Price isolated in a transactional block',
            text: 'The € 680 figure is highlighted inside its own bordered card alongside VAT, shipping, warranty, and returns—answering common checkout objections up front.',
            note: 'It removes practical friction, yet anchors attention immediately on cost and invites side-by-side comparison with cheaper lamps.',
          },
          '02': {
            title: 'Same photo, compressed into a spec card',
            text: 'The photograph of the lamp is identical to the other view, but here it is tightly cropped between availability badges, dimensions, tag chips, and a spec grid below.',
            note: 'It speeds up rapid scanning, yet visual density around the photo crowds the subject and dampens its physical presence.',
          },
          '03': {
            title: 'Descriptive heading built for quick categorization',
            text: 'A crisp sans-serif title paired with a SKU eyebrow classifies model and materials immediately, following familiar e-commerce patterns.',
            note: 'It signals order and reliability, while mentally filing the lamp as one catalog item among many.',
          },
          '04': {
            title: 'Informative copy focused on everyday utility',
            text: 'The description neutrally outlines materials, color temperature, and room placement, prioritizing fast comprehension over atmosphere.',
            note: 'It clearly explains what you are buying, without yet giving a cultural or emotional reason to want this specific piece.',
          },
          '05': {
            title: 'CTA engineered for immediate checkout',
            text: '“Add to cart” beside a downloadable spec sheet speaks to an already-decided buyer, backed by reassuring payment and invoicing microcopy.',
            note: 'Efficient for ready buyers, yet it pushes toward a transaction before true desirability has had time to build.',
          },
        },
        editorial: {
          '01': {
            title: 'Price arrives after value has been established',
            text: 'The exact same € 680 appears with no box or promotional emphasis, placed on a quiet horizontal rule after craft, light quality, and dimensions.',
            note: 'Reversing the reading sequence keeps cost from feeling like an obstacle—it reads as a natural consequence of the work.',
          },
          '02': {
            title: 'Same photo, elevated by framing and breathing room',
            text: 'The photograph is completely unchanged, yet freed from badges, metrics, and chips. Shown uncropped inside a deep passe-partout frame with a single caption, it reads like an exhibition plate.',
            note: 'Negative space signals quiet authority: in UI design, removing visual noise amplifies the perceived worth of what stays at the center.',
          },
          '03': {
            title: 'Editorial typography that shifts reading tempo',
            text: 'A high-contrast serif headline with an italic cadence and a subtle monospace edition line slows visitors down from skimming to reading.',
            note: 'Without altering a single specification, typographic hierarchy reframes the lamp from “store merchandise” to “authored object.”',
          },
          '04': {
            title: 'Credibility built on verifiable specifics',
            text: 'Zero hype or empty adjectives: hand-turned brass in Vicenza, natural patina over time, and an individually numbered base turn specs into tangible proof.',
            note: 'In brand communication, one concrete, verifiable detail builds far more trust and desire than any boastful claim.',
          },
          '05': {
            title: 'A poised invitation that names the piece',
            text: '“Order Solis N° 04” replaces the generic “Add to cart,” paired with an understated link for technical notes and a quiet closing detail on numbering.',
            note: 'It keeps usability effortless while protecting brand positioning all the way to the final click.',
          },
        },
      },
    },
  },

  /* =========================================================================
     2. CONSULENZA — AUDIT STRATEGICO (consulting)
     ========================================================================= */
  {
    id: 'consulting',
    icon: 'bi-compass',
    palette: {
      accent: '#234257',
      deep: '#14232E',
      surface: '#F3F6F8',
      border: '#D4DFE7',
      soft: '#E4ECF2',
    },
    it: {
      tabLabel: 'Consulenza',
      lockedPrice: '€ 4.500',
      brandName: 'Valenti & Partners',
      functional: {
        brandMeta: 'Consulenza Digitale · Servizi B2B',
        navLinks: ['Servizi', 'Metodo', 'Casi studio', 'Contatti'],
        headerUtility: 'Area Clienti',
        headerUtilityIcon: 'bi-briefcase',
        visualBadge: 'Durata: 4 settimane',
        visualDimensions: 'Output: Piano strategico + Roadmap 90 gg',
        visualTags: ['4 Interviste', 'Mappa del sito', '2 Incontri'],
        eyebrow: 'Pacchetto Consulenza · B2B',
        title: 'Audit di Posizionamento e Architettura Digitale',
        description:
          'Percorso operativo di 4 settimane per mettere ordine in posizionamento, messaggi chiave e struttura del sito prima di un restyling o di una nuova fase commerciale.',
        priceAmount: '€ 4.500',
        priceUnit: 'IVA esclusa · Progetto fisso',
        priceTerms: [
          'Fatturazione in 2 tranche (50% avvio · 50% consegna)',
          'Include 30 giorni di supporto post-consegna',
        ],
        specsTitle: 'Cosa include il pacchetto',
        specs: [
          { label: 'Analisi', value: 'Fino a 4 interviste con i referenti interni' },
          { label: 'Documenti', value: 'Piano strategico + mappa del sito' },
          { label: 'Confronto', value: '2 incontri di lavoro con il team' },
          { label: 'Durata', value: '4 settimane + 30 gg di supporto' },
        ],
        primaryCta: 'Prenota una call',
        primaryCtaIcon: 'bi-calendar-check',
        secondaryCta: 'Scarica programma PDF',
        ctaMicroNote: 'Risposta entro 24 ore lavorative · Primo incontro gratuito di 25 min',
      },
      editorial: {
        brandMeta: 'Milano · Consulenza di strategia digitale',
        navLinks: ['Metodo', 'Incarichi', 'Note'],
        editionCode: 'INCARICO DI POSIZIONAMENTO · 4 SETTIMANE',
        visualCaption: 'Percorso decisionale: posizionamento, messaggi chiave e struttura del sito',
        headline: 'Prima di rifare il sito,',
        headlineItalic: 'chiarire perché un cliente dovrebbe scegliere proprio voi.',
        lead:
          'In quattro settimane lavoriamo direttamente con la direzione per mettere a fuoco il vantaggio reale dell’azienda, riscrivere i messaggi chiave e impostare la struttura che guiderà sito e presentazione commerciale. Seguiamo al massimo due aziende al mese, così i partner seguono ogni fase in prima persona.',
        rtbs: [
          { label: 'Ascolto', value: 'Quattro interviste mirate con soci, direzione e responsabili commerciali' },
          { label: 'Sintesi', value: 'Documento di posizionamento, messaggi chiave e piano operativo per i tre mesi successivi' },
          { label: 'Affiancamento', value: 'Due sessioni di lavoro con la direzione e trenta giorni di supporto dopo la consegna' },
        ],
        priceLabel: 'Onorario dell’incarico',
        priceAmount: '€ 4.500',
        priceDetail: 'IVA esclusa · Quattro settimane · Lavoro diretto dei partner · Fatturazione in 2 tranche',
        primaryCta: 'Parla con un partner',
        secondaryCta: 'Come si svolge l’incarico',
        ctaMicroNote: 'Calendario su base trimestrale · Primo colloquio diretto e senza impegno.',
      },
      rationale: {
        functional: {
          '01': {
            title: 'Compenso esposto come tariffa a pacchetto',
            text: 'I € 4.500 stanno in un riquadro dedicato con modalità di fatturazione e supporto incluso, facilitando il controllo rapido del budget e il confronto tra preventivi.',
            note: 'Trasmette trasparenza commerciale, ma induce a valutare una consulenza strategica con la logica di un servizio standardizzato.',
          },
          '02': {
            title: 'Stessa immagine, trattata come anteprima di scheda',
            text: 'Il visual è identico all’altra vista, ma qui è ritagliato in uno spazio compatto tra barra durata, output e chip di sintesi, con la griglia delle attività subito sotto.',
            note: 'Comunica metodo e organizzazione in pochi secondi, ma la densità di etichette intorno all’immagine riduce il senso di respiro e autorevolezza.',
          },
          '03': {
            title: 'Titolo di servizio orientato alla chiarezza immediata',
            text: '“Audit di Posizionamento e Architettura Digitale” nomina subito il deliverable con un sans-serif deciso, replicando la struttura tipica delle pagine servizi B2B.',
            note: 'Permette di inquadrare l’offerta al volo, ma rende il posizionamento simile a quello di molte altre agenzie sul mercato.',
          },
          '04': {
            title: 'Copy focalizzato sui deliverable operativi',
            text: 'La descrizione elenca con precisione interviste, documenti, incontri e tempistiche: chi legge sa esattamente quali attività compongono il percorso.',
            note: 'Rassicura sul piano pratico, ma sposta l’attenzione sulle ore e sui file consegnati anziché sul valore della decisione strategica.',
          },
          '05': {
            title: 'CTA standard da funnel commerciale B2B',
            text: '“Prenota una call” e “Scarica programma PDF” usano formule ad alta familiarità che riducono al minimo la frizione per avviare il contatto.',
            note: 'Efficace per generare richieste rapide, ma colloca lo studio nella cornice di un fornitore a catalogo più che di un interlocutore direzionale.',
          },
        },
        editorial: {
          '01': {
            title: 'Compenso presentato come onorario di mandato',
            text: 'Gli stessi € 4.500 appaiono in chiusura, su una riga pulita senza riquadro promozionale, solo dopo aver chiarito il problema strategico e il lavoro diretto dei partner.',
            note: 'Sposta la valutazione mentale da “quanto costa un pacchetto di 4 settimane” a “quanto vale imboccare la direzione giusta prima di investire”.',
          },
          '02': {
            title: 'Stessa immagine, incorniciata con rigore e silenzio',
            text: 'Il visual è esattamente lo stesso, ma qui respira a formato pieno dentro una cornice profonda, priva di badge e tag sovrapposti, accompagnata da una sola didascalia essenziale.',
            note: 'L’assenza di rumore grafico e l’ampiezza dei margini trasmettono padronanza e solidità: la pagina non rincorre l’attenzione, la guida con calma.',
          },
          '03': {
            title: 'Un titolo che riformula il problema del cliente',
            text: 'Invece di etichettare il servizio, la headline in serif con inciso in corsivo apre sulla domanda strategica decisiva: perché un cliente dovrebbe scegliere proprio voi.',
            note: 'Chi legge percepisce subito competenza diagnostica: prima ancora di proporre una soluzione, lo studio dimostra di aver capito la posta in gioco.',
          },
          '04': {
            title: 'Autorevolezza costruita su un vincolo reale',
            text: 'Nessuna promessa irrealistica: dichiarare un massimo di due incarichi al mese per garantire il lavoro diretto dei partner è una prova concreta di qualità e selettività.',
            note: 'Un limite reale e trasparente convince i decisori senior molto più di qualsiasi rivendicazione generica di eccellenza.',
          },
          '05': {
            title: 'Invito al dialogo tra pari',
            text: '“Parla con un partner” sostituisce la logica dell’appuntamento veloce con un contatto diretto, sostenuto da un microcopy sobrio sul calendario trimestrale.',
            note: 'Alza la qualità percepita del primo incontro e rende la relazione coerente con un incarico consulenziale ad alta fiducia.',
          },
        },
      },
    },
    en: {
      tabLabel: 'Advisory',
      lockedPrice: '€ 4,500',
      brandName: 'Valenti & Partners',
      functional: {
        brandMeta: 'Digital Consulting · B2B Services',
        navLinks: ['Services', 'Method', 'Case Studies', 'Contact'],
        headerUtility: 'Client Portal',
        headerUtilityIcon: 'bi-briefcase',
        visualBadge: 'Timeline: 4 weeks',
        visualDimensions: 'Output: Strategy Plan + 90-Day Roadmap',
        visualTags: ['4 Interviews', 'Site Map', '2 Workshops'],
        eyebrow: 'Consulting Package · B2B',
        title: 'Positioning & Digital Architecture Audit',
        description:
          'A focused 4-week engagement to clarify positioning, core messaging, and site structure before a website relaunch or a new commercial push.',
        priceAmount: '€ 4,500',
        priceUnit: 'Excl. VAT · Fixed scope',
        priceTerms: [
          'Two milestone invoices (50% kickoff · 50% delivery)',
          'Includes 30 days of post-delivery support',
        ],
        specsTitle: 'What is included',
        specs: [
          { label: 'Analysis', value: 'Up to 4 interviews with internal leads' },
          { label: 'Documents', value: 'Strategy brief + site structure map' },
          { label: 'Alignment', value: '2 working sessions with your team' },
          { label: 'Timeline', value: '4 weeks + 30 days of support' },
        ],
        primaryCta: 'Book a call',
        primaryCtaIcon: 'bi-calendar-check',
        secondaryCta: 'Download scope PDF',
        ctaMicroNote: 'Reply within 24 business hours · Complimentary 25-min intro call',
      },
      editorial: {
        brandMeta: 'Milan · Digital strategy advisory',
        navLinks: ['Practice', 'Engagements', 'Notes'],
        editionCode: 'POSITIONING ENGAGEMENT · 4 WEEKS',
        visualCaption: 'Decision path: positioning, core messaging, and website structure',
        headline: 'Before rebuilding the website,',
        headlineItalic: 'get clear on why a client should choose you.',
        lead:
          'Over four weeks we work directly with leadership to sharpen the company’s real advantage, rewrite core messaging, and set the structure that will guide both the site and sales conversations. We take at most two clients a month so partners lead every step themselves.',
        rtbs: [
          { label: 'Listening', value: 'Four focused interviews with founders, leadership, and commercial heads' },
          { label: 'Clarity', value: 'Positioning document, core messaging, and a practical plan for the next quarter' },
          { label: 'Follow-through', value: 'Two leadership working sessions and thirty days of support after delivery' },
        ],
        priceLabel: 'Engagement fee',
        priceAmount: '€ 4,500',
        priceDetail: 'Excl. VAT · Four weeks · Direct partner involvement · Two installments',
        primaryCta: 'Speak with a partner',
        secondaryCta: 'How the engagement works',
        ctaMicroNote: 'Booked quarterly · Direct first conversation with no obligation.',
      },
      rationale: {
        functional: {
          '01': {
            title: 'Fee framed like a fixed-price package',
            text: 'The € 4,500 figure sits inside a dedicated box with milestone billing and post-delivery support—making budget checks and quote comparisons effortless.',
            note: 'It communicates commercial transparency, yet nudges visitors to judge strategic advisory like a standardized service.',
          },
          '02': {
            title: 'Same visual, packed into a dashboard card',
            text: 'The image is identical to the other view, but here it is cropped tighter between a timeline header, summary chips, and a deliverables grid below.',
            note: 'It conveys structure and discipline in seconds, yet dense surrounding labels compress the visual’s sense of depth and authority.',
          },
          '03': {
            title: 'Service-first heading built for quick recognition',
            text: '“Positioning & Digital Architecture Audit” states the deliverable directly in bold sans-serif, echoing standard B2B agency service pages.',
            note: 'Easy to categorize at a glance, though it makes the firm sound interchangeable with dozens of capable competitors.',
          },
          '04': {
            title: 'Copy centered on tangible deliverables',
            text: 'The text accurately lists interviews, documents, working sessions, and follow-up support so buyers know every activity included.',
            note: 'Reassuring on operational scope, while keeping focus on hours and outputs rather than on the weight of the strategic decision.',
          },
          '05': {
            title: 'Familiar B2B sales-funnel CTA',
            text: '“Book a call” and “Download scope PDF” rely on high-familiarity actions that minimize friction at the first touchpoint.',
            note: 'Effective for rapid lead capture, yet it subtly places the practice in a vendor frame rather than a senior peer frame.',
          },
        },
        editorial: {
          '01': {
            title: 'Fee introduced calmly as an engagement honorarium',
            text: 'The exact same € 4,500 appears at the close on a clean rule—no pricing box—only after the strategic stakes and direct partner involvement are clear.',
            note: 'It shifts the internal question from “what does a four-week package cost?” to “what is it worth to choose the right direction first?”',
          },
          '02': {
            title: 'Same visual, framed with poise and negative space',
            text: 'The image is completely unchanged, yet shown uncropped inside a deep architectural frame, stripped of badges and chips, with one restrained caption.',
            note: 'Removing graphic clutter and widening the margins projects composure and command: the page doesn’t chase attention, it holds it.',
          },
          '03': {
            title: 'A headline that reframes the client’s real problem',
            text: 'Instead of naming a package, the serif headline and italic turn open with the core leadership question: getting clear on why a client should choose you.',
            note: 'Readers immediately sense diagnostic mastery—before pitching a deliverable, the firm proves it understands what is truly at stake.',
          },
          '04': {
            title: 'Authority built on a real operational constraint',
            text: 'No inflated promises: stating a cap of two clients per month so partners lead every step directly is concrete, verifiable proof of rigor.',
            note: 'One honest limit persuades senior decision-makers far more effectively than generic claims of excellence.',
          },
          '05': {
            title: 'An invitation to a peer-to-peer conversation',
            text: '“Speak with a partner” replaces quick-booking energy with direct principal access, supported by calm microcopy on quarterly scheduling.',
            note: 'It elevates the tone of the very first exchange and aligns the interface with a high-trust advisory mandate.',
          },
        },
      },
    },
  },

  /* =========================================================================
     3. BOUTIQUE HOTEL — SUITE LOGGIA SUD (hotel)
     ========================================================================= */
  {
    id: 'hotel',
    icon: 'bi-houses',
    palette: {
      accent: '#7E4F3A',
      deep: '#261C17',
      surface: '#F8F3EE',
      border: '#E6D9CE',
      soft: '#EFE3D9',
    },
    it: {
      tabLabel: 'Boutique Hotel',
      lockedPrice: '€ 390 / notte',
      brandName: 'Dimora Pietra Chiara',
      functional: {
        brandMeta: 'Val d’Orcia · Prenotazione diretta',
        navLinks: ['Camere', 'Servizi', 'Posizione', 'Tariffe'],
        headerUtility: 'Le mie date',
        headerUtilityIcon: 'bi-calendar3',
        visualBadge: 'Colazione inclusa',
        visualDimensions: '52 m² · Terrazza 18 m² · Max 2 ospiti',
        visualTags: ['Vista colline', 'Vasca termale', 'Cancellazione 7 gg'],
        eyebrow: 'Suite · Esposizione Sud',
        title: 'Suite Loggia Sud — 52 m² con terrazza privata',
        description:
          'Suite al primo piano con letto king in lino naturale, terrazza panoramica di 18 m² esposta a sud, colazione artigianale inclusa e accesso alla vasca termale in pietra.',
        priceAmount: '€ 390',
        priceUnit: '/ notte · 2 ospiti',
        priceTerms: [
          'Colazione artigianale e vasca termale incluse',
          'Cancellazione gratuita fino a 7 giorni prima',
        ],
        specsTitle: 'Dotazioni e dettagli',
        specs: [
          { label: 'Superficie', value: '52 m² interni + 18 m² loggia' },
          { label: 'Capienza', value: 'Max 2 ospiti · Letto King' },
          { label: 'Incluso', value: 'Colazione della tenuta · Vasca termale' },
          { label: 'Struttura', value: '8 suite totali · Val d’Orcia' },
        ],
        primaryCta: 'Verifica disponibilità',
        primaryCtaIcon: 'bi-calendar2-check',
        secondaryCta: 'Condizioni di soggiorno',
        ctaMicroNote: 'Miglior tariffa diretta · Nessun addebito immediato',
      },
      editorial: {
        brandMeta: 'Val d’Orcia · Otto suite in pietra',
        navLinks: ['La Dimora', 'Le Suite', 'Stagioni'],
        editionCode: 'SUITE LOGGIA SUD · 52 M² · ESPOSTA A SUD',
        visualCaption: 'Loggia privata in pietra affacciata sugli uliveti della Val d’Orcia',
        headline: 'Cinquantadue metri quadrati di pietra chiara,',
        headlineItalic: 'silenzio e luce fino al tramonto.',
        lead:
          'Al primo piano della casa padronale, la Loggia Sud si apre su diciotto metri quadrati di terrazza affacciata sugli uliveti. Lenzuola in lino naturale, colazione preparata ogni mattina nella cucina della tenuta e accesso alla vasca termale in pietra, condivisa solo dagli ospiti delle otto suite.',
        rtbs: [
          { label: 'Spazio', value: '52 m² interni, terrazza privata di 18 m² esposta a sud, letto king in lino naturale' },
          { label: 'Quiete', value: 'Solo otto suite in tutta la tenuta, vasca termale in pietra e vista aperta sulle colline' },
          { label: 'Soggiorno', value: 'Colazione della tenuta inclusa e cancellazione gratuita fino a 7 giorni prima' },
        ],
        priceLabel: 'Tariffa diretta',
        priceAmount: '€ 390 / notte',
        priceDetail: 'Per due ospiti · Colazione della tenuta e vasca termale incluse · Cancellazione fino a 7 giorni prima',
        primaryCta: 'Richiedi le date del soggiorno',
        secondaryCta: 'Pianta e dettagli della suite',
        ctaMicroNote: 'Ogni prenotazione è seguita direttamente dalla casa, senza intermediari.',
      },
      rationale: {
        functional: {
          '01': {
            title: 'Tariffa in primo piano come su un portale OTA',
            text: 'I € 390 a notte occupano un riquadro ad alto contrasto insieme a colazione inclusa e politica di cancellazione, chiarendo subito condizioni e costi.',
            note: 'Risponde all’istante ai dubbi logistici, ma attiva la stessa mentalità comparativa dei portali di prenotazione, dove si filtra per prezzo a notte.',
          },
          '02': {
            title: 'Stessa foto, inserita in una scheda camera densa',
            text: 'La fotografia della suite è identica all’altra vista, ma qui è racchiusa in un taglio più compatto tra badge, metratura, chip dei servizi e tabella dotazioni.',
            note: 'Rende immediato verificare capienza e dotazioni, ma l’interfaccia intorno alla foto frammenta lo sguardo e attenua l’immersione nell’atmosfera del luogo.',
          },
          '03': {
            title: 'Intestazione tecnica da inventario camere',
            text: '“Suite Loggia Sud — 52 m² con terrazza privata” mette subito in fila nome e superficie con un sans-serif essenziale, pensato per confrontare più tipologie.',
            note: 'Garantisce chiarezza e precisione, ma introduce l’esperienza attraverso i suoi numeri prima di stimolare il desiderio di viverla.',
          },
          '04': {
            title: 'Descrizione oggettiva centrata sulle dotazioni',
            text: 'Il testo elenca con correttezza piano, letto king, terrazza, colazione e vasca termale, privilegiando la completezza informativa.',
            note: 'Comunica bene i servizi inclusi, ma lascia in secondo piano il ritmo, il silenzio e la qualità sensoriale del soggiorno.',
          },
          '05': {
            title: 'Pulsante diretto da motore di prenotazione',
            text: '“Verifica disponibilità” guida subito verso il calendario, rassicurando con la nota sulla miglior tariffa diretta e sull’assenza di addebito immediato.',
            note: 'Ottimo per chi ha già scelto le date e vuole verificare la disponibilità, meno efficace per trasformare una visita esplorativa in desiderio.',
          },
        },
        editorial: {
          '01': {
            title: 'Tariffa integrata con discrezione nel racconto',
            text: 'Gli stessi € 390 a notte compaiono in una riga pulita e priva di riquadri promozionali, solo dopo aver raccontato spazio, quiete e numero limitato di suite.',
            note: 'Il prezzo non viene più giudicato come costo di una camera, ma come accesso a un luogo raro e protetto.',
          },
          '02': {
            title: 'Stessa foto, amplificata da cornice e spazio negativo',
            text: 'La fotografia è esattamente la stessa, ma qui viene mostrata dentro una cornice, senza altri dettagli o elementi e con una sola didascalia.',
            note: 'Togliere elementi di contorno permette allo sguardo di entrare davvero nella stanza e nel paesaggio: la calma della UI anticipa la quiete del soggiorno.',
          },
          '03': {
            title: 'Gli stessi dati tradotti in esperienza sensoriale',
            text: 'I medesimi 52 m² diventano una frase editoriale in serif — pietra chiara, silenzio e luce fino al tramonto — che guida il ritmo visivo con misura.',
            note: 'Cambia il codice comunicativo senza inventare nulla: il dato tecnico resta vero, ma ora parla all’immaginazione prima che al calcolo.',
          },
          '04': {
            title: 'Atmosfera costruita con fatti concreti, non cliché',
            text: 'Lino naturale, cucina della tenuta e il limite di otto suite complessive descrivono la stessa realtà della vista funzionale, ma con dettagli tangibili e misurati.',
            note: 'Evitare aggettivi abusati come “esclusivo” o “da sogno” rende il racconto più autentico e fa nascere un desiderio genuino.',
          },
          '05': {
            title: 'Un gesto personale al posto del modulo automatico',
            text: '“Richiedi le date del soggiorno” e la nota sulla gestione diretta della casa sostituiscono il tono da prenotazione standard con un invito curato e umano.',
            note: 'Rafforza il valore del canale diretto e comunica fin dal clic l’attenzione di un’ospitalità su misura.',
          },
        },
      },
    },
    en: {
      tabLabel: 'Boutique Hotel',
      lockedPrice: '€ 390 / night',
      brandName: 'Dimora Pietra Chiara',
      functional: {
        brandMeta: 'Val d’Orcia · Direct booking',
        navLinks: ['Rooms', 'Amenities', 'Location', 'Rates'],
        headerUtility: 'My dates',
        headerUtilityIcon: 'bi-calendar3',
        visualBadge: 'Breakfast included',
        visualDimensions: '52 m² · 18 m² terrace · Max 2 guests',
        visualTags: ['Hill views', 'Thermal basin', '7-day cancellation'],
        eyebrow: 'Suite · South-Facing',
        title: 'Loggia Sud Suite — 52 m² with Private Terrace',
        description:
          'First-floor suite featuring a king bed dressed in natural linen, an 18 m² south-facing panoramic terrace, daily artisanal breakfast, and access to the stone thermal basin.',
        priceAmount: '€ 390',
        priceUnit: '/ night · 2 guests',
        priceTerms: [
          'Artisanal breakfast & stone thermal basin included',
          'Free cancellation up to 7 days before arrival',
        ],
        specsTitle: 'Suite amenities & facts',
        specs: [
          { label: 'Area', value: '52 m² interior + 18 m² loggia' },
          { label: 'Occupancy', value: 'Max 2 guests · King bed' },
          { label: 'Included', value: 'Estate breakfast · Thermal basin' },
          { label: 'Property', value: '8 suites total · Val d’Orcia' },
        ],
        primaryCta: 'Check availability',
        primaryCtaIcon: 'bi-calendar2-check',
        secondaryCta: 'Stay policies',
        ctaMicroNote: 'Best direct rate · No immediate charge',
      },
      editorial: {
        brandMeta: 'Val d’Orcia · Eight stone suites',
        navLinks: ['The Estate', 'Suites', 'Seasons'],
        editionCode: 'LOGGIA SUD SUITE · 52 M² · SOUTH-FACING',
        visualCaption: 'Private pale-stone loggia overlooking the Val d’Orcia olive groves',
        headline: 'Fifty-two square meters of pale stone,',
        headlineItalic: 'stillness, and sun until dusk.',
        lead:
          'On the upper floor of the manor house, Loggia Sud opens onto an eighteen-square-meter terrace overlooking the olive groves. Natural linen sheets, breakfast prepared each morning in the estate kitchen, and quiet access to the stone thermal basin reserved exclusively for our eight suites.',
        rtbs: [
          { label: 'Space', value: '52 m² interior, private 18 m² south-facing terrace, king bed in natural linen' },
          { label: 'Stillness', value: 'Only eight suites across the estate, stone thermal basin, open hill views' },
          { label: 'Stay', value: 'Estate breakfast included and free cancellation up to 7 days before arrival' },
        ],
        priceLabel: 'Direct rate',
        priceAmount: '€ 390 / night',
        priceDetail: 'For two guests · Estate breakfast & thermal basin included · Free cancellation up to 7 days before arrival',
        primaryCta: 'Inquire for stay dates',
        secondaryCta: 'Floor plan & suite notes',
        ctaMicroNote: 'Every stay is arranged directly with the house, with no intermediaries.',
      },
      rationale: {
        functional: {
          '01': {
            title: 'Nightly rate spotlighted like a booking portal',
            text: 'The € 390 / night rate occupies a high-contrast box alongside breakfast and free cancellation, resolving policy and cost questions immediately.',
            note: 'It answers logistical doubts in a second, yet activates the same rate-shopping mindset used on OTA aggregators.',
          },
          '02': {
            title: 'Same photo, boxed inside a dense room card',
            text: 'The suite photograph is identical to the other view, yet cropped tighter between a breakfast badge, area stats, amenity chips, and a facts grid underneath.',
            note: 'Great for scanning capacity and features quickly, while surrounding UI chrome fragments attention and dampens immersion.',
          },
          '03': {
            title: 'Technical heading built for room inventory',
            text: '“Loggia Sud Suite — 52 m² with Private Terrace” leads with room name and square footage in clean sans-serif to support rapid comparison.',
            note: 'Clear and honest, yet it introduces the stay through numbers before giving the visitor a reason to picture being there.',
          },
          '04': {
            title: 'Objective copy focused on room amenities',
            text: 'The description neatly inventories floor level, king bed, terrace, breakfast, and thermal basin, prioritizing factual completeness.',
            note: 'It communicates what is included accurately, while leaving pace, silence, and sensory quality in the background.',
          },
          '05': {
            title: 'Direct booking-engine call to action',
            text: '“Check availability” points straight toward dates, reinforced by best-rate and no-upfront-charge reassurance.',
            note: 'Ideal for guests already comparing calendars, less effective at turning an exploratory visit into genuine desire.',
          },
        },
        editorial: {
          '01': {
            title: 'Rate woven discreetly into the narrative',
            text: 'The exact same € 390 / night appears on a clean, unboxed line only after light, stone, and the intimacy of eight suites have established context.',
            note: 'The figure stops reading like a commodity room rate and starts reading like access to a rare, unhurried place.',
          },
          '02': {
            title: 'Same photo, amplified by framing and negative space',
            text: 'The photograph is completely unchanged, yet shown uncropped inside a deep warm frame, free of badges and chips, paired with a single quiet caption.',
            note: 'Clearing away surrounding UI lets the eye step straight into the room and landscape—the calm of the interface mirrors the stillness of the stay.',
          },
          '03': {
            title: 'The exact same numbers translated into atmosphere',
            text: 'The same 52 m² become a poised serif line—pale stone, stillness, and sun until dusk—guiding visual rhythm with restraint.',
            note: 'Nothing is invented: the factual measurement stays true, yet now speaks to the senses before triggering price calculation.',
          },
          '04': {
            title: 'Atmosphere built from concrete facts, not clichés',
            text: 'Natural linen, the estate kitchen, and a cap of only eight suites convey the exact same reality as the functional view through tangible, grounded specifics.',
            note: 'Skipping overused words like “exclusive” or “luxury” makes the voice far more credible and sparks authentic desire.',
          },
          '05': {
            title: 'A personal gesture instead of an automated widget',
            text: '“Inquire for stay dates” paired with a note on direct host care replaces standard booking-engine language with a human invitation.',
            note: 'It strengthens the appeal of booking direct and signals attentive, bespoke hospitality from the very first click.',
          },
        },
      },
    },
  },
];

export function getContextById(id) {
  return CONTEXTS.find((ctx) => ctx.id === id) || CONTEXTS[0];
}
