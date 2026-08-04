/* ==========================================================================
   FASHIONAURA - ANIMATION ENGINE
   Intersection Observer Scroll Reveals, Animated Statistics & FAQ Accordion
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // --------------------------------------------------------------------------
  // 1. INTERSECTION OBSERVER SCROLL REVEAL
  // --------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve after animating once
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --------------------------------------------------------------------------
  // 2. STATISTICS NUMBER COUNTER ANIMATION
  // --------------------------------------------------------------------------
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsAnimated = false;

  const statsSection = document.querySelector('.stats-section');
  if (statsSection && statNumbers.length > 0) {
    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !statsAnimated) {
        statsAnimated = true;
        statNumbers.forEach(stat => {
          const target = parseInt(stat.getAttribute('data-target'), 10);
          const duration = 2000; // 2 seconds
          const step = Math.ceil(target / (duration / 16));
          let current = 0;

          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              stat.textContent = target.toLocaleString() + '+';
              clearInterval(timer);
            } else {
              stat.textContent = current.toLocaleString() + '+';
            }
          }, 16);
        });
      }
    }, { threshold: 0.3 });

    statsObserver.observe(statsSection);
  }

  // --------------------------------------------------------------------------
  // 3. FAQ ACCORDION TOGGLE
  // --------------------------------------------------------------------------
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    header?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other active items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const body = otherItem.querySelector('.faq-body');
        if (body) body.style.maxHeight = null;
      });

      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
        const body = item.querySelector('.faq-body');
        if (body) body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  // --------------------------------------------------------------------------
  // 4. TESTIMONIALS SLIDER AUTO-ROTATE
  // --------------------------------------------------------------------------
  const testimonialContainer = document.querySelector('.testimonial-cards');
  if (testimonialContainer && window.innerWidth < 992) {
    let currentSlide = 0;
    const cards = testimonialContainer.children;
    const totalSlides = cards.length;

    setInterval(() => {
      currentSlide = (currentSlide + 1) % totalSlides;
      const offset = currentSlide * -100;
      testimonialContainer.style.transform = `translateX(${offset}%)`;
      testimonialContainer.style.transition = 'transform 0.5s ease-in-out';
    }, 4000);
  }

  // --------------------------------------------------------------------------
  // 5. HERO BACKGROUND FLOATING PARTICLES PARALLAX
  // --------------------------------------------------------------------------
  const heroSection = document.querySelector('.hero');
  const shapes = document.querySelectorAll('.shape');

  if (heroSection && shapes.length > 0) {
    heroSection.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      shapes.forEach((shape, idx) => {
        const factor = (idx + 1) * 15;
        const moveX = (clientX - centerX) / factor;
        const moveY = (clientY - centerY) / factor;
        shape.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });
    });
  }
});
