import React, { useState } from 'react';

/**
 * Collapsible 3-step Quick Guide placed directly below the Hero and
 * directly above the sticky Control Bar.
 *
 * Uses inline editorial triggers (.guide-ref): hovering illuminates the
 * authoritative control in the sticky bar right below, and clicking activates it.
 */
export default function QuickGuide({
  guide,
  onHighlightControls,
  onLocateControl,
}) {
  const [expanded, setExpanded] = useState(true);

  const renderRefIcon = (icon) => {
    if (icon === 'dot-brand') {
      return <span className="guide-ref__dot guide-ref__dot--brand" aria-hidden="true" />;
    }
    if (icon === 'dot-pin') {
      return <span className="guide-ref__dot guide-ref__dot--pin" aria-hidden="true" />;
    }
    return null;
  };

  return (
    <section className="quick-guide-band" aria-label={guide.eyebrow}>
      <div className="container-xl">
        <div className={`quick-guide ${expanded ? '' : 'quick-guide--collapsed'}`}>
          <div className="quick-guide__top">
            <div className="quick-guide__heading-group">
              <span className="quick-guide__eyebrow">{guide.eyebrow}</span>
              <h2 className="quick-guide__title">{guide.title}</h2>
            </div>

            <button
              type="button"
              className="quick-guide__toggle"
              onClick={() => {
                setExpanded((prev) => !prev);
                onHighlightControls?.([]);
              }}
              aria-expanded={expanded}
              aria-controls="quick-guide-steps"
            >
              {expanded ? guide.hideBtn : guide.showBtn}
            </button>
          </div>

          {expanded && (
            <ol id="quick-guide-steps" className="quick-guide__steps">
              {guide.steps.map((step, index) => (
                <li
                  key={step.id}
                  className="quick-guide__step"
                  onMouseEnter={() => onHighlightControls?.(step.defaultTargets)}
                  onMouseLeave={() => onHighlightControls?.([])}
                >
                  <span className="quick-guide__num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <p className="quick-guide__text">
                    <strong>{step.lead}</strong> —{' '}
                    {step.parts.map((part, partIdx) => {
                      if (typeof part === 'string') {
                        return <React.Fragment key={partIdx}>{part}</React.Fragment>;
                      }

                      return (
                        <button
                          key={partIdx}
                          type="button"
                          className={`guide-ref ${
                            part.variant ? `guide-ref--${part.variant}` : ''
                          }`}
                          title={part.hint || guide.refHint}
                          onMouseEnter={() => onHighlightControls?.([part.ref])}
                          onMouseLeave={() => onHighlightControls?.(step.defaultTargets)}
                          onFocus={() => onHighlightControls?.([part.ref])}
                          onBlur={() => onHighlightControls?.([])}
                          onClick={(e) => {
                            e.stopPropagation();
                            onLocateControl?.(part.ref, part.value);
                          }}
                        >
                          {renderRefIcon(part.icon)}
                          <span>{part.label}</span>
                        </button>
                      );
                    })}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
}
