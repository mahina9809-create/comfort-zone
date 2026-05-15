// ===== PRODUCTS DATA =====
const allProducts = [
  { name: 'White Down Pillow',     price: '$29.99', desc: 'Bedroom Pillows',    img: 'https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=500&q=80', cat: 'bedroom' },
  { name: 'Beige Linen Pillow',    price: '$34.99', desc: 'Sofa Cushions',      img: 'pillow.webp', cat: 'sofa'    },
  { name: 'Grey Texture Pillow',   price: '$26.99', desc: 'Luxury Collection',  img: 'https://images.unsplash.com/photo-1591370874773-6702e8f12fd8?w=500&q=80', cat: 'luxury'  },
  { name: 'Blush Velvet Pillow',   price: '$38.99', desc: 'Luxury Collection',  img: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=500&q=80', cat: 'luxury'  },
  { name: 'Sage Green Cushion',    price: '$25.99', desc: 'Sofa Cushions',      img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=500&q=80', cat: 'sofa'    },
  { name: 'Boho Macrame Cushion',  price: '$23.99', desc: 'Bedroom Pillows',    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80', cat: 'bedroom' },
  { name: 'Striped Cushion',       price: '$22.99', desc: 'Sofa Cushions',      img: 'https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=500&q=80', cat: 'sofa'    },
  { name: 'Kids Star Pillow',      price: '$19.99', desc: 'Kids Collection',    img: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=500&q=80', cat: 'kids'    },
  { name: 'Cloud Kids Pillow',     price: '$18.99', desc: 'Kids Collection',    img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&q=80', cat: 'kids'    },
];

let currentFilter = 'all';
let cartCount = 0;

// ===== RENDER PRODUCTS =====
function renderProducts(filter) {
  const grid = document.getElementById('collection-grid');
  const filtered = filter === 'all' ? allProducts : allProducts.filter(p => p.cat === filter);
  grid.innerHTML = filtered.map(p => `
    <div class="product-card" onclick="addToCart('${p.name}')">
      <img src="${p.img}" alt="${p.name}">
      <div class="product-info">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
          <span class="product-price">${p.price}</span>
          <span style="font-size:11px;color:var(--gold)">★★★★★</span>
        </div>
      </div>
    </div>`).join('');
}

// ===== FILTER PRODUCTS =====
function filterProducts(btn, cat) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentFilter = cat;
  renderProducts(cat);
}

function loadMore() { showToast('All products loaded!'); }

// ===== NAVIGATION =====
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const navEl = document.getElementById('nav-' + page);
  if (navEl) navEl.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (page === 'collection') renderProducts('all');
}

// ===== MOBILE MENU =====
function toggleMenu() {
  const m = document.getElementById('mobileMenu');
  m.classList.toggle('open');
}

// ===== CART =====
function addToCart(name) {
  cartCount++;
  document.querySelector('.cart-count').textContent = cartCount;
  showToast(name + ' added to cart! 🛍️');
}

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ===== NEWSLETTER =====
function subscribeNewsletter() {
  const email = document.getElementById('newsletter-email');
  if (email.value && email.value.includes('@')) {
    showToast('Subscribed! Thank you 🎉');
    email.value = '';
  } else {
    showToast('Please enter a valid email');
  }
}

// ===== CONTACT FORM =====
function sendMessage() {
  const n = document.getElementById('contact-name').value;
  const e = document.getElementById('contact-email').value;
  const m = document.getElementById('contact-message').value;
  if (n && e && m) {
    showToast("Message sent! We'll reply soon ✉️");
    document.getElementById('contact-name').value = '';
    document.getElementById('contact-email').value = '';
    document.getElementById('contact-message').value = '';
  } else {
    showToast('Please fill all fields');
  }
}

// ===== FAQ TOGGLE =====
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!wasOpen) item.classList.add('open');
}

// ===== SCROLL TOP BUTTON =====
window.addEventListener('scroll', () => {
  const st = document.getElementById('scrollTop');
  st.classList.toggle('visible', window.scrollY > 300);
});

// ===== INIT =====
renderProducts('all');
