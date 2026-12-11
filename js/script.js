/**
 * IRA THREADS — Luxury Indian Fashion Boutique
 * Core Interactive Scripts (Vanilla ES6)
 *
 * ============================================================================
 * LAUNCH CONFIGURATION — UPDATE SITE_CONFIG BELOW BEFORE GOING LIVE
 * ============================================================================
 * All business contact details live in this single SITE_CONFIG object so no
 * fake numbers, handles, or placeholder text appear in visible customer pages.
 *
 * 1. WhatsApp: Set `whatsappNumber` to the verified boutique WhatsApp number
 *    (country code + digits only, e.g., '9198XXXXXXXX'). Optionally set
 *    `whatsappDisplay` (e.g., '+91 98XXX XXXXX') once confirmed.
 * 2. Instagram: Set `instagramUrl` to the verified profile URL
 *    (e.g., 'https://www.instagram.com/irathreads/') and `instagramHandle`
 *    (e.g., '@irathreads') to activate Instagram links across all 5 pages.
 * 3. Studio Details: Optionally set `studioAddress`, `studioHours`, and
 *    `mapUrl` once confirmed; leave blank until verified.
 */

const SITE_CONFIG = {
  brandName: 'IRA THREADS',
  locationShort: 'Madhapur, Hyderabad',
  locationFull: 'Madhapur, Hyderabad, Telangana, India',

  // --- 1. CONFIGURABLE WHATSAPP NUMBER (Single source of truth) -------------
  // Replace with verified WhatsApp Business number (digits only, with country code)
  whatsappNumber: '910000000000',
  // Leave blank until verified so no placeholder phone number is displayed visually.
  // Once confirmed, set e.g. '+91 98XXX XXXXX'.
  whatsappDisplay: '',

  // --- 2. CONFIGURABLE INSTAGRAM PROFILE ------------------------------------
  // Connect the verified IRA THREADS Instagram profile URL and handle below:
  // Example: instagramUrl: 'https://www.instagram.com/irathreads/'
  // Example: instagramHandle: '@irathreads'
  instagramUrl: '',
  instagramHandle: '',

  // --- 3. OPTIONAL VERIFIED STUDIO DETAILS ----------------------------------
  // Leave blank until confirmed. Never populate unverified addresses or hours.
  studioAddress: '',
  studioHours: '',
  mapUrl: '',

  // --- 4. CONTEXTUAL WHATSAPP ENQUIRY MESSAGES ------------------------------
  whatsappMessages: {
    default:
      'Hello IRA THREADS! I would like to enquire about your boutique collections and personalised outfit designs.',
    home:
      'Hello IRA THREADS! I am visiting your website and would love to enquire about your collections and custom styling in Madhapur, Hyderabad.',
    'featured-collections':
      'Hello IRA THREADS! I am exploring your featured collections and would like to know more about your offerings and consultation process.',
    'designer-blouses':
      'Hello IRA THREADS! I would like to enquire about your Designer Blouses collection — including custom necklines, hand embroidery, and bespoke tailoring.',
    'ethnic-festive':
      'Hello IRA THREADS! I would like to enquire about your Ethnic & Festive Wear and Half-Saree (Langa Voni) collections for an upcoming celebration.',
    'contemporary-ethnic':
      'Hello IRA THREADS! I would like to enquire about your Contemporary Ethnic Wear collection and understated modern Indian silhouettes.',
    'lehengas-occasion':
      'Hello IRA THREADS! I would like to enquire about your Lehengas, Bridal & Occasion Wear collection and bespoke consultation availability.',
    'custom-creations':
      'Hello IRA THREADS! I have a custom outfit idea in mind and would like to enquire about your Custom Creations and personalised stitching service.',
    'lookbook-gallery':
      'Hello IRA THREADS! I am browsing your editorial lookbook and would love to enquire about bespoke styling inspired by your aesthetic.',
    craft:
      'Hello IRA THREADS! I was reading about your craftsmanship and design process, and I would like to discuss creating a personalised garment.',
    about:
      'Hello IRA THREADS! I would love to connect with your Madhapur boutique and learn more about booking a personal consultation.',
    contact:
      'Hello IRA THREADS! I would like to get in touch regarding a boutique consultation and outfit enquiry.',
  },

  contextLabels: {
    default: 'Enquire on WhatsApp',
    home: 'Enquire on WhatsApp',
    'featured-collections': 'Enquire · Collections',
    'designer-blouses': 'Enquire · Designer Blouses',
    'ethnic-festive': 'Enquire · Festive Wear',
    'contemporary-ethnic': 'Enquire · Contemporary',
    'lehengas-occasion': 'Enquire · Lehengas',
    'custom-creations': 'Enquire · Custom Creations',
    'lookbook-gallery': 'Enquire · Lookbook',
    craft: 'Enquire · Our Craft',
    about: 'Enquire · Boutique Visit',
    contact: 'Enquire on WhatsApp',
  },
};

/* --------------------------------------------------------------------------
   0. Shared Helpers (Focus Trap & Accessible Toast)
   -------------------------------------------------------------------------- */
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function trapFocus(container, event) {
  if (event.key !== 'Tab') return;
  const focusables = Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
    (el) => el.offsetParent !== null
  );
  if (!focusables.length) return;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

let toastTimer = null;
function showSiteToast(message) {
  let toast = document.getElementById('site-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'site-toast';
    toast.className = 'site-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('is-visible');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 4200);
}

/* --------------------------------------------------------------------------
   1. Unified WhatsApp, Instagram & Boutique Config Hydration
   -------------------------------------------------------------------------- */
function getCleanWhatsAppNumber() {
  return String(SITE_CONFIG.whatsappNumber || '').replace(/[^\d]/g, '');
}

function getContextualMessage(contextKey) {
  if (contextKey && SITE_CONFIG.whatsappMessages[contextKey]) {
    return SITE_CONFIG.whatsappMessages[contextKey];
  }
  const pageContext = document.body.getAttribute('data-page-context');
  if (pageContext && SITE_CONFIG.whatsappMessages[pageContext]) {
    return SITE_CONFIG.whatsappMessages[pageContext];
  }
  return SITE_CONFIG.whatsappMessages.default;
}

function buildWhatsAppUrl(customMessage, contextKey) {
  const cleanNumber = getCleanWhatsAppNumber();
  const message = customMessage || getContextualMessage(contextKey);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

function isValidExternalUrl(url) {
  return typeof url === 'string' && /^https?:\/\/.+/i.test(url.trim());
}

function hydrateContactLinks() {
  // 1a. Hydrate all WhatsApp links from single SITE_CONFIG.whatsappNumber
  document.querySelectorAll('[data-whatsapp]').forEach((el) => {
    const customMsg = el.getAttribute('data-whatsapp-message');
    const contextKey = el.getAttribute('data-whatsapp-context');
    el.setAttribute('href', buildWhatsAppUrl(customMsg, contextKey));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  // 1b. Display verified WhatsApp number only when explicitly confirmed in SITE_CONFIG
  const verifiedDisplay = (SITE_CONFIG.whatsappDisplay || '').trim();
  document.querySelectorAll('[data-whatsapp-display]').forEach((el) => {
    el.textContent = verifiedDisplay || 'Direct WhatsApp Concierge';
  });

  // 1c. Hydrate configurable Instagram links
  const hasInstagram = isValidExternalUrl(SITE_CONFIG.instagramUrl);
  const instagramHandle = (SITE_CONFIG.instagramHandle || '').trim();

  document.querySelectorAll('[data-instagram]').forEach((el) => {
    if (hasInstagram) {
      el.setAttribute('href', SITE_CONFIG.instagramUrl.trim());
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
      el.removeAttribute('data-instagram-pending');
      el.setAttribute(
        'aria-label',
        instagramHandle
          ? `Visit ${SITE_CONFIG.brandName} on Instagram (${instagramHandle})`
          : `Visit ${SITE_CONFIG.brandName} on Instagram`
      );
    } else {
      el.setAttribute('href', '#instagram-profile');
      el.removeAttribute('target');
      el.removeAttribute('rel');
      el.setAttribute('data-instagram-pending', 'true');
      el.setAttribute('aria-label', `${SITE_CONFIG.brandName} Instagram — Verified profile connecting soon`);
      el.addEventListener('click', (event) => {
        event.preventDefault();
        showSiteToast(
          'Our verified Instagram profile is being connected. Please reach us directly on WhatsApp for enquiries.'
        );
      });
    }
  });

  document.querySelectorAll('[data-instagram-handle]').forEach((el) => {
    if (hasInstagram && instagramHandle) {
      el.textContent = instagramHandle;
    } else if (hasInstagram) {
      el.textContent = 'Official Instagram Profile';
    } else {
      el.textContent = 'Official profile connecting soon';
    }
  });

  document.querySelectorAll('[data-instagram-status]').forEach((el) => {
    if (hasInstagram) {
      el.textContent = 'Follow our latest boutique showcases and styling highlights on Instagram.';
    } else {
      el.textContent =
        'Our verified boutique Instagram profile will be linked here once connected.';
    }
  });

  // 1d. Optional verified studio address, hours, and map link
  const address = (SITE_CONFIG.studioAddress || '').trim();
  const hours = (SITE_CONFIG.studioHours || '').trim();
  const mapUrl = (SITE_CONFIG.mapUrl || '').trim();

  document.querySelectorAll('[data-studio-address]').forEach((el) => {
    el.textContent = address || SITE_CONFIG.locationFull;
  });

  document.querySelectorAll('[data-studio-address-note]').forEach((el) => {
    if (address) {
      el.hidden = true;
    } else {
      el.textContent =
        'Exact studio directions and appointment guidance are shared directly upon WhatsApp enquiry.';
    }
  });

  document.querySelectorAll('[data-studio-hours]').forEach((el) => {
    el.textContent =
      hours || 'By personal enquiry & consultation — connect on WhatsApp to plan your visit.';
  });

  document.querySelectorAll('[data-studio-map]').forEach((el) => {
    if (isValidExternalUrl(mapUrl)) {
      el.setAttribute('href', mapUrl);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  });
}

/* --------------------------------------------------------------------------
   2. Dynamic Section- & Collection-Aware WhatsApp Context Tracking
   -------------------------------------------------------------------------- */
function updateDynamicWhatsAppContext(contextKey) {
  const key = contextKey && SITE_CONFIG.whatsappMessages[contextKey]
    ? contextKey
    : document.body.getAttribute('data-page-context') || 'default';

  const message = getContextualMessage(key);
  const url = buildWhatsAppUrl(message);
  const label = SITE_CONFIG.contextLabels[key] || SITE_CONFIG.contextLabels.default;

  document.querySelectorAll('[data-whatsapp-dynamic]').forEach((el) => {
    el.setAttribute('href', url);
    el.setAttribute('data-active-context', key);
    el.setAttribute('aria-label', `${label} — ${SITE_CONFIG.brandName}`);

    const floatLabel = el.querySelector('.whatsapp-float-label');
    if (floatLabel) {
      floatLabel.textContent = label;
    }
  });
}

function initContextualWhatsApp() {
  const initialContext = document.body.getAttribute('data-page-context') || 'default';
  updateDynamicWhatsAppContext(initialContext);

  const trackedSections = Array.from(document.querySelectorAll('[data-wa-section]'));
  if (!trackedSections.length || !('IntersectionObserver' in window)) return;

  const visibleRatios = new Map();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleRatios.set(entry.target, entry.intersectionRatio);
        } else {
          visibleRatios.delete(entry.target);
        }
      });

      if (!visibleRatios.size) return;

      let bestSection = null;
      let bestRatio = -1;
      visibleRatios.forEach((ratio, section) => {
        if (!section.classList.contains('is-hidden') && ratio > bestRatio) {
          bestRatio = ratio;
          bestSection = section;
        }
      });

      if (bestSection) {
        const ctx = bestSection.getAttribute('data-wa-section');
        if (ctx) updateDynamicWhatsAppContext(ctx);
      }
    },
    {
      threshold: [0.15, 0.35, 0.6],
      rootMargin: '-18% 0px -35% 0px',
    }
  );

  trackedSections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------------
   3. Sticky Header Scroll Transition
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
   4. Scroll-Linked Living Crimson Thread Rail
   -------------------------------------------------------------------------- */
function initScrollThread() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.innerWidth <= 1120) return;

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

  let rafId = null;
  const syncThread = () => {
    rafId = null;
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

  const requestSync = () => {
    if (!rafId) rafId = requestAnimationFrame(syncThread);
  };

  syncThread();
  window.addEventListener('scroll', requestSync, { passive: true });
  window.addEventListener('resize', requestSync, { passive: true });
}

/* --------------------------------------------------------------------------
   5. Responsive Mobile Navigation Drawer (with Focus Trap)
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.querySelector('.menu-toggle');
  const drawer = document.getElementById('mobile-nav');
  if (!toggleBtn || !drawer) return;

  const closeMenu = (restoreFocus = false) => {
    toggleBtn.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('nav-open');
    if (restoreFocus) toggleBtn.focus();
  };

  const openMenu = () => {
    toggleBtn.setAttribute('aria-expanded', 'true');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('nav-open');
    const firstLink = drawer.querySelector('.mobile-nav-link');
    if (firstLink) {
      setTimeout(() => firstLink.focus(), 80);
    }
  };

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMenu(false);
    } else {
      openMenu();
    }
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (!drawer.classList.contains('is-open')) return;
    if (event.key === 'Escape') {
      closeMenu(true);
      return;
    }
    trapFocus(drawer, event);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 960 && drawer.classList.contains('is-open')) {
      closeMenu(false);
    }
  });
}

/* --------------------------------------------------------------------------
   6. Subtle Scroll Reveal Animations & Hero Entrance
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
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   7. Enhanced Editorial Gallery Lightbox
      - Smooth transitions, WebP + JPG support, thumbnail strip, zoom toggle,
        touch swipe navigation, focus trap, and contextual WhatsApp enquiry.
   -------------------------------------------------------------------------- */
function toWebpSrc(src) {
  if (!src) return '';
  return src.replace(/\.(jpe?g|png)$/i, '.webp');
}

function initLightbox() {
  const allTriggers = Array.from(document.querySelectorAll('[data-lightbox]'));
  if (!allTriggers.length) return;

  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-labelledby', 'lightbox-title');
  lightbox.setAttribute('aria-hidden', 'true');
  lightbox.innerHTML = `
    <div class="lightbox-dialog">
      <div class="lightbox-topbar">
        <span class="lightbox-counter" id="lightbox-counter" aria-live="polite"></span>
        <div class="lightbox-top-controls">
          <button type="button" class="lightbox-icon-btn" id="lightbox-zoom" aria-label="Toggle close-up zoom" aria-pressed="false" title="Zoom detail">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.35-4.35M11 8v6M8 11h6" />
            </svg>
          </button>
          <button type="button" class="lightbox-icon-btn lightbox-close" aria-label="Close image preview" title="Close (Esc)">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <div class="lightbox-stage">
        <div class="lightbox-image-wrap" id="lightbox-image-wrap">
          <picture class="lightbox-picture">
            <source id="lightbox-source-webp" srcset="" type="image/webp" />
            <img src="" alt="" id="lightbox-img" decoding="async" />
          </picture>
          <button type="button" class="lightbox-arrow lightbox-arrow--prev" id="lightbox-stage-prev" aria-label="Previous look">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button type="button" class="lightbox-arrow lightbox-arrow--next" id="lightbox-stage-next" aria-label="Next look">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        <div class="lightbox-panel">
          <div class="lightbox-panel-body">
            <span class="editorial-tag" id="lightbox-category">Lookbook</span>
            <h3 class="lightbox-meta-title" id="lightbox-title"></h3>
            <p class="lightbox-meta-desc" id="lightbox-desc"></p>
            <p class="lightbox-studio-note">
              Customisation, fabric selection, and fit details are personalised during your consultation.
            </p>
            <div class="lightbox-cta-group">
              <a href="#" class="btn btn--primary btn--sm" id="lightbox-whatsapp" target="_blank" rel="noopener noreferrer">
                Enquire About This Style
              </a>
              <a href="contact.html" class="btn btn--outline btn--sm" id="lightbox-consult">
                Book Consultation
              </a>
            </div>
          </div>

          <div class="lightbox-footer">
            <div class="lightbox-thumbs" id="lightbox-thumbs" role="tablist" aria-label="Lookbook plates"></div>
            <div class="lightbox-nav">
              <button type="button" class="lightbox-nav-btn" id="lightbox-prev" aria-label="Previous look">
                &larr; Previous
              </button>
              <button type="button" class="lightbox-nav-btn" id="lightbox-next" aria-label="Next look">
                Next &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(lightbox);

  const imgWrap = lightbox.querySelector('#lightbox-image-wrap');
  const sourceWebpEl = lightbox.querySelector('#lightbox-source-webp');
  const imgEl = lightbox.querySelector('#lightbox-img');
  const categoryEl = lightbox.querySelector('#lightbox-category');
  const titleEl = lightbox.querySelector('#lightbox-title');
  const descEl = lightbox.querySelector('#lightbox-desc');
  const waBtn = lightbox.querySelector('#lightbox-whatsapp');
  const consultBtn = lightbox.querySelector('#lightbox-consult');
  const counterEl = lightbox.querySelector('#lightbox-counter');
  const thumbsWrap = lightbox.querySelector('#lightbox-thumbs');
  const zoomBtn = lightbox.querySelector('#lightbox-zoom');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtns = [
    lightbox.querySelector('#lightbox-prev'),
    lightbox.querySelector('#lightbox-stage-prev'),
  ];
  const nextBtns = [
    lightbox.querySelector('#lightbox-next'),
    lightbox.querySelector('#lightbox-stage-next'),
  ];

  let activeTriggers = allTriggers;
  let currentIndex = 0;
  let lastFocused = null;
  let isZoomed = false;
  let switchTimer = null;

  const getVisibleTriggers = () =>
    allTriggers.filter((el) => {
      const hiddenAncestor = el.closest('.is-hidden');
      return !hiddenAncestor;
    });

  const setZoom = (zoomState) => {
    isZoomed = zoomState;
    imgWrap.classList.toggle('is-zoomed', isZoomed);
    zoomBtn.setAttribute('aria-pressed', String(isZoomed));
  };

  const preloadAdjacent = (index) => {
    if (activeTriggers.length <= 1) return;
    const nextIdx = (index + 1) % activeTriggers.length;
    const prevIdx = (index - 1 + activeTriggers.length) % activeTriggers.length;
    [nextIdx, prevIdx].forEach((idx) => {
      const src = activeTriggers[idx]?.getAttribute('data-src');
      if (src) {
        const pre = new Image();
        pre.src = toWebpSrc(src);
      }
    });
  };

  const buildThumbs = () => {
    thumbsWrap.textContent = '';
    if (activeTriggers.length <= 1) {
      thumbsWrap.hidden = true;
      return;
    }
    thumbsWrap.hidden = false;
    activeTriggers.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lightbox-thumb';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-label', `View ${item.getAttribute('data-title') || `Look ${idx + 1}`}`);
      btn.setAttribute('aria-selected', String(idx === currentIndex));
      if (idx === currentIndex) btn.classList.add('is-active');

      const src = item.getAttribute('data-src') || item.querySelector('img')?.getAttribute('src') || '';
      const thumbImg = document.createElement('img');
      thumbImg.src = toWebpSrc(src);
      thumbImg.alt = '';
      thumbImg.loading = 'lazy';
      thumbImg.onerror = () => {
        thumbImg.src = src;
      };
      btn.appendChild(thumbImg);

      btn.addEventListener('click', () => renderSlide(idx, true));
      thumbsWrap.appendChild(btn);
    });
  };

  const updateActiveThumb = () => {
    thumbsWrap.querySelectorAll('.lightbox-thumb').forEach((btn, idx) => {
      const active = idx === currentIndex;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  };

  const renderSlide = (index, animate = false) => {
    if (!activeTriggers.length) return;
    currentIndex = (index + activeTriggers.length) % activeTriggers.length;
    const item = activeTriggers[currentIndex];
    const src = item.getAttribute('data-src') || item.querySelector('img')?.getAttribute('src') || '';
    const webpSrc = item.getAttribute('data-src-webp') || toWebpSrc(src);
    const alt =
      item.getAttribute('data-alt') ||
      item.querySelector('img')?.getAttribute('alt') ||
      'IRA THREADS editorial look';
    const title = item.getAttribute('data-title') || 'Editorial Creation';
    const category = item.getAttribute('data-category') || 'Collection Preview';
    const desc =
      item.getAttribute('data-desc') ||
      'Thoughtfully crafted silhouette inspired by modern Indian elegance. Reach out to discuss customisation.';
    const serviceParam = item.getAttribute('data-service') || '';

    setZoom(false);

    const applyContent = () => {
      sourceWebpEl.srcset = webpSrc;
      imgEl.src = src;
      imgEl.alt = alt;
      categoryEl.textContent = category;
      titleEl.textContent = title;
      descEl.textContent = desc;
      counterEl.textContent = `PLATE ${String(currentIndex + 1).padStart(2, '0')} / ${String(
        activeTriggers.length
      ).padStart(2, '0')}`;

      const waMessage = `Hello IRA THREADS! I saw "${title}" (${category}) in your gallery and would like to enquire about similar designs or bespoke customisation.`;
      waBtn.href = buildWhatsAppUrl(waMessage);
      consultBtn.href = serviceParam ? `contact.html?service=${encodeURIComponent(serviceParam)}` : 'contact.html';

      updateActiveThumb();
      preloadAdjacent(currentIndex);
    };

    const showNav = activeTriggers.length > 1;
    prevBtns.forEach((b) => (b.hidden = !showNav));
    nextBtns.forEach((b) => (b.hidden = !showNav));

    if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      clearTimeout(switchTimer);
      imgWrap.classList.add('is-switching');
      switchTimer = setTimeout(() => {
        applyContent();
        requestAnimationFrame(() => imgWrap.classList.remove('is-switching'));
      }, 150);
    } else {
      applyContent();
    }
  };

  const openLightbox = (triggerEl) => {
    lastFocused = document.activeElement;
    activeTriggers = getVisibleTriggers();
    const startIndex = Math.max(0, activeTriggers.indexOf(triggerEl));
    currentIndex = startIndex;
    buildThumbs();
    renderSlide(startIndex, false);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    setTimeout(() => closeBtn.focus(), 60);
  };

  const closeLightbox = () => {
    setZoom(false);
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  };

  allTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      openLightbox(trigger);
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  zoomBtn.addEventListener('click', () => setZoom(!isZoomed));
  imgEl.addEventListener('click', () => setZoom(!isZoomed));

  prevBtns.forEach((btn) => btn.addEventListener('click', () => renderSlide(currentIndex - 1, true)));
  nextBtns.forEach((btn) => btn.addEventListener('click', () => renderSlide(currentIndex + 1, true)));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  // Touch swipe support on mobile
  let touchStartX = 0;
  let touchStartY = 0;
  imgWrap.addEventListener(
    'touchstart',
    (event) => {
      if (isZoomed || event.touches.length !== 1) return;
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
    },
    { passive: true }
  );

  imgWrap.addEventListener(
    'touchend',
    (event) => {
      if (isZoomed || activeTriggers.length <= 1 || !event.changedTouches.length) return;
      const dx = event.changedTouches[0].clientX - touchStartX;
      const dy = event.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) renderSlide(currentIndex + 1, true);
        else renderSlide(currentIndex - 1, true);
      }
    },
    { passive: true }
  );

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') {
      closeLightbox();
      return;
    }
    if (event.key === 'ArrowLeft' && activeTriggers.length > 1) {
      renderSlide(currentIndex - 1, true);
      return;
    }
    if (event.key === 'ArrowRight' && activeTriggers.length > 1) {
      renderSlide(currentIndex + 1, true);
      return;
    }
    trapFocus(lightbox, event);
  });
}

/* --------------------------------------------------------------------------
   8. Collections Category Filter (with Accessibility & WhatsApp Sync)
   -------------------------------------------------------------------------- */
const FILTER_TO_WA_CONTEXT = {
  all: 'featured-collections',
  blouses: 'designer-blouses',
  ethnic: 'ethnic-festive',
  contemporary: 'contemporary-ethnic',
  lehengas: 'lehengas-occasion',
  custom: 'custom-creations',
};

function initCollectionFilters() {
  const filterBtns = Array.from(document.querySelectorAll('[data-filter]'));
  const sections = Array.from(document.querySelectorAll('[data-collection-group]'));
  const statusEl = document.getElementById('filter-status');
  if (!filterBtns.length || !sections.length) return;

  const applyFilter = (category, shouldScroll = false) => {
    let visibleCount = 0;
    let firstVisible = null;

    filterBtns.forEach((btn) => {
      const active = btn.getAttribute('data-filter') === category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    sections.forEach((sec) => {
      const group = sec.getAttribute('data-collection-group');
      const visible = category === 'all' || group === category;
      sec.classList.toggle('is-hidden', !visible);
      if (visible) {
        visibleCount += 1;
        if (!firstVisible) firstVisible = sec;
        // Ensure revealed sections animate in immediately when filtered
        sec.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
      }
    });

    if (statusEl) {
      const activeBtn = filterBtns.find((b) => b.getAttribute('data-filter') === category);
      const label = activeBtn ? activeBtn.textContent.trim() : 'All Collections';
      statusEl.textContent = `Showing ${label} (${visibleCount} ${visibleCount === 1 ? 'collection' : 'collections'})`;
    }

    // Update contextual WhatsApp button immediately to match selected collection
    const waCtx = FILTER_TO_WA_CONTEXT[category] || 'featured-collections';
    updateDynamicWhatsAppContext(waCtx);

    if (shouldScroll && firstVisible && category !== 'all') {
      firstVisible.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.getAttribute('data-filter'), true);
    });
  });

  // Handle direct hash navigation (e.g. collections.html#lehengas-occasion)
  const syncHash = () => {
    if (!window.location.hash) return;
    const target = document.querySelector(window.location.hash);
    if (target && target.hasAttribute('data-collection-group')) {
      applyFilter('all', false);
      const ctx = target.getAttribute('data-wa-section');
      if (ctx) updateDynamicWhatsAppContext(ctx);
    }
  };

  syncHash();
  window.addEventListener('hashchange', syncHash);
}

/* --------------------------------------------------------------------------
   9. Contact Form Validation, Query Pre-selection & Honest Confirmation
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
  const editBtn = document.getElementById('confirmation-edit-btn');

  // Pre-select service when arriving from a collection CTA (e.g. contact.html?service=designer-blouses)
  const params = new URLSearchParams(window.location.search);
  const presetService = params.get('service');
  if (presetService && serviceInput) {
    const matchingOption = Array.from(serviceInput.options).find((opt) => opt.value === presetService);
    if (matchingOption) {
      serviceInput.value = presetService;
    }
  }

  const touched = new Set();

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
    if (val.length < 10) {
      return setError(messageInput, 'Please share a few more details (at least 10 characters).');
    }
    return setError(messageInput, '');
  };

  const bindField = (input, validator, eventName = 'input') => {
    input.addEventListener('blur', () => {
      touched.add(input.id);
      validator();
    });
    input.addEventListener(eventName, () => {
      if (touched.has(input.id) || input.getAttribute('aria-invalid') === 'true') {
        validator();
      }
    });
  };

  bindField(nameInput, validateName, 'input');
  bindField(phoneInput, validatePhone, 'input');
  bindField(serviceInput, validateService, 'change');
  bindField(messageInput, validateMessage, 'input');

  // Update contextual WhatsApp link if user selects a specific collection in the form
  const SERVICE_TO_CONTEXT = {
    'designer-blouses': 'designer-blouses',
    'half-sarees-festive': 'ethnic-festive',
    'contemporary-ethnic': 'contemporary-ethnic',
    'lehengas-occasion': 'lehengas-occasion',
    'custom-stitching': 'custom-creations',
    'personalised-design': 'custom-creations',
    'general-enquiry': 'contact',
  };

  serviceInput.addEventListener('change', () => {
    const mapped = SERVICE_TO_CONTEXT[serviceInput.value];
    if (mapped) updateDynamicWhatsAppContext(mapped);
  });

  let latestFormattedEnquiry = '';

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    [nameInput, phoneInput, serviceInput, messageInput].forEach((el) => touched.add(el.id));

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
      `Hello ${SITE_CONFIG.brandName}! I would like to submit an enquiry:`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service / Collection: ${service}`,
      `Design Notes: ${message}`,
    ].join('\n');

    summaryEl.textContent = '';
    const rows = [
      ['Name', name],
      ['Phone', phone],
      ['Service / Collection', service],
      ['Design Notes', message],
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
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(latestFormattedEnquiry);
          copied = true;
        }
      } catch {
        copied = false;
      }

      if (!copied) {
        try {
          const temp = document.createElement('textarea');
          temp.value = latestFormattedEnquiry;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          copied = document.execCommand('copy');
          document.body.removeChild(temp);
        } catch {
          copied = false;
        }
      }

      const original = copyBtn.dataset.originalLabel || copyBtn.textContent;
      copyBtn.dataset.originalLabel = original;

      if (copied) {
        copyBtn.textContent = 'Enquiry Copied';
        showSiteToast('Enquiry summary copied to your clipboard.');
        setTimeout(() => {
          copyBtn.textContent = original;
        }, 2600);
      } else {
        showSiteToast('Copy unavailable in this browser — please use the WhatsApp button.');
      }
    });
  }

  if (editBtn) {
    editBtn.addEventListener('click', () => {
      confirmationBox.classList.remove('is-visible');
      nameInput.focus();
    });
  }
}

/* --------------------------------------------------------------------------
   10. Dynamic Year & Initialization
   -------------------------------------------------------------------------- */
function initCurrentYear() {
  const year = new Date().getFullYear();
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(year);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateContactLinks();
  initContextualWhatsApp();
  initHeaderScroll();
  initScrollThread();
  initMobileNav();
  initScrollReveal();
  initLightbox();
  initCollectionFilters();
  initContactForm();
  initCurrentYear();
});
