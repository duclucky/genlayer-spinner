import React from 'react';
import './GenLayerSpinner.css';

export interface GenLayerExactSpinnerProps {
  /** Size in pixels (default: 32) */
  size?: number;
  /** Custom CSS class names */
  className?: string;
  /** Stroke color (default: #FFFFFF) */
  strokeColor?: string;
  /** Accessibility label */
  label?: string;
}

export const GenLayerSpinner: React.FC<GenLayerExactSpinnerProps> = ({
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
      <!-- Base Contour -->
      <path
        d="M 46,10 L 16,78 L 36,78 L 45,64 L 37,48 L 46,34 Z"
        fill="none"
        stroke="#27272A"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M 54,10 L 84,78 L 64,78 L 55,64 L 63,48 L 54,34 Z"
        fill="none"
        stroke="#27272A"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      <!-- Animated Laser Path -->
      <path
        className="anim-laser-path"
        d="M 46,10 L 16,78 L 36,78 L 45,64 L 37,48 L 46,34 Z"
        fill="none"
        stroke={strokeColor}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="anim-laser-path"
        d="M 54,10 L 84,78 L 64,78 L 55,64 L 63,48 L 54,34 Z"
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
