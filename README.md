# GenLayer Animated Spinner Candidate

[![Web Ready](https://img.shields.io/badge/Format-SVG%20%7C%20CSS%20%7C%20React%20%7C%20Lottie-blueviolet)](#formats)
[![60FPS](https://img.shields.io/badge/Performance-60FPS%20GPU--Accelerated-brightgreen)](#performance)
[![Theme Support](https://img.shields.io/badge/Theme-Light%20%26%20Dark-indigo)](#theme-support)

> An original, highly readable, 60fps animated loading spinner designed specifically for the **GenLayer Portal** loading states and UI components.

---

## 🎨 Creative Identity & Concept

The design is built around the fundamental core of **GenLayer Protocol**:

1. **Orbital Consensus (Dual Counter-Rotating Rings)**
   - **Outer Ring (Validators):** Rotates smoothly clockwise, symbolizing distributed validator nodes continuously validating semantic state transitions.
   - **Inner Ring (Leader Node):** Rotates counter-clockwise, symbolizing the Leader node proposing execution results and web evidence.
2. **Equivalence Core (Center Pulsing Nucleus)**
   - The central glowing violet core pulses continuously, representing the **Equivalence Principle** bringing Leader & Validator results into unified consensus.
3. **GenLayer Brand Colors**
   - Electric Indigo (`#6366F1`), Vibrant Purple (`#A855F7`), and Neon Pink (`#EC4899`) gradients adapt seamlessly to both Light and Dark Portal themes.

---

## 🚀 Deliverable Formats Included

- 📄 **Pure SVG (`GenLayerSpinner.svg`)**: Standalone vector graphic with inline keyframe animation.
- 🎨 **Pure CSS (`GenLayerSpinner.css`)**: Hardware-accelerated 60fps keyframe CSS animations.
- ⚛️ **React / Next.js Component (`GenLayerSpinner.tsx`)**: Fully typed, accessible React loading component with dynamic sizing and variants.
- 🎬 **Lottie JSON (`genlayer-spinner-lottie.json`)**: Mobile & web animation payload for Lottie renderers.
- 🌐 **Interactive Demo (`index.html`)**: Live web preview page with real-time scaling and Portal component simulation.

---

## 💻 Quick Usage

### 1. Pure SVG & HTML
```html
<link rel="stylesheet" href="GenLayerSpinner.css">

<svg viewBox="0 0 100 100" class="genlayer-spinner-orbital w-8 h-8">
  <defs>
    <linearGradient id="spinnerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#6366F1" />
      <stop offset="50%" stop-color="#A855F7" />
      <stop offset="100%" stop-color="#EC4899" />
    </linearGradient>
  </defs>
  <circle class="opacity-15" cx="50" cy="50" r="42" stroke="currentColor" stroke-width="6" fill="none"/>
  <circle class="spinner-outer-ring" cx="50" cy="50" r="42" stroke="url(#spinnerGrad)" stroke-width="6" fill="none" stroke-linecap="round"/>
  <circle class="spinner-inner-ring" cx="50" cy="50" r="28" stroke="url(#spinnerGrad)" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle class="spinner-core" cx="50" cy="50" r="8" fill="#8B5CF6"/>
</svg>
```

### 2. React / Next.js
```tsx
import { GenLayerSpinner } from './GenLayerSpinner';

// Button loading state
<button className="px-4 py-2 bg-indigo-600 text-white rounded-lg flex items-center gap-2">
  <GenLayerSpinner size={18} />
  <span>Processing Intelligent Contract...</span>
</button>
```

---

## 🔍 Visual Verification Matrix

| Size | Legibility | Context |
| :--- | :--- | :--- |
| **16px** | High Contrast Arc | Inline button spinner |
| **24px - 32px** | Dual Rings Clear | Component / Table card loader |
| **48px - 64px** | Full Core Pulse Visible | Section loading placeholder |
| **128px+** | Complete Orbital System | Full-page Portal loading screen |

---

## 📄 License
MIT © GenLayer Community Contributor
