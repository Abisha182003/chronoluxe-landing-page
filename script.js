/* =====================================================
   CHRONO LUXE — Premium Watch Landing Page Scripts
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // 1. PRELOADER
  // ============================================================
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.style.overflow = '';
    }, 2800);
  });
  document.body.style.overflow = 'hidden';

  // ============================================================
  // 2. CUSTOM CURSOR
  // ============================================================
  const cursorDot  = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';
  });

  // Smooth ring follow
  function animateCursor() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top  = ringY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover effect on interactive elements
  const hoverTargets = document.querySelectorAll('a, button, .product-card, .feature-card, .pillar, .gallery-item, .t-btn');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  // ============================================================
  // 3. PARTICLES CANVAS
  // ============================================================
  const canvas = document.getElementById('particles-canvas');
  const ctx    = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * canvas.width;
      this.y  = Math.random() * canvas.height;
      this.r  = Math.random() * 1.5 + 0.2;
      this.vx = (Math.random() - 0.5) * 0.25;
      this.vy = (Math.random() - 0.5) * 0.25;
      this.a  = Math.random() * 0.5 + 0.1;
      this.gold = Math.random() > 0.7;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.gold
        ? `rgba(201,168,76,${this.a})`
        : `rgba(180,180,180,${this.a * 0.5})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // ============================================================
  // 4. NAVBAR SCROLL EFFECT
  // ============================================================
  const navbar = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ============================================================
  // 5. SMOOTH SCROLL FOR NAV LINKS
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      // Close mobile drawer if open
      closeMobileDrawer();
    });
  });

  // ============================================================
  // 6. MOBILE HAMBURGER / DRAWER
  // ============================================================
  const hamburgerBtn   = document.getElementById('hamburgerBtn');
  const mobileDrawer   = document.getElementById('mobileDrawer');
  const drawerClose    = document.getElementById('drawerClose');
  const drawerOverlay  = document.getElementById('drawerOverlay');

  function openMobileDrawer() {
    mobileDrawer.classList.add('open');
    drawerOverlay.classList.add('active');
    hamburgerBtn.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMobileDrawer() {
    mobileDrawer.classList.remove('open');
    drawerOverlay.classList.remove('active');
    hamburgerBtn.classList.remove('open');
    document.body.style.overflow = '';
  }
  hamburgerBtn.addEventListener('click', () => {
    mobileDrawer.classList.contains('open') ? closeMobileDrawer() : openMobileDrawer();
  });
  drawerClose.addEventListener('click', closeMobileDrawer);
  drawerOverlay.addEventListener('click', closeMobileDrawer);

  // ============================================================
  // 7. PARALLAX HERO & STATEMENT
  // ============================================================
  const heroBg      = document.getElementById('heroBg');
  const statementBg = document.getElementById('statementBg');
  const heroWatch   = document.getElementById('heroWatch');

  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    if (heroBg)      heroBg.style.transform      = `translateY(${sy * 0.28}px)`;
    if (statementBg) {
      const stEl = statementBg.closest('.statement-section');
      if (stEl) {
        const rect = stEl.getBoundingClientRect();
        statementBg.style.transform = `translateY(${rect.top * 0.18}px)`;
      }
    }
  });

  // Tilt effect on hero watch
  if (heroWatch) {
    heroWatch.addEventListener('mousemove', e => {
      const rect = heroWatch.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width  / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      heroWatch.style.transform = `rotateY(${dx * 10}deg) rotateX(${-dy * 8}deg) translateY(-10px)`;
    });
    heroWatch.addEventListener('mouseleave', () => {
      heroWatch.style.transform = '';
    });
  }

  // ============================================================
  // 8. AOS INIT
  // ============================================================
  AOS.init({
    duration: 900,
    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    once: true,
    offset: 80,
  });

  // ============================================================
  // 9. COUNTER ANIMATION
  // ============================================================
  function animateCounter(el, target, duration = 2000) {
    let start = 0;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // cubic ease out
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString();
    };
    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        animateCounter(el, parseInt(el.dataset.target), 2200);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

  // ============================================================
  // 10. EDITION COUNTER (Limited Edition section)
  // ============================================================
  const editionEl = document.getElementById('editionNum');
  if (editionEl) {
    const editionObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        let n = 1;
        const interval = setInterval(() => {
          editionEl.textContent = String(n).padStart(3, '0');
          if (++n > 88) clearInterval(interval);
        }, 25);
        editionObserver.disconnect();
      }
    }, { threshold: 0.5 });
    editionObserver.observe(editionEl);
  }

  // ============================================================
  // 11. COLLECTION FILTER
  // ============================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productItems = document.querySelectorAll('.product-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      productItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // ============================================================
  // 12. TESTIMONIAL SLIDER
  // ============================================================
  const slides  = document.querySelectorAll('.testimonial-slide');
  const dots    = document.querySelectorAll('.t-dot');
  const tPrev   = document.getElementById('tPrev');
  const tNext   = document.getElementById('tNext');
  let current   = 0;
  let autoplay;

  function goTo(idx) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function startAutoplay() {
    autoplay = setInterval(() => goTo(current + 1), 5000);
  }
  function resetAutoplay() {
    clearInterval(autoplay); startAutoplay();
  }

  tNext.addEventListener('click', () => { goTo(current + 1); resetAutoplay(); });
  tPrev.addEventListener('click', () => { goTo(current - 1); resetAutoplay(); });
  dots.forEach(dot => {
    dot.addEventListener('click', () => { goTo(parseInt(dot.dataset.index)); resetAutoplay(); });
  });
  startAutoplay();

  // ============================================================
  // 13. GALLERY LIGHTBOX
  // ============================================================
  const lightbox        = document.getElementById('lightbox');
  const lightboxImg     = document.getElementById('lightboxImg');
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxClose   = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const src = item.querySelector('img').src;
      lightboxImg.src = src;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
  [lightboxOverlay, lightboxClose].forEach(el => {
    el.addEventListener('click', () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ============================================================
  // 14. CONTACT FORM FEEDBACK
  // ============================================================
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const orig = btn.textContent;
      btn.textContent = 'Sending…';
      btn.style.opacity = '0.7';
      setTimeout(() => {
        btn.textContent = '✦ Message Sent';
        btn.style.opacity = '1';
        contactForm.reset();
        setTimeout(() => { btn.textContent = orig; }, 4000);
      }, 1500);
    });
  }

  // ============================================================
  // 15. WATCH HOVER GLOW ON PRODUCT CARDS
  // ============================================================
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width)  * 100;
      const y = ((e.clientY - rect.top)  / rect.height) * 100;
      card.style.setProperty('--mx', x + '%');
      card.style.setProperty('--my', y + '%');
      const dx = (e.clientX - rect.left  - rect.width  / 2) / (rect.width  / 2);
      const dy = (e.clientY - rect.top   - rect.height / 2) / (rect.height / 2);
      card.style.transform = `translateY(-8px) rotateY(${dx * 4}deg) rotateX(${-dy * 3}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ============================================================
  // 16. RIPPLE EFFECT ON BUTTONS
  // ============================================================
  document.querySelectorAll('.btn-glow-gold, .nav-cta').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect   = this.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position:absolute; border-radius:50%;
        width:${size}px; height:${size}px;
        left:${e.clientX - rect.left - size/2}px;
        top:${e.clientY - rect.top - size/2}px;
        background:rgba(201,168,76,0.25);
        transform:scale(0); animation:rippleAnim 0.6s ease-out forwards;
        pointer-events:none;
      `;
      if (getComputedStyle(this).position === 'static') this.style.position = 'relative';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  // Inject ripple keyframe
  const style = document.createElement('style');
  style.textContent = `@keyframes rippleAnim { to { transform:scale(2.5); opacity:0; } }`;
  document.head.appendChild(style);

  // ============================================================
  // 17. SECTION TRANSITION LINES (subtle gold underline on scroll)
  // ============================================================
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('section-visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('section').forEach(sec => {
    sectionObserver.observe(sec);
  });

  // ============================================================
  // 18. CLOCK HANDS TICK on hero badge (micro detail)
  // ============================================================
  // (Handled by CSS pre-hand animation in preloader)

  // ============================================================
  // 19. NAV ACTIVE STATE ON SCROLL
  // ============================================================
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle('active-nav',
            link.getAttribute('href') === '#' + entry.target.id
          );
        });
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px' });

  sections.forEach(sec => navObserver.observe(sec));

  // Inject active-nav style
  const navStyle = document.createElement('style');
  navStyle.textContent = `.active-nav { color: var(--gold) !important; } .active-nav::after { width: 60% !important; }`;
  document.head.appendChild(navStyle);

  // ============================================================
  // 20. FOOTER NEWSLETTER UX
  // ============================================================
  const footerNewsletter = document.querySelector('.footer-newsletter');
  if (footerNewsletter) {
    footerNewsletter.querySelector('button').addEventListener('click', () => {
      const input = footerNewsletter.querySelector('input');
      if (input.value.includes('@')) {
        input.value = '✦ Subscribed — Thank you';
        input.style.color = 'var(--gold)';
        setTimeout(() => { input.value = ''; input.style.color = ''; }, 3500);
      }
    });
  }

});



  function openViewer(src, tag, name) {
    document.getElementById('viewer-img').src  = src;
    document.getElementById('viewer-tag').textContent  = tag;
    document.getElementById('viewer-name').textContent = name;
    document.getElementById('viewer').classList.add('viewer--open');
    document.body.style.overflow = 'hidden';
  }
  function closeViewer() {
    document.getElementById('viewer').classList.remove('viewer--open');
    document.body.style.overflow = '';
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeViewer(); });



/* ============ TESTIMONIAL SLIDER ============ */
(function () {
  const track = document.getElementById('testimonialTrack');
  const slides = track.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.t-dot');
  const prevBtn = document.getElementById('tPrev');
  const nextBtn = document.getElementById('tNext');

  let current = 0;
  let autoTimer = null;
  let touchStartX = 0; // Moved up for better scope handling

  /* --- ADJUSTED FOR SLOWER TRANSITION --- */
  const INTERVAL = 5000; // 5 seconds: gives time to read + 1.2s fade
  const TOTAL = slides.length;

  function goTo(index) {
    // Remove active from current
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    
    // Update index
    current = (index + TOTAL) % TOTAL;
    
    // Add active to new (CSS handles the slow fade-in)
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function startAuto() {
    stopAuto();
    autoTimer = setInterval(next, INTERVAL);
  }

  function stopAuto() {
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
  }

  /* --- EVENT LISTENERS --- */
  nextBtn.addEventListener('click', () => { next(); startAuto(); });
  prevBtn.addEventListener('click', () => { prev(); startAuto(); });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      // Ensure your HTML dots have data-index="0", "1", etc.
      const index = parseInt(dot.getAttribute('data-index'));
      goTo(index);
      startAuto();
    });
  });

  const slider = document.getElementById('testimonialSlider');
  
  // Pause on hover so the user can finish reading
  slider.addEventListener('mouseenter', stopAuto);
  slider.addEventListener('mouseleave', startAuto);

  // Mobile Touch Support
  slider.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].clientX;
    stopAuto();
  }, { passive: true });

  slider.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    startAuto();
  }, { passive: true });

  // Keyboard Support
  slider.setAttribute('tabindex', '0');
  slider.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { next(); startAuto(); }
    if (e.key === 'ArrowLeft')  { prev(); startAuto(); }
  });

  startAuto();
})();