import React, { useId } from 'react';
import './GenLayerSpinner.css';

export interface GenLayerOfficialSymbolSpinnerProps {
  /** Size in pixels (default: 32) */
  size?: number;
  /** Enable 7-Color Rainbow RGB Spectrum Laser (default: false) */
  rainbow?: boolean;
  /** Primary fill color (default: #FFFFFF for dark BG, #09090B for light BG) */
  fillColor?: string;
  /** Custom CSS class names */
  className?: string;
  /** Accessibility label */
  label?: string;
}

export const GenLayerSpinner: React.FC<GenLayerOfficialSymbolSpinnerProps> = ({
  size = 32,
  rainbow = false,
  fillColor = '#FFFFFF',
  className = '',
  label = 'Loading GenLayer Portal state...',
}) => {
  const gradientId = useId();
  const isLight = fillColor === '#09090B' || fillColor === 'black';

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
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF0055" />
          <stop offset="16%" stopColor="#FF5722" />
          <stop offset="33%" stopColor="#FFD600" />
          <stop offset="50%" stopColor="#00E676" />
          <stop offset="66%" stopColor="#00E5FF" />
          <stop offset="83%" stopColor="#2979FF" />
          <stop offset="100%" stopColor="#D500F9" />
        </linearGradient>
      </defs>

      {/* Left Wing (Splits Outward -10px & Returns) */}
      <g className="official-left-wing" fill={fillColor}>
        <polygon points="44.26 32.35 27.72 67.12 43.29 74.9 0 91.93 44.26 0 44.26 32.35" />
      </g>

      {/* Right Wing (Splits Outward +10px & Returns) */}
      <g className="official-right-wing" fill={fillColor}>
        <polygon points="53.5 32.35 70.04 67.12 54.47 74.9 97.76 91.93 53.5 0 53.5 32.35" />
      </g>

      {/* 360 Degree Y-Axis Vertical Spin Center Diamond Core */}
      <g className={isLight ? "official-center-diamond-light" : "official-center-diamond-dark"} fill={fillColor}>
        <polygon points="48.64 43.78 58.33 62.94 48.64 67.69 39.47 62.92" />
      </g>

      {/* Synchronized Laser Beam Path Trace (Monochrome or 7-Color Rainbow RGB Spectrum) */}
      <g fill="none" stroke={rainbow ? `url(#${gradientId})` : fillColor} strokeWidth={rainbow ? 3 : 2.5} strokeLinecap="round" strokeLinejoin="round">
        <polygon className={rainbow ? "official-laser-rainbow" : "official-laser"} pathLength={400} points="44.26 32.35 27.72 67.12 43.29 74.9 0 91.93 44.26 0 44.26 32.35" />
        <polygon className={rainbow ? "official-laser-rainbow" : "official-laser"} pathLength={400} points="53.5 32.35 70.04 67.12 54.47 74.9 97.76 91.93 53.5 0 53.5 32.35" />
        <polygon className={rainbow ? "official-laser-rainbow" : "official-laser"} pathLength={400} points="48.64 43.78 58.33 62.94 48.64 67.69 39.47 62.92" />
      </g>
    </svg>
  );
};

export default GenLayerSpinner;
