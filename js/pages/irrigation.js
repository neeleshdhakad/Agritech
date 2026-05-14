/* ============================================
   Agritech — Irrigation JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initRingsAnimation();
});

/* ── Animate SVG Rings on Load ── */
function initRingsAnimation() {
  const rings = document.querySelectorAll('.ring-chart');
  
  // Quick mock animation
  rings.forEach((ring, index) => {
    const circle = ring.querySelector('.circle');
    const targetPercent = parseInt(ring.getAttribute('data-percentage'), 10) || 0;
    
    // Start at 0
    circle.setAttribute('stroke-dasharray', `0, 100`);
    
    setTimeout(() => {
      circle.style.transition = 'stroke-dasharray 1.5s ease-out';
      circle.setAttribute('stroke-dasharray', `${targetPercent}, 100`);
    }, 100 + (index * 150));
  });
}
