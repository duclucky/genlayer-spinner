# GenLayer Official Emblem Animated Spinner Candidate

[![Format](https://img.shields.io/badge/Format-SVG%20%7C%20CSS%20%7C%20React%20%7C%20Lottie-blueviolet)](#formats)
[![Brand Identity](https://img.shields.io/badge/Identity-Official%20GenLayer%20Logo-indigo)](#brand-identity)
[![60FPS](https://img.shields.io/badge/Performance-60FPS%20GPU--Accelerated-brightgreen)](#performance)

> An original animated loading spinner derived directly from the official **GenLayer Logo Emblem** (The stylized "G" and Stacked Consensus Layers) for the **GenLayer Portal** loading states.

---

## 🎨 Brand Identity & Creative Concept

The design centers around the **Official GenLayer Emblem Structure**:

1. **The GenLayer Stylized "G" Mark**
   - **Outer Sweeping Arc:** Rotates in 360° continuous keyframes, forming the circular boundary of the GenLayer "G".
   - **Inner Horizontal Bar:** Pulses rhythmically to represent active transaction processing and Optimistic Democracy state updates.
2. **Stacked Intelligence Layers**
   - Three glowing parallel lines inside the core symbol representing the 3 layers of GenLayer contracts:
     1. *Top Layer:* Web Evidence & Natural Language Input
     2. *Middle Layer:* GenVM & Optimistic Democracy Consensus
     3. *Bottom Layer:* Canonical State Finality & Enforcement
3. **GenLayer Brand Color System**
   - Electric Indigo (`#6366F1`), Cyan (`#06B6D4`), Purple (`#A855F7`), and Neon Pink (`#EC4899`) adapt seamlessly to Light and Dark Portal themes.

---

## 📦 Deliverables Included

- 📄 **Pure SVG (`GenLayerSpinner.svg`)**: Standalone vector with embedded keyframe animation.
- 🎨 **Pure CSS (`GenLayerSpinner.css`)**: 60fps GPU-accelerated CSS keyframe stylesheet.
- ⚛️ **React Component (`GenLayerSpinner.tsx`)**: Fully typed React component ready for Next.js / React Portal integration.
- 🎬 **Lottie JSON (`genlayer-spinner-lottie.json`)**: Lottie animation payload.
- 🌐 **Interactive Preview (`index.html`)**: Live demo with theme toggle and size scaling test (16px, 24px, 32px, 48px, 128px).

---

## 💻 Quick Usage

### React / Next.js
```tsx
import { GenLayerLogoSpinner } from './GenLayerSpinner';

// Button loading state
<button className="px-4 py-2 bg-indigo-600 text-white rounded-lg flex items-center gap-2">
  <GenLayerLogoSpinner size={20} />
  <span>Executing Intelligent Contract...</span>
</button>
```

---

## 📄 License
MIT © GenLayer Community Contributor
