import React from 'react';
import './GenLayerSpinner.css';

export interface GenLayerIconicSpinnerProps {
  /** Size in pixels (default: 40) */
  size?: number;
  /** Custom CSS class names */
  className?: string;
  /** Iconic concept variant */
  variant?: 'weaver' | 'prism' | 'eclipse';
  /** Accessibility label */
  label?: string;
}

export const GenLayerSpinner: React.FC<GenLayerIconicSpinnerProps> = ({
  size = 40,
  className = '',
  variant = 'weaver',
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
      {variant === 'weaver' && (
        <>
          <circle cx="50" cy="50" r="44" stroke="#1E222D" strokeWidth="2" fill="none" />
          <ellipse className="anim-weave-1" cx="50" cy="50" rx="44" ry="18" stroke="#06B6D4" strokeWidth="3" strokeDasharray="140 80" strokeLinecap="round" fill="none" transform="rotate(-30 50 50)" />
          <ellipse className="anim-weave-2" cx="50" cy="50" rx="44" ry="18" stroke="#A855F7" strokeWidth="3" strokeDasharray="140 80" strokeLinecap="round" fill="none" transform="rotate(30 50 50)" />
          <circle className="anim-weave-1" cx="50" cy="50" r="44" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="160 100" strokeLinecap="round" fill="none" style={{ animationDuration: '3s' }} />
          <g className="anim-emblem-flash" fill="#FFFFFF">
            <path d="M 47,14 L 20,78 L 39,65 L 47,73 L 47,59 L 40,49 L 47,38 Z" />
            <path d="M 53,14 L 80,78 L 61,65 L 53,73 L 53,59 L 60,49 L 53,38 Z" />
          </g>
        </>
      )}

      {variant === 'prism' && (
        <>
          <line x1="50" y1="0" x2="50" y2="24" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.9"/>
          <line x1="50" y1="24" x2="18" y2="78" stroke="#06B6D4" strokeWidth="2" strokeDasharray="10 6" opacity="0.6"/>
          <line x1="50" y1="24" x2="82" y2="78" stroke="#A855F7" strokeWidth="2" strokeDasharray="10 6" opacity="0.6"/>
          <line x1="50" y1="74" x2="50" y2="100" stroke="#10B981" strokeWidth="4" strokeLinecap="round"/>
          <g className="anim-emblem-flash" fill="#FFFFFF">
            <path d="M 47,14 L 20,78 L 39,65 L 47,73 L 47,59 L 40,49 L 47,38 Z" />
            <path d="M 53,14 L 80,78 L 61,65 L 53,73 L 53,59 L 60,49 L 53,38 Z" />
          </g>
        </>
      )}

      {variant === 'eclipse' && (
        <g className="anim-eclipse" fill="#FFFFFF">
          <path d="M 47,14 L 20,78 L 39,65 L 47,73 L 47,59 L 40,49 L 47,38 Z" />
          <path d="M 53,14 L 80,78 L 61,65 L 53,73 L 53,59 L 60,49 L 53,38 Z" />
        </g>
      )}
    </svg>
  );
};

export default GenLayerSpinner;
