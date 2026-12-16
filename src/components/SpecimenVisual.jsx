import React from 'react';
import lampImg from '../assets/images/lamp.jpg';
import consultingImg from '../assets/images/consulting.jpg';
import hotelImg from '../assets/images/hotel.jpg';

const VISUAL_MAP = {
  lamp: {
    src: lampImg,
    alt: {
      it: 'Lampada da tavolo Solis N° 04 in ottone spazzolato con diffusore sferico in vetro opalino',
      en: 'Solis N° 04 brushed solid brass table lamp with opaline glass globe diffuser',
    },
  },
  consulting: {
    src: consultingImg,
    alt: {
      it: 'Architettura strategica e percorso decisionale Valenti & Partners su sfondo blu profondo',
      en: 'Valenti & Partners strategic architecture and decision flow diagram on deep navy ground',
    },
  },
  hotel: {
    src: hotelImg,
    alt: {
      it: 'Suite Loggia Sud con pareti in pietra chiara, letto in lino naturale e arco affacciato sugli uliveti',
      en: 'Loggia Sud Suite with pale stone walls, natural linen bed, and stone archway overlooking olive groves',
    },
  },
};

/**
 * Photographic / raster visual for each context.
 * The exact same image adapts to both the Functional (compact studio card)
 * and Editorial (generous full-bleed gallery frame) presentations.
 * Original SVG implementation is preserved in SpecimenSvgLegacy.jsx.
 */
export default function SpecimenVisual({ contextId, mode, language }) {
  const key = VISUAL_MAP[contextId] ? contextId : 'lamp';
  const visual = VISUAL_MAP[key];
  const alt = visual.alt[language] || visual.alt.it;

  return (
    <div className={`specimen-visual specimen-visual--${mode} specimen-visual--${key}`}>
      <img
        src={visual.src}
        alt={alt}
        className="specimen-visual__img"
        loading="eager"
        decoding="async"
      />
    </div>
  );
}
