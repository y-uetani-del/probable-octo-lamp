/**
 * vierge SELECT — Main JavaScript
 * Scroll animations · Navigation · Parallax · Interactions
 */

'use strict';

(function () {

  /* ============================================================
     Utility
  ============================================================ */
  function qs(sel, ctx) { return (ctx || document).querySelector(sel); }
  function qsa(sel, ctx) { return (ctx || document).querySelectorAll(sel); }

  /* ============================================================
     1. Navigation — scroll state & mobile toggle
  ============================================================ */
  function initNav() {
    const header  = qs('#site-header');
    const toggle  = qs('.nav-toggle');
    const mobile  = qs('#nav-mobile');
    const mobileLinks = qsa('#nav-mobile a');

    if (!header) return;

    // Scroll state
    let lastScroll = 0;
    function onScroll() {
      const y = window.scrollY;
      header.classList.toggle('scrolled', y > 60);
      lastScroll = y;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Mobile toggle
    if (toggle && mobile) {
      toggle.addEventListener('click', function () {
        const open = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!open));
        mobile.classList.toggle('is-open', !open);
        document.body.style.overflow = !open ? 'hidden' : '';
      });

      mobileLinks.forEach(function (link) {
        link.addEventListener('click', function () {
          toggle.setAttribute('aria-expanded', 'false');
          mobile.classList.remove('is-open');
          document.body.style.overflow = '';
        });
      });
    }
  }

  /* ============================================================
     2. Scroll Reveal — IntersectionObserver
  ============================================================ */
  function initScrollReveal() {
    var elements = qsa('.reveal');
    if (!elements.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px'
      }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ============================================================
     3. Hero Parallax — subtle image offset on scroll
  ============================================================ */
  function initHeroParallax() {
    var heroImg = qs('.hero-image');
    if (!heroImg) return;

    var ticking = false;

    function update() {
      var y = window.scrollY;
      var speed = 0.3;
      // Only apply when hero is visible
      if (y < window.innerHeight * 1.5) {
        heroImg.style.transform = 'scale(1.04) translateY(' + (y * speed) + 'px)';
      }
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
  }

  /* ============================================================
     4. Smooth Anchor Scrolling
  ============================================================ */
  function initSmoothScroll() {
    qsa('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;
        var target = qs(targetId);
        if (!target) return;
        e.preventDefault();
        var navH = parseInt(getComputedStyle(document.documentElement)
          .getPropertyValue('--nav-h')) || 72;
        var top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  }

  /* ============================================================
     5. Subscription Form — subtle feedback
  ============================================================ */
  function initSubscriptionForm() {
    var form = qs('.subscription-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var btn   = form.querySelector('button[type="submit"]');
      if (!input || !input.value.trim()) {
        input && input.focus();
        return;
      }

      var original = btn.textContent;
      btn.textContent = '登録しました';
      btn.style.background = '#525252';
      btn.disabled = true;
      input.value = '';

      setTimeout(function () {
        btn.textContent = original;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    });
  }

  /* ============================================================
     6. Membership Form — subtle feedback
  ============================================================ */
  function initMembershipForm() {
    var form = qs('.membership-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      if (!btn) return;
      var original = btn.textContent;
      btn.textContent = '登録完了';
      btn.style.background = '#525252';
      btn.style.borderColor = '#525252';
      btn.disabled = true;

      setTimeout(function () {
        btn.textContent = original;
        btn.style.background = '';
        btn.style.borderColor = '';
        btn.disabled = false;
      }, 3000);
    });
  }

  /* ============================================================
     7. Lazy Image Loading — graceful fallback
  ============================================================ */
  function initLazyImages() {
    var imgs = qsa('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
      var imgObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var img = entry.target;
              img.style.opacity = '0';
              img.style.transition = 'opacity 0.6s ease';
              img.addEventListener('load', function () {
                img.style.opacity = '1';
              }, { once: true });
              imgObserver.unobserve(img);
            }
          });
        },
        { rootMargin: '200px 0px' }
      );

      imgs.forEach(function (img) {
        imgObserver.observe(img);
      });
    }
  }

  /* ============================================================
     8. Marquee — pause on hover (accessibility / UX)
  ============================================================ */
  function initMarquee() {
    var track = qs('.marquee-track');
    if (!track) return;

    var parent = track.parentElement;

    parent.addEventListener('mouseenter', function () {
      track.style.animationPlayState = 'paused';
    });
    parent.addEventListener('mouseleave', function () {
      track.style.animationPlayState = 'running';
    });

    // Respect prefers-reduced-motion
    var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      track.style.animation = 'none';
    }
  }

  /* ============================================================
     9. Hero Image — reduce parallax for reduced-motion
  ============================================================ */
  function initReducedMotion() {
    var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      var heroImg = qs('.hero-image');
      if (heroImg) {
        heroImg.style.transform = 'none';
        heroImg.style.transition = 'none';
      }
      qsa('.fade-in').forEach(function (el) {
        el.style.animation = 'none';
        el.style.opacity   = '1';
      });
    }
  }

  /* ============================================================
     10. Number counter animation in Philosophy stats
  ============================================================ */
  function initCounters() {
    var stats = qsa('.stat-number');
    if (!stats.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el    = entry.target;
        var end   = parseInt(el.textContent, 10);
        var dur   = 1600;
        var start = performance.now();

        function tick(now) {
          var progress = Math.min((now - start) / dur, 1);
          // Ease out cubic
          var eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * end);
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            el.textContent = end;
          }
        }

        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    }, { threshold: 0.5 });

    stats.forEach(function (el) { observer.observe(el); });
  }

  /* ============================================================
     Init
  ============================================================ */
  function init() {
    initReducedMotion();
    initNav();
    initScrollReveal();
    initHeroParallax();
    initSmoothScroll();
    initSubscriptionForm();
    initMembershipForm();
    initLazyImages();
    initMarquee();
    initCounters();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
