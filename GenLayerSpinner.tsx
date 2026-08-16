import React from 'react';
import './GenLayerSpinner.css';

export interface GenLayerOfficialSymbolSpinnerProps {
  /** Size in pixels (default: 32) */
  size?: number;
  /** Custom CSS class names */
  className?: string;
  /** Primary fill color (default: #FFFFFF) */
  fillColor?: string;
  /** Accessibility label */
  label?: string;
}

export const GenLayerSpinner: React.FC<GenLayerOfficialSymbolSpinnerProps> = ({
  size = 32,
  className = '',
  fillColor = '#FFFFFF',
  label = 'Loading GenLayer Portal state...',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 97.76 91.93"
      className={`inline-block shrink-0 ${className}`}
      role="status"
      aria-label={label}
    >
      <!-- Official GenLayer Symbol Solid Base -->
      <g className="official-core" fill={fillColor}>
        <polygon points="44.26 32.35 27.72 67.12 43.29 74.9 0 91.93 44.26 0 44.26 32.35" />
        <polygon points="53.5 32.35 70.04 67.12 54.47 74.9 97.76 91.93 53.5 0 53.5 32.35" />
        <polygon points="48.64 43.78 58.33 62.94 48.64 67.69 39.47 62.92" fill="#09090B" />
      </g>

      <!-- Laser Beam Path Trace over Official Polygon Coordinates -->
      <g fill="none" stroke={fillColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon className="official-laser" points="44.26 32.35 27.72 67.12 43.29 74.9 0 91.93 44.26 0 44.26 32.35" />
        <polygon className="official-laser" points="53.5 32.35 70.04 67.12 54.47 74.9 97.76 91.93 53.5 0 53.5 32.35" />
      </g>
    </svg>
  );
};

export default GenLayerSpinner;
