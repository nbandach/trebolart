/* ===== TrebolArt — Main App ===== */

/* Anti-scraper: number assembled at runtime from parts */
const _p = ['3','7','6','6','9','7','8','9','9'];
function _wn() { return _p.join(''); }

/* Anti-scraper: email assembled at runtime */
const _e = ['info','@','trebolart','.com'];
function _em() { return _e.join(''); }

const i18n = {
  ca: {
    nav_gallery: 'Galeria',
    nav_about: 'Sobre',
    nav_how: 'Com comprar',
    nav_contact: 'Contacte',
    hero_tagline: 'Art amb ànima. Natura d\'Andorra.',
    hero_sub: 'Cada quadre conté un trèbol de quatre fulles autèntic',
    section_gallery: 'Galeria',
    section_about: 'Sobre TrebolArt',
    section_how: 'Com comprar',
    section_contact: 'Contacte',
    technique_acrylic: 'Acrílic',
    technique_oil: 'Oli',
    btn_buy: 'Contacta per comprar',
    sold_label: 'Venut',
    btn_sold: 'Venut',
    about_p1: 'TrebolArt neix a les muntanyes d\'Andorra, on la natura inspira cada pinzellada. Cada quadre captura la bellesa dels Pirineus andorrans amb tècniques d\'acrílic i oli sobre tela.',
    about_p2: 'El que fa cada obra realment única és un autèntic trèbol de quatre fulles premsat i integrat dins la tela. Símbol de bona sort i connexió amb la natura, el trèbol transforma cada quadre en una peça col·leccionable irrepetible.',
    about_p3: 'Cada trèbol és trobat a mà als prats d\'Andorra, seleccionat amb cura i premsat durant setmanes abans de ser incorporat a l\'obra. Art, sort i natura units en cada peça.',
    step1_title: 'Contacta\'ns',
    step1_desc: 'Escriu-nos per WhatsApp o email per reservar el teu quadre.',
    step2_title: 'Paga amb Bizum',
    step2_desc: 'Realitza el pagament de forma segura i instantània amb Bizum.',
    step3_title: 'Rep a Andorra',
    step3_desc: 'T\'enviem el quadre dins d\'Andorra amb servei de missatgeria.',
    bizum_note: 'Pagament exclusiu amb',
    contact_text: 'Tens alguna pregunta? Escriu-nos!',
    contact_wa: 'Escriu-nos per WhatsApp',
    delivery_note: '📍 Lliurament exclusiu dins d\'Andorra. Enviament per servei de missatgeria amb CityXerpa.',
    wa_msg: "Hola! M'interessa el quadre '[TITLE]' (€[PRICE]). Podeu informar-me?",
    wa_general: "Hola! M'interessa l'art de TrebolArt. Podeu informar-me?"
  },
  en: {
    nav_gallery: 'Gallery',
    nav_about: 'About',
    nav_how: 'How to buy',
    nav_contact: 'Contact',
    hero_tagline: 'Art with soul. Nature from Andorra.',
    hero_sub: 'Every painting contains a real pressed 4-leaf clover',
    section_gallery: 'Gallery',
    section_about: 'About TrebolArt',
    section_how: 'How to buy',
    section_contact: 'Contact',
    technique_acrylic: 'Acrylic',
    technique_oil: 'Oil',
    btn_buy: 'Contact to buy',
    sold_label: 'Sold',
    btn_sold: 'Sold',
    about_p1: 'TrebolArt is born in the mountains of Andorra, where nature inspires every brushstroke. Each painting captures the beauty of the Andorran Pyrenees using acrylic and oil techniques on canvas.',
    about_p2: 'What makes each piece truly unique is a real 4-leaf clover pressed and embedded into the canvas. A symbol of good luck and connection to nature, the clover transforms each painting into a one-of-a-kind collectible.',
    about_p3: 'Each clover is hand-found in the meadows of Andorra, carefully selected and pressed for weeks before being integrated into the artwork. Art, luck, and nature united in every piece.',
    step1_title: 'Contact us',
    step1_desc: 'Write to us via WhatsApp or email to reserve your painting.',
    step2_title: 'Pay with Bizum',
    step2_desc: 'Make a secure and instant payment with Bizum.',
    step3_title: 'Receive in Andorra',
    step3_desc: 'We deliver your painting within Andorra via courier service.',
    bizum_note: 'Payment exclusively via',
    contact_text: 'Have a question? Write to us!',
    contact_wa: 'Write us on WhatsApp',
    delivery_note: '📍 Delivery within Andorra only. Shipped via CityXerpa courier service.',
    wa_msg: "Hello! I'm interested in the painting '[TITLE]' (€[PRICE]). Can you give me more info?",
    wa_general: "Hello! I'm interested in TrebolArt artwork. Can you give me more info?"
  },
  es: {
    nav_gallery: 'Galería',
    nav_about: 'Sobre',
    nav_how: 'Cómo comprar',
    nav_contact: 'Contacto',
    hero_tagline: 'Arte con alma. Naturaleza de Andorra.',
    hero_sub: 'Cada cuadro contiene un auténtico trébol de cuatro hojas',
    section_gallery: 'Galería',
    section_about: 'Sobre TrebolArt',
    section_how: 'Cómo comprar',
    section_contact: 'Contacto',
    technique_acrylic: 'Acrílico',
    technique_oil: 'Óleo',
    btn_buy: 'Contactar para comprar',
    sold_label: 'Vendido',
    btn_sold: 'Vendido',
    about_p1: 'TrebolArt nace en las montañas de Andorra, donde la naturaleza inspira cada pincelada. Cada cuadro captura la belleza de los Pirineos andorranos con técnicas de acrílico y óleo sobre lienzo.',
    about_p2: 'Lo que hace cada obra realmente única es un auténtico trébol de cuatro hojas prensado e integrado en el lienzo. Símbolo de buena suerte y conexión con la naturaleza, el trébol transforma cada cuadro en una pieza coleccionable irrepetible.',
    about_p3: 'Cada trébol se encuentra a mano en los prados de Andorra, seleccionado con cuidado y prensado durante semanas antes de ser incorporado a la obra. Arte, suerte y naturaleza unidos en cada pieza.',
    step1_title: 'Contáctanos',
    step1_desc: 'Escríbenos por WhatsApp o email para reservar tu cuadro.',
    step2_title: 'Paga con Bizum',
    step2_desc: 'Realiza el pago de forma segura e instantánea con Bizum.',
    step3_title: 'Recibe en Andorra',
    step3_desc: 'Te enviamos el cuadro dentro de Andorra con servicio de mensajería.',
    bizum_note: 'Pago exclusivo con',
    contact_text: '¿Tienes alguna pregunta? ¡Escríbenos!',
    contact_wa: 'Escríbenos por WhatsApp',
    delivery_note: '📍 Entrega exclusiva dentro de Andorra. Envío por servicio de mensajería amb CityXerpa.',
    wa_msg: "¡Hola! Me interesa el cuadro '[TITLE]' (€[PRICE]). ¿Podéis informarme?",
    wa_general: "¡Hola! Me interesa el arte de TrebolArt. ¿Podéis informarme?"
  }
};

let currentLang = localStorage.getItem('trebolart_lang') || 'ca';
let paintings = [];

/* --- Init --- */
document.addEventListener('DOMContentLoaded', async () => {
  await loadPaintings();
  protectEmail();
  setLang(currentLang);
  initLightbox();
});

/* --- Protect email: inject at runtime so it's never in static HTML --- */
function protectEmail() {
  const addr = _em();
  document.querySelectorAll('.js-email').forEach(el => {
    el.href = 'mai' + 'lto:' + addr;
    el.textContent = addr;
  });
}

/* --- Load paintings --- */
async function loadPaintings() {
  try {
    const res = await fetch('paintings.json');
    const data = await res.json();
    paintings = data.paintings;
  } catch (e) {
    console.error('Error loading paintings:', e);
    paintings = [];
  }
}

/* --- Language --- */
function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('trebolart_lang', lang);
  const t = i18n[lang];

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key]) el.textContent = t[key];
  });

  renderGallery();
  updateWhatsAppLinks();
}

/* --- Gallery --- */
function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  const t = i18n[currentLang];
  const num = _wn();

  grid.innerHTML = paintings.map(p => {
    const title = p['title_' + currentLang] || p.title_ca;
    const tech = p.technique === 'oil' ? t.technique_oil : t.technique_acrylic;
    const waMsg = t.wa_msg.replace('[TITLE]', title).replace('[PRICE]', p.price_eur);
    const waUrl = 'https://wa.me/' + num + '?text=' + encodeURIComponent(waMsg);

    return `
      <article class="painting-card">
        <img src="${p.image}" alt="${title}" loading="lazy" class="card-img" data-full="${p.image}">
        <div class="card-body">
          ${p.sold ? `<span class="card-sold">${t.sold_label}</span>` : ''}
          <h3 class="card-title">${title}</h3>
          <p class="card-meta">${tech} · ${p.width_cm} × ${p.height_cm} cm</p>
          <p class="card-price">${p.price_eur} &euro;</p>
          ${p.sold
            ? `<span class="btn-buy sold-out">${t.btn_sold}</span>`
            : `<a href="${waUrl}" target="_blank" rel="noopener" class="btn-buy">${t.btn_buy}</a>`
          }
        </div>
      </article>`;
  }).join('');
}

/* --- WhatsApp --- */
function updateWhatsAppLinks() {
  const t = i18n[currentLang];
  const msg = encodeURIComponent(t.wa_general);
  const url = 'https://wa.me/' + _wn() + '?text=' + msg;

  document.querySelectorAll('.wa-link').forEach(el => {
    el.href = url;
  });
}

/* --- Lightbox --- */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');

  document.addEventListener('click', e => {
    if (e.target.classList.contains('card-img')) {
      lbImg.src = e.target.dataset.full;
      lbImg.alt = e.target.alt;
      lightbox.classList.add('open');
    }
  });

  lightbox.addEventListener('click', () => {
    lightbox.classList.remove('open');
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') lightbox.classList.remove('open');
  });
}
