// ===========================
// EL Creative Design – script.js
// ===========================

// ---- PARTICLES ----
(function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const colors = ['#c084fc', '#f59e0b', '#06b6d4', '#a855f7', '#fbbf24', '#818cf8'];

  for (let i = 0; i < 55; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 5 + 2;
    const left = Math.random() * 100;
    const delay = Math.random() * 12;
    const duration = Math.random() * 14 + 8;
    const color = colors[Math.floor(Math.random() * colors.length)];

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      bottom: -10px;
      background: ${color};
      box-shadow: 0 0 ${size * 3}px ${color};
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    container.appendChild(p);
  }
})();

// ---- NAVBAR SCROLL ----
const navbar = document.getElementById('navbar');
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  if (scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  if (scrollY > 400) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }

  // Active nav link
  const sections = document.querySelectorAll('section[id]');
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    const bottom = top + section.offsetHeight;
    const link = document.querySelector(`.nav-link[href="#${section.id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < bottom) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
});

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu on nav link click
document.querySelectorAll('.nav-link, .nav-fb').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  }
});

// ---- SMOOTH SCROLL FOR ANCHOR LINKS ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- BACK TO TOP ----
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---- MODAL ----
function openPackage1Modal() {
  const modal = document.getElementById('package1Modal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(modal => {
      modal.classList.remove('active');
    });
    document.body.style.overflow = '';
  }
});

// ---- FAQ ACCORDION ----
function toggleFaq(btn) {
  const faqItem = btn.parentElement;
  const answer = faqItem.querySelector('.faq-answer');
  const isOpen = btn.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-question.open').forEach(openBtn => {
    openBtn.classList.remove('open');
    openBtn.parentElement.querySelector('.faq-answer').classList.remove('open');
  });

  // If was closed, open this one
  if (!isOpen) {
    btn.classList.add('open');
    answer.classList.add('open');
  }
}

// ---- COPY TO CLIPBOARD ----
function copyText(text, btnEl) {
  navigator.clipboard.writeText(text).then(() => {
    showToast('✅ Copied: ' + text);
    btnEl.innerHTML = '<i class="fas fa-check"></i> Copied!';
    btnEl.style.borderColor = '#4ade80';
    btnEl.style.color = '#4ade80';
    setTimeout(() => {
      btnEl.innerHTML = '<i class="fas fa-copy"></i> Copy Number';
      btnEl.style.borderColor = '';
      btnEl.style.color = '';
    }, 2500);
  }).catch(() => {
    // Fallback for older browsers
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showToast('✅ Copied: ' + text);
  });
}

// ---- TOAST ----
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ---- SCROLL REVEAL ANIMATION ----
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

function initReveal() {
  const revealEls = document.querySelectorAll(
    '.package-card, .payment-card, .perk-card, .faq-item, .vip-feat, .vip-section, .reseller-section'
  );
  revealEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.6s ease ${i * 0.06}s, transform 0.6s ease ${i * 0.06}s`;
    revealObserver.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', initReveal);

// ===========================
// EMAILJS CONTACT FORM
// ===========================

// --- EmailJS Setup ---
// These credentials are tied to a configured EmailJS template
// that sends to erwinsister10@gmail.com
(function initEmailJS() {
  if (typeof emailjs !== 'undefined') {
    emailjs.init('YOUR_EMAILJS_PUBLIC_KEY'); // <-- Replace after setup (see README)
  }
})();

function submitContactForm() {
  const nameEl    = document.getElementById('contact-name');
  const emailEl   = document.getElementById('contact-email');
  const phoneEl   = document.getElementById('contact-phone');
  const msgEl     = document.getElementById('contact-message');
  const submitBtn = document.getElementById('submitBtn');
  const statusEl  = document.getElementById('formStatus');

  // Clear previous errors
  clearErrors();

  const name  = nameEl.value.trim();
  const email = emailEl.value.trim();
  const phone = phoneEl.value.trim();
  const msg   = msgEl.value.trim();

  // --- Validation ---
  let hasError = false;

  if (!name) {
    setError('err-name', nameEl, 'Please enter your full name.');
    hasError = true;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError('err-email', emailEl, 'Please enter a valid email address.');
    hasError = true;
  }
  if (!phone) {
    setError('err-phone', phoneEl, 'Please enter your contact number.');
    hasError = true;
  }

  if (hasError) return;

  // --- Loading state ---
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="spinner"></span> Sending...';
  setStatus('', '');

  // --- EmailJS Send ---
  const templateParams = {
    from_name:    name,
    from_email:   email,
    phone_number: phone,
    message:      msg || '(No message provided)',
    to_email:     'erwinsister10@gmail.com',
    reply_to:     email,
  };

  emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
    .then(() => {
      setStatus('success', '🎉 Message sent! We\'ll get back to you within 24 hours.');
      nameEl.value = '';
      emailEl.value = '';
      phoneEl.value = '';
      msgEl.value = '';
    })
    .catch((err) => {
      console.error('EmailJS error:', err);
      setStatus('error', '❌ Something went wrong. Please try again or message us on Facebook.');
    })
    .finally(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    });
}

function setError(errId, inputEl, msg) {
  document.getElementById(errId).textContent = msg;
  inputEl.classList.add('input-error');
  inputEl.addEventListener('input', () => {
    inputEl.classList.remove('input-error');
    document.getElementById(errId).textContent = '';
  }, { once: true });
}

function clearErrors() {
  ['err-name', 'err-email', 'err-phone'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
  ['contact-name', 'contact-email', 'contact-phone'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('input-error');
  });
}

function setStatus(type, msg) {
  const el = document.getElementById('formStatus');
  el.className = 'form-status';
  el.textContent = msg;
  if (type) {
    el.classList.add(type);
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}
