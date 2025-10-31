// script.js
// Form handling, local storage save, simple validations, scroll reveal & micro-parallax on blobs.

// ---------- Utilities ----------
function $(sel) { return document.querySelector(sel); }
function $all(sel) { return Array.from(document.querySelectorAll(sel)); }
const statusEl = $('#status');
const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ---------- Simple email validation ----------
function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ---------- Simulate subscription (replace with real API) ----------
async function subscribe(payload) {
  // simulate latency
  return new Promise((resolve) => {
    setTimeout(() => resolve({ ok: true, id: Date.now() }), 800);
  });
}

// ---------- Form submit ----------
const form = $('#subscribeForm');
if (form) {
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const name = (document.getElementById('name').value || '').trim();
    const email = (document.getElementById('email').value || '').trim();
    const submitBtn = $('#submitBtn');

    if (!name || !email) {
      statusEl.style.color = '#b91c1c';
      statusEl.textContent = 'يرجى ملء الاسم والبريد الإلكتروني.';
      return;
    }
    if (!validEmail(email)) {
      statusEl.style.color = '#b91c1c';
      statusEl.textContent = 'الرجاء إدخال بريد إلكتروني صالح.';
      return;
    }

    // disable UI
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';
    statusEl.style.color = '#047857';
    statusEl.textContent = 'جارٍ تجهيز اشتراكك...';

    try {
      const payload = { name, email, source: 'landing_insight', ts: new Date().toISOString() };
      const res = await subscribe(payload);

      if (res && res.ok) {
        // store locally for dev
        try {
          const arr = JSON.parse(localStorage.getItem('insight_subs') || '[]');
          arr.push({ id: res.id, name, email, time: payload.ts });
          localStorage.setItem('insight_subs', JSON.stringify(arr));
        } catch (err) {
          // ignore storage errors
        }

        statusEl.style.color = '#047857';
        statusEl.textContent = 'تم الاشتراك. شكراً — سيتم تحويلك إلى الصفحة التالية...';

        setTimeout(() => {
          // redirect to thank you page (placeholder)
          window.location.href = 'thankyou.html';
        }, 1100);
      } else {
        throw new Error('subscription_failed');
      }
    } catch (err) {
      console.error(err);
      statusEl.style.color = '#b91c1c';
      statusEl.textContent = 'حدث خطأ أثناء الاشتراك. حاول لاحقًا.';
      submitBtn.disabled = false;
      submitBtn.style.opacity = '1';
    }
  });
}

// ---------- Scroll reveal ----------
const revealEls = $all('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(ent => {
    if (ent.isIntersecting) {
      ent.target.classList.add('show');
      io.unobserve(ent.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => io.observe(el));

// ---------- Subtle parallax for blobs (based on scroll) ----------
const blobA = document.querySelector('.blob-a');
const blobB = document.querySelector('.blob-b');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const s = window.scrollY || window.pageYOffset;
  const delta = s - lastScroll;
  lastScroll = s;
  if (blobA) blobA.style.transform = `translateY(${Math.round(s * -0.03)}px) rotate(8deg)`;
  if (blobB) blobB.style.transform = `translateY(${Math.round(s * 0.02)}px) rotate(-12deg)`;
});
