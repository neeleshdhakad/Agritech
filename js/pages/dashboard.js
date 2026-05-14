/* ============================================
   Agritech — Dashboard JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initChartToggles();
});

/* ── Chart Toggles ── */
function initChartToggles() {
  const toggleBtns = document.querySelectorAll('.chart-card__toggle .toggle-btn');
  
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Remove active class from all
      toggleBtns.forEach(b => b.classList.remove('toggle-btn--active'));
      
      // Add active class to clicked
      e.target.classList.add('toggle-btn--active');
      
      // Logic to update chart data could go here...
    });
  });
}
