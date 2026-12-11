/**
 * IRA THREADS — Luxury Fashion Boutique
 * Core Interactive Scripts (Vanilla ES6)
 *
 * BEFORE PUBLISHING:
 * Update the placeholder values in SITE_CONFIG below with verified
 * IRA THREADS business details. Every WhatsApp CTA, floating button,
 * and Instagram link across all 5 pages updates automatically.
 */

const SITE_CONFIG = {
  brandName: 'IRA THREADS',
  // Replace with verified boutique WhatsApp number in international format without '+' or spaces (e.g., '9198XXXXXXXX')
  whatsappNumber: '919876543210',
  whatsappDisplay: '+91 98765 43210 (Placeholder — Update Before Launch)',
  defaultWhatsappMessage:
    'Hello IRA THREADS! I would like to enquire about your collections and custom designs.',
  // Replace with verified Instagram profile URL & handle
  instagramUrl: 'https://instagram.com/',
  instagramHandle: '@irathreads (Placeholder)',
  location: 'Madhapur, Hyderabad, Telangana, India',
};

/* --------------------------------------------------------------------------
   1. WhatsApp & Social Link Hydration
   -------------------------------------------------------------------------- */
function buildWhatsAppUrl(customMessage) {
  const cleanNumber = String(SITE_CONFIG.whatsappNumber).replace(/[^\d]/g, '');
  const message = customMessage || SITE_CONFIG.defaultWhatsappMessage;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

function hydrateContactLinks() {
  document.querySelectorAll('[data-whatsapp]').forEach((el) => {
    const customMsg = el.getAttribute('data-whatsapp-message');
    el.setAttribute('href', buildWhatsAppUrl(customMsg));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  document.querySelectorAll('[data-whatsapp-display]').forEach((el) => {
    el.textContent = SITE_CONFIG.whatsappDisplay;
  });

  document.querySelectorAll('[data-instagram]').forEach((el) => {
    el.setAttribute('href', SITE_CONFIG.instagramUrl);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  document.querySelectorAll('[data-instagram-handle]').forEach((el) => {
    el.textContent = SITE_CONFIG.instagramHandle;
  });
}

/* --------------------------------------------------------------------------
   2. Sticky Header Scroll Transition
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

/* --------------------------------------------------------------------------
   3. Scroll-Linked Living Crimson Thread Rail
   -------------------------------------------------------------------------- */
function initScrollThread() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const rail = document.createElement('div');
  rail.className = 'thread-rail';
  rail.setAttribute('aria-hidden', 'true');
  rail.innerHTML = `
    <svg viewBox="0 0 24 900" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0 C 18 140, 6 280, 12 450 C 18 620, 6 760, 12 900"
            stroke="rgba(24,23,21,0.09)" stroke-width="1" stroke-dasharray="4 6" fill="none" />
      <path id="living-thread-progress"
            d="M12 0 C 18 140, 6 280, 12 450 C 18 620, 6 760, 12 900"
            stroke="#7B1D2C" stroke-width="1.4" stroke-linecap="round" fill="none" />
      <circle id="living-thread-needle" cx="12" cy="0" r="3" fill="#7B1D2C" />
    </svg>
  `;
  document.body.appendChild(rail);

  const path = rail.querySelector('#living-thread-progress');
  const needle = rail.querySelector('#living-thread-needle');
  if (!path || typeof path.getTotalLength !== 'function') return;

  const totalLength = path.getTotalLength();
  path.style.strokeDasharray = `${totalLength}`;
  path.style.strokeDashoffset = `${totalLength}`;

  const syncThread = () => {
    const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable));
    const drawLen = totalLength * ratio;
    path.style.strokeDashoffset = `${totalLength - drawLen}`;
    if (needle) {
      const pt = path.getPointAtLength(drawLen);
      needle.setAttribute('cx', pt.x.toFixed(1));
      needle.setAttribute('cy', pt.y.toFixed(1));
    }
  };

  syncThread();
  window.addEventListener('scroll', syncThread, { passive: true });
  window.addEventListener('resize', syncThread, { passive: true });
}

/* --------------------------------------------------------------------------
   4. Responsive Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.querySelector('.menu-toggle');
  const drawer = document.getElementById('mobile-nav');
  if (!toggleBtn || !drawer) return;

  const closeMenu = () => {
    toggleBtn.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('nav-open');
  };

  const openMenu = () => {
    toggleBtn.setAttribute('aria-expanded', 'true');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('nav-open');
  };

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeMenu();
      toggleBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 960 && drawer.classList.contains('is-open')) {
      closeMenu();
    }
  });
}

/* --------------------------------------------------------------------------
   5. Subtle Scroll Reveal Animations & Hero Entrance
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const hero = document.querySelector('.poster-hero');
  if (hero) {
    requestAnimationFrame(() => hero.classList.add('is-ready'));
  }

  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  ) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   6. Editorial Gallery Lightbox
   -------------------------------------------------------------------------- */
function initLightbox() {
  const triggers = Array.from(document.querySelectorAll('[data-lightbox]'));
  if (!triggers.length) return;

  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Lookbook Image Preview');
  lightbox.setAttribute('aria-hidden', 'true');
  lightbox.innerHTML = `
    <div class="lightbox-dialog">
      <button type="button" class="lightbox-close" aria-label="Close image viewer">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
      <div class="lightbox-image-wrap">
        <img src="" alt="" id="lightbox-img" />
      </div>
      <div class="lightbox-panel">
        <div>
          <span class="editorial-tag" id="lightbox-category">Lookbook</span>
          <h3 class="lightbox-meta-title" id="lightbox-title"></h3>
          <p class="lightbox-meta-desc" id="lightbox-desc"></p>
          <p class="editorial-note" style="margin-bottom: 1.5rem;">
            Sample editorial photography shown for boutique preview. Replace with verified IRA THREADS imagery.
          </p>
          <a href="#" class="btn btn--primary btn--sm" id="lightbox-whatsapp" target="_blank" rel="noopener noreferrer">
            Enquire About This Style
          </a>
        </div>
        <div class="lightbox-nav">
          <button type="button" class="lightbox-nav-btn" id="lightbox-prev" aria-label="Previous look">
            &larr; Previous
          </button>
          <span id="lightbox-counter" style="font-size: 0.7rem; font-weight: 600; letter-spacing: 0.14em; color: var(--ink-subtle);"></span>
          <button type="button" class="lightbox-nav-btn" id="lightbox-next" aria-label="Next look">
            Next &rarr;
          </button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(lightbox);

  const imgEl = lightbox.querySelector('#lightbox-img');
  const categoryEl = lightbox.querySelector('#lightbox-category');
  const titleEl = lightbox.querySelector('#lightbox-title');
  const descEl = lightbox.querySelector('#lightbox-desc');
  const waBtn = lightbox.querySelector('#lightbox-whatsapp');
  const counterEl = lightbox.querySelector('#lightbox-counter');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('#lightbox-prev');
  const nextBtn = lightbox.querySelector('#lightbox-next');

  let currentIndex = 0;
  let lastFocused = null;

  const renderSlide = (index) => {
    currentIndex = (index + triggers.length) % triggers.length;
    const item = triggers[currentIndex];
    const src = item.getAttribute('data-src') || item.querySelector('img')?.getAttribute('src') || '';
    const alt = item.getAttribute('data-alt') || item.querySelector('img')?.getAttribute('alt') || 'IRA THREADS editorial look';
    const title = item.getAttribute('data-title') || 'Editorial Creation';
    const category = item.getAttribute('data-category') || 'Collection Preview';
    const desc =
      item.getAttribute('data-desc') ||
      'Thoughtfully crafted silhouette inspired by modern Indian elegance. Reach out to discuss customisation.';

    imgEl.src = src;
    imgEl.alt = alt;
    categoryEl.textContent = category;
    titleEl.textContent = title;
    descEl.textContent = desc;
    counterEl.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(triggers.length).padStart(2, '0')}`;

    const waMessage = `Hello IRA THREADS! I saw "${title}" (${category}) on your website and would like to enquire about similar designs or customisation.`;
    waBtn.href = buildWhatsAppUrl(waMessage);
  };

  const openLightbox = (index) => {
    lastFocused = document.activeElement;
    renderSlide(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    closeBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  };

  triggers.forEach((trigger, index) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      openLightbox(index);
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') renderSlide(currentIndex - 1);
    if (event.key === 'ArrowRight') renderSlide(currentIndex + 1);
  });
}

/* --------------------------------------------------------------------------
   7. Collections Category Filter
   -------------------------------------------------------------------------- */
function initCollectionFilters() {
  const filterBtns = Array.from(document.querySelectorAll('[data-filter]'));
  const sections = Array.from(document.querySelectorAll('[data-collection-group]'));
  if (!filterBtns.length || !sections.length) return;

  const applyFilter = (category) => {
    filterBtns.forEach((btn) => {
      const active = btn.getAttribute('data-filter') === category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    sections.forEach((sec) => {
      const group = sec.getAttribute('data-collection-group');
      const visible = category === 'all' || group === category;
      sec.classList.toggle('is-hidden', !visible);
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.getAttribute('data-filter'));
    });
  });

  if (window.location.hash) {
    applyFilter('all');
  }
}

/* --------------------------------------------------------------------------
   8. Contact Form Validation & Honest Submission Confirmation
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('enquiry-form');
  if (!form) return;

  const nameInput = document.getElementById('enquiry-name');
  const phoneInput = document.getElementById('enquiry-phone');
  const serviceInput = document.getElementById('enquiry-service');
  const messageInput = document.getElementById('enquiry-message');
  const confirmationBox = document.getElementById('form-confirmation');
  const summaryEl = document.getElementById('confirmation-summary');
  const waDirectBtn = document.getElementById('confirmation-whatsapp-btn');
  const copyBtn = document.getElementById('confirmation-copy-btn');

  const setError = (input, message) => {
    const errorEl = document.getElementById(`${input.id}-error`);
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = message;
      return false;
    }
    input.removeAttribute('aria-invalid');
    if (errorEl) errorEl.textContent = '';
    return true;
  };

  const validateName = () => {
    const val = nameInput.value.trim();
    if (!val) return setError(nameInput, 'Please enter your full name.');
    if (val.length < 2) return setError(nameInput, 'Please enter at least 2 characters.');
    return setError(nameInput, '');
  };

  const validatePhone = () => {
    const raw = phoneInput.value.trim();
    const digits = raw.replace(/[^\d]/g, '');
    if (!raw) return setError(phoneInput, 'Please enter your phone or WhatsApp number.');
    if (digits.length < 10 || digits.length > 15) {
      return setError(phoneInput, 'Please enter a valid 10-digit phone number (or include country code).');
    }
    return setError(phoneInput, '');
  };

  const validateService = () => {
    if (!serviceInput.value) {
      return setError(serviceInput, 'Please select the service or collection you are enquiring about.');
    }
    return setError(serviceInput, '');
  };

  const validateMessage = () => {
    const val = messageInput.value.trim();
    if (!val) return setError(messageInput, 'Please share a brief note about your design or occasion.');
    if (val.length < 12) {
      return setError(messageInput, 'Please share a few more details (at least 12 characters).');
    }
    return setError(messageInput, '');
  };

  nameInput.addEventListener('input', validateName);
  phoneInput.addEventListener('input', validatePhone);
  serviceInput.addEventListener('change', validateService);
  messageInput.addEventListener('input', validateMessage);

  let latestFormattedEnquiry = '';

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const isNameValid = validateName();
    const isPhoneValid = validatePhone();
    const isServiceValid = validateService();
    const isMessageValid = validateMessage();

    if (!isNameValid || !isPhoneValid || !isServiceValid || !isMessageValid) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const service = serviceInput.options[serviceInput.selectedIndex].text;
    const message = messageInput.value.trim();

    latestFormattedEnquiry = [
      'Hello IRA THREADS! I would like to submit an enquiry:',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service Required: ${service}`,
      `Message: ${message}`,
    ].join('\n');

    summaryEl.textContent = '';
    const rows = [
      ['Name', name],
      ['Phone', phone],
      ['Service Required', service],
      ['Message', message],
    ];
    rows.forEach(([label, value]) => {
      const line = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = `${label}: `;
      line.appendChild(strong);
      line.appendChild(document.createTextNode(value));
      summaryEl.appendChild(line);
    });

    waDirectBtn.href = buildWhatsAppUrl(latestFormattedEnquiry);
    confirmationBox.classList.add('is-visible');
    confirmationBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    confirmationBox.setAttribute('tabindex', '-1');
    confirmationBox.focus();
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      if (!latestFormattedEnquiry) return;
      try {
        await navigator.clipboard.writeText(latestFormattedEnquiry);
        const original = copyBtn.textContent;
        copyBtn.textContent = 'Enquiry Copied';
        setTimeout(() => {
          copyBtn.textContent = original;
        }, 2500);
      } catch {
        copyBtn.textContent = 'Copy unavailable — please use WhatsApp';
      }
    });
  }
}

/* --------------------------------------------------------------------------
   9. Dynamic Year & Initialization
   -------------------------------------------------------------------------- */
function initCurrentYear() {
  const year = new Date().getFullYear();
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(year);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateContactLinks();
  initHeaderScroll();
  initScrollThread();
  initMobileNav();
  initScrollReveal();
  initLightbox();
  initCollectionFilters();
  initContactForm();
  initCurrentYear();
});
