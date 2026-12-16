import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CONTEXTS, getContextById } from './content/contexts';
import { LANGUAGES, MODES, UI_COPY } from './content/uiCopy';
import { trackEvent } from './utils/telemetry';
import FunctionalSpecimen from './components/FunctionalSpecimen';
import EditorialSpecimen from './components/EditorialSpecimen';
import RationaleDrawer from './components/RationaleDrawer';
import QuickGuide from './components/QuickGuide';

function getInitialLanguage() {
  if (typeof window === 'undefined') return 'it';
  const params = new URLSearchParams(window.location.search);
  const langParam = params.get('lang')?.toLowerCase();
  return langParam === 'en' ? 'en' : 'it';
}

export default function App() {
  const [language, setLanguage] = useState(getInitialLanguage);
  const [contextId, setContextId] = useState('lamp');
  const [mode, setMode] = useState('functional');
  const [inspectOpen, setInspectOpen] = useState(false);
  const [activeSpot, setActiveSpot] = useState('01');
  const [demoNotice, setDemoNotice] = useState(null);
  const [hoveredControls, setHoveredControls] = useState([]);
  const [pulsedControls, setPulsedControls] = useState([]);

  const spotRefs = useRef({});
  const modeGroupRef = useRef(null);
  const contextGroupRef = useRef(null);
  const inspectBtnRef = useRef(null);
  const noticeTimerRef = useRef(null);
  const pulseTimerRef = useRef(null);

  const ui = UI_COPY[language];
  const context = getContextById(contextId);
  const localizedContext = context[language];

  // Sync <html lang> and document title with active language
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = ui.documentTitle;
  }, [language, ui.documentTitle]);

  // Cleanup simulated action feedback & spotlight timers
  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
      if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
    };
  }, []);

  const registerSpotRef = useCallback((spotId, element) => {
    if (element) {
      spotRefs.current[spotId] = element;
    } else {
      delete spotRefs.current[spotId];
    }
  }, []);

  const handleLanguageChange = (nextLang) => {
    if (nextLang === language) return;
    setLanguage(nextLang);
    setDemoNotice(null);
    trackEvent('framing_language_switch', {
      language: nextLang,
      context: contextId,
      mode,
    });
  };

  const handleContextChange = (nextContextId) => {
    if (nextContextId === contextId) return;
    setContextId(nextContextId);
    setDemoNotice(null);
    trackEvent('framing_context_switch', {
      context: nextContextId,
      mode,
      language,
    });
  };

  const handleModeChange = (nextMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setDemoNotice(null);
    trackEvent('framing_mode_switch', {
      mode: nextMode,
      context: contextId,
      language,
    });
  };

  const handleToggleInspect = () => {
    setInspectOpen((prev) => {
      const next = !prev;
      if (next && !activeSpot) setActiveSpot('01');
      trackEvent('framing_rationale_toggle', {
        open: next,
        context: contextId,
        mode,
        language,
      });
      return next;
    });
  };

  const handleLocateControl = (controlId, value) => {
    let el = null;

    if (controlId === 'mode') {
      const nextMode = value ?? (mode === 'functional' ? 'editorial' : 'functional');
      handleModeChange(nextMode);
      el =
        modeGroupRef.current?.querySelector(`[data-mode="${nextMode}"]`) ??
        modeGroupRef.current?.querySelector('button');
    } else if (controlId === 'context') {
      const currentIdx = CONTEXTS.findIndex((ctx) => ctx.id === contextId);
      const nextContext = value
        ? CONTEXTS.find((ctx) => ctx.id === value)
        : CONTEXTS[(currentIdx + 1) % CONTEXTS.length];
      if (nextContext) {
        handleContextChange(nextContext.id);
        el =
          contextGroupRef.current?.querySelector(`[data-context="${nextContext.id}"]`) ??
          contextGroupRef.current?.querySelector('button');
      }
    } else if (controlId === 'inspect') {
      handleToggleInspect();
      el = inspectBtnRef.current;
    }

    setHoveredControls([]);
    setPulsedControls([controlId]);
    if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
    pulseTimerRef.current = setTimeout(() => {
      setPulsedControls([]);
    }, 1150);

    if (el) {
      el.focus({ preventScroll: true });
    }
  };

  const handleCloseDrawer = useCallback(() => {
    setInspectOpen(false);
    trackEvent('framing_rationale_toggle', {
      open: false,
      context: contextId,
      mode,
      language,
    });
    inspectBtnRef.current?.focus({ preventScroll: true });
  }, [contextId, mode, language]);

  const handleSelectSpot = useCallback(
    (spotId, source) => {
      setActiveSpot(spotId);
      trackEvent('framing_spot_select', {
        spot_id: spotId,
        source,
        context: contextId,
        mode,
        language,
      });

      if (source === 'drawer') {
        const target = spotRefs.current[spotId];
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    },
    [contextId, mode, language]
  );

  const handleSpecimenAction = useCallback((actionLabel) => {
    setDemoNotice(actionLabel);
    if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = setTimeout(() => {
      setDemoNotice(null);
    }, 3800);
  }, []);

  const activeSpotlights =
    hoveredControls.length > 0 ? hoveredControls : pulsedControls;
  const hasSpotlight = activeSpotlights.length > 0;
  const isControlLit = (id) => activeSpotlights.includes(id);

  const contextThemeStyle = {
    '--brand-accent': context.palette.accent,
    '--brand-deep': context.palette.deep,
    '--brand-surface': context.palette.surface,
    '--brand-border': context.palette.border,
    '--brand-soft': context.palette.soft,
  };

  return (
    <div
      className={`studio-shell ${inspectOpen ? 'studio-shell--drawer-open' : ''}`}
      style={contextThemeStyle}
    >
      {/* Sober editorial header */}
      <header className="hero-header">
        <div className="container-xl">
          <div className="hero-header__inner">
            <div className="hero-header__lockup">
              <h1 className="hero-header__title">{ui.appTitle}</h1>
              <p className="hero-header__subtitle">{ui.appSubtitle}</p>
            </div>

            <div className="hero-header__meta">
              <div
                className="lang-toggle"
                role="group"
                aria-label={ui.a11y.languageSwitcher}
              >
                {LANGUAGES.map((lang) => {
                  const active = language === lang.id;
                  return (
                    <button
                      key={lang.id}
                      type="button"
                      className={`lang-toggle__btn ${active ? 'lang-toggle__btn--active' : ''}`}
                      aria-pressed={active}
                      onClick={() => handleLanguageChange(lang.id)}
                    >
                      {lang.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 3-step collapsible Quick Guide immediately below Hero */}
      <QuickGuide
        guide={ui.quickGuide}
        onHighlightControls={setHoveredControls}
        onLocateControl={handleLocateControl}
      />

      {/* Unified sticky control bar directly below Quick Guide */}
      <section
        className={`control-bar ${hasSpotlight ? 'control-bar--spotlight' : ''}`}
        aria-label={ui.a11y.controlBar}
      >
        <div className="container-xl">
          <div className="control-bar__controls">
            {/* 1. Mode Segmented Switch (Modalità) */}
            <div
              ref={modeGroupRef}
              className={`control-group control-slot ${
                isControlLit('mode') ? 'control-slot--lit' : ''
              }`}
            >
              <span className="control-group__label">{ui.modeLabel}</span>
              <div
                className="mode-switch"
                role="group"
                aria-label={ui.a11y.modeSwitcher}
              >
                {MODES.map((m) => {
                  const active = mode === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      data-mode={m}
                      className={[
                        'mode-switch__btn',
                        active ? `mode-switch__btn--active-${m}` : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      aria-pressed={active}
                      onClick={() => handleModeChange(m)}
                    >
                      {ui.modes[m].label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Sector Selector (Settore — 3 tabs/pills) */}
            <div
              ref={contextGroupRef}
              className={`control-group control-slot ${
                isControlLit('context') ? 'control-slot--lit' : ''
              }`}
            >
              <span className="control-group__label">{ui.contextLabel}</span>
              <div
                className="preset-tabs"
                role="group"
                aria-label={ui.a11y.contextSwitcher}
              >
                {CONTEXTS.map((ctx) => {
                  const active = ctx.id === contextId;
                  return (
                    <button
                      key={ctx.id}
                      type="button"
                      data-context={ctx.id}
                      className={`preset-tab ${active ? 'preset-tab--active' : ''}`}
                      aria-pressed={active}
                      onClick={() => handleContextChange(ctx.id)}
                    >
                      <span
                        className="preset-tab__dot"
                        style={{ backgroundColor: ctx.palette.accent }}
                        aria-hidden="true"
                      />
                      <span>{ctx[language].tabLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Rationale Analysis Toggle */}
            <div className="control-group control-group--inspect">
              <button
                ref={inspectBtnRef}
                type="button"
                className={`inspect-btn control-slot ${
                  inspectOpen ? 'inspect-btn--active' : ''
                } ${isControlLit('inspect') ? 'control-slot--lit' : ''}`}
                aria-pressed={inspectOpen}
                onClick={handleToggleInspect}
              >
                <span className="inspect-btn__dot" aria-hidden="true" />
                <span>
                  {inspectOpen ? ui.inspectButton.close : ui.inspectButton.open}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main specimen stage */}
      <main className="studio-main">
        <div className="container-xl">
          {/* Informative sub-bar */}
          <div className="specimen-meta" aria-live="polite">
            <div className="specimen-meta__left">
              <span className={`specimen-meta__pill specimen-meta__pill--${mode}`}>
                <i
                  className={`bi ${mode === 'editorial' ? 'bi-columns-gap' : 'bi-grid'}`}
                  aria-hidden="true"
                />
                <span>{ui.modes[mode].badge}</span>
              </span>
              <span className="specimen-meta__summary">{ui.modes[mode].summary}</span>
            </div>

            <div className="specimen-meta__constant">
              <i className="bi bi-lock" aria-hidden="true" />
              <span>
                {ui.sameOfferPrefix} ({localizedContext.lockedPrice})
              </span>
            </div>
          </div>

          {/* Framed specimen canvas with smooth transition */}
          <section
            className="specimen-frame"
            aria-label={`${ui.a11y.specimenRegion}: ${localizedContext.brandName} — ${ui.modes[mode].viewAriaSuffix}`}
          >
            <div key={`${contextId}-${mode}`} className="specimen-transition">
              {mode === 'functional' ? (
                <FunctionalSpecimen
                  context={context}
                  language={language}
                  ui={ui}
                  inspectOpen={inspectOpen}
                  activeSpot={activeSpot}
                  onSelectSpot={handleSelectSpot}
                  registerRef={registerSpotRef}
                  onAction={handleSpecimenAction}
                />
              ) : (
                <EditorialSpecimen
                  context={context}
                  language={language}
                  ui={ui}
                  inspectOpen={inspectOpen}
                  activeSpot={activeSpot}
                  onSelectSpot={handleSelectSpot}
                  registerRef={registerSpotRef}
                  onAction={handleSpecimenAction}
                />
              )}
            </div>
          </section>

          {/* Subtle non-intrusive feedback banner when user clicks specimen CTAs */}
          {demoNotice && (
            <div className="specimen-notice" role="status" aria-live="polite">
              <div className="d-flex align-items-center gap-2">
                <i className="bi bi-info-circle" aria-hidden="true" />
                <span>
                  {ui.demoFeedback.prefix} <strong>{demoNotice}</strong>
                </span>
              </div>
              <button
                type="button"
                className="specimen-notice__close"
                aria-label={ui.demoFeedback.dismiss}
                onClick={() => setDemoNotice(null)}
              >
                <i className="bi bi-x" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Quiet studio footer */}
      <footer className="studio-footer">
        <div className="container-xl">
          <div className="studio-footer__inner">
            <span>{ui.footer.note}</span>
            <span>{ui.footer.hint}</span>
          </div>
        </div>
      </footer>

      {/* Synchronized Rationale Side Drawer */}
      <RationaleDrawer
        isOpen={inspectOpen}
        mode={mode}
        context={context}
        language={language}
        ui={ui}
        activeSpot={activeSpot}
        onSelectSpot={handleSelectSpot}
        onSwitchMode={handleModeChange}
        onClose={handleCloseDrawer}
      />
    </div>
  );
}
