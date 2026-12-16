export const LANGUAGES = [
  { id: 'it', label: 'IT' },
  { id: 'en', label: 'EN' },
];

export const MODES = ['functional', 'editorial'];

export const SPOT_IDS = ['01', '02', '03', '04', '05'];

export const UI_COPY = {
  it: {
    documentTitle: 'Il Valore del Contesto — The Value of Context',
    appTitle: 'Il Valore del Contesto',
    appSubtitle:
      'Due pagine ugualmente curate possono far percepire la stessa offerta allo stesso identico prezzo in modi opposti. Questo studio dimostra come ritmo visivo, spazio negativo, tono di voce e presentazione del prezzo orientino il valore percepito.',
    contextLabel: 'Settore',
    modeLabel: 'Modalità',
    languageLabel: 'Lingua',
    modes: {
      functional: {
        label: 'Contesto Funzionale',
        badge: 'Contesto Funzionale',
        summary: 'Specifiche immediate · Rassicurazione transazionale · Conversione diretta',
        viewAriaSuffix: 'Vista Contesto Funzionale',
      },
      editorial: {
        label: 'Contesto Editoriale',
        badge: 'Contesto Editoriale',
        summary: 'Spazio negativo · Autorevolezza sobria · Valore contestualizzato',
        viewAriaSuffix: 'Vista Contesto Editoriale',
      },
    },
    sameOfferPrefix: 'Stessa offerta · Stesso prezzo',
    inspectButton: {
      open: 'Perché questa UI',
      close: 'Nascondi analisi',
    },
    quickGuide: {
      eyebrow: 'Guida rapida',
      title: 'Come usare questa pagina',
      hideBtn: 'Nascondi guida',
      showBtn: 'Mostra guida in 3 passi',
      refHint: 'Attiva questo controllo nella barra sotto',
      steps: [
        {
          id: 'mode',
          defaultTargets: ['mode'],
          lead: 'Confronta le due modalità',
          parts: [
            'Passa da ',
            { ref: 'mode', value: 'functional', label: 'Contesto Funzionale', variant: 'mode' },
            ' a ',
            { ref: 'mode', value: 'editorial', label: 'Contesto Editoriale', variant: 'mode' },
            ' per vedere come lo stesso prodotto, allo stesso prezzo, cambia valore percepito attraverso spazio, tipografia e tono.',
          ],
        },
        {
          id: 'context',
          defaultTargets: ['context'],
          lead: 'Esplora i tre settori',
          parts: [
            'Cambia ',
            { ref: 'context', label: 'Settore', hint: 'Passa al settore successivo nella barra sotto' },
            ' tra i 3 proposti per osservare come la cura del contesto agisce sulla percezione di chi osserva.',
          ],
        },
        {
          id: 'inspect',
          defaultTargets: ['inspect'],
          lead: 'Apri “Perché questa UI”',
          parts: [
            'Apri ',
            { ref: 'inspect', label: 'Perché questa UI', icon: 'dot-pin' },
            ' e clicca i badge numerati 01–05 per confrontare le 5 leve percettive senza cambiare offerta né prezzo.',
          ],
        },
      ],
    },
    spotDimensions: {
      '01': 'Inquadratura del prezzo',
      '02': 'Composizione e spazio negativo',
      '03': 'Gerarchia tipografica',
      '04': 'Tone of Voice e promessa',
      '05': 'Invito all’azione (CTA)',
    },
    drawer: {
      kicker: 'Perché questa UI',
      headings: {
        functional: 'Architettura orientata alla chiarezza e alla scelta rapida',
        editorial: 'Architettura orientata al valore percepito',
      },
      intros: {
        functional:
          'È una UI ben progettata: riduce il carico cognitivo, risponde subito ai dubbi pratici e facilita la decisione. Proprio questa struttura da scheda, però, mette chi visita la pagina in modalità confronto: si valutano specifiche e prezzo prima ancora del valore.',
        editorial:
          'L’offerta, l’immagine e il prezzo restano identici. Cambia la regia visiva e verbale: lo spazio negativo rallenta lo sguardo, i dettagli concreti costruiscono autorevolezza e il prezzo arriva solo quando il valore è già chiaro.',
      },
      switchHints: {
        functional: 'Passa a Contesto Editoriale per confrontare le stesse 5 zone',
        editorial: 'Passa a Contesto Funzionale per confrontare le stesse 5 zone',
      },
      noteLabels: {
        functional: 'Impatto percettivo',
        editorial: 'Impatto percettivo',
      },
      closeLabel: 'Chiudi pannello analisi',
      spotLabel: 'Evidenzia la zona',
    },
    demoFeedback: {
      prefix: 'Interazione simulata nello specimen:',
      dismiss: 'Chiudi avviso',
    },
    a11y: {
      controlBar: 'Controlli della demo',
      contextSwitcher: 'Selettore di settore',
      modeSwitcher: 'Selettore di modalità',
      languageSwitcher: 'Selettore lingua',
      specimenNav: 'Navigazione simulata dello specimen',
      specimenRegion: 'Anteprima interattiva dello specimen',
      rationalePanel: 'Analisi delle 5 scelte di interfaccia',
    },
    footer: {
      note: 'Studio editoriale interattivo — stesso prodotto, stesso prezzo, nessuna metrica inventata.',
      hint: 'Alterna le due modalità o apri “Perché questa UI” per confrontare le 5 leve percettive.',
    },
  },
  en: {
    documentTitle: 'The Value of Context — Il Valore del Contesto',
    appTitle: 'The Value of Context',
    appSubtitle:
      'Two equally polished pages can make the exact same offer at the exact same price feel worlds apart in value. This study demonstrates how visual pacing, negative space, tone of voice, and price framing shape perception.',
    contextLabel: 'Sector',
    modeLabel: 'Mode',
    languageLabel: 'Language',
    modes: {
      functional: {
        label: 'Functional Context',
        badge: 'Functional Context',
        summary: 'Immediate specs · Transactional clarity · Direct conversion',
        viewAriaSuffix: 'Functional Context view',
      },
      editorial: {
        label: 'Editorial Context',
        badge: 'Editorial Context',
        summary: 'Negative space · Quiet authority · Contextualized value',
        viewAriaSuffix: 'Editorial Context view',
      },
    },
    sameOfferPrefix: 'Same offer · Same price',
    inspectButton: {
      open: 'Inspect Rationale',
      close: 'Hide Rationale',
    },
    quickGuide: {
      eyebrow: 'Quick Guide',
      title: 'How to use this workbench',
      hideBtn: 'Hide guide',
      showBtn: 'Show 3-step guide',
      refHint: 'Activate this control in the bar below',
      steps: [
        {
          id: 'mode',
          defaultTargets: ['mode'],
          lead: 'Compare both modes',
          parts: [
            'Switch between ',
            { ref: 'mode', value: 'functional', label: 'Functional Context', variant: 'mode' },
            ' and ',
            { ref: 'mode', value: 'editorial', label: 'Editorial Context', variant: 'mode' },
            ' to see how the exact same offer at the same price shifts perceived value through space, typography, and voice.',
          ],
        },
        {
          id: 'context',
          defaultTargets: ['context'],
          lead: 'Explore the three sectors',
          parts: [
            'Switch ',
            { ref: 'context', label: 'Sector', hint: 'Switch to the next sector in the bar below' },
            ' across the 3 examples to observe how thoughtful context shapes the viewer’s perception.',
          ],
        },
        {
          id: 'inspect',
          defaultTargets: ['inspect'],
          lead: 'Open “Inspect Rationale”',
          parts: [
            'Open ',
            { ref: 'inspect', label: 'Inspect Rationale', icon: 'dot-pin' },
            ' and click numbered pins 01–05 to examine the 5 perceptual levers side by side without changing the offer or price.',
          ],
        },
      ],
    },
    spotDimensions: {
      '01': 'Price Framing',
      '02': 'Composition & Negative Space',
      '03': 'Typographic Hierarchy',
      '04': 'Tone of Voice & Promise',
      '05': 'Call to Action (CTA)',
    },
    drawer: {
      kicker: 'Inspect Rationale',
      headings: {
        functional: 'An interface built for clarity and fast evaluation',
        editorial: 'An interface built to elevate perceived value',
      },
      intros: {
        functional:
          'This is a well-crafted UI: it reduces cognitive load, resolves practical doubts early, and streamlines action. Yet that catalog structure naturally puts visitors into comparison mode—weighing specs and price before value has settled.',
        editorial:
          'The offer, the image, and the price are completely unchanged. Only the visual and verbal direction shifts: negative space slows the eye, concrete specifics build authority, and the price arrives only once value is already clear.',
      },
      switchHints: {
        functional: 'Switch to Editorial Context to compare the same 5 zones',
        editorial: 'Switch to Functional Context to compare the same 5 zones',
      },
      noteLabels: {
        functional: 'Perceptual impact',
        editorial: 'Perceptual impact',
      },
      closeLabel: 'Close rationale panel',
      spotLabel: 'Highlight zone',
    },
    demoFeedback: {
      prefix: 'Simulated specimen action:',
      dismiss: 'Dismiss notice',
    },
    a11y: {
      controlBar: 'Demo controls',
      contextSwitcher: 'Sector selector',
      modeSwitcher: 'Mode switcher',
      languageSwitcher: 'Language switcher',
      specimenNav: 'Simulated specimen navigation',
      specimenRegion: 'Interactive specimen preview',
      rationalePanel: 'Analysis of the 5 interface decisions',
    },
    footer: {
      note: 'Interactive editorial study — identical product, identical price, zero invented metrics.',
      hint: 'Toggle between both modes or open “Inspect Rationale” to compare the 5 perceptual levers.',
    },
  },
};
