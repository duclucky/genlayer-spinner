import React, { useId } from 'react';
import './GenLayerSpinner.css';

export interface GenLayerSpinnerProps {
  /** Size in pixels (default: 32) */
  size?: number;
  /** Custom CSS class names */
  className?: string;
  /** Color theme variant */
  variant?: 'gradient' | 'monochrome' | 'teal';
  /** Accessibility label */
  label?: string;
}

export const GenLayerSpinner: React.FC<GenLayerSpinnerProps> = ({
  size = 32,
  className = '',
  variant = 'gradient',
  label = 'Loading GenLayer Portal...',
}) => {
  const gradientId = useId();

  const getGradientStops = () => {
    switch (variant) {
      case 'monochrome':
        return (
          <>
            <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.4" />
          </>
        );
      case 'teal':
        return (
          <>
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="50%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#6366F1" />
          </>
        );
      case 'gradient':
      default:
        return (
          <>
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stop-color="#EC4899" />
          </>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`genlayer-spinner-orbital inline-block shrink-0 ${className}`}
      role="status"
      aria-label={label}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          {getGradientStops()}
        </linearGradient>
      </defs>
      <!-- Track lines -->
      <circle className="opacity-15 stroke-current" cx="50" cy="50" r="42" strokeWidth="6" fill="none" />
      <circle className="opacity-15 stroke-current" cx="50" cy="50" r="28" strokeWidth="5" fill="none" />

      <!-- Active Animated Elements -->
      <circle
        className="spinner-outer-ring"
        cx="50"
        cy="50"
        r="42"
        stroke={`url(#${gradientId})`}
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
      />
      <circle
        className="spinner-inner-ring"
        cx="50"
        cy="50"
        r="28"
        stroke={`url(#${gradientId})`}
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      <circle
        className="spinner-core"
        cx="50"
        cy="50"
        r="8"
        fill={variant === 'teal' ? '#06B6D4' : '#8B5CF6'}
      />
    </svg>
  );
};

export default GenLayerSpinner;
