import React, { useId } from 'react';
import './GenLayerSpinner.css';

export interface GenLayerLogoSpinnerProps {
  /** Size in pixels (default: 36) */
  size?: number;
  /** Custom CSS class names */
  className?: string;
  /** Show central stacked layers */
  showStackedLayers?: boolean;
  /** Accessibility label */
  label?: string;
}

export const GenLayerLogoSpinner: React.FC<GenLayerLogoSpinnerProps> = ({
  size = 36,
  className = '',
  showStackedLayers = true,
  label = 'Loading GenLayer Portal state...',
}) => {
  const gradientId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`genlayer-logo-spinner inline-block shrink-0 ${className}`}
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

      <!-- Background Circular Track -->
      <circle
        className="logo-spinner-track"
        cx="50"
        cy="50"
        r="40"
        stroke="currentColor"
        opacity="0.12"
        strokeWidth="8"
        fill="none"
      />

      <!-- Animated GenLayer Emblem "G" Mark -->
      <path
        className="logo-spinner-g-arc"
        d="M 50 10 A 40 40 0 1 1 18 34"
        stroke={`url(#${gradientId})`}
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <line
        className="logo-spinner-g-bar"
        x1="44"
        y1="50"
        x2="74"
        y2="50"
        stroke={`url(#${gradientId})`}
        strokeWidth="8"
        strokeLinecap="round"
      />

      <!-- Inner Stacked Intelligence Layers -->
      {showStackedLayers && (
        <g className="logo-spinner-stacked-layers">
          <line x1="36" y1="36" x2="64" y2="36" stroke="#06B6D4" strokeWidth="4" strokeLinecap="round" className="layer-top" />
          <line x1="32" y1="50" x2="40" y2="50" stroke="#8B5CF6" strokeWidth="4" strokeLinecap="round" className="layer-mid" />
          <line x1="36" y1="64" x2="64" y2="64" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" className="layer-bot" />
        </g>
      )}
    </svg>
  );
};

export default GenLayerLogoSpinner;
