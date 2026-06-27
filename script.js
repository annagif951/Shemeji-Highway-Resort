// ===== HAMBURGER MENU TOGGLE =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      e.preventDefault();
      const headerOffset = document.querySelector('.header').offsetHeight + 20;
      const targetPos = targetEl.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  });
});

// ===== GALLERY CLICK =====
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', function() {
    const label = this.getAttribute('data-label') || 'Photo';
    showToast(`📸 ${label} — opening gallery...`);
  });
});

// ===== TOAST SYSTEM =====
function showToast(msg) {
  const existing = document.querySelector('.toast-msg');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast-msg';
  toast.textContent = msg;
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '30px',
    left: '50%',
    transform: 'translateX(-50%) translateY(20px)',
    background: '#0f1a1c',
    color: '#f5ede4',
    padding: '12px 28px',
    borderRadius: '60px',
    fontFamily: "'Inter', sans-serif",
    fontWeight: '500',
    boxShadow: '0 12px 40px rgba(0,0,0,0.3)',
    zIndex: '9999',
    opacity: '0',
    transition: 'all 0.35s ease',
    border: '1px solid #f5b342',
    maxWidth: '90%',
    textAlign: 'center',
    pointerEvents: 'none'
  });
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

// ===== DYNAMIC YEAR =====
document.getElementById('year').textContent = new Date().getFullYear();

console.log('Shemeji Highway Resort — website loaded.');