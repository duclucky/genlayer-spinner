import React from 'react';
import './GenLayerSpinner.css';

export interface GenLayerOfficialSymbolSpinnerProps {
  /** Size in pixels (default: 32) */
  size?: number;
  /** Custom CSS class names */
  className?: string;
  /** Show enclosing orbit ring (default: false) */
  showOrbit?: boolean;
  /** Primary fill color (default: #FFFFFF) */
  fillColor?: string;
  /** Accessibility label */
  label?: string;
}

export const GenLayerSpinner: React.FC<GenLayerOfficialSymbolSpinnerProps> = ({
  size = 32,
  className = '',
  showOrbit = false,
  fillColor = '#FFFFFF',
  label = 'Loading GenLayer Portal state...',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox={showOrbit ? "-30 -26 157.76 148" : "-20 -20 137.76 131.93"}
      style={{ overflow: 'visible' }}
      className={`inline-block shrink-0 ${className}`}
      role="status"
      aria-label={label}
    >
      <!-- Filter for Soft Unclipped Glow -->
      <defs>
        <filter id="softGlowFilterReact" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <!-- Optional Enclosing Orbit Ring (r=72) -->
      {showOrbit && (
        <>
          <circle cx="48.88" cy="45.96" r="72" stroke="#27272A" strokeWidth="4" fill="none" />
          <circle
            className="official-orbit-ring"
            cx="48.88"
            cy="45.96"
            r="72"
            stroke={fillColor}
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
        </>
      )}

      <!-- All 3 Official GenLayer Polygons (Unified Color with Soft Glow) -->
      <g className="official-core" fill={fillColor} filter="url(#softGlowFilterReact)">
        <polygon points="44.26 32.35 27.72 67.12 43.29 74.9 0 91.93 44.26 0 44.26 32.35" />
        <polygon points="53.5 32.35 70.04 67.12 54.47 74.9 97.76 91.93 53.5 0 53.5 32.35" />
        <polygon points="48.64 43.78 58.33 62.94 48.64 67.69 39.47 62.92" />
      </g>

      <!-- Laser Beam Path Trace over All 3 Polygons -->
      <g fill="none" stroke={fillColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon className="official-laser" points="44.26 32.35 27.72 67.12 43.29 74.9 0 91.93 44.26 0 44.26 32.35" />
        <polygon className="official-laser" points="53.5 32.35 70.04 67.12 54.47 74.9 97.76 91.93 53.5 0 53.5 32.35" />
        <polygon className="official-laser" points="48.64 43.78 58.33 62.94 48.64 67.69 39.47 62.92" />
      </g>
    </svg>
  );
};

export default GenLayerSpinner;
