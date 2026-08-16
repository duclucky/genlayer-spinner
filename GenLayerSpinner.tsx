import React from 'react';
import './GenLayerSpinner.css';

export interface GenLayerMinimalistSpinnerProps {
  /** Size in pixels (default: 36) */
  size?: number;
  /** Custom CSS class names */
  className?: string;
  /** Color theme (default: white) */
  color?: 'white' | 'silver' | 'zinc';
  /** Accessibility label */
  label?: string;
}

export const GenLayerSpinner: React.FC<GenLayerMinimalistSpinnerProps> = ({
  size = 36,
  className = '',
  color = 'white',
  label = 'Loading GenLayer Portal state...',
}) => {
  const fillColor = color === 'silver' ? '#E4E4E7' : color === 'zinc' ? '#A1A1AA' : '#FFFFFF';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`inline-block shrink-0 ${className}`}
      role="status"
      aria-label={label}
    >
      <circle cx="50" cy="50" r="44" stroke="#27272A" strokeWidth="5" fill="none" />
      <circle
        className="anim-orbit-mono"
        cx="50"
        cy="50"
        r="44"
        stroke={fillColor}
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      <g className="anim-pulse-mono" fill={fillColor}>
        <path d="M 47,14 L 20,78 L 39,65 L 47,73 L 47,59 L 40,49 L 47,38 Z" />
        <path d="M 53,14 L 80,78 L 61,65 L 53,73 L 53,59 L 60,49 L 53,38 Z" />
      </g>
    </svg>
  );
};

export default GenLayerSpinner;
