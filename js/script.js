/* ========================================
   BOOTHDROP ENTERTAINMENT — script.js
   Loaded with `defer` on every page. Every feature is guarded so the
   script works on pages where the markup is absent. No inline handlers.
   ======================================== */
(function () {
  'use strict';

  /* ── Non-blocking web font CSS (link is loaded with media="print") ── */
  function activateFontCss() {
    document.querySelectorAll('link[data-font-css]').forEach(function (link) {
      link.media = 'all';
    });
  }

  /* ── Sticky nav + mobile menu ── */
  function initNav() {
    var navbar = document.getElementById('navbar');
    var hamburger = document.getElementById('hamburger');
    var navLinks = document.getElementById('navLinks');
    if (!navbar) return;

    var onScroll = function () {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (!hamburger || !navLinks) return;

    function setOpen(open) {
      hamburger.classList.toggle('active', open);
      navLinks.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
      hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.style.overflow = open ? 'hidden' : '';
    }

    hamburger.addEventListener('click', function () {
      setOpen(!navLinks.classList.contains('open'));
    });
    navLinks.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navLinks.classList.contains('open')) {
        setOpen(false);
        hamburger.focus();
      }
    });
  }

  /* ── Scroll reveal (progressive enhancement; content is visible without JS) ── */
  function initScrollReveal() {
    var revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('js-on');

    // Safety net: anything near the viewport is shown after a short delay even
    // if the observer has not fired (e.g. after an anchor jump).
    function revealNearViewport() {
      var limit = window.innerHeight * 1.5;
      revealEls.forEach(function (el) {
        if (el.getBoundingClientRect().top < limit) el.classList.add('visible');
      });
    }
    setTimeout(revealNearViewport, 1000);
    window.addEventListener('load', revealNearViewport);
    window.addEventListener('hashchange', function () { setTimeout(revealNearViewport, 300); });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

    revealEls.forEach(function (el, i) {
      el.style.transitionDelay = ((i % 3) * 0.08) + 's';
      observer.observe(el);
    });
  }

  /* ── Testimonials carousel (home page) ── */
  function initCarousel() {
    var track = document.getElementById('testimonialsTrack');
    var prevBtn = document.getElementById('prevBtn');
    var nextBtn = document.getElementById('nextBtn');
    var dotsContainer = document.getElementById('carouselDots');
    if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

    var cards = track.querySelectorAll('.testimonial-card');
    var total = cards.length;
    if (!total) return;
    var current = 0;
    var autoTimer = null;

    var perPage = function () { return window.innerWidth < 768 ? 1 : window.innerWidth < 992 ? 2 : 3; };
    var pages = function () { return Math.ceil(total / perPage()); };

    function buildDots() {
      dotsContainer.textContent = '';
      for (var i = 0; i < pages(); i++) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'dot' + (i === current ? ' active' : '');
        dot.setAttribute('aria-label', 'Go to review page ' + (i + 1));
        dot.dataset.index = String(i);
        dotsContainer.appendChild(dot);
      }
    }

    function goTo(index) {
      current = Math.max(0, Math.min(index, pages() - 1));
      var per = perPage();
      var width = track.parentElement.offsetWidth;
      var gap = parseFloat(getComputedStyle(track).gap) || 24;
      track.style.transform = 'translateX(-' + (current * (width / per + gap) * per) + 'px)';
      dotsContainer.querySelectorAll('.dot').forEach(function (d, i) { d.classList.toggle('active', i === current); });
      resetAuto();
    }

    function next() { goTo(current + 1 >= pages() ? 0 : current + 1); }
    function prev() { goTo(current - 1 < 0 ? pages() - 1 : current - 1); }
    function resetAuto() { clearInterval(autoTimer); autoTimer = setInterval(next, 6000); }

    prevBtn.addEventListener('click', prev);
    nextBtn.addEventListener('click', next);
    dotsContainer.addEventListener('click', function (event) {
      var dot = event.target.closest('.dot');
      if (dot) goTo(Number(dot.dataset.index));
    });
    track.addEventListener('mouseenter', function () { clearInterval(autoTimer); });
    track.addEventListener('mouseleave', resetAuto);

    var touchStartX = 0;
    track.addEventListener('touchstart', function (e) { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', function (e) {
      var diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) { if (diff > 0) next(); else prev(); }
    }, { passive: true });

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { buildDots(); goTo(0); }, 150);
    });

    buildDots();
    resetAuto();
  }

  /* ── Enquiry form: FormSubmit (activated hashed endpoint) ──
     Progressive enhancement over a plain POST. With JS we submit the form's own
     fields via fetch to the AJAX endpoint and show an inline success/error state;
     if the request fails for any reason we fall back to the native POST so the
     enquiry is never lost. Without JS the form posts natively and FormSubmit
     redirects to the _next page. */
  function initEnquiryForm() {
    var form = document.getElementById('enquiryForm');
    if (!form) return;
    var button = document.getElementById('enquirySubmitBtn');
    var status = document.getElementById('formStatus');
    var endpoint = form.getAttribute('action');
    var whatsapp = form.dataset.whatsapp;
    var email = form.dataset.email;
    var THANK_YOU_URL = '/thank-you';
    var TIMEOUT_MS = 20000;
    // Without fetch the browser posts natively to the same endpoint, which redirects to the thank-you page.
    if (!endpoint || !window.fetch || !window.FormData) return;

    var sending = false;

    function fieldValue(name) {
      var field = form.elements[name];
      return field && typeof field.value === 'string' ? field.value.trim() : '';
    }

    function clearStatus() {
      if (!status) return;
      while (status.firstChild) status.removeChild(status.firstChild);
      status.classList.remove('is-error', 'is-success');
    }

    function setStatus(message, isError) {
      clearStatus();
      if (!status) return;
      status.appendChild(document.createTextNode(message));
      status.classList.add(isError ? 'is-error' : 'is-success');
    }

    function setBusy(busy) {
      sending = busy;
      if (!button) return;
      if (busy) {
        button.dataset.label = button.textContent;
        button.textContent = 'Sending\u2026';
      } else if (button.dataset.label) {
        button.textContent = button.dataset.label;
      }
      button.disabled = busy;
      button.setAttribute('aria-busy', busy ? 'true' : 'false');
    }

    function enquiryText() {
      return 'New photo booth enquiry from boothdrop.co.uk\n' +
        'Name: ' + fieldValue('name') + '\n' +
        'Phone: ' + fieldValue('phone') + '\n' +
        'Email: ' + fieldValue('email') + '\n' +
        'Event date: ' + (fieldValue('event_date') || 'Not given') + '\n' +
        'Event type: ' + fieldValue('event_type') + '\n' +
        'Postcode: ' + (fieldValue('postcode') || 'Not given') + '\n' +
        'Booth: ' + (fieldValue('booth') || 'Not sure yet') + '\n' +
        'Notes: ' + (fieldValue('notes').slice(0, 1200) || 'None');
    }

    function addLink(href, label, newTab) {
      var link = document.createElement('a');
      link.href = href;
      link.textContent = label;
      link.className = 'form-whatsapp-link';
      if (newTab) { link.target = '_blank'; link.rel = 'noopener'; }
      status.appendChild(document.createElement('br'));
      status.appendChild(link);
    }

    // Delivery failed: keep every answer in the form and offer one-tap routes that carry the same details.
    function showDeliveryFallback(message) {
      setStatus(message + ' Your details are still filled in, so you can send them in one tap:', true);
      if (!status) return;
      var text = enquiryText();
      if (whatsapp) addLink(whatsapp + '?text=' + encodeURIComponent(text), 'Send these details on WhatsApp', true);
      if (email) {
        addLink('mailto:' + email + '?subject=' + encodeURIComponent('Photo booth enquiry') +
          '&body=' + encodeURIComponent(text), 'Send these details by email', false);
      }
    }

    function focusFirstInvalid(fields) {
      var names = Object.keys(fields || {});
      for (var i = 0; i < names.length; i++) {
        var field = form.elements[names[i]];
        if (field && typeof field.focus === 'function') { field.focus(); return; }
      }
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (sending) return;
      if (fieldValue('_honey')) return; // bot
      if (!form.checkValidity()) {
        form.reportValidity();
        setStatus('Please check the highlighted fields.', true);
        return;
      }

      setBusy(true);
      clearStatus();

      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = controller ? window.setTimeout(function () { controller.abort(); }, TIMEOUT_MS) : null;

      fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
        credentials: 'same-origin',
        signal: controller ? controller.signal : undefined
      })
        .then(function (response) {
          return response.json().catch(function () { return null; }).then(function (data) {
            return { status: response.status, ok: response.ok && Boolean(data && data.ok), data: data || {} };
          });
        })
        .then(function (result) {
          if (timer) window.clearTimeout(timer);
          if (result.ok) {
            setStatus('Thank you! Your enquiry has been sent.', false);
            window.location.assign(THANK_YOU_URL);
            return;
          }
          setBusy(false);
          if (result.status === 422) {
            var fields = result.data.fields || {};
            var messages = Object.keys(fields).map(function (key) { return fields[key]; });
            setStatus(messages.length ? messages.join(' ') : 'Please check your details and try again.', true);
            focusFirstInvalid(fields);
            return;
          }
          showDeliveryFallback(result.data.message || 'Sorry, we could not send your enquiry just now.');
        })
        .catch(function () {
          if (timer) window.clearTimeout(timer);
          setBusy(false);
          showDeliveryFallback('Sorry, we could not send your enquiry just now.');
        });
    });
  }

  function init() {
    activateFontCss();
    initNav();
    initScrollReveal();
    initCarousel();
    initEnquiryForm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
