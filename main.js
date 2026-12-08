(function () {
  var mobileBtn = document.getElementById('mobile-menu-btn');
  var mobileNav = document.getElementById('mobile-nav');

  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', function () {
      var isOpen = mobileNav.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // Single-page anchor navigation & mobile menu auto-close
  var sectionLinks = document.querySelectorAll('[data-section-link]');
  if (sectionLinks.length > 0) {
    sectionLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        var target = link.getAttribute('data-section-link');
        sectionLinks.forEach(function (item) {
          item.classList.toggle('active', item.getAttribute('data-section-link') === target);
        });
        if (mobileNav && mobileBtn) {
          mobileNav.classList.remove('open');
          mobileBtn.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // Gallery Filter (index.html)
  var galleryTabs = document.querySelectorAll('[data-gallery-filter]');
  if (galleryTabs.length > 0) {
    galleryTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var cat = tab.getAttribute('data-gallery-filter');
        galleryTabs.forEach(function (t) {
          t.classList.toggle('active', t === tab);
          t.setAttribute('aria-selected', String(t === tab));
        });
        document.querySelectorAll('[data-gallery-item]').forEach(function (card) {
          var show = cat === 'all' || card.getAttribute('data-cat') === cat;
          card.classList.toggle('hidden', !show);
        });
      });
    });
  }

  // Services Filter (services.html)
  var serviceTabs = document.querySelectorAll('[data-service-filter]');
  if (serviceTabs.length > 0) {
    serviceTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var cat = tab.getAttribute('data-service-filter');
        serviceTabs.forEach(function (t) {
          t.classList.toggle('active', t === tab);
          t.setAttribute('aria-selected', String(t === tab));
        });
        document.querySelectorAll('[data-service-card]').forEach(function (card) {
          var show = cat === 'all' || card.getAttribute('data-service-card') === cat;
          card.classList.toggle('hidden', !show);
        });
      });
    });
  }

  // FAQ Accordion (index.html)
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var answer = btn.nextElementSibling;
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      if (btn.lastElementChild) {
        btn.lastElementChild.textContent = open ? '+' : '−';
      }
      if (answer) {
        answer.classList.toggle('hidden', open);
      }
    });
  });

  // Gallery Lightbox Modal (index.html)
  var lbModal = document.getElementById('lightbox-modal');
  if (lbModal) {
    var lbImg = document.getElementById('lb-img');
    var lbTitle = document.getElementById('lb-title');
    var lbCaption = document.getElementById('lb-caption');
    var lbClose = document.getElementById('lb-close');

    document.querySelectorAll('[data-gallery-item]').forEach(function (card) {
      card.addEventListener('click', function () {
        if (lbImg) {
          lbImg.src = card.getAttribute('data-img') || '';
          lbImg.alt = card.getAttribute('data-title') || '';
        }
        if (lbTitle) lbTitle.textContent = card.getAttribute('data-title') || '';
        if (lbCaption) lbCaption.textContent = card.getAttribute('data-caption') || '';
        lbModal.classList.remove('hidden');
      });
    });

    if (lbClose) {
      lbClose.addEventListener('click', function () {
        lbModal.classList.add('hidden');
      });
    }
    lbModal.addEventListener('click', function (e) {
      if (e.target === lbModal) lbModal.classList.add('hidden');
    });
  }

  // Shared Booking Modal & Price Estimator (all pages)
  var bmModal = document.getElementById('booking-modal');
  if (bmModal) {
    var bmSport = document.getElementById('bm-sport');
    var bmDate = document.getElementById('bm-date');
    var bmTime = document.getElementById('bm-time');
    var bmDuration = document.getElementById('bm-duration');
    var bmForm = document.getElementById('booking-form');
    var bmSuccess = document.getElementById('bm-success');
    var bmClose = document.getElementById('bm-close');
    var bmReset = document.getElementById('bm-reset');
    var todayIso = new Date().toISOString().split('T')[0];

    if (bmDate) {
      bmDate.value = todayIso;
      bmDate.min = todayIso;
    }

    function updateEstimate() {
      if (!bmTime || !bmDuration || !bmSport) return;
      var opt = bmTime.options[bmTime.selectedIndex];
      var rate = Number(opt.getAttribute('data-rate') || 1000);
      var hrs = Number(bmDuration.value || 1);
      var total = rate * hrs;
      var tier = opt.getAttribute('data-tier') || '';

      var tierEl = document.getElementById('bm-tier');
      var totalEl = document.getElementById('bm-total');
      var waLink = document.getElementById('bm-wa-link');

      if (tierEl) tierEl.textContent = 'Estimated Total · ' + tier;
      if (totalEl) totalEl.textContent = '₹' + total.toLocaleString('en-IN');

      if (waLink) {
        var sportName = bmSport.options[bmSport.selectedIndex].text;
        var msg =
          'Hi NXT Gen Arena, I would like to book:\n- Sport: ' +
          sportName +
          '\n- Date: ' +
          (bmDate && bmDate.value ? bmDate.value : todayIso) +
          '\n- Time: ' +
          opt.text +
          '\n- Duration: ' +
          hrs +
          ' hr\n- Estimated Fee: ₹' +
          total.toLocaleString('en-IN');
        waLink.href = 'https://wa.me/919235222552?text=' + encodeURIComponent(msg);
      }
    }

    function openBooking(sportId) {
      if (sportId && bmSport) bmSport.value = sportId;
      if (bmDuration) bmDuration.value = sportId === 'group-tournament' ? '3' : '1';
      updateEstimate();
      bmModal.classList.remove('hidden');
      if (mobileNav && mobileBtn) {
        mobileNav.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    }

    document.querySelectorAll('[data-open-booking]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openBooking(btn.getAttribute('data-open-booking'));
      });
    });

    var lbBookBtn = document.getElementById('lb-book-btn');
    if (lbBookBtn && lbModal) {
      lbBookBtn.addEventListener('click', function () {
        lbModal.classList.add('hidden');
        openBooking();
      });
    }

    if (bmClose) {
      bmClose.addEventListener('click', function () {
        bmModal.classList.add('hidden');
      });
    }
    bmModal.addEventListener('click', function (e) {
      if (e.target === bmModal) bmModal.classList.add('hidden');
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        bmModal.classList.add('hidden');
        if (lbModal) lbModal.classList.add('hidden');
      }
    });

    [bmSport, bmDate, bmTime, bmDuration].forEach(function (el) {
      if (el) el.addEventListener('change', updateEstimate);
    });

    if (bmForm && bmSuccess) {
      bmForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var nameInput = document.getElementById('bm-name');
        var phoneInput = document.getElementById('bm-phone');
        var name = nameInput ? nameInput.value.trim() : '';
        var phone = phoneInput ? phoneInput.value.replace(/[\s\-+()]/g, '') : '';

        document.getElementById('err-bm-name').textContent =
          name.length < 2 ? 'Please enter your name.' : '';
        document.getElementById('err-bm-phone').textContent = !/^\d{10,13}$/.test(phone)
          ? 'Enter a valid 10-digit mobile number.'
          : '';
        document.getElementById('err-bm-date').textContent =
          !bmDate || !bmDate.value || bmDate.value < todayIso
            ? 'Pick today or an upcoming date.'
            : '';

        if (
          name.length < 2 ||
          !/^\d{10,13}$/.test(phone) ||
          !bmDate ||
          !bmDate.value ||
          bmDate.value < todayIso
        ) {
          return;
        }

        var ref = 'NXT-' + Math.floor(1000 + Math.random() * 9000);
        document.getElementById('bm-ref').textContent = 'Slot Inquiry Saved · Reference ' + ref;
        document.getElementById('bm-summary').textContent =
          'Thanks ' +
          name +
          '! Your request for ' +
          bmSport.options[bmSport.selectedIndex].text +
          ' on ' +
          bmDate.value +
          ' (' +
          bmDuration.value +
          ' hr) is estimated at ' +
          document.getElementById('bm-total').textContent +
          '.';
        bmForm.classList.add('hidden');
        bmSuccess.classList.remove('hidden');
      });
    }

    if (bmReset && bmForm && bmSuccess) {
      bmReset.addEventListener('click', function () {
        bmSuccess.classList.add('hidden');
        bmForm.classList.remove('hidden');
      });
    }
  }

  // Contact Inquiry Form Validation (contact.html)
  var cForm = document.getElementById('contact-form');
  var cSuccess = document.getElementById('contact-success');
  if (cForm && cSuccess) {
    cForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('c-name').value.trim();
      var phone = document.getElementById('c-phone').value.replace(/[\s\-+()]/g, '');
      var email = document.getElementById('c-email').value.trim();
      var msg = document.getElementById('c-message').value.trim();
      var topic = document.getElementById('c-topic').value;

      document.getElementById('err-c-name').textContent =
        name.length < 2 ? 'Please enter your full name.' : '';
      document.getElementById('err-c-phone').textContent = !/^\d{10,13}$/.test(phone)
        ? 'Enter a valid 10-digit mobile number.'
        : '';
      document.getElementById('err-c-email').textContent = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email
      )
        ? 'Enter a valid email address.'
        : '';
      document.getElementById('err-c-message').textContent =
        msg.length < 10 ? 'Please enter at least 10 characters.' : '';

      if (
        name.length < 2 ||
        !/^\d{10,13}$/.test(phone) ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        msg.length < 10
      ) {
        return;
      }

      document.getElementById('contact-success-text').textContent =
        'Thank you, ' +
        name +
        '. Your inquiry about "' +
        topic +
        '" has been validated in this demo preview.';
      document.getElementById('contact-wa-forward').href =
        'https://wa.me/919235222552?text=' +
        encodeURIComponent('Hi NXT Gen Arena, ' + name + ' here (' + topic + '): ' + msg);
      cForm.classList.add('hidden');
      cSuccess.classList.remove('hidden');
    });

    var resetBtn = document.getElementById('contact-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        cForm.reset();
        cSuccess.classList.add('hidden');
        cForm.classList.remove('hidden');
      });
    }
  }
})();
