import React from 'react';
import './GenLayerSpinner.css';

export interface GenLayerTrue3DSpinnerProps {
  /** Size in pixels (default: 48) */
  size?: number;
  /** Custom CSS class names */
  className?: string;
  /** Accessibility label */
  label?: string;
}

export const GenLayerSpinner: React.FC<GenLayerTrue3DSpinnerProps> = ({
  size = 48,
  className = '',
  label = 'Loading GenLayer Portal state...',
}) => {
  return (
    <div
      style={{ width: size, height: size }}
      className={`css-3d-viewport inline-block shrink-0 ${className}`}
      role="status"
      aria-label={label}
    >
      <div class="css-3d-object w-full h-full relative flex items-center justify-center">
        <!-- 7 Stacked Z-Layers Creating Volumetric 3D Thickness -->
        <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0 layer-z-1" fill="#312E81">
          <path d="M 47,14 L 20,78 L 39,65 L 47,73 L 47,59 L 40,49 L 47,38 Z" />
          <path d="M 53,14 L 80,78 L 61,65 L 53,73 L 53,59 L 60,49 L 53,38 Z" />
        </svg>
        <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0 layer-z-2" fill="#4338CA">
          <path d="M 47,14 L 20,78 L 39,65 L 47,73 L 47,59 L 40,49 L 47,38 Z" />
          <path d="M 53,14 L 80,78 L 61,65 L 53,73 L 53,59 L 60,49 L 53,38 Z" />
        </svg>
        <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0 layer-z-3" fill="#6366F1">
          <path d="M 47,14 L 20,78 L 39,65 L 47,73 L 47,59 L 40,49 L 47,38 Z" />
          <path d="M 53,14 L 80,78 L 61,65 L 53,73 L 53,59 L 60,49 L 53,38 Z" />
        </svg>
        <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0 layer-z-4" fill="#8B5CF6">
          <path d="M 47,14 L 20,78 L 39,65 L 47,73 L 47,59 L 40,49 L 47,38 Z" />
          <path d="M 53,14 L 80,78 L 61,65 L 53,73 L 53,59 L 60,49 L 53,38 Z" />
        </svg>
        <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0 layer-z-5" fill="#A855F7">
          <path d="M 47,14 L 20,78 L 39,65 L 47,73 L 47,59 L 40,49 L 47,38 Z" />
          <path d="M 53,14 L 80,78 L 61,65 L 53,73 L 53,59 L 60,49 L 53,38 Z" />
        </svg>
        <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0 layer-z-6" fill="#C084FC">
          <path d="M 47,14 L 20,78 L 39,65 L 47,73 L 47,59 L 40,49 L 47,38 Z" />
          <path d="M 53,14 L 80,78 L 61,65 L 53,73 L 53,59 L 60,49 L 53,38 Z" />
        </svg>
        <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0 layer-z-7" fill="#EC4899">
          <path d="M 47,14 L 20,78 L 39,65 L 47,73 L 47,59 L 40,49 L 47,38 Z" />
          <path d="M 53,14 L 80,78 L 61,65 L 53,73 L 53,59 L 60,49 L 53,38 Z" />
        </svg>
      </div>
    </div>
  );
};

export default GenLayerSpinner;
