import React from 'react';
import AnnotatedZone from './AnnotatedZone';
import SpecimenVisual from './SpecimenVisual';

/**
 * Mode 1: Contesto Funzionale (functional)
 * A genuinely refined, clean, modern commercial interface (e-commerce / B2B / direct booking).
 * Zero spam, zero flashing badges, zero dark patterns — focused on specs, transactional
 * reassurance, and immediate conversion.
 */
export default function FunctionalSpecimen({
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
  const data = localized.functional;

  return (
    <div className={`specimen-canvas functional-canvas functional-canvas--${context.id}`}>
      {/* Clean commercial top header */}
      <header className="functional-header">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-2">
            <span className="functional-brand__mark" aria-hidden="true">
              <i className={`bi ${context.icon}`} />
            </span>
            <div>
              <div className="functional-brand__name">{localized.brandName}</div>
              <div className="functional-brand__meta">{data.brandMeta}</div>
            </div>
          </div>

          <nav
            className="d-none d-md-flex align-items-center gap-4"
            aria-label={ui.a11y.specimenNav}
          >
            {data.navLinks.map((item, idx) => (
              <button
                key={item}
                type="button"
                className={`functional-nav__link ${idx === 0 ? 'functional-nav__link--active' : ''}`}
                onClick={() => onAction(item)}
              >
                {item}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="functional-utility-btn"
            onClick={() => onAction(data.headerUtility)}
          >
            <i className={`bi ${data.headerUtilityIcon}`} aria-hidden="true" />
            <span>{data.headerUtility}</span>
          </button>
        </div>
      </header>

      {/* Main structured 2-column product / offer section */}
      <div className="functional-body">
        <div className="row g-4 g-lg-5 align-items-start">
          {/* Left Column: 02 Composition & Negative Space (crisp studio card + spec tags) */}
          <div className="col-lg-6">
            <AnnotatedZone
              spotId="02"
              dimensionLabel={ui.spotDimensions['02']}
              inspectOpen={inspectOpen}
              activeSpot={activeSpot}
              onSelectSpot={onSelectSpot}
              registerRef={registerRef}
              className="functional-visual-card"
            >
              <div className="functional-visual-card__top">
                <span className="functional-visual-card__badge">
                  <i className="bi bi-check2-circle" aria-hidden="true" />
                  {data.visualBadge}
                </span>
                <span className="functional-visual-card__dims">{data.visualDimensions}</span>
              </div>

              <div className="functional-visual-card__stage">
                <SpecimenVisual contextId={context.id} mode="functional" language={language} />
              </div>

              <div className="functional-visual-card__tags">
                {data.visualTags.map((tag) => (
                  <span key={tag} className="functional-spec-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </AnnotatedZone>

            {/* Compact technical specs table below visual on desktop */}
            <div className="functional-specs-box mt-3">
              <div className="functional-specs-box__title">{data.specsTitle}</div>
              <dl className="functional-specs-grid mb-0">
                {data.specs.map((row) => (
                  <div key={row.label} className="functional-specs-grid__item">
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Title (03), Tone/Copy (04), Price Card (01), CTA (05) */}
          <div className="col-lg-6 d-flex flex-column gap-3">
            {/* 03 Typographic hierarchy */}
            <AnnotatedZone
              spotId="03"
              dimensionLabel={ui.spotDimensions['03']}
              inspectOpen={inspectOpen}
              activeSpot={activeSpot}
              onSelectSpot={onSelectSpot}
              registerRef={registerRef}
              className="functional-zone-pad"
            >
              <div className="functional-eyebrow">{data.eyebrow}</div>
              <h2 className="functional-title">{data.title}</h2>
            </AnnotatedZone>

            {/* 04 Tone of Voice & promise */}
            <AnnotatedZone
              spotId="04"
              dimensionLabel={ui.spotDimensions['04']}
              inspectOpen={inspectOpen}
              activeSpot={activeSpot}
              onSelectSpot={onSelectSpot}
              registerRef={registerRef}
              className="functional-zone-pad"
            >
              <p className="functional-description">{data.description}</p>
            </AnnotatedZone>

            {/* 01 Price Framing — isolated transactional price card */}
            <AnnotatedZone
              spotId="01"
              dimensionLabel={ui.spotDimensions['01']}
              inspectOpen={inspectOpen}
              activeSpot={activeSpot}
              onSelectSpot={onSelectSpot}
              registerRef={registerRef}
              className="functional-price-card"
            >
              <div className="functional-price-card__row">
                <span className="functional-price-card__amount">{data.priceAmount}</span>
                <span className="functional-price-card__unit">{data.priceUnit}</span>
              </div>
              <ul className="functional-price-card__terms">
                {data.priceTerms.map((term) => (
                  <li key={term}>
                    <i className="bi bi-check2" aria-hidden="true" />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </AnnotatedZone>

            {/* 05 Call to Action */}
            <AnnotatedZone
              spotId="05"
              dimensionLabel={ui.spotDimensions['05']}
              inspectOpen={inspectOpen}
              activeSpot={activeSpot}
              onSelectSpot={onSelectSpot}
              registerRef={registerRef}
              className="functional-cta-block"
            >
              <div className="d-flex flex-wrap gap-2">
                <button
                  type="button"
                  className="functional-btn functional-btn--primary flex-grow-1"
                  onClick={() => onAction(data.primaryCta)}
                >
                  <i className={`bi ${data.primaryCtaIcon}`} aria-hidden="true" />
                  <span>{data.primaryCta}</span>
                </button>
                <button
                  type="button"
                  className="functional-btn functional-btn--secondary"
                  onClick={() => onAction(data.secondaryCta)}
                >
                  <span>{data.secondaryCta}</span>
                </button>
              </div>
              <div className="functional-cta-note">
                <i className="bi bi-shield-check" aria-hidden="true" />
                <span>{data.ctaMicroNote}</span>
              </div>
            </AnnotatedZone>
          </div>
        </div>
      </div>
    </div>
  );
}
