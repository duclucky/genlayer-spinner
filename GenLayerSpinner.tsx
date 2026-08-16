import React from 'react';
import './GenLayerSpinner.css';

export interface GenLayerOfficialSymbolSpinnerProps {
  /** Size in pixels (default: 32) */
  size?: number;
  /** Theme mode: 'black' (Nền Đen - Logo Trắng) | 'white' (Nền Trắng - Logo Đen) */
  theme?: 'black' | 'white';
  /** Custom CSS class names */
  className?: string;
  /** Accessibility label */
  label?: string;
}

export const GenLayerSpinner: React.FC<GenLayerOfficialSymbolSpinnerProps> = ({
  size = 32,
  theme = 'black',
  className = '',
  label = 'Loading GenLayer Portal state...',
}) => {
  const isWhiteBg = theme === 'white';
  const color = isWhiteBg ? '#09090B' : '#FFFFFF';
  const diamondClass = isWhiteBg ? 'official-center-diamond-light' : 'official-center-diamond-dark';

  return (
    <svg
      width={size}
      height={size}
      viewBox="-20 -20 137.76 131.93"
      style={{ overflow: 'visible' }}
      className={`inline-block shrink-0 ${className}`}
      role="status"
      aria-label={label}
    >
      <!-- Outer Left & Right Wings Base -->
      <g className="official-wings" fill={color}>
        <polygon points="44.26 32.35 27.72 67.12 43.29 74.9 0 91.93 44.26 0 44.26 32.35" />
        <polygon points="53.5 32.35 70.04 67.12 54.47 74.9 97.76 91.93 53.5 0 53.5 32.35" />
      </g>

      <!-- 360 Degree Y-Axis Vertical Spin Center Diamond Core -->
      <g className={diamondClass} fill={color}>
        <polygon points="48.64 43.78 58.33 62.94 48.64 67.69 39.47 62.92" />
      </g>

      <!-- Synchronized Laser Beam Path Trace over Official Polygons -->
      <g fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon className="official-laser" points="44.26 32.35 27.72 67.12 43.29 74.9 0 91.93 44.26 0 44.26 32.35" />
        <polygon className="official-laser" points="53.5 32.35 70.04 67.12 54.47 74.9 97.76 91.93 53.5 0 53.5 32.35" />
        <polygon className="official-laser" points="48.64 43.78 58.33 62.94 48.64 67.69 39.47 62.92" />
      </g>
    </svg>
  );
};

export default GenLayerSpinner;
