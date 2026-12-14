/* =========================================================================
   THEME TOKENS & BASE TYPOGRAPHY
   ========================================================================= */
:root {
  --bg-page: #FAF9F6;
  --bg-card: #FFFFFF;
  --bg-subtle: #F5F5F4;
  --text-primary: #18181B;
  --text-secondary: #57534E;
  --border-color: #E7E5E4;
  --accent: #9A3412;
}

html.dark {
  --bg-page: #111113;
  --bg-card: #18181B;
  --bg-subtle: #27272A;
  --text-primary: #F4F4F5;
  --text-secondary: #A1A1AA;
  --border-color: #27272A;
  --accent: #FB923C;
}

body {
  background-color: var(--bg-page);
  color: var(--text-primary);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  transition: background-color 0.25s ease, color 0.25s ease;
  -webkit-font-smoothing: antialiased;
}

.font-editorial {
  font-family: 'Newsreader', Georgia, serif;
}

/* =========================================================================
   CARDS & NAVIGATION TABS
   ========================================================================= */
.editorial-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 1rem;
  transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}

.editorial-card:hover {
  border-color: #D6D3D1;
}

html.dark .editorial-card:hover {
  border-color: #3F3F46;
}

.nav-tab {
  position: relative;
  padding: 0.375rem 0.25rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition: color 0.2s ease;
}

.nav-tab:hover {
  color: var(--text-primary);
}

.nav-tab.active {
  color: var(--text-primary);
}

.nav-tab.active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -0.25rem;
  height: 2px;
  border-radius: 9999px;
  background-color: var(--accent);
}

/* =========================================================================
   VIEW TRANSITIONS
   ========================================================================= */
.page-view {
  display: none;
  animation: fadeSlideIn 0.28s ease forwards;
}

.page-view.active {
  display: block;
}

@keyframes fadeSlideIn {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* =========================================================================
   GOLD COAST PIXEL COMPANION STAGE
   ========================================================================= */
.chicago-pixel-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  min-height: 220px;
  background-color: #0f172a;
  border-radius: 0.75rem;
  overflow: hidden;
}

.pixel-canvas {
  display: block;
  width: 100%;
  height: 100%;
  image-rendering: -moz-crisp-edges;
  image-rendering: -webkit-crisp-edges;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.chi-landmark-popup {
  opacity: 0;
  transform: translate(-50%, -6px) scale(0.96);
  transition: opacity 0.25s ease, transform 0.25s ease;
}

/* =========================================================================
   WHITEBOARD SURFACE, STICKY NOTES & STICKERS
   ========================================================================= */
.whiteboard-surface {
  background-color: var(--bg-card);
  background-image: radial-gradient(var(--border-color) 1.25px, transparent 1.25px);
  background-size: 20px 20px;
  border: 1px solid var(--border-color);
  border-radius: 1rem;
  position: relative;
  overflow: hidden;
  min-height: 460px;
  touch-action: none;
}

.sticky-note {
  position: absolute;
  width: 210px;
  padding: 0.95rem 1rem;
  border-radius: 0.85rem;
  box-shadow: 0 8px 20px -6px rgba(0, 0, 0, 0.12), 0 2px 6px -1px rgba(0, 0, 0, 0.06);
  cursor: grab;
  user-select: none;
  transition: box-shadow 0.15s ease, transform 0.15s ease;
  z-index: 10;
}

.sticky-note:active,
.sticky-note.dragging {
  cursor: grabbing;
  box-shadow: 0 18px 32px -8px rgba(0, 0, 0, 0.22);
  transform: scale(1.02);
  z-index: 40;
}

.wb-sticker {
  position: absolute;
  font-size: 2rem;
  line-height: 1;
  padding: 0.35rem;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 6px 14px -4px rgba(0, 0, 0, 0.15);
  cursor: grab;
  user-select: none;
  z-index: 20;
  transition: transform 0.15s ease;
}

html.dark .wb-sticker {
  background: rgba(39, 39, 42, 0.9);
  border-color: rgba(255, 255, 255, 0.12);
}

.wb-sticker:hover {
  transform: scale(1.12);
}

.wb-sticker.dragging {
  cursor: grabbing;
  transform: scale(1.18);
  z-index: 45;
}