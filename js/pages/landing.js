/* ============================================
   Agritech — Landing Page Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initParallaxHero();
  initButtonRipples();
  initLanguageSelector();
});

/* ── Scroll-triggered Animations ── */
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.landing__feature-pill').forEach((el) => {
    observer.observe(el);
  });
}

/* ── Parallax on Hero Image ── */
function initParallaxHero() {
  const hero = document.querySelector('.landing__hero-img');
  if (!hero) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const offset = scrollY * 0.25;
    hero.style.transform = `translateY(${offset}px) scale(1.05)`;
  }, { passive: true });
}

/* ── Button Ripple Effect ── */
function initButtonRipples() {
  const buttons = document.querySelectorAll('.landing__cta, .landing__auth-btn');

  buttons.forEach((btn) => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.15);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleAnim 0.6s ease-out;
        pointer-events: none;
      `;

      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Inject ripple keyframes
  if (!document.getElementById('ripple-styles')) {
    const style = document.createElement('style');
    style.id = 'ripple-styles';
    style.textContent = `
      @keyframes rippleAnim {
        to { transform: scale(4); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
}

/* ── Language Selector Toggle ── */
function initLanguageSelector() {
  const langSelector = document.getElementById('langSelector');
  if (!langSelector) return;

  langSelector.addEventListener('click', () => {
    // Placeholder: could open a dropdown with language options
    const languages = ['English', 'Hindi', 'Spanish', 'French', 'German'];
    const currentLang = langSelector.querySelector('.landing__lang-value');
    const currentIndex = languages.indexOf(currentLang.textContent);
    const nextIndex = (currentIndex + 1) % languages.length;
    currentLang.textContent = languages[nextIndex];
  });
}
