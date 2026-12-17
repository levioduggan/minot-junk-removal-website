document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var mobileNav = document.querySelector('.mobile-nav');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      mobileNav.classList.toggle('open');
    });
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('open');
      });
    });
  }

  // Duplicate ticker content for seamless infinite scroll
  var track = document.querySelector('.ticker-track');
  if (track) {
    track.innerHTML += track.innerHTML;
  }

  // Header shadow on scroll
  var header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.style.boxShadow = window.scrollY > 10 ? '0 8px 24px rgba(0,0,0,0.35)' : 'none';
    });
  }

  // Back-to-top button visibility
  var backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      backToTop.classList.toggle('visible', window.scrollY > 800);
    });
  }

  // GTM event tracking: phone clicks and "request a quote" CTA clicks.
  // These are real, reliable conversion signals -- unlike the Jobber embed itself
  // (cross-domain iframe, no documented submit event), a click on our own links
  // always fires. Push to dataLayer so these can be turned into GTM triggers.
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a');
    if (!link || !link.href) return;
    window.dataLayer = window.dataLayer || [];

    if (link.href.indexOf('tel:') === 0) {
      window.dataLayer.push({
        event: 'phone_click',
        phone_number: link.href.replace('tel:', '')
      });
      return;
    }

    var isQuoteCta = link.classList.contains('btn-primary') &&
      /#contact$/.test(link.getAttribute('href') || '');
    if (isQuoteCta) {
      window.dataLayer.push({
        event: 'quote_cta_click',
        cta_text: link.textContent.trim()
      });
    }
  });
});
