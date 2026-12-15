(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var items = document.querySelectorAll('[data-reveal]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce || !('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(items, function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });

    // safety net: anything already on screen is shown even if the observer never fires
    var revealInView = function () {
      Array.prototype.forEach.call(items, function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.95) el.classList.add('is-in');
      });
    };
    window.addEventListener('load', revealInView);
    setTimeout(revealInView, 700);
  }

  var strip = document.getElementById('shots');
  if (strip) {
    var buttons = document.querySelectorAll('.shot-nav');
    var sync = function () {
      var max = strip.scrollWidth - strip.clientWidth - 2;
      Array.prototype.forEach.call(buttons, function (b) {
        var dir = Number(b.getAttribute('data-dir'));
        b.disabled = dir < 0 ? strip.scrollLeft <= 2 : strip.scrollLeft >= max;
      });
    };
    Array.prototype.forEach.call(buttons, function (b) {
      b.addEventListener('click', function () {
        var dir = Number(b.getAttribute('data-dir'));
        strip.scrollBy({ left: dir * Math.round(strip.clientWidth * 0.82), behavior: 'smooth' });
      });
    });
    strip.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync, { passive: true });
    sync();
  }
})();
