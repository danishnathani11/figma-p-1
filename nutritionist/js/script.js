document.addEventListener('DOMContentLoaded', function () {

  const navbar = document.getElementById('mainNavbar');
  const navLinks = document.querySelectorAll('#mainNavbar .nav-link');
  const sections = document.querySelectorAll('section[id], footer[id]');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 80;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 8;
        const targetY = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: targetY, behavior: 'smooth' });

        const navCollapse = document.querySelector('#navMenu');
        if (navCollapse && navCollapse.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
          if (bsCollapse) bsCollapse.hide();
        }
      }
    });
  });

  const prices = {
    monthly: { basic: 49, premium: 79, ultimate: 99 },
    yearly:  { basic: 24, premium: 39, ultimate: 49  }
  };

  window.switchPricing = function (mode) {
    document.getElementById('monthlyBtn').classList.toggle('active', mode === 'monthly');
    document.getElementById('yearlyBtn').classList.toggle('active', mode === 'yearly');

    const priceEls = [
      { el: document.getElementById('basic-price'),   val: prices[mode].basic   },
      { el: document.getElementById('premium-price'), val: prices[mode].premium },
      { el: document.getElementById('ultimate-price'),val: prices[mode].ultimate},
    ];

    priceEls.forEach(({ el, val }) => {
      el.classList.add('price-flip');
      setTimeout(() => {
        el.textContent = val;
        el.classList.remove('price-flip');
      }, 200);
    });
  };

  const carousel = document.getElementById('testimonialCarousel');
  const dots = document.querySelectorAll('#carouselDots .dot');

  if (carousel) {
    carousel.addEventListener('slid.bs.carousel', function (e) {
      dots.forEach(d => d.classList.remove('active'));
      if (dots[e.to]) dots[e.to].classList.add('active');
    });

    dots.forEach((dot, i) => {
      dot.addEventListener('click', function () {
        const bsCarousel = bootstrap.Carousel.getInstance(carousel);
        if (bsCarousel) bsCarousel.to(i);
      });
    });
  }

  document.querySelectorAll('.blog-action-icon').forEach(icon => {
    icon.addEventListener('click', function () {
      if (this.classList.contains('bi-heart')) {
        this.classList.toggle('bi-heart');
        this.classList.toggle('bi-heart-fill');
        this.style.color = this.classList.contains('bi-heart-fill') ? '#e74c3c' : '';
      }
      if (this.classList.contains('bi-bookmark') || this.classList.contains('bi-bookmark-fill')) {
        this.classList.toggle('bi-bookmark');
        this.classList.toggle('bi-bookmark-fill');
        this.style.color = this.classList.contains('bi-bookmark-fill') ? '#8bc34a' : '';
      }
    });
  });

  const backTopBtn = document.getElementById('backToTopBtn');
  if (backTopBtn) {
    backTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const aosEls = document.querySelectorAll('[data-aos]');

  function checkAos() {
    aosEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 60) {
        el.classList.add('aos-animate');
      }
    });
  }

  checkAos();
  window.addEventListener('scroll', checkAos, { passive: true });

  document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      this.style.setProperty('--ripple-x', x + 'px');
      this.style.setProperty('--ripple-y', y + 'px');
    });
  });

  document.addEventListener('click', function (e) {
    const navMenu = document.getElementById('navMenu');
    const toggler = document.querySelector('.navbar-toggler');
    if (
      navMenu &&
      navMenu.classList.contains('show') &&
      !navMenu.contains(e.target) &&
      !toggler.contains(e.target)
    ) {
      const bsCollapse = bootstrap.Collapse.getInstance(navMenu);
      if (bsCollapse) bsCollapse.hide();
    }
  });

});
