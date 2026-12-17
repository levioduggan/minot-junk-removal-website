// Lazy-load a Jobber work request embed only once its panel scrolls into view,
// and fall back to a theme-matched contact prompt if the embed doesn't resolve.
//
// Jobber's own embed script mis-targets its error/spinner handling via
// unscoped document.querySelector(".jobber-inline-work-request") /
// document.querySelectorAll(".jobber-spinner") calls instead of the specific
// element it already has a reference to. On a page with more than one embed,
// that means only the first instance on the page can ever show its own error
// state -- any later instance just goes silently blank on failure, with no
// feedback at all. This watchdog gives every instance its own correctly
// scoped fallback instead of relying on Jobber's global selector.
function initJobberEmbed(targetId, clienthubId, formUrl) {
  var target = document.getElementById(targetId);
  if (!target) return;
  var loaded = false;

  function showFallback() {
    if (target.querySelector('iframe')) return; // it did load, leave it alone
    target.innerHTML =
      '<div class="jobber-fallback">' +
      '<p><strong>This form is taking longer than expected to load.</strong></p>' +
      '<p>Skip it and call us directly instead:</p>' +
      '<div class="cta-actions">' +
      '<a href="tel:+17818202113" class="btn btn-primary btn-sm">Call 781-820-2113</a>' +
      '</div></div>';
  }

  function load() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement('script');
    s.src = 'https://d3ey4dbjkt2f6s.cloudfront.net/assets/static_link/work_request_embed_snippet.js';
    s.setAttribute('clienthub_id', clienthubId);
    s.setAttribute('form_url', formUrl);
    target.parentNode.insertBefore(s, target.nextSibling);
    setTimeout(showFallback, 9000);
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { load(); io.disconnect(); }
      });
    }, { rootMargin: '200px' });
    io.observe(target);
  } else {
    load();
  }
}

// Jobber's embedded form runs in a cross-domain iframe and does not publish or
// guarantee any "form submitted" postMessage to the parent page -- there is no
// documented event to key a GTM trigger on. This listener logs every message the
// embed sends (mostly routine height-resize messages) and forwards it to the
// dataLayer as a generic diagnostic event, so it can be inspected in the GTM
// Preview console or browser devtools after one real test submission. Once the
// actual "success" message shape is identified by hand, this should be narrowed
// to push a clean, specific event (e.g. 'jobber_form_submitted') instead.
window.addEventListener('message', function (event) {
  if (!/getjobber\.com|cloudfront\.net/.test(event.origin)) return;
  console.log('[Jobber embed message]', event.origin, event.data);
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'jobber_embed_message_received',
    jobber_message_origin: event.origin,
    jobber_message_data: event.data
  });
});
