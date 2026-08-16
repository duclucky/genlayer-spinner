import React from 'react';
import './GenLayerSpinner.css';

export interface GenLayerLaserSpinnerProps {
  /** Size in pixels (default: 32) */
  size?: number;
  /** Custom CSS class names */
  className?: string;
  /** Laser color (default: white) */
  strokeColor?: string;
  /** Accessibility label */
  label?: string;
}

export const GenLayerSpinner: React.FC<GenLayerLaserSpinnerProps> = ({
  size = 32,
  className = '',
  strokeColor = '#FFFFFF',
  label = 'Loading GenLayer Portal state...',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`inline-block shrink-0 ${className}`}
      role="status"
      aria-label={label}
    >
      <path
        d="M 47,14 L 20,78 L 39,65 L 47,73 L 47,59 L 40,49 L 47,38 Z M 53,14 L 80,78 L 61,65 L 53,73 L 53,59 L 60,49 L 53,38 Z"
        fill="none"
        stroke="#27272A"
        strokeWidth="4"
      />
      <path
        className="anim-laser-path"
        d="M 47,14 L 20,78 L 39,65 L 47,73 L 47,59 L 40,49 L 47,38 Z M 53,14 L 80,78 L 61,65 L 53,73 L 53,59 L 60,49 L 53,38 Z"
        fill="none"
        stroke={strokeColor}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default GenLayerSpinner;
