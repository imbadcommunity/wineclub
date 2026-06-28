/* ===========================
   WINECLUB — Script Principal
   Clean & Professional
   =========================== */

document.addEventListener('DOMContentLoaded', () => {
  // ——— INTERSECTION OBSERVER (Fade-up animations) ———
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        // Animate progress bars when visible
        const progressFills = entry.target.querySelectorAll('.progress-fill');
        progressFills.forEach(fill => {
          const progress = fill.getAttribute('data-progress');
          setTimeout(() => {
            fill.style.width = progress + '%';
          }, 300);
        });

        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // ——— NAVBAR SCROLL EFFECT ———
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // ——— MOBILE MENU ———
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ——— COUNTER ANIMATION ———
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'));
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      el.textContent = current.toLocaleString('pt-BR');

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  // Observe stat numbers
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const numbers = entry.target.querySelectorAll('[data-count]');
        numbers.forEach(el => animateCounter(el));
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.hero-stats').forEach(el => statObserver.observe(el));

  // ——— FAQ ACCORDION ———
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const faqItem = btn.parentElement;
      const isActive = faqItem.classList.contains('active');

      // Close all
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
      });

      // Open clicked
      if (!isActive) {
        faqItem.classList.add('active');
      }
    });
  });

  // ——— FLOATING CTA ———
  const floatingCta = document.getElementById('floatingCta');

  window.addEventListener('scroll', () => {
    if (window.innerWidth <= 768) {
      if (window.scrollY > window.innerHeight * 0.8) {
        floatingCta.classList.add('visible');
      } else {
        floatingCta.classList.remove('visible');
      }
    }
  }, { passive: true });

  // ——— SMOOTH SCROLL ———
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = navbar.offsetHeight + 20;
        const targetPosition = target.offsetTop - offset;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ——— URGENCY COUNTERS (simulated) ———
  const vagasCounter = document.getElementById('vagasCounter');
  const onlineCounter = document.getElementById('onlineCounter');

  if (vagasCounter) {
    setInterval(() => {
      const currentVagas = parseInt(vagasCounter.textContent);
      if (currentVagas > 5 && Math.random() > 0.7) {
        vagasCounter.textContent = currentVagas - 1;
        vagasCounter.style.transform = 'scale(1.1)';
        setTimeout(() => {
          vagasCounter.style.transform = 'scale(1)';
        }, 200);
      }
    }, 15000);
  }

  if (onlineCounter) {
    setInterval(() => {
      const current = parseInt(onlineCounter.textContent);
      const change = Math.floor(Math.random() * 7) - 3;
      const newVal = Math.max(100, Math.min(200, current + change));
      onlineCounter.textContent = newVal;
    }, 5000);
  }

  // ——— CHALLENGE TIMER (countdown) ———
  function updateTimer() {
    const timerEl = document.getElementById('timerValue');
    if (!timerEl) return;

    const now = new Date();
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
    const diff = endOfMonth - now;

    if (diff <= 0) return;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    timerEl.textContent = `${days}d ${String(hours).padStart(2, '0')}h ${String(mins).padStart(2, '0')}m`;
  }

  updateTimer();
  setInterval(updateTimer, 60000);

  // ——— SUBTLE HOVER EFFECT ON CARDS ———
  document.querySelectorAll('.method-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(184, 76, 111, 0.06), rgba(22, 22, 26, 0.8))`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });

  // ——— SUBTLE PARALLAX ON HERO ———
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrolled = window.scrollY;
        const heroContent = document.querySelector('.hero-content');
        if (heroContent && scrolled < window.innerHeight) {
          heroContent.style.transform = `translateY(${scrolled * 0.1}px)`;
          heroContent.style.opacity = 1 - (scrolled / (window.innerHeight * 0.9));
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // ——— BUTTON RIPPLE EFFECT ———
  document.querySelectorAll('.btn').forEach(btn => {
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
        background: rgba(255,255,255,0.12);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple-effect 0.5s ease-out forwards;
        pointer-events: none;
      `;

      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 500);
    });
  });

  // Add ripple animation
  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = `
    @keyframes ripple-effect {
      to {
        transform: scale(2.5);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(rippleStyle);
});
