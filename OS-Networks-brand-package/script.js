document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('notify-form');
  const feedback = document.getElementById('notify-feedback');
  const waLink = document.getElementById('wa-link');
  const openBtn = document.getElementById('open-modal');
  const modal = document.getElementById('modal');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalClose = document.getElementById('modal-close');
  const skeleton = document.getElementById('skeleton-overlay');
  const langBtns = document.querySelectorAll('.lang-btn');
  const connectivityNodes = document.querySelectorAll('.connectivity-overlay circle');

  const I18N = {
    id: {
      brand: 'OSS NETWORKS',
      comingSoon: 'Segera Hadir',
      headline: 'Kami Membangun Pengalaman Konektivitas Desa Berikutnya di Bali.',
      sub: 'Website resmi kami sedang dipersiapkan. OSS Networks hadir untuk mendukung konektivitas internet desa, jaringan, dan solusi digital yang lebih stabil dan modern.',
      openCta: 'Dapatkan Info',
      modalTitle: 'Dapatkan Info',
      modalSub: 'Isi data jika ingin diberitahu saat website resmi live.',
      formNameLabel: 'Nama',
      formEmailLabel: 'Email',
      formWhatsappLabel: 'WhatsApp <em>opsional</em>',
      placeholderName: 'Nama lengkap',
      placeholderEmail: 'nama@domain.com',
      placeholderWhatsapp: '08xxxxxxxxxx',
      submitBtn: 'Dapatkan Info'
    },
    en: {
      brand: 'OSS NETWORKS',
      comingSoon: 'Coming Soon',
      headline: "We’re Building Bali’s Next Village Connectivity Experience.",
      sub: "Our official website is being prepared. OSS Networks is building village internet connectivity, network, and digital solutions that are more stable and modern.",
      openCta: 'Get Info',
      modalTitle: 'Get Info',
      modalSub: 'Fill your details to be notified when the official website goes live.',
      formNameLabel: 'Name',
      formEmailLabel: 'Email',
      formWhatsappLabel: 'WhatsApp <em>optional</em>',
      placeholderName: 'Full name',
      placeholderEmail: 'name@domain.com',
      placeholderWhatsapp: '08xxxxxxxxxx',
      submitBtn: 'Get Info'
    }
  };

  function detectLocale() {
    const nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'id';
    const code = String(nav).toLowerCase();
    if (code.startsWith('en')) return 'en';
    if (code.startsWith('id') || code.startsWith('in')) return 'id';
    return 'id';
  }

  function applyLocale(locale) {
    const els = document.querySelectorAll('[data-i18n]');
    els.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (I18N[locale] && I18N[locale][key]) {
        el.innerHTML = I18N[locale][key];
      }
    });

    // placeholders
    const nameInput = document.querySelector('input[name="name"]');
    const emailInput = document.querySelector('input[name="email"]');
    const waInput = document.querySelector('input[name="whatsapp"]');
    if (nameInput) nameInput.placeholder = I18N[locale].placeholderName;
    if (emailInput) emailInput.placeholder = I18N[locale].placeholderEmail;
    if (waInput) waInput.placeholder = I18N[locale].placeholderWhatsapp;

    // update active lang button
    langBtns.forEach(b => b.classList.toggle('active', b.dataset.lang === locale));
  }

  // init locale
  const initialLocale = detectLocale() || 'id';
  applyLocale(initialLocale);

  // lang toggle
  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const to = btn.dataset.lang || 'id';
      applyLocale(to);
    });
  });

  // small node pulse animation
  if (connectivityNodes && connectivityNodes.length) {
    setInterval(() => {
      const idx = Math.floor(Math.random() * connectivityNodes.length);
      const node = connectivityNodes[idx];
      if (!node) return;
      node.classList.add('pulse');
      setTimeout(() => node.classList.remove('pulse'), 1600);
    }, 900);
  }

  if (waLink) {
    waLink.href = 'https://wa.me/6281234567890'; // TODO: ganti dengan nomor WA resmi
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      // show skeleton overlay while submitting
      if (skeleton) skeleton.setAttribute('aria-hidden', 'false');
      submitLead(form, feedback).finally(() => {
        if (skeleton) skeleton.setAttribute('aria-hidden', 'true');
      });
    });
  }

  // Modal open/close handlers
  if (openBtn && modal) {
    // ensure modal is inert while hidden
    try {
      if (modal && 'inert' in modal) modal.inert = true;
      else if (modal) modal.setAttribute('inert', '');
    } catch (e) {}

    openBtn.addEventListener('click', function () {
      if (modal && 'inert' in modal) modal.inert = false;
      else if (modal) modal.removeAttribute('inert');
      modal.setAttribute('aria-hidden', 'false');
      // focus first input
      const first = modal.querySelector('input[name="name"]');
      if (first) first.focus();
      document.body.style.overflow = 'hidden';
    });
  }

  if (modalClose && modal) {
    modalClose.addEventListener('click', function () {
      // remove focus from any element inside modal before hiding
      try {
        if (document.activeElement && modal.contains(document.activeElement)) document.activeElement.blur();
      } catch (e) {}
      if (openBtn) openBtn.focus();
      if (modal && 'inert' in modal) modal.inert = true; else if (modal) modal.setAttribute('inert', '');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  }

  if (modalOverlay && modal) {
    modalOverlay.addEventListener('click', function () {
      try {
        if (document.activeElement && modal.contains(document.activeElement)) document.activeElement.blur();
      } catch (e) {}
      if (openBtn) openBtn.focus();
      if (modal && 'inert' in modal) modal.inert = true; else if (modal) modal.setAttribute('inert', '');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  }

  // close modal on ESC
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && modal && modal.getAttribute('aria-hidden') === 'false') {
      try {
        if (document.activeElement && modal.contains(document.activeElement)) document.activeElement.blur();
      } catch (e) {}
      if (openBtn) openBtn.focus();
      if (modal && 'inert' in modal) modal.inert = true; else if (modal) modal.setAttribute('inert', '');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  });

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });

    reveals.forEach(function (node) {
      observer.observe(node);
    });
  } else {
    reveals.forEach(function (node) {
      node.classList.add('is-visible');
    });
  }
});

async function submitLead(form, feedback) {
  const formData = new FormData(form);
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const whatsapp = String(formData.get('whatsapp') || '').trim();

  if (!name || !email) {
    showFeedback(feedback, 'Nama dan email wajib diisi.', 'error');
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  const originalLabel = submitButton ? submitButton.textContent : '';

  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = 'Menyimpan...';
  }

  showFeedback(feedback, 'Menyimpan data...', 'pending');

  try {
    if (window.location.protocol === 'file:') {
      throw new Error('Halaman dibuka lewat file://, jadi PHP tidak bisa dieksekusi. Jalankan `cd OS-Networks-brand-package && php -S localhost:8000`, lalu buka `http://localhost:8000/index.html`.');
    }

    const response = await fetch(form.action, {
      method: 'POST',
      body: formData,
      headers: {
        'X-Requested-With': 'XMLHttpRequest'
      }
    });

    const contentType = response.headers.get('content-type') || '';
    let payload;
    if (contentType.includes('application/json')) {
      payload = await response.json();
    } else {
      const text = await response.text();
      // common case: PHP source returned because server isn't running PHP
      if (text.trim().startsWith('<?php') || /<\?php/.test(text)) {
        console.error('PHP source returned from endpoint:', text.slice(0, 300));
        throw new Error('Endpoint mengirim source PHP mentah. Pastikan Anda membuka proyek lewat server PHP, misalnya `cd OS-Networks-brand-package && php -S localhost:8000`, lalu buka `http://localhost:8000/index.html`. Static server seperti Live Server tidak akan mengeksekusi `save_lead.php`.');
      }
      try {
        payload = JSON.parse(text);
      } catch (e) {
        console.error('Non-JSON response:', text.slice(0, 300));
        throw new Error('Respons server tidak dapat diproses. Periksa endpoint backend.');
      }
    }

    if (!response.ok || !payload.ok) {
      throw new Error(payload.message || 'Gagal menyimpan data.');
    }

    form.reset();
    showFeedback(feedback, payload.message || 'Terima kasih. Kami akan mengabari Anda saat launch.', 'success');
  } catch (error) {
    showFeedback(feedback, error.message || 'Gagal menyimpan data.', 'error');
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = originalLabel || 'Get Info';
    }
  }
}

function showFeedback(node, message, state) {
  if (!node) return;
  node.textContent = message;
  if (state) {
    node.dataset.state = state;
  } else {
    delete node.dataset.state;
  }
}
