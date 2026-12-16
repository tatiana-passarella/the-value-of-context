import React from 'react';

/**
 * Custom editorial SVG compositions — one per context.
 * The exact same architectural silhouette/geometry adapts harmoniously
 * to both the Functional (crisp studio card) and Editorial (expansive atmospheric) frames.
 */
function LampSvg({ mode, language }) {
  const isEditorial = mode === 'editorial';
  const uid = `lamp-${mode}`;
  const bg = isEditorial ? '#231F1A' : '#F7F5F0';
  const frameStroke = isEditorial ? 'rgba(229, 222, 201, 0.2)' : 'rgba(138, 107, 63, 0.24)';
  const horizonStroke = isEditorial ? 'rgba(229, 222, 201, 0.28)' : 'rgba(35, 31, 26, 0.16)';
  const metaFill = isEditorial ? 'rgba(247, 244, 238, 0.56)' : 'rgba(35, 31, 26, 0.52)';
  const arcStroke = isEditorial ? 'rgba(212, 181, 128, 0.18)' : 'rgba(138, 107, 63, 0.16)';

  return (
    <svg
      viewBox="0 0 480 380"
      className="specimen-svg"
      role="img"
      aria-label={
        language === 'it'
          ? 'Illustrazione architettonica della lampada da tavolo Solis N° 04 in ottone e vetro opalino'
          : 'Architectural illustration of the Solis N° 04 solid brass and opaline glass table lamp'
      }
    >
      <defs>
        <radialGradient id={`${uid}-ambient`} cx="50%" cy="42%" r="48%">
          <stop
            offset="0%"
            stopColor={isEditorial ? '#F7E3B5' : '#F3DFB4'}
            stopOpacity={isEditorial ? '0.32' : '0.45'}
          />
          <stop
            offset="48%"
            stopColor="#C79E5C"
            stopOpacity={isEditorial ? '0.12' : '0.12'}
          />
          <stop offset="100%" stopColor={bg} stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-cone`} x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor="#FFF4D6"
            stopOpacity={isEditorial ? '0.34' : '0.42'}
          />
          <stop
            offset="70%"
            stopColor="#E3C48A"
            stopOpacity={isEditorial ? '0.09' : '0.08'}
          />
          <stop offset="100%" stopColor="#E3C48A" stopOpacity="0" />
        </linearGradient>

        <radialGradient id={`${uid}-dome`} cx="42%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="52%" stopColor="#F5ECD9" />
          <stop offset="100%" stopColor={isEditorial ? '#D9C39D' : '#DFCFAF'} />
        </radialGradient>

        <linearGradient id={`${uid}-brass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5D4627" />
          <stop offset="28%" stopColor="#B89763" />
          <stop offset="54%" stopColor="#D7BC8D" />
          <stop offset="78%" stopColor="#8A6B3F" />
          <stop offset="100%" stopColor="#4F3B1F" />
        </linearGradient>

        <linearGradient id={`${uid}-plinth`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4E3A1F" />
          <stop offset="32%" stopColor="#A68552" />
          <stop offset="56%" stopColor="#C8AA78" />
          <stop offset="82%" stopColor="#7A5E35" />
          <stop offset="100%" stopColor="#43321A" />
        </linearGradient>

        <radialGradient id={`${uid}-pool`} cx="50%" cy="50%" r="50%">
          <stop
            offset="0%"
            stopColor={isEditorial ? '#F5DCA4' : '#D9B982'}
            stopOpacity={isEditorial ? '0.24' : '0.28'}
          />
          <stop offset="100%" stopColor={bg} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Architectural ground */}
      <rect x="0" y="0" width="480" height="380" fill={bg} />

      {/* Subtle architectural proportion frame */}
      <rect
        x="24"
        y="24"
        width="432"
        height="332"
        fill="none"
        stroke={frameStroke}
        strokeWidth="1"
      />

      {/* Ambient warm halo */}
      <circle cx="240" cy="158" r="168" fill={`url(#${uid}-ambient)`} />

      {/* Subtle geometric proportion circle */}
      <circle
        cx="240"
        cy="176"
        r="116"
        fill="none"
        stroke={arcStroke}
        strokeWidth="1"
        strokeDasharray={isEditorial ? 'none' : '3 4'}
      />

      {/* Downward diffused light cone */}
      <path d="M 166 172 L 314 172 L 372 308 L 108 308 Z" fill={`url(#${uid}-cone)`} />

      {/* Soft light pool on tabletop surface */}
      <ellipse cx="240" cy="308" rx="134" ry="15" fill={`url(#${uid}-pool)`} />

      {/* Quiet horizon / tabletop line */}
      <line x1="68" y1="308" x2="412" y2="308" stroke={horizonStroke} strokeWidth="1" />

      {/* Cast contact shadow beneath brass plinth */}
      <ellipse
        cx="240"
        cy="308"
        rx="64"
        ry="5.5"
        fill={isEditorial ? 'rgba(0,0,0,0.48)' : 'rgba(35,31,26,0.16)'}
      />

      {/* Lamp base — stepped turned solid brass plinth */}
      <rect x="184" y="294" width="112" height="13" rx="2.5" fill={`url(#${uid}-plinth)`} />
      <rect x="198" y="286" width="84" height="9" rx="2" fill={`url(#${uid}-brass)`} />
      <line
        x1="186"
        y1="296"
        x2="294"
        y2="296"
        stroke="rgba(255,248,232,0.35)"
        strokeWidth="0.8"
      />

      {/* Slender turned brass stem */}
      <rect x="234" y="170" width="12" height="118" fill={`url(#${uid}-brass)`} />
      {/* Brass collar & tactile rotary dimmer detail */}
      <rect x="229" y="266" width="22" height="6" rx="1.5" fill={`url(#${uid}-plinth)`} />
      <circle cx="240" cy="244" r="4.2" fill={`url(#${uid}-brass)`} stroke="#4C381D" strokeWidth="0.8" />
      <circle cx="240" cy="244" r="1.4" fill="#F5E8C8" opacity="0.7" />

      {/* Brass top finial */}
      <rect x="234" y="88" width="12" height="7" rx="3" fill={`url(#${uid}-brass)`} />

      {/* Sculpted opaline glass dome shade */}
      <path
        d="M 162 172 C 162 122, 196 92, 240 92 C 284 92, 318 122, 318 172 Z"
        fill={`url(#${uid}-dome)`}
        stroke={isEditorial ? 'rgba(255,251,240,0.45)' : 'rgba(138,107,63,0.3)'}
        strokeWidth="1"
      />
      {/* Warm underside rim of glass diffuser */}
      <ellipse
        cx="240"
        cy="172"
        rx="78"
        ry="7.5"
        fill={isEditorial ? '#F6E7C3' : '#EFE0BE'}
        stroke={isEditorial ? 'rgba(138,107,63,0.45)' : 'rgba(138,107,63,0.35)'}
        strokeWidth="0.9"
      />
      {/* Subtle curved specular reflection on opaline glass */}
      <path
        d="M 186 156 C 190 128, 206 109, 226 103"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Functional technical dimension markers vs Editorial minimal archive notation */}
      {!isEditorial ? (
        <g>
          {/* Height bracket */}
          <line x1="364" y1="90" x2="364" y2="307" stroke={frameStroke} strokeWidth="1" />
          <line x1="358" y1="90" x2="370" y2="90" stroke={frameStroke} strokeWidth="1" />
          <line x1="358" y1="307" x2="370" y2="307" stroke={frameStroke} strokeWidth="1" />
          <text
            x="376"
            y="202"
            fill={metaFill}
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
          >
            34 cm
          </text>
          {/* Diameter line */}
          <line x1="162" y1="68" x2="318" y2="68" stroke={frameStroke} strokeWidth="1" />
          <line x1="162" y1="63" x2="162" y2="73" stroke={frameStroke} strokeWidth="1" />
          <line x1="318" y1="63" x2="318" y2="73" stroke={frameStroke} strokeWidth="1" />
          <text
            x="240"
            y="60"
            textAnchor="middle"
            fill={metaFill}
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
          >
            Ø 19 cm
          </text>
        </g>
      ) : (
        <g>
          <text
            x="42"
            y="50"
            fill={metaFill}
            fontSize="9.5"
            letterSpacing="1.6"
            fontFamily="IBM Plex Mono, monospace"
          >
            SOLIS N° 04
          </text>
          <text
            x="438"
            y="50"
            textAnchor="end"
            fill={metaFill}
            fontSize="9.5"
            letterSpacing="1.4"
            fontFamily="IBM Plex Mono, monospace"
          >
            2700K · CRI 95
          </text>
          <text
            x="42"
            y="340"
            fill={metaFill}
            fontSize="9"
            letterSpacing="1.2"
            fontFamily="IBM Plex Mono, monospace"
          >
            VICENZA · 34 × 19 CM
          </text>
        </g>
      )}
    </svg>
  );
}

function ConsultingSvg({ mode, language }) {
  const isEditorial = mode === 'editorial';
  const uid = `consulting-${mode}`;
  const bg = isEditorial ? '#14232E' : '#F3F6F8';
  const gridStroke = isEditorial ? 'rgba(212, 223, 231, 0.08)' : 'rgba(35, 66, 87, 0.08)';
  const frameStroke = isEditorial ? 'rgba(212, 223, 231, 0.22)' : 'rgba(35, 66, 87, 0.2)';
  const sheetBack = isEditorial ? '#1B2E3C' : '#E9EFF4';
  const sheetFront = isEditorial ? '#1F3545' : '#FFFFFF';
  const sheetBorder = isEditorial ? 'rgba(212, 223, 231, 0.24)' : '#CBD8E2';
  const inkPrimary = isEditorial ? '#EEF3F7' : '#14232E';
  const inkMuted = isEditorial ? 'rgba(212, 223, 231, 0.56)' : 'rgba(35, 66, 87, 0.58)';
  const accentLine = isEditorial ? '#8FB3CC' : '#234257';
  const nodeFill = isEditorial ? '#14232E' : '#F3F6F8';

  const nodeLabels =
    language === 'it'
      ? ['POSIZIONAMENTO', 'NARRATIVA', 'ARCHITETTURA']
      : ['POSITIONING', 'NARRATIVE', 'ARCHITECTURE'];

  const footerIndexLabel = isEditorial
    ? language === 'it'
      ? 'MILANO · MANDATO DI 4 SETTIMANE'
      : 'MILAN · 4-WEEK ENGAGEMENT'
    : language === 'it'
      ? 'PERCORSO · 4 SETTIMANE · 3 PILASTRI'
      : 'SCOPE · 4 WEEKS · 3 PILLARS';

  return (
    <svg
      viewBox="0 0 480 380"
      className="specimen-svg"
      role="img"
      aria-label={
        language === 'it'
          ? 'Composizione geometrica editoriale del documento strategico Valenti & Partners'
          : 'Editorial geometric composition of the Valenti & Partners strategic dossier'
      }
    >
      <defs>
        <radialGradient id={`${uid}-glow`} cx="58%" cy="46%" r="52%">
          <stop
            offset="0%"
            stopColor={isEditorial ? '#3D6B8A' : '#A9C3D6'}
            stopOpacity={isEditorial ? '0.26' : '0.22'}
          />
          <stop offset="100%" stopColor={bg} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="480" height="380" fill={bg} />
      <rect x="0" y="0" width="480" height="380" fill={`url(#${uid}-glow)`} />

      {/* Subtle architectural grid */}
      {[96, 168, 240, 312, 384].map((x) => (
        <line key={x} x1={x} y1="24" x2={x} y2="356" stroke={gridStroke} strokeWidth="1" />
      ))}
      {[94, 162, 230, 298].map((y) => (
        <line key={y} x1="24" y1={y} x2="456" y2={y} stroke={gridStroke} strokeWidth="1" />
      ))}

      <rect x="24" y="24" width="432" height="332" fill="none" stroke={frameStroke} strokeWidth="1" />

      {/* Rear offset folio sheet */}
      <rect
        x="116"
        y="66"
        width="268"
        height="252"
        rx="2"
        fill={sheetBack}
        stroke={sheetBorder}
        strokeWidth="1"
      />

      {/* Primary strategic dossier folio */}
      <rect
        x="96"
        y="52"
        width="268"
        height="252"
        rx="2"
        fill={sheetFront}
        stroke={sheetBorder}
        strokeWidth="1.2"
      />

      {/* Folio top hairline & classification */}
      <line x1="118" y1="84" x2="342" y2="84" stroke={sheetBorder} strokeWidth="1" />
      <text
        x="118"
        y="74"
        fill={inkMuted}
        fontSize="8.5"
        letterSpacing="1.4"
        fontFamily="IBM Plex Mono, monospace"
      >
        VALENTI &amp; PARTNERS · BRIEF 04
      </text>
      <text
        x="342"
        y="74"
        textAnchor="end"
        fill={inkMuted}
        fontSize="8.5"
        fontFamily="IBM Plex Mono, monospace"
      >
        Q1—Q2
      </text>

      {/* Precision compass & 3-node alignment geometry */}
      <circle
        cx="230"
        cy="176"
        r="64"
        fill="none"
        stroke={accentLine}
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      <circle
        cx="230"
        cy="176"
        r="38"
        fill="none"
        stroke={accentLine}
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeDasharray="2 3"
      />

      {/* Connecting strategic axis */}
      <line x1="142" y1="176" x2="318" y2="176" stroke={accentLine} strokeWidth="1.2" />
      <line x1="230" y1="104" x2="230" y2="246" stroke={accentLine} strokeOpacity="0.32" strokeWidth="1" />

      {/* Node 1: Positioning */}
      <circle cx="152" cy="176" r="14" fill={nodeFill} stroke={accentLine} strokeWidth="1.4" />
      <circle cx="152" cy="176" r="3.5" fill={accentLine} />
      <text
        x="152"
        y="206"
        textAnchor="middle"
        fill={inkMuted}
        fontSize="7.5"
        letterSpacing="0.8"
        fontFamily="IBM Plex Mono, monospace"
      >
        {nodeLabels[0]}
      </text>

      {/* Node 2: Core Narrative (focal intersection) */}
      <circle cx="230" cy="176" r="18" fill={accentLine} />
      <circle cx="230" cy="176" r="6" fill={sheetFront} />
      <text
        x="230"
        y="128"
        textAnchor="middle"
        fill={inkPrimary}
        fontSize="8"
        fontWeight="500"
        letterSpacing="1"
        fontFamily="IBM Plex Mono, monospace"
      >
        {nodeLabels[1]}
      </text>

      {/* Node 3: Information Architecture */}
      <circle cx="308" cy="176" r="14" fill={nodeFill} stroke={accentLine} strokeWidth="1.4" />
      <rect x="304.5" y="172.5" width="7" height="7" fill={accentLine} />
      <text
        x="308"
        y="206"
        textAnchor="middle"
        fill={inkMuted}
        fontSize="7.5"
        letterSpacing="0.8"
        fontFamily="IBM Plex Mono, monospace"
      >
        {nodeLabels[2]}
      </text>

      {/* Bottom dossier structured summary lines */}
      <line x1="118" y1="252" x2="342" y2="252" stroke={sheetBorder} strokeWidth="1" />
      <rect x="118" y="264" width="96" height="4" rx="1" fill={accentLine} opacity="0.72" />
      <rect x="118" y="274" width="146" height="3" rx="1" fill={inkMuted} opacity="0.4" />
      <rect x="118" y="282" width="118" height="3" rx="1" fill={inkMuted} opacity="0.3" />

      {/* Engraved studio monogram seal */}
      <circle cx="324" cy="274" r="14" fill="none" stroke={accentLine} strokeWidth="1.1" />
      <text
        x="324"
        y="277.5"
        textAnchor="middle"
        fill={inkPrimary}
        fontSize="8"
        fontFamily="Newsreader, Georgia, serif"
        fontStyle="italic"
      >
        V&amp;P
      </text>

      {/* Subtle corner index */}
      <text
        x="42"
        y="340"
        fill={inkMuted}
        fontSize="9"
        letterSpacing="1.2"
        fontFamily="IBM Plex Mono, monospace"
      >
        {footerIndexLabel}
      </text>
    </svg>
  );
}

function HotelSvg({ mode, language }) {
  const isEditorial = mode === 'editorial';
  const uid = `hotel-${mode}`;
  const wallOuter = isEditorial ? '#261C17' : '#F4EDE5';
  const wallReveal = isEditorial ? '#3D2C23' : '#E5D7C9';
  const frameStroke = isEditorial ? 'rgba(230, 217, 206, 0.22)' : 'rgba(126, 79, 58, 0.22)';
  const floorTone = isEditorial ? '#2E221C' : '#EDE3D8';
  const lineTone = isEditorial ? 'rgba(230, 217, 206, 0.24)' : 'rgba(126, 79, 58, 0.22)';
  const metaFill = isEditorial ? 'rgba(248, 243, 238, 0.56)' : 'rgba(38, 28, 23, 0.54)';

  return (
    <svg
      viewBox="0 0 480 380"
      className="specimen-svg"
      role="img"
      aria-label={
        language === 'it'
          ? 'Scorcio architettonico della Suite Loggia Sud con arco in pietra, luce naturale e colline'
          : 'Architectural view of Loggia Sud Suite with stone archway, natural sunlight, and hills'
      }
    >
      <defs>
        <clipPath id={`${uid}-arch-clip`}>
          <path d="M 142 292 L 142 152 A 98 98 0 0 1 338 152 L 338 292 Z" />
        </clipPath>

        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isEditorial ? '#E9D6BE' : '#F3E5D3'} />
          <stop offset="55%" stopColor={isEditorial ? '#F6E8D4' : '#FAF1E5'} />
          <stop offset="100%" stopColor="#EAD4B8" />
        </linearGradient>

        <linearGradient id={`${uid}-sunbeam`} x1="0.2" y1="0" x2="0.85" y2="1">
          <stop
            offset="0%"
            stopColor="#FFF4DC"
            stopOpacity={isEditorial ? '0.46' : '0.52'}
          />
          <stop
            offset="65%"
            stopColor="#E8C699"
            stopOpacity={isEditorial ? '0.2' : '0.18'}
          />
          <stop offset="100%" stopColor="#E8C699" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Interior stone wall */}
      <rect x="0" y="0" width="480" height="380" fill={wallOuter} />

      {/* Loggia floor plane */}
      <rect x="0" y="292" width="480" height="88" fill={floorTone} />
      <line x1="24" y1="292" x2="456" y2="292" stroke={lineTone} strokeWidth="1" />

      {/* Subtle perspective floor joint lines */}
      <line x1="142" y1="292" x2="88" y2="356" stroke={lineTone} strokeWidth="0.9" />
      <line x1="338" y1="292" x2="392" y2="356" stroke={lineTone} strokeWidth="0.9" />
      <line x1="240" y1="292" x2="240" y2="356" stroke={lineTone} strokeWidth="0.8" />

      {/* Outer architectural stone arch reveal */}
      <path
        d="M 128 292 L 128 152 A 112 112 0 0 1 352 152 L 352 292 Z"
        fill={wallReveal}
        stroke={lineTone}
        strokeWidth="1"
      />

      {/* Landscape framed inside the semicircular stone arch */}
      <g clipPath={`url(#${uid}-arch-clip)`}>
        {/* Warm Tuscan midday sky */}
        <rect x="138" y="48" width="204" height="248" fill={`url(#${uid}-sky)`} />

        {/* Subtle midday sun */}
        <circle cx="284" cy="112" r="21" fill="#FFFBF0" opacity="0.88" />
        <circle cx="284" cy="112" r="36" fill="#FFF6E0" opacity="0.25" />

        {/* Distant Val d'Orcia ridge */}
        <path
          d="M 136 226 Q 194 196 254 214 T 346 206 L 346 296 L 136 296 Z"
          fill="#C9AE95"
        />

        {/* Midground olive hills */}
        <path
          d="M 136 246 Q 198 220 264 238 T 346 232 L 346 296 L 136 296 Z"
          fill="#A98268"
        />

        {/* Stylized slender cypress silhouettes on the crest */}
        <g fill="#59463B" opacity="0.85">
          <path d="M 190 227 C 188 214 190 202 192 195 C 194 202 196 214 194 227 Z" />
          <path d="M 201 229 C 199.5 218 201 208 202.5 202 C 204 208 205.5 218 204 229 Z" />
          <path d="M 211 230 C 209.8 221 211 213 212 208 C 213 213 214.2 221 213 230 Z" />
        </g>

        {/* Foreground warm terracotta slope */}
        <path
          d="M 136 268 Q 222 250 346 266 L 346 296 L 136 296 Z"
          fill="#7E4F3A"
        />

        {/* Low stone parapet rail at threshold */}
        <rect x="138" y="278" width="204" height="14" fill="#D9C6B2" />
        <line x1="138" y1="278" x2="342" y2="278" stroke="#9B755D" strokeWidth="1" />
      </g>

      {/* Clean inner arch outline */}
      <path
        d="M 142 292 L 142 152 A 98 98 0 0 1 338 152 L 338 292"
        fill="none"
        stroke={isEditorial ? 'rgba(248, 243, 238, 0.34)' : 'rgba(126, 79, 58, 0.36)'}
        strokeWidth="1.2"
      />

      {/* Diagonal midday sunbeam spilling across the loggia floor */}
      <polygon
        points="142,292 338,292 256,356 84,356"
        fill={`url(#${uid}-sunbeam)`}
      />

      {/* Outer subtle framing line */}
      <rect x="24" y="24" width="432" height="332" fill="none" stroke={frameStroke} strokeWidth="1" />

      {/* Minimal architectural orientation notation */}
      <text
        x="42"
        y="48"
        fill={metaFill}
        fontSize="9"
        letterSpacing="1.4"
        fontFamily="IBM Plex Mono, monospace"
      >
        LOGGIA SUD · 180° S
      </text>
      <text
        x="438"
        y="48"
        textAnchor="end"
        fill={metaFill}
        fontSize="9"
        letterSpacing="1.2"
        fontFamily="IBM Plex Mono, monospace"
      >
        52 + 18 M²
      </text>
    </svg>
  );
}

export default function SpecimenVisual({ contextId, mode, language }) {
  if (contextId === 'consulting') {
    return <ConsultingSvg mode={mode} language={language} />;
  }
  if (contextId === 'hotel') {
    return <HotelSvg mode={mode} language={language} />;
  }
  return <LampSvg mode={mode} language={language} />;
}
