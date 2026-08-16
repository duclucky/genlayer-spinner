import React from 'react';
import './GenLayerSpinner.css';

export interface GenLayerNeuralSpinnerProps {
  /** Size in pixels (default: 48) */
  size?: number;
  /** Custom CSS class names */
  className?: string;
  /** High-Concept variant */
  variant?: 'reactor' | 'hud' | 'layersplit' | 'helix';
  /** Accessibility label */
  label?: string;
}

export const GenLayerSpinner: React.FC<GenLayerNeuralSpinnerProps> = ({
  size = 48,
  className = '',
  variant = 'reactor',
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
      <defs>
        <linearGradient id="neuralGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>

      {variant === 'reactor' && (
        <>
          <circle className="anim-shockwave" cx="50" cy="50" r="10" stroke="#EC4899" fill="none" />
          <circle className="anim-shockwave" cx="50" cy="50" r="10" stroke="#06B6D4" fill="none" style={{ animationDelay: '0.8s' }} />
          <circle className="anim-radar-line" cx="50" cy="50" r="44" stroke="url(#neuralGrad)" strokeWidth="5" strokeDasharray="170 90" strokeLinecap="round" fill="none" />
          <g className="anim-reactor-core" fill="url(#neuralGrad)">
            <path d="M 47,14 L 20,78 L 39,65 L 47,73 L 47,59 L 40,49 L 47,38 Z" />
            <path d="M 53,14 L 80,78 L 61,65 L 53,73 L 53,59 L 60,49 L 53,38 Z" />
          </g>
        </>
      )}

      {variant === 'hud' && (
        <>
          <circle cx="50" cy="50" r="46" stroke="#06B6D4" strokeWidth="1" strokeDasharray="4 4" opacity="0.4" fill="none"/>
          <g className="anim-radar-line">
            <line x1="50" y1="50" x2="50" y2="4" stroke="#06B6D4" strokeWidth="3" strokeLinecap="round"/>
          </g>
          <g className="anim-reactor-core" fill="url(#neuralGrad)">
            <path d="M 47,14 L 20,78 L 39,65 L 47,73 L 47,59 L 40,49 L 47,38 Z" />
            <path d="M 53,14 L 80,78 L 61,65 L 53,73 L 53,59 L 60,49 L 53,38 Z" />
          </g>
        </>
      )}
    </svg>
  );
};

export default GenLayerSpinner;
