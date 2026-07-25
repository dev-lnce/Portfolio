document.addEventListener('DOMContentLoaded', function () {

  /* =========================================================
     Smooth-scroll for nav / hero links + close mobile navbar
     ========================================================= */
  var smoothLinks = document.querySelectorAll('.smooth');
  var navCollapseEl = document.getElementById('navMenu');
  var navCollapse = navCollapseEl ? new bootstrap.Collapse(navCollapseEl, { toggle: false }) : null;

  smoothLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = link.getAttribute('href');
      var targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (navCollapse && navCollapseEl.classList.contains('show')) {
        navCollapse.hide();
      }
    });
  });

  /* =========================================================
     Contact form validation
     Rules:
       - Email must contain "@"
       - Phone must be digits only
       - Prevent submission until valid, then alert success
     ========================================================= */
  var form = document.getElementById('contactForm');
  var emailInput = document.getElementById('email');
  var phoneInput = document.getElementById('phone');

  function setValidity(input, isValid) {
    input.classList.remove('is-valid', 'is-invalid');
    input.classList.add(isValid ? 'is-valid' : 'is-invalid');
  }

  function isValidEmail(value) {
    // Strict-enough check: must contain "@" plus a basic email shape
    var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(value.trim());
  }

  function isDigitsOnly(value) {
    return /^[0-9]+$/.test(value.trim());
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var fields = form.querySelectorAll('input[required], textarea[required]');
      var allValid = true;

      fields.forEach(function (field) {
        var fieldValid = field.value.trim().length > 0;
        if (field === emailInput) {
          fieldValid = isValidEmail(field.value);
        }
        if (field === phoneInput) {
          fieldValid = isDigitsOnly(field.value);
        }
        setValidity(field, fieldValid);
        if (!fieldValid) allValid = false;
      });

      if (!allValid) {
        return;
      }

      alert('Thanks! Your message has been filed — I\'ll get back to you soon.');
      form.reset();
      fields.forEach(function (field) {
        field.classList.remove('is-valid', 'is-invalid');
      });
    });

    // Live feedback as the user types on the two strict fields
    phoneInput.addEventListener('input', function () {
      // Strip any non-digit characters as the user types
      this.value = this.value.replace(/[^0-9]/g, '');
    });
  }

  /* =========================================================
     Background color toggle
     Clicking a project title changes the background of the
     entire "Work" section to a color tied to that project.
     ========================================================= */
  var workSection = document.querySelector('.work-section');
  var projectTitles = document.querySelectorAll('.project-title');
  var bgClasses = ['bg-steel', 'bg-verified', 'bg-amber'];

  function applyBackground(colorKey) {
    if (!workSection) return;
    bgClasses.forEach(function (cls) { workSection.classList.remove(cls); });
    var target = 'bg-' + colorKey;
    if (bgClasses.indexOf(target) !== -1) {
      workSection.classList.add(target);
    }
  }

  projectTitles.forEach(function (title) {
    title.addEventListener('click', function () {
      applyBackground(title.getAttribute('data-bg'));
    });
    // Keyboard accessibility: allow Enter/Space to trigger the toggle and modal too
    title.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        applyBackground(title.getAttribute('data-bg'));
        var targetModalSelector = title.getAttribute('data-bs-target');
        if (targetModalSelector) {
          var modalEl = document.querySelector(targetModalSelector);
          if (modalEl) {
            var modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
            modalInstance.show();
          }
        }
      }
    });
  });

  /* =========================================================
     Navbar shadow on scroll (small polish, no console errors)
     ========================================================= */
  var nav = document.getElementById('mainNav');
  window.addEventListener('scroll', function () {
    if (!nav) return;
    if (window.scrollY > 8) {
      nav.style.boxShadow = '0 8px 24px -18px rgba(18,24,31,0.4)';
    } else {
      nav.style.boxShadow = 'none';
    }
  });

});
