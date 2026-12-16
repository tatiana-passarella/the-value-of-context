import React from 'react';
import AnnotatedZone from './AnnotatedZone';
import SpecimenVisual from './SpecimenVisual';

/**
 * Mode 2: Contesto Editoriale (editorial)
 * Exact same product/service and exact same price as the Functional Context,
 * presented with editorial discipline and Quiet Luxury positioning:
 * generous negative space, high-contrast serif/mono typography, calm RTBs,
 * and naturally integrated price framing.
 */
export default function EditorialSpecimen({
  context,
  language,
  ui,
  inspectOpen,
  activeSpot,
  onSelectSpot,
  registerRef,
  onAction,
}) {
  const localized = context[language];
  const data = localized.editorial;

  return (
    <div className={`specimen-canvas editorial-canvas editorial-canvas--${context.id}`}>
      {/* Quiet editorial masthead */}
      <header className="editorial-header">
        <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-3">
          <div className="d-flex flex-wrap align-items-baseline gap-3">
            <span className="editorial-brand__name">{localized.brandName}</span>
            <span className="editorial-brand__meta">{data.brandMeta}</span>
          </div>

          <nav
            className="d-none d-md-flex align-items-center gap-4"
            aria-label={ui.a11y.specimenNav}
          >
            {data.navLinks.map((item) => (
              <button
                key={item}
                type="button"
                className="editorial-nav__link"
                onClick={() => onAction(item)}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Airy asymmetric monograph section */}
      <div className="editorial-body">
        <div className="row g-5 align-items-start">
          {/* Left Column: 02 Composition & Negative Space — deep atmospheric gallery frame */}
          <div className="col-lg-6">
            <AnnotatedZone
              spotId="02"
              dimensionLabel={ui.spotDimensions['02']}
              inspectOpen={inspectOpen}
              activeSpot={activeSpot}
              onSelectSpot={onSelectSpot}
              registerRef={registerRef}
              className="editorial-figure"
            >
              <div className="editorial-figure__frame">
                <SpecimenVisual contextId={context.id} mode="editorial" language={language} />
              </div>
              <p className="editorial-figure__caption">{data.visualCaption}</p>
            </AnnotatedZone>
          </div>

          {/* Right Column: Narrative Hierarchy (03), Tone & RTBs (04), Integrated Price (01), Poised CTA (05) */}
          <div className="col-lg-6">
            <div className="editorial-column">
              {/* 03 Typographic hierarchy */}
              <AnnotatedZone
                spotId="03"
                dimensionLabel={ui.spotDimensions['03']}
                inspectOpen={inspectOpen}
                activeSpot={activeSpot}
                onSelectSpot={onSelectSpot}
                registerRef={registerRef}
                className="editorial-zone-pad"
              >
                <div className="editorial-eyebrow">{data.editionCode}</div>
                <h2 className="editorial-headline">
                  {data.headline}{' '}
                  <em className="editorial-headline__italic">{data.headlineItalic}</em>
                </h2>
              </AnnotatedZone>

              {/* 04 Tone of Voice & concrete RTBs */}
              <AnnotatedZone
                spotId="04"
                dimensionLabel={ui.spotDimensions['04']}
                inspectOpen={inspectOpen}
                activeSpot={activeSpot}
                onSelectSpot={onSelectSpot}
                registerRef={registerRef}
                className="editorial-zone-pad editorial-narrative-block"
              >
                <p className="editorial-lead">{data.lead}</p>
                <dl className="editorial-rtb-list mb-0">
                  {data.rtbs.map((item) => (
                    <div key={item.label} className="editorial-rtb-list__row">
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </AnnotatedZone>

              {/* 01 Price Framing — naturally integrated editorial specification */}
              <AnnotatedZone
                spotId="01"
                dimensionLabel={ui.spotDimensions['01']}
                inspectOpen={inspectOpen}
                activeSpot={activeSpot}
                onSelectSpot={onSelectSpot}
                registerRef={registerRef}
                className="editorial-price-line"
              >
                <div className="editorial-price-line__top">
                  <span className="editorial-price-line__label">{data.priceLabel}</span>
                  <span className="editorial-price-line__amount">{data.priceAmount}</span>
                </div>
                <p className="editorial-price-line__detail">{data.priceDetail}</p>
              </AnnotatedZone>

              {/* 05 Call to Action */}
              <AnnotatedZone
                spotId="05"
                dimensionLabel={ui.spotDimensions['05']}
                inspectOpen={inspectOpen}
                activeSpot={activeSpot}
                onSelectSpot={onSelectSpot}
                registerRef={registerRef}
                className="editorial-cta-block"
              >
                <div className="d-flex flex-wrap align-items-center gap-4">
                  <button
                    type="button"
                    className="editorial-cta"
                    onClick={() => onAction(data.primaryCta)}
                  >
                    <span>{data.primaryCta}</span>
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="editorial-secondary-link"
                    onClick={() => onAction(data.secondaryCta)}
                  >
                    {data.secondaryCta}
                  </button>
                </div>
                <p className="editorial-cta-note">{data.ctaMicroNote}</p>
              </AnnotatedZone>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
