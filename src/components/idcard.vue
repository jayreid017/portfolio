<template>
  <div class="scene">
    <!-- Background card (dark green) -->
    <div class="badge-wrapper">
      <div class="badge badge--back">
        <span class="badge__back-text">Welkin</span>
      </div>

      <!-- Lanyard + clip -->
      <div class="lanyard-group">
        <div class="lanyard" />
        <div class="lanyard-clip">
          <div class="clip-ring" />
          <div class="clip-body" />
        </div>
      </div>

      <!-- Front card -->
      <div class="badge badge--front">
        <div class="badge__hole" />

        <header class="badge__header">
          <span class="badge__brand">Macky</span>
          <span class="badge__reg">®</span>
        </header>

        <div class="badge__photo-wrap">
          <img
            class="badge__photo"
            src="/img/id.png"
            alt="Henry Clark"
          />
        </div>

        <div class="badge__info">
          <p class="badge__name">Jay Mark</p>
          <p class="badge__title">Web Developer</p>
        </div>

        <footer class="badge__footer">
        <div class="badge__footer-col">
  <span class="badge__footer-label">UI/UX</span>
  <span class="badge__footer-value">That Works</span>
</div>
<div class="badge__footer-col">
  <span class="badge__footer-label">Design + Code</span>
  <span class="badge__footer-value">Seamlessly</span>
</div>
          <div class="badge__footer-col badge__footer-col--right">
            <span class="badge__footer-value">www.macky.com</span>
          </div>
        </footer>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// No props needed – self-contained display component
</script>

<style scoped>
/* ── Google Font ─────────────────────────────────────────── */
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

/* ── Scene ───────────────────────────────────────────────── */
.scene {
  display: flex;

  font-family: 'DM Sans', sans-serif;
}

/* ── Wrapper (positions stacked cards) ───────────────────── */
.badge-wrapper {
  position: relative;
  width: 260px;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform-origin: top center;
  animation: swing 5s ease-in-out infinite;
  --card-scale: 1;
}

@media (max-width: 768px) {
  .badge-wrapper {
    --card-scale: 0.75;
  }
}

@media (max-width: 480px) {
  .badge-wrapper {
    --card-scale: 0.6;
  }
}

@keyframes swing {
  0%, 100% { transform: scale(var(--card-scale)) rotate(-6deg); }
  50%      { transform: scale(var(--card-scale)) rotate(6deg); }
}

/* ── Lanyard ─────────────────────────────────────────────── */
.lanyard-group {
  display: flex;
  flex-direction: column;
  align-items: center;
 
  z-index: 10;
}

.lanyard {
  width: 50px;
  height: 102px;
  background: linear-gradient(180deg, #013601 0%, #002e13 100%);
  border-radius: 5px;
   box-shadow:
    0 22px 30px rgba(100, 100, 100, 0.55),
    0 4px 12px rgba(97, 97, 97, 0.3);
}

.lanyard-clip {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: -2px;
}

.clip-ring {
  width: 18px;
  height: 18px;
  border: 3px solid #6b7280;
  border-radius: 50%;
  background: transparent;
}

.clip-body {
  width: 14px;
  height: 22px;
  border: 3px solid #6b7280;
  border-top: none;
  border-radius: 0 0 8px 8px;
  background: transparent;
  margin-top: -2px;
}

/* ── Shared badge shell ───────────────────────────────────── */
.badge {
  border-radius: 18px;
  position: absolute;
}

/* ── Back card ────────────────────────────────────────────── */
.badge--back {
  width: 240px;
  height: 340px;
  background: #0c3800;
  top: 140px;
  left: -18px;
  transform: rotate(-6deg);
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  padding: 20px;
  z-index: 1;
}

.badge__back-text {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 68px;
  color: rgba(255,255,255,0.15);
  letter-spacing: -2px;
  line-height: 1;
  white-space: nowrap;
  transform: rotate(0deg);
}

/* ── Front card ───────────────────────────────────────────── */
.badge--front {
  position: relative;
  width: 240px;
  background: #f0f0ee;
  padding: 0 0 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow:
    0 22px 30px rgba(100, 100, 100, 0.55),
    0 4px 12px rgba(97, 97, 97, 0.3);
  z-index: 5;
  margin-top: 4px;
}

/* ── Hole ─────────────────────────────────────────────────── */
.badge__hole {
  width: 14px;
  height: 14px;
  background: #0a0a0a;
  border-radius: 50%;
  margin: 12px auto 10px;
  box-shadow: inset 0 1px 3px rgba(0,0,0,0.6);
}

/* ── Brand header ─────────────────────────────────────────── */
.badge__header {
  display: flex;
  align-items: flex-start;
  gap: 2px;
  margin-bottom: 12px;
  padding: 0 18px;
  align-self: flex-start;
}

.badge__brand {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 38px;
  color: #111;
  letter-spacing: -1.5px;
  line-height: 1;
}

.badge__reg {
  font-size: 11px;
  color: #111;
  font-weight: 600;
  margin-top: 6px;
}

/* ── Photo ────────────────────────────────────────────────── */
.badge__photo-wrap {
  width: 200px;
  height: 190px;
  overflow: hidden;
  border-radius: 8px;
  filter: grayscale(100%);
  flex-shrink: 0;
}

.badge__photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}

/* ── Name / title ─────────────────────────────────────────── */
.badge__info {
  align-self: flex-start;
  padding: 10px 16px 0;
}

.badge__name {
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 15px;
  color: #111;
  margin: 0;
  line-height: 1.2;
}

.badge__title {
  font-size: 10px;
  color: #6b7280;
  margin: 2px 0 0;
  font-weight: 400;
}

/* ── Footer ───────────────────────────────────────────────── */
.badge__footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding: 8px 14px 0;
  width: 100%;
  border-top: 1px solid #d1d5db;
  margin-top: 10px;
  box-sizing: border-box;
  gap: 4px;
}

.badge__footer-col {
  display: flex;
  flex-direction: column;
  gap: 1px;
  flex: 1;
}

.badge__footer-col--right {
  align-items: flex-end;
}

.badge__footer-label {
  font-size: 7px;
  color: #9ca3af;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.badge__footer-value {
  font-size: 7px;
  color: #374151;
  font-weight: 500;
}
</style>