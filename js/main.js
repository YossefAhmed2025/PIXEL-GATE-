/**
 * ============================================
 * PIXEL GATE - Main JavaScript
 * A World-Class Media House
 * ============================================
 */

// ============================================
// 1. GLOBAL VARIABLES
// ============================================
let currentLang = 'en';

// Prevent immediate re-open after closing highlight slider
let hlxJustClosed = false;
let hlxScrollY = 0;
let hlxPrevHtmlScrollBehavior = '';
let hlxPrevBodyScrollBehavior = '';

// Typewriter words
const typewriterWords = {
    en: [
        'Commercial Photography',
        'Cinematic Video Production',
        'Event Management',
        'Aerial Imaging',
        'Corporate Portraits',
        'Media Consultancy'
    ],
    ar: [
        'التصوير التجاري',
        'الإنتاج السينمائي',
        'إدارة الفعاليات',
        'التصوير الجوي',
        'البورتريه المؤسسي',
        'الاستشارات الإعلامية'
    ]
};

// ============================================
// 2. INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initScrollEffects();
    initLanguageToggle();
    initParallax();
    initTypewriter();
    initLazyIframes();
});

// ============================================
// 3. LANGUAGE TOGGLE
// ============================================
function initLanguageToggle() {
    const langToggle = document.getElementById('langToggle');
    if (!langToggle) return;
    const langText = langToggle.querySelector('.lang-text');

    langToggle.addEventListener('click', function () {
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        langText.textContent = currentLang === 'en' ? 'AR' : 'EN';

        // Toggle RTL
        document.body.classList.toggle('rtl', currentLang === 'ar');
        document.documentElement.lang = currentLang;
        document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

        // Update all text content
        updateTextContent();
    });
}

function updateTextContent() {
    // Update all elements with data-en and data-ar attributes
    const elements = document.querySelectorAll('[data-en][data-ar]');

    elements.forEach(el => {
        const text = currentLang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-ar');
        if (text) {
            el.textContent = text;
        }
    });
}

// ============================================
// 3. NAVIGATION
// ============================================
function initNavigation() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const navbar = document.getElementById('navbar');

    if (!menuToggle || !navLinks || !navbar) return;

    // Mobile menu toggle
    menuToggle.addEventListener('click', function () {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function () {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Smooth scrolling for anchor-only links (e.g. #section on same page)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Navbar scroll effect - hide on scroll down, show on scroll up
    let lastScrollY = window.scrollY;
    let ticking = false;

    window.addEventListener('scroll', function () {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                const currentScrollY = window.scrollY;

                // Add/remove scrolled class for styling
                if (currentScrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }

                // Hide/show navbar based on scroll direction
                if (currentScrollY > lastScrollY && currentScrollY > 100) {
                    // Scrolling down - hide navbar
                    navbar.classList.add('nav-hidden');
                    navbar.classList.remove('nav-visible');
                } else {
                    // Scrolling up - show navbar
                    navbar.classList.remove('nav-hidden');
                    navbar.classList.add('nav-visible');
                }

                lastScrollY = currentScrollY;
                ticking = false;
            });
            ticking = true;
        }
    });

    // Dynamic Logo - transforms to arrow on scroll
    const dynamicLogo = document.getElementById('dynamicLogo');
    if (dynamicLogo) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 300) {
                dynamicLogo.classList.add('scrolled');
            } else {
                dynamicLogo.classList.remove('scrolled');
            }
        });

        // Click to scroll to top
        dynamicLogo.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// ============================================
// 4. SCROLL EFFECTS
// ============================================
function initScrollEffects() {
    // Intersection Observer for section animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// ============================================
// 5. PARALLAX EFFECT
// ============================================
function initParallax() {
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    document.addEventListener('mousemove', function (e) {
        mouseX = (e.clientX / window.innerWidth) - 0.5;
        mouseY = (e.clientY / window.innerHeight) - 0.5;
    });

    function animateParallax() {
        currentX += (mouseX - currentX) * 0.05;
        currentY += (mouseY - currentY) * 0.05;

        const orbs = document.querySelectorAll('.glow-orb');
        orbs.forEach((orb, index) => {
            const speed = (index + 1) * 30;
            orb.style.transform = `translate(${currentX * speed}px, ${currentY * speed}px)`;
        });

        requestAnimationFrame(animateParallax);
    }

    animateParallax();
}

// ============================================
// 6. TYPEWRITER EFFECT
// ============================================
function initTypewriter() {
    const typewriterElement = document.getElementById('typewriter');
    if (!typewriterElement) return;

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const words = typewriterWords[currentLang];
        const currentWord = words[wordIndex];

        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Pause before new word
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

// ============================================
// 7. LAZY LOADING IFRAMES (Vimeo)
// ============================================
function initLazyIframes() {
    // Convert iframes with data-src to load only when visible
    const lazyIframes = document.querySelectorAll('iframe[data-src]');
    if (!lazyIframes.length) return;

    const iframeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const iframe = entry.target;
                iframe.src = iframe.dataset.src;
                iframe.removeAttribute('data-src');
                iframeObserver.unobserve(iframe);
            }
        });
    }, { rootMargin: '200px' });

    lazyIframes.forEach(iframe => iframeObserver.observe(iframe));
}

// ============================================
// 8. UTILITIES
// ============================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============================================
// 9. LIGHTBOX FOR MEDIA
// ============================================

const lightbox = document.getElementById("mediaLightbox");
const lightboxMedia = document.getElementById("lightboxMedia");
const btnClose = document.getElementById("lightboxClose");

function openLightbox(html) {
  if (!lightbox || !lightboxMedia) return;
  lightboxMedia.innerHTML = html;
  lightbox.classList.add("active");
  requestAnimationFrame(() => {
    lightbox.classList.add("active");
  });
}

function closeLightbox() {
  if (!lightbox || !lightboxMedia) return;
  lightbox.classList.remove("active");
  lightboxMedia.innerHTML = "";
}

function openImage(src, alt = "") {
  openLightbox(`<img src="${src}" alt="${alt}">`);
}

function normalizeVimeoSrc(src) {
  const clean = src.replace(/([?&])background=1(&|$)/, "$1").replace(/&$/, "");
  return clean.includes("autoplay=")
    ? clean.replace(/autoplay=\d/, "autoplay=1")
    : (clean.includes("?") ? `${clean}&autoplay=1` : `${clean}?autoplay=1`);
}

function openVimeo(src) {
  const vimeoSrc = normalizeVimeoSrc(src);
  openLightbox(`
    <iframe
      src="${vimeoSrc}"
      allow="autoplay; fullscreen; picture-in-picture"
      allowfullscreen>
    </iframe>
  `);
}

// Clickable media elements
const clickableSelectors = [
  ".client-circle",
  ".service-masonry-card",
  ".video-card"
];

document.querySelectorAll(clickableSelectors.join(",")).forEach(el => {
  el.style.cursor = "pointer";

  el.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) return;

    const iframe = el.querySelector('iframe[src*="vimeo.com"]');
    if (iframe && iframe.src) {
      openVimeo(iframe.src);
      return;
    }

    const img = el.querySelector("img");
    if (img && img.src) {
      openImage(img.src, img.alt || "");
      return;
    }
  });
});

// Close: click overlay or close button
if (lightbox) lightbox.addEventListener("click", (e) => {
  if (e.target.classList.contains("lightbox-overlay") || e.target.id === "lightboxClose") {
    closeLightbox();
  }
});

// Close with ESC key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox && lightbox.classList.contains("active")) closeLightbox();
});


// ============================================
// 10. HIGHLIGHTS LIGHTBOX (hlx)
// ============================================
document.addEventListener("DOMContentLoaded", () => {
  const hlx = document.getElementById("hlx");
  const overlay = document.getElementById("hlxOverlay");
  const closeBtn = document.getElementById("hlxClose");
  const prevBtn = document.getElementById("hlxPrev");
  const nextBtn = document.getElementById("hlxNext");
  const track = document.getElementById("hlxTrack");
  const dots = document.getElementById("hlxDots");

  if (!hlx || !track) return;

  // Prevent clicks inside hlx from propagating
  hlx.addEventListener("click", (e) => e.stopPropagation(), true);

  let index = 0;

  function buildDots(count){
    dots.innerHTML = "";
    for(let i=0;i<count;i++){
      const d = document.createElement("div");
      d.className = "hlx__dot" + (i===0 ? " is-active" : "");
      d.addEventListener("click", () => goTo(i));
      dots.appendChild(d);
    }
  }

  function setActiveDot(i){
    [...dots.children].forEach((d, k) => d.classList.toggle("is-active", k===i));
  }

  function goTo(i){
    const max = Math.max(0, track.children.length - 1);
    index = Math.min(Math.max(i, 0), max);

    isProgrammaticScroll = true;
    track.scrollTo({ left: track.clientWidth * index, behavior: "smooth" });
    setActiveDot(index);

    setTimeout(() => { isProgrammaticScroll = false; }, 350);
  }

  function lockPageScroll(){
    hlxScrollY = window.scrollY || 0;
    hlxPrevHtmlScrollBehavior = document.documentElement.style.scrollBehavior || '';
    hlxPrevBodyScrollBehavior = document.body.style.scrollBehavior || '';
    document.body.style.position = "fixed";
    document.body.style.top = `-${hlxScrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
  }

  function unlockPageScroll(){
    const y = hlxScrollY || 0;
    document.documentElement.style.scrollBehavior = 'auto';
    document.body.style.scrollBehavior = 'auto';
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.left = "";
    document.body.style.right = "";
    document.body.style.width = "";
    requestAnimationFrame(() => {
      window.scrollTo(0, y);
      document.documentElement.style.scrollBehavior = hlxPrevHtmlScrollBehavior;
      document.body.style.scrollBehavior = hlxPrevBodyScrollBehavior;
    });
  }

  let isProgrammaticScroll = false;

  function open(images, start=0){
    track.innerHTML = images.map(src => `
      <div class="hlx__slide"><img src="${src}" alt=""></div>
    `).join("");
    buildDots(images.length);
    hlx.classList.add("is-open");
    lockPageScroll();
    requestAnimationFrame(() => goTo(start));
  }

  function close(){
    hlxJustClosed = true;
    setTimeout(() => { hlxJustClosed = false; }, 450);
    hlx.classList.remove("is-open");
    track.innerHTML = "";
    dots.innerHTML = "";
    unlockPageScroll();
  }

  prevBtn?.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    goTo(Math.max(0, index - 1));
  });

  nextBtn?.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const max = track.children.length - 1;
    goTo(Math.min(max, index + 1));
  });

  track.addEventListener("scroll", debounce(() => {
    if (!hlx.classList.contains("is-open")) return;
    if (isProgrammaticScroll) return;
    const w = track.clientWidth || 1;
    const newIndex = Math.round(track.scrollLeft / w);
    if (newIndex !== index) {
      index = newIndex;
      setActiveDot(index);
    }
  }, 80));

  overlay?.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    close();
  });

  closeBtn?.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && hlx.classList.contains("is-open")) close();
  });

  // Bind: highlight-card opens its gallery
  document.querySelectorAll(".highlight-card").forEach((card) => {
    card.style.cursor = "pointer";

    card.addEventListener("click", (e) => {
      e.stopPropagation();
      if (hlxJustClosed) return;
      if (e.target.closest("a,button")) return;

      const cover = card.querySelector(".highlight-image img");
      const gallery = card.querySelector(".highlight-gallery");
      const extra = gallery
        ? [...gallery.querySelectorAll("img")].map(i => i.src).filter(Boolean)
        : [];

      const images = [cover?.src, ...extra].filter(Boolean);

      if (images.length) {
        const clickedImg = e.target?.closest ? e.target.closest("img") : null;
        const startIndex = clickedImg ? images.indexOf(clickedImg.src) : -1;
        open(images, startIndex >= 0 ? startIndex : 0);
      }
    });
  });
});


// ============================================
// 11. GLOBAL IMAGE CLICK -> MEDIA LIGHTBOX
// ============================================
document.addEventListener("click", (e) => {
  const hlx = document.getElementById("hlx");
  if (hlx && hlx.classList.contains("is-open")) return;

  const targetImg = e.target && e.target.closest ? e.target.closest("img") : null;
  if (!targetImg) return;

  if (targetImg.closest(".highlight-card")) return;
  if (targetImg.closest(".media-lightbox")) return;
  if (targetImg.classList.contains("no-lightbox")) return;
  // Don't open lightbox for preview cards, nav logos, footer logos
  if (targetImg.closest(".preview-card")) return;
  if (targetImg.closest(".logo")) return;
  if (targetImg.closest(".footer-logo")) return;
  if (targetImg.closest(".hero-logo-large")) return;
  if (targetImg.closest(".hero-bottom-logo")) return;

  if (typeof openLightbox === "function") {
    openLightbox(`<img src="${targetImg.src}" alt="${targetImg.alt || ""}">`);
  }
}, true);


// ============================================
// 12. POP UP FORM (contact.html only)
// ============================================
document.addEventListener("DOMContentLoaded", () => {
  const clientsSection = document.querySelector("#clients");
  const originalFormWrapper = document.querySelector(".contact-form-wrapper");
  if (!clientsSection || !originalFormWrapper) return;

  const modal = document.createElement("div");
  modal.className = "contact-modal";
  modal.innerHTML = `
    <div class="contact-modal__overlay"></div>
    <div class="contact-modal__panel" role="dialog" aria-modal="true">
      <button class="contact-modal__close" type="button" aria-label="Close">×</button>
      <div class="contact-modal__content"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const content = modal.querySelector(".contact-modal__content");
  const clone = originalFormWrapper.cloneNode(true);

  clone.querySelectorAll("[id]").forEach(el => el.id = el.id + "_modal");
  clone.querySelectorAll("label[for]").forEach(lb => lb.setAttribute("for", lb.getAttribute("for") + "_modal"));

  content.appendChild(clone);

  let isOpen = false;
  let openScrollY = 0;

  const openModal = () => {
    if (isOpen) return;
    isOpen = true;
    openScrollY = window.scrollY || 0;
    modal.classList.add("active");
  };

  const closeModal = () => {
    if (!isOpen) return;
    isOpen = false;
    modal.classList.remove("active");
    modal.style.pointerEvents = "none";
  };

  // Close: overlay / X / ESC
  modal.querySelector(".contact-modal__overlay").addEventListener("click", closeModal);
  modal.querySelector(".contact-modal__close").addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) closeModal();
  });

  // Auto-close on scroll into clients
  const closeOnClientsObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting && isOpen) {
        closeModal();
        closeOnClientsObserver.disconnect();
      }
    }
  }, { threshold: 0.2 });

  closeOnClientsObserver.observe(clientsSection);

  // Auto-close after scrolling 260px
  window.addEventListener("scroll", () => {
    if (!isOpen) return;
    const y = window.scrollY || 0;
    if (y > openScrollY + 260) closeModal();
  }, { passive: true });

  // Trigger near clients - once per page load
  let fired = false;
  const openObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting && !fired) {
        fired = true;
        openModal();
        openObserver.disconnect();
      }
    }
  }, { rootMargin: "300px 0px 0px 0px", threshold: 0 });

  openObserver.observe(clientsSection);
});


// ============================================
// 13. TEAM CAROUSEL
// ============================================
document.addEventListener("DOMContentLoaded", () => {
  const teamSection = document.querySelector("#team");
  const grid = teamSection?.querySelector(".team-grid");
  if (!teamSection || !grid) return;

  const cards = Array.from(grid.querySelectorAll(".team-card"));
  if (!cards.length) return;

  const prevBtn = teamSection.querySelector(".team-prev");
  const nextBtn = teamSection.querySelector(".team-next");

  const maxScrollLeft = () => grid.scrollWidth - grid.clientWidth;

  const getActiveIndex = () => {
    const x = grid.scrollLeft + 5;
    let bestIdx = 0;
    let bestDist = Infinity;

    cards.forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft - x);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    });
    return bestIdx;
  };

  const goToIndex = (idx) => {
    const target = cards[idx];
    if (!target) return;
    const left = Math.min(target.offsetLeft, maxScrollLeft());
    grid.scrollTo({ left, behavior: "smooth" });
  };

  nextBtn?.addEventListener("click", () => {
    const max = maxScrollLeft();
    const nearEnd = grid.scrollLeft >= (max - 8);
    if (nearEnd) {
      goToIndex(0);
      return;
    }
    const current = getActiveIndex();
    const next = Math.min(current + 1, cards.length - 1);
    goToIndex(next);
  });

  prevBtn?.addEventListener("click", () => {
    const nearStart = grid.scrollLeft <= 8;
    if (nearStart) {
      goToIndex(cards.length - 1);
      return;
    }
    const current = getActiveIndex();
    goToIndex(Math.max(current - 1, 0));
  });

  window.addEventListener("resize", () => {
    goToIndex(getActiveIndex());
  });
});
