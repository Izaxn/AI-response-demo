(function () {
  'use strict';

  // Sticky header shadow
  var header = document.getElementById('header');
  var onScroll = function () {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile nav
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Appointment form (client-side only)
  var form = document.getElementById('apptForm');
  var success = document.getElementById('formSuccess');
  var detail = document.getElementById('successDetail');
  var again = document.getElementById('againBtn');
  if (!form) return;

  var setError = function (field, message) {
    field.classList.add('is-invalid');
    field.setAttribute('aria-invalid', 'true');
    var wrap = field.closest('.field');
    if (wrap && !wrap.querySelector('.error')) {
      var p = document.createElement('p');
      p.className = 'error';
      p.textContent = message;
      wrap.appendChild(p);
    }
  };

  var clearError = function (field) {
    field.classList.remove('is-invalid');
    field.removeAttribute('aria-invalid');
    var wrap = field.closest('.field');
    var err = wrap && wrap.querySelector('.error');
    if (err) err.remove();
  };

  ['name', 'phone', 'email', 'service', 'time'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('input', function () { clearError(el); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = document.getElementById('name');
    var phone = document.getElementById('phone');
    var email = document.getElementById('email');
    var service = document.getElementById('service');
    var time = document.getElementById('time');
    var ok = true;

    if (!name.value.trim()) { setError(name, 'Please enter your name.'); ok = false; }
    if (phone.value.replace(/\D/g, '').length < 10) { setError(phone, 'Please enter a 10-digit phone number.'); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { setError(email, 'Please enter a valid email address.'); ok = false; }
    if (!service.value) { setError(service, 'Please choose a service.'); ok = false; }
    if (!time.value) { setError(time, 'Please choose a preferred time.'); ok = false; }

    if (!ok) {
      var first = form.querySelector('.is-invalid');
      if (first) first.focus();
      return;
    }

    var firstName = name.value.trim().split(/\s+/)[0];
    if (detail) {
      detail.textContent =
        'Thanks, ' + firstName + '. Our front desk will call you at ' + phone.value.trim() +
        ' to confirm your ' + service.value.replace(/\s*\(\$89\)/, '').toLowerCase() +
        ' appointment during office hours, usually within one business day. If you need care sooner, call (864) 555-0142.';
    }
    success.hidden = false;
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  if (again) {
    again.addEventListener('click', function () {
      form.reset();
      success.hidden = true;
      document.getElementById('name').focus();
    });
  }
})();
