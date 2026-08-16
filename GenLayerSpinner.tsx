import React, { useId } from 'react';
import './GenLayerSpinner.css';

export interface GenLayerSpinnerProps {
  /** Size in pixels (default: 36) */
  size?: number;
  /** Custom CSS class names */
  className?: string;
  /** Enable Pure CSS 3D Spatial Tumble (default: true) */
  is3D?: boolean;
  /** Accessibility label */
  label?: string;
}

export const GenLayerSpinner: React.FC<GenLayerSpinnerProps> = ({
  size = 36,
  className = '',
  is3D = true,
  label = 'Loading GenLayer Portal state...',
}) => {
  const gradientId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`${is3D ? 'genlayer-3d-spinner' : 'genlayer-logo-spinner'} inline-block shrink-0 ${className}`}
      role="status"
      aria-label={label}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="50%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>

      <g className={is3D ? 'genlayer-3d-scene' : ''}>
        <!-- Outer Orbital Ring -->
        <circle cx="50" cy="50" r="44" stroke="currentColor" opacity="0.12" strokeWidth="5" fill="none" />
        <circle
          className={is3D ? 'genlayer-3d-orbit' : 'genlayer-orbit-ring'}
          cx="50"
          cy="50"
          r="44"
          stroke={`url(#${gradientId})`}
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />

        <!-- Authentic GenLayer Emblem Logo -->
        <g className={is3D ? 'genlayer-3d-emblem' : 'genlayer-emblem-core'} fill={`url(#${gradientId})`}>
          <path d="M 47,14 L 20,78 L 39,65 L 47,73 L 47,59 L 40,49 L 47,38 Z" />
          <path d="M 53,14 L 80,78 L 61,65 L 53,73 L 53,59 L 60,49 L 53,38 Z" />
        </g>
      </g>
    </svg>
  );
};

export default GenLayerSpinner;
