/* =============================================
   JUGAAD RACING — JAVASCRIPT
   ============================================= */

'use strict';

// ---- CUSTOM CURSOR ----
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
});

(function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.transform = `translate(${followerX}px, ${followerY}px) translate(-50%, -50%)`;
  requestAnimationFrame(animateFollower);
})();

document.querySelectorAll('a, button, .vehicle-card, .lb-filter').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform += ' scale(2)';
    follower.style.opacity = '0.2';
    follower.style.transform += ' scale(1.8)';
  });
  el.addEventListener('mouseleave', () => {
    follower.style.opacity = '0.5';
  });
});

// ---- NAV SCROLL EFFECT ----
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ---- HAMBURGER / MOBILE MENU ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

hamburger.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  document.body.style.overflow = menuOpen ? 'hidden' : '';

  const spans = hamburger.querySelectorAll('span');
  if (menuOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

document.querySelectorAll('.mm-link').forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ---- HERO PARTICLES ----
const particlesContainer = document.getElementById('particles');
const particleColors = ['#f5c518', '#ff6b00', '#ff2200', '#29c3ff', '#39ff14'];

function createParticle() {
  const p = document.createElement('div');
  p.classList.add('particle');
  const size = Math.random() * 6 + 2;
  p.style.cssText = `
    width: ${size}px;
    height: ${size}px;
    left: ${Math.random() * 100}%;
    background: ${particleColors[Math.floor(Math.random() * particleColors.length)]};
    animation-duration: ${Math.random() * 4 + 3}s;
    animation-delay: ${Math.random() * 5}s;
    box-shadow: 0 0 ${size * 3}px currentColor;
  `;
  particlesContainer.appendChild(p);

  setTimeout(() => p.remove(), (parseFloat(p.style.animationDuration) + parseFloat(p.style.animationDelay)) * 1000);
}

setInterval(createParticle, 300);
for (let i = 0; i < 20; i++) createParticle();

// ---- REVEAL ON SCROLL ----
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ---- STAT BARS ANIMATION ----
const statFills = document.querySelectorAll('.stat-fill');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Width is already set inline; CSS transition handles the animation
      // We trigger by briefly setting to 0 then restoring
      const el = entry.target;
      const targetWidth = el.style.width;
      el.style.width = '0%';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.style.width = targetWidth;
        });
      });
      barObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statFills.forEach(el => {
  const original = el.style.width;
  el.dataset.target = original;
  el.style.width = '0%';
  barObserver.observe(el);
});

// ---- LEADERBOARD FILTERS ----
const lbFilters = document.querySelectorAll('.lb-filter');
lbFilters.forEach(btn => {
  btn.addEventListener('click', () => {
    lbFilters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// ---- VEHICLE CARD HOVER GLOW ----
const vehicleCards = document.querySelectorAll('.vehicle-card');
vehicleCards.forEach(card => {
  const color = card.dataset.color || '#f5c518';
  card.addEventListener('mouseenter', () => {
    card.style.boxShadow = `0 30px 80px rgba(0,0,0,0.6), 0 0 40px ${color}22`;
    card.style.borderColor = `${color}44`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.boxShadow = '';
    card.style.borderColor = '';
  });
});

// ---- TICKER PAUSE ON HOVER ----
const ticker = document.querySelector('.ticker');
if (ticker) {
  ticker.addEventListener('mouseenter', () => {
    ticker.style.animationPlayState = 'paused';
  });
  ticker.addEventListener('mouseleave', () => {
    ticker.style.animationPlayState = 'running';
  });
}

// ---- SELECT RIDE BUTTON ----
document.querySelectorAll('.select-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const card = this.closest('.vehicle-card');
    const name = card.querySelector('.vehicle-name').textContent;

    // Visual feedback
    const original = this.textContent;
    this.textContent = '✓ SELECTED!';
    this.style.background = '#39ff14';

    // Remove selected state from others
    document.querySelectorAll('.select-btn').forEach(b => {
      if (b !== btn) {
        b.textContent = 'SELECT RIDE';
        b.style.background = '';
      }
    });

    setTimeout(() => {
      this.textContent = '✓ ' + name.toUpperCase();
    }, 500);
  });
});

// ---- DOWNLOAD BUTTONS ----
document.querySelectorAll('.dl-store-btn, .nav-cta, .btn-primary').forEach(btn => {
  btn.addEventListener('click', (e) => {
    // Create ripple
    const ripple = document.createElement('div');
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: rgba(255,255,255,0.2);
      transform: translate(-50%, -50%) scale(0);
      left: ${e.clientX - rect.left}px;
      top: ${e.clientY - rect.top}px;
      animation: rippleAnim 0.6s ease-out forwards;
      pointer-events: none;
    `;

    if (!document.getElementById('rippleStyle')) {
      const style = document.createElement('style');
      style.id = 'rippleStyle';
      style.textContent = `@keyframes rippleAnim {
        to { transform: translate(-50%, -50%) scale(4); opacity: 0; }
      }`;
      document.head.appendChild(style);
    }

    const prevPos = btn.style.position;
    if (!prevPos || prevPos === 'static') {
      btn.style.position = 'relative';
    }
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// ---- HONK BUTTON INTERACTION (Gameplay HUD) ----
const honkBtn = document.querySelector('.honk-btn');
const honkFill = document.querySelector('.honk-fill');
if (honkBtn && honkFill) {
  honkBtn.addEventListener('click', () => {
    honkFill.style.width = '100%';
    honkBtn.textContent = '📢 HONK!';
    honkBtn.style.transform = 'scale(1.2)';

    // Add a flash to the screen
    const flash = document.createElement('div');
    flash.style.cssText = `
      position: absolute; inset: 0;
      background: rgba(245,197,24,0.15);
      pointer-events: none;
      border-radius: 20px;
      animation: flashOut 0.3s ease-out forwards;
    `;
    if (!document.getElementById('flashStyle')) {
      const s = document.createElement('style');
      s.id = 'flashStyle';
      s.textContent = `@keyframes flashOut { to { opacity: 0; } }`;
      document.head.appendChild(s);
    }
    honkBtn.closest('.gameplay-screen').appendChild(flash);
    setTimeout(() => flash.remove(), 300);

    setTimeout(() => {
      honkBtn.style.transform = '';
      honkFill.style.width = '65%';
    }, 600);
  });
}

// ---- SCROLL PROGRESS BAR ----
const progressBar = document.createElement('div');
progressBar.style.cssText = `
  position: fixed;
  top: 0; left: 0;
  height: 3px;
  background: linear-gradient(90deg, #ff6b00, #f5c518);
  z-index: 99999;
  width: 0%;
  transition: width 0.1s linear;
  pointer-events: none;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  progressBar.style.width = progress + '%';
});

// ---- PARALLAX HERO ----
const heroContent = document.querySelector('.hero-content');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY < window.innerHeight && heroContent) {
    heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
    heroContent.style.opacity = 1 - scrollY / (window.innerHeight * 0.8);
  }
});

// ---- HERO TITLE LETTER ANIMATION ----
document.querySelectorAll('.title-jugaad, .title-racing').forEach(title => {
  const text = title.textContent;
  title.innerHTML = text.split('').map((char, i) =>
    `<span style="display:inline-block; animation: letterDrop 0.6s ${i * 0.05}s cubic-bezier(.175,.885,.32,1.275) both;">${char === ' ' ? '&nbsp;' : char}</span>`
  ).join('');
});

if (!document.getElementById('letterStyle')) {
  const s = document.createElement('style');
  s.id = 'letterStyle';
  s.textContent = `
    @keyframes letterDrop {
      0% { transform: translateY(-60px) rotate(-10deg); opacity: 0; }
      100% { transform: translateY(0) rotate(0deg); opacity: 1; }
    }
  `;
  document.head.appendChild(s);
}

// ---- COUNTER ANIMATION FOR STATS ----
function animateCounter(el, target, duration = 2000) {
  const isFloat = target.toString().includes('.');
  let start = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = isFloat ? (eased * parseFloat(target)).toFixed(1) : Math.floor(eased * parseInt(target.replace(/\D/g, '')));
    el.textContent = current;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const text = el.textContent;
      if (text.includes('+') || text.includes('M') || text === 'FREE') return;
      animateCounter(el, text);
      statObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.dl-stat strong').forEach(el => statObserver.observe(el));

// ---- TILT EFFECT ON VEHICLE CARDS ----
vehicleCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-8px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`;
    card.style.perspective = '1000px';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ---- FOOTER YEAR ----
const footerYear = document.querySelector('.footer-bottom span');
if (footerYear) {
  const year = new Date().getFullYear();
  footerYear.textContent = footerYear.textContent.replace('2025', year);
}

console.log('%c🏎️ JUGAAD RACING', 'font-size: 32px; font-weight: bold; color: #f5c518;');
console.log('%cNo Rules. Only Jugaad. 🔥', 'font-size: 16px; color: #ff6b00;');