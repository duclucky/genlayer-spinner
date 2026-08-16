# GenLayer Animated Spinner Showcase & Component Suite

[![Authentic Geometry](https://img.shields.io/badge/Geometry-100%25%20Authentic%20GenLayer%20SVG-emerald)](#geometry)
[![Rainbow RGB](https://img.shields.io/badge/Mode-7--Color%20Rainbow%20RGB%20Spectrum-pink)](#rainbow)
[![Format](https://img.shields.io/badge/Format-SVG%20%7C%20CSS%20%7C%20React%20%7C%20Lottie-blueviolet)](#format)
[![60FPS](https://img.shields.io/badge/Performance-60FPS%20GPU--Accelerated-brightgreen)](#performance)

> An authentic, highly readable, 60fps animated loading spinner suite built directly on the **Official GenLayer Symbol SVG Polygon Geometry** (`viewBox="-20 -20 137.76 131.93"`) featuring laser vector path tracing and a synchronized 3D Y-axis center diamond spin.

---

## 🎨 Key Features & Design Architecture

1. **100% Official GenLayer Vector Geometry**
   - Preserves exact polygon coordinates for the left wing, right wing, and center diamond core directly from official GenLayer brand guidelines.
2. **Synchronized Motion & 3D Y-Axis Core Spin**
   - Laser vector beam traces along the symbol outline while the central diamond performs a smooth 360° 3D spin on its vertical Y-axis upon path contact.
3. **7-Color Rainbow RGB Spectrum Mode (`rainbow={true}`)**
   - Dynamic 360° hue-rotating 7-color RGB laser trace (`hue-rotate(360deg)`).
4. **Standalone Theme Modes (`mode="on-dark"`, `mode="on-light"`, `mode="adaptive"`)**
   - High-contrast stark white on dark backgrounds, jet-black titanium on light backgrounds, or CSS `currentColor` auto-inheritance.
5. **Verified Micro Legibility (16px, 24px, 32px)**
   - Razor-sharp legibility tested across micro-loaders and full-page overlays.

---

## 💻 Quick Usage

### React Component
```tsx
import { GenLayerSpinner } from './GenLayerSpinner';

// Flagship 7-Color Rainbow RGB Laser Mode
<GenLayerSpinner size={32} rainbow={true} />

// Minimalist White Mode on Dark Background
<GenLayerSpinner size={24} rainbow={false} fillColor="#FFFFFF" />

// Minimalist Black Mode on Light Background
<GenLayerSpinner size={24} rainbow={false} fillColor="#09090B" />
```

---

## 📄 License
MIT © GenLayer Community Contributor
