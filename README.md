# GenLayer Spinner

A community-built animated loading spinner designed for GenLayer Portal loading pages and loading states.

The motion uses the recognizable GenLayer symbol geometry in a two-phase infinite loop:

1. the logo stays still while a short light beam traces its outline;
2. the beam fades out and the symbol performs one smooth 360° 3D rotation.

## Live demo

https://genlayer-spinner-umber.vercel.app

## GitHub

https://github.com/duclucky/genlayer-spinner-umber

## Requirements covered

- Web-ready SVG, CSS, and React formats.
- Smooth infinite loop.
- Dark-background and light-background variants.
- Rainbow and monochrome treatments.
- Small-size previews at 16px, 24px, and 32px.
- GenLayer identity preserved through the symbol geometry.

## Files

| File | Purpose |
| --- | --- |
| `GenLayerSpinner.tsx` | Reusable React component |
| `GenLayerSpinner.css` | Shared animation choreography |
| `GenLayerSpinner.svg` | Standalone animated SVG |
| `index.html` | Interactive showcase with synced variants and code viewer |
| `genlayer-spinner-lottie.json` | Experimental Lottie asset |

## React usage

```tsx
import { GenLayerSpinner } from './GenLayerSpinner';

// Rainbow on dark background
<GenLayerSpinner size={32} rainbow fillColor="#FFFFFF" />

// Rainbow on light background
<GenLayerSpinner size={32} rainbow fillColor="#09090B" />

// Monochrome on dark background
<GenLayerSpinner size={24} fillColor="#FFFFFF" />

// Monochrome on light background
<GenLayerSpinner size={24} fillColor="#09090B" />
```

Import `GenLayerSpinner.css` alongside the component if your bundler does not process the component's CSS side-effect import automatically.

## Local verification

```bash
npm install
npm run check
```

Open `index.html` through any local static server to inspect the interactive showcase.

## Deployment

The repository is configured for a static Vercel deployment via `vercel.json`.

## License

MIT. See [LICENSE](./LICENSE).
