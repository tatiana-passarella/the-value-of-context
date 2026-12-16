import React from 'react';

/**
 * Wraps one of the 5 annotated zones (01–05) inside either specimen frame.
 * Displays a discreet numbered pin when rationale inspection is open,
 * and registers a DOM ref so clicking a drawer card can smoothly scroll to it.
 */
export default function AnnotatedZone({
  spotId,
  dimensionLabel,
  inspectOpen,
  activeSpot,
  onSelectSpot,
  registerRef,
  className = '',
  pinPosition = 'top-right',
  children,
}) {
  const isActive = inspectOpen && activeSpot === spotId;

  return (
    <div
      ref={(el) => registerRef(spotId, el)}
      data-spot-id={spotId}
      className={[
        'annotated-zone',
        inspectOpen ? 'annotated-zone--inspecting' : '',
        isActive ? 'annotated-zone--active' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {inspectOpen && (
        <button
          type="button"
          className={[
            'rationale-pin',
            `rationale-pin--${pinPosition}`,
            isActive ? 'rationale-pin--active' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          aria-pressed={isActive}
          aria-label={`${spotId} — ${dimensionLabel}`}
          title={`${spotId} · ${dimensionLabel}`}
          onClick={(e) => {
            e.stopPropagation();
            onSelectSpot(spotId, 'specimen');
          }}
        >
          <span>{spotId}</span>
        </button>
      )}
      {children}
    </div>
  );
}
