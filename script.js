/* ============================================
   DCN AUTOPARTES — SHARED JAVASCRIPT
   ============================================ */

// Loading Screen
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 1200);
});

// Nav scroll effect
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
  const backTop = document.getElementById('backTop');
  if (backTop) backTop.classList.toggle('visible', window.scrollY > 600);
}, { passive: true });

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a:not(.nav-dropdown-trigger)').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
}

// Cursor glow
const glow = document.getElementById('cursorGlow');
if (glow) {
  let glowVisible = false;
  document.addEventListener('mousemove', (e) => {
    if (!glowVisible) { glow.style.opacity = '1'; glowVisible = true; }
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
  document.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
    glowVisible = false;
  });
}

// Scroll reveal (Intersection Observer)
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Counter animation
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counter = entry.target;
      const target = parseInt(counter.dataset.target);
      const duration = 2000;
      const start = performance.now();
      const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(easeOutQuart(progress) * target);
        counter.textContent = current.toLocaleString('es-CO');
        if (progress < 1) requestAnimationFrame(update);
        else counter.textContent = target.toLocaleString('es-CO');
      }

      requestAnimationFrame(update);
      counterObserver.unobserve(counter);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

// Back to top
const backTopBtn = document.getElementById('backTop');
if (backTopBtn) {
  backTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Form handling
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const originalText = btn.textContent;
  btn.textContent = '✓ Enviado';
  btn.style.background = '#25D366';
  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = '';
    e.target.reset();
  }, 2500);
}

// ============================================
//   VEHICLE / PART FINDER
// ============================================

const finderModels = {
  'Volkswagen': ['Golf', 'Jetta', 'Passat', 'Tiguan', 'Amarok', 'T-Cross', 'Polo', 'Vento'],
  'Audi': ['A1', 'A3', 'A4', 'A5', 'Q3', 'Q5', 'Q7', 'TT'],
  'BMW': ['Serie 1', 'Serie 2', 'Serie 3', 'Serie 5', 'X1', 'X3', 'X5', 'Z4'],
  'Mercedes-Benz': ['Clase A', 'Clase C', 'Clase E', 'Clase S', 'GLA', 'GLC', 'GLE'],
  'Volvo': ['S60', 'S90', 'V40', 'V60', 'XC40', 'XC60', 'XC90'],
  'SEAT': ['Ibiza', 'León', 'Ateca', 'Arona', 'Tarraco'],
  'Mini': ['Cooper', 'Countryman', 'Clubman'],
  'Porsche': ['Cayenne', 'Macan', 'Panamera', '911'],
  'Skoda': ['Octavia', 'Superb', 'Kodiaq', 'Karoq'],
  'Jaguar': ['F-Pace', 'E-Pace', 'XE', 'XF'],
  'Land Rover': ['Discovery', 'Evoque', 'Sport', 'Velar']
};

// Populate models when brand changes
const finderBrand = document.getElementById('finderBrand');
const finderModel = document.getElementById('finderModel');
const finderYear = document.getElementById('finderYear');

if (finderBrand && finderModel) {
  finderBrand.addEventListener('change', () => {
    const brand = finderBrand.value;
    finderModel.innerHTML = '<option value="">Modelo</option>';
    finderModel.disabled = !brand;

    if (brand && finderModels[brand]) {
      finderModels[brand].forEach(model => {
        const opt = document.createElement('option');
        opt.value = model;
        opt.textContent = model;
        finderModel.appendChild(opt);
      });
    }

    // Reset result when brand changes
    const result = document.getElementById('finderResult');
    if (result) result.innerHTML = '';
  });
}

// Populate year dropdown (2010–2026)
if (finderYear) {
  for (let y = 2026; y >= 2010; y--) {
    const opt = document.createElement('option');
    opt.value = y;
    opt.textContent = y;
    finderYear.appendChild(opt);
  }
}

function searchParts() {
  const brand = document.getElementById('finderBrand')?.value;
  const model = document.getElementById('finderModel')?.value;
  const year = document.getElementById('finderYear')?.value;
  const result = document.getElementById('finderResult');

  if (!result) return;

  result.classList.add('active');

  if (!brand || !model || !year) {
    result.innerHTML = '<p style="color:#ff6b6b;">⚠️ Por favor selecciona marca, modelo y año.</p>';
    return;
  }

  const waMsg = encodeURIComponent(`Hola, busco repuestos para ${brand} ${model} ${year}`);
  const waLink = `https://api.whatsapp.com/send?phone=573183382381&text=${waMsg}`;

  result.innerHTML = `
    <p style="margin-bottom:8px">✅ Tenemos repuestos disponibles para <strong style="color:var(--white)">${brand} ${model} ${year}</strong>.</p>
    <p>Contáctanos para una cotización personalizada.</p>
    <a href="${waLink}" target="_blank" rel="noopener" class="btn-whatsapp-finder">
      💬 Cotizar por WhatsApp
    </a>
  `;
}
