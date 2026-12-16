import React, { useEffect, useRef } from 'react';
import { SPOT_IDS } from '../content/uiCopy';

/**
 * Synchronized side drawer ("Perché questa UI" / "Inspect Rationale").
 * Lists the 5 perceptual levers (01–05), highlights and scrolls in sync
 * with specimen pins, closes on Esc, and lets users switch frames without closing.
 */
export default function RationaleDrawer({
  isOpen,
  mode,
  context,
  language,
  ui,
  activeSpot,
  onSelectSpot,
  onSwitchMode,
  onClose,
}) {
  const closeBtnRef = useRef(null);
  const cardRefs = useRef({});

  // Move focus to the close button when opened and close on Esc
  useEffect(() => {
    if (!isOpen) return;

    closeBtnRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Keep the active rationale card visible inside the drawer when clicked on the specimen
  useEffect(() => {
    if (!isOpen || !activeSpot) return;
    const cardEl = cardRefs.current[activeSpot];
    if (cardEl) {
      cardEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [isOpen, activeSpot, mode, context.id]);

  if (!isOpen) return null;

  const localized = context[language];
  const rationaleMap = localized.rationale[mode];
  const nextMode = mode === 'functional' ? 'editorial' : 'functional';

  return (
    <>
      {/* Backdrop visible on screens narrower than 1200px */}
      <div className="rationale-backdrop" onClick={onClose} aria-hidden="true" />

      <aside
        className="rationale-drawer"
        role="region"
        aria-label={ui.a11y.rationalePanel}
      >
        <div className="rationale-drawer__header">
          <div className="rationale-drawer__top-row">
            <span className="rationale-drawer__kicker">
              {ui.drawer.kicker} · {ui.modes[mode].badge}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              className="rationale-drawer__close"
              onClick={onClose}
              aria-label={ui.drawer.closeLabel}
            >
              <i className="bi bi-x-lg" aria-hidden="true" />
            </button>
          </div>

          <h2 className="rationale-drawer__title">{ui.drawer.headings[mode]}</h2>
          <p className="rationale-drawer__intro">{ui.drawer.intros[mode]}</p>
        </div>

        <div className="rationale-drawer__body">
          {SPOT_IDS.map((spotId) => {
            const item = rationaleMap[spotId];
            const isActive = activeSpot === spotId;

            return (
              <button
                key={spotId}
                ref={(el) => {
                  cardRefs.current[spotId] = el;
                }}
                type="button"
                className={`rationale-card ${isActive ? 'rationale-card--active' : ''}`}
                aria-pressed={isActive}
                aria-label={`${ui.drawer.spotLabel} ${spotId}: ${ui.spotDimensions[spotId]}`}
                onClick={() => onSelectSpot(spotId, 'drawer')}
              >
                <div className="rationale-card__meta">
                  <span className="rationale-card__num">{spotId}</span>
                  <span className="rationale-card__dimension">
                    {ui.spotDimensions[spotId]}
                  </span>
                </div>
                <h3 className="rationale-card__title">{item.title}</h3>
                <p className="rationale-card__text">{item.text}</p>
                <div className="rationale-card__note">
                  <strong>{ui.drawer.noteLabels[mode]}</strong>
                  <span>{item.note}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="rationale-drawer__footer">
          <button
            type="button"
            className="rationale-drawer__switch-btn"
            onClick={() => onSwitchMode(nextMode)}
          >
            <i className="bi bi-arrow-left-right me-2" aria-hidden="true" />
            <span>{ui.drawer.switchHints[mode]}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
