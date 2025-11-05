// === PRODUCT DATA ===
const products = [
  // HOODIES
  { id: "h1", name: "White Hoodie", price: 65, img: "whiteh.jpg", tag: "new", category: "hoodie" },
  { id: "h2", name: "Black Hoodie", price: 70, img: "blackh.jpg", tag: "popular", category: "hoodie" },
  { id: "h3", name: "Graphite Hoodie", price: 62, img: "greyh.jpg", tag: "old", category: "hoodie" },
  { id: "h4", name: "Gray Hoodie", price: 68, img: "greyho.jpg", tag: "new", category: "hoodie" },

  // SWEATSHIRTS
  { id: "s1", name: "Black Sweatshirt", price: 55, img: "blackt.jpg", tag: "new", category: "sweatshirt" },
  { id: "s2", name: "White Cream Sweatshirt", price: 58, img: "whitet.jpg", tag: "popular", category: "sweatshirt" },
  { id: "s3", name: "Gray Sweatshirt", price: 52, img: "greyt.jpg", tag: "old", category: "sweatshirt" },
  { id: "s4", name: "Brown Sweatshirt", price: 60, img: "brownt.jpg", tag: "new", category: "sweatshirt" },

  // T-SHIRTS
  { id: "t1", name: "White T-shirt", price: 30, img: "whites.jpg", tag: "new", category: "tshirt" },
  { id: "t2", name: "Black T-shirt", price: 35, img: "blasks.jpg", tag: "popular", category: "tshirt" },
  { id: "t3", name: "Brown T-shirt", price: 32, img: "browns.jpg", tag: "old", category: "tshirt" },
  { id: "t4", name: "Graphite T-shirt", price: 38, img: "greys.jpg", tag: "new", category: "tshirt" },
];

// === RENDER PRODUCTS ===
function renderProducts(filter = "all") {
  const container = document.getElementById("product-list");
  if (!container) return;
  container.innerHTML = "";

  const filtered = products.filter(p => filter === "all" || p.tag === filter);

  filtered.forEach(p => {
    const card = document.createElement("div");
    card.className = "col-md-4 col-lg-3";
card.innerHTML = `
  <div class="card product h-100">
    <img src="${p.img}" class="card-img-top" alt="${p.name}">
    <div class="card-body d-flex flex-column text-center">
      <h5 class="card-title">${p.name}</h5>
      <p class="card-text">$${p.price}</p>
      <p class="text-muted">${p.category.toUpperCase()} • ${p.tag.toUpperCase()}</p>

      <!-- Rating -->
      <div class="rating mt-2" data-id="${p.id}" title="Rate this product">
        <span class="star" data-value="1">★</span>
        <span class="star" data-value="2">★</span>
        <span class="star" data-value="3">★</span>
        <span class="star" data-value="4">★</span>
        <span class="star" data-value="5">★</span>
      </div>

      <button class="btn btn-dark mt-auto add-to-cart"
        data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-img="${p.img}">
        Add to Cart
      </button>
    </div>
  </div>
`;

    container.appendChild(card);
  });
}

// === INITIAL LOAD ===
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();

  // Filter buttons
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      renderProducts(filter);
    });
  });

  // Add to cart
  document.body.addEventListener("click", e => {
    if (e.target.classList.contains("add-to-cart")) {
      const { id, name, price, img } = e.target.dataset;
      addToCart({ id, name, price: parseFloat(price), img });
    }
  });

  updateCartCount();
  renderCartItems();
});

// === CART FUNCTIONS ===
function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(p => p.id === product.id);
  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });
  saveCart(cart);
  updateCartCount();
  
}


function removeFromCart(id) {
  const cart = getCart().filter(p => p.id !== id);
  saveCart(cart);
  renderCartItems();
  updateCartCount();
}

function updateCartCount() {
  const count = getCart().reduce((sum, p) => sum + p.qty, 0);
  const el = document.getElementById("cart-count");
  if (el) el.textContent = count;
}

function renderCartItems() {
  const container = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  if (!container || !totalEl) return;

  const cart = getCart();
  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = `<p class="text-center text-muted">Your cart is empty.</p>`;
    totalEl.textContent = "0";
    return;
  }

  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    const col = document.createElement("div");
    col.className = "col-md-4";
    col.innerHTML = `
      <div class="card h-100 text-center">
        <img src="${item.img}" class="card-img-top" alt="${item.name}">
        <div class="card-body">
          <h5>${item.name}</h5>
          <p>Price: $${item.price} × ${item.qty}</p>
          <button class="btn btn-outline-dark remove-item" data-id="${item.id}">Remove</button>
        </div>
      </div>
    `;
    container.appendChild(col);
  });

  totalEl.textContent = total.toFixed(2);
}

document.addEventListener("click", e => {
  if (e.target.classList.contains("remove-item")) {
    const id = e.target.getAttribute("data-id");
    removeFromCart(id);
  }
});

document.addEventListener("click", e => {
  if (e.target.id === "checkout-btn") {
    alert("Thank you for your purchase!");
    localStorage.removeItem("cart");
    renderCartItems();
    updateCartCount();
  }
});

// ===5 FEATURES ===

/// === ROBUST POPUP SUBSCRIBE ===
(function() {
  // ждём, пока DOM полностью загружен
  document.addEventListener("DOMContentLoaded", () => {
    console.log("Popup module init");

    const popup = document.getElementById("popup");
    const openBtn = document.getElementById("subscribe-btn");
    const closeBtn = document.getElementById("close-popup");
    const submitBtn = document.getElementById("popup-submit");
    const emailInput = document.getElementById("popup-email");
    const msg = document.getElementById("popup-msg");

    if (!popup) return console.warn("Popup element not found (#popup).");
    if (!openBtn) return console.warn("Open button not found (#subscribe-btn).");

    // open
    openBtn.addEventListener("click", (e) => {
      e.preventDefault();
      popup.style.display = "flex";
      // ensure popup is on top
      popup.style.zIndex = 9999;
      if (emailInput) emailInput.focus();
      if (msg) { msg.textContent = ""; msg.style.color = ""; }
      console.log("Popup opened");
    });

    // close via X
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        popup.style.display = "none";
      });
    }

    // close by clicking outside content
    popup.addEventListener("click", (e) => {
      if (e.target === popup) popup.style.display = "none";
    });

    // submit
    if (submitBtn) {
      submitBtn.addEventListener("click", (e) => {
        e.preventDefault(); 
        const email = emailInput ? emailInput.value.trim() : "";
        if (!email) {
          if (msg) { msg.textContent = "Введите email."; msg.style.color = "red"; }
          if (emailInput) emailInput.focus();
          return;
        }
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!re.test(email)) {
          if (msg) { msg.textContent = "Некорректный email."; msg.style.color = "red"; }
          if (emailInput) emailInput.focus();
          return;
        }
        if (msg) { msg.textContent = "Спасибо! Вы подписаны."; msg.style.color = "green"; }
        if (emailInput) emailInput.value = "";
        setTimeout(() => popup.style.display = "none", 1400);
      });
    }

    console.log("Popup module ready");
  });
})();


// 3. Change Theme / Background
const themeBtn = document.getElementById("theme-btn");
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const colors = ["#f5f3ef", "#082a08ff", "#111036ff", "#d5b88eff", "#450e12ff"];
    const random = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = random;
  });
}

// === DISPLAY CURRENT DATE & TIME ===
function updateDateTime() {
  const now = new Date();

  // Форматирование даты и времени (удобное для чтения)
  const options = {
    year: 'numeric',
    month: 'long',   // "октября"
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    };

  // Локализация (русская версия)
  const formatted = now.toLocaleString('en-US', options);

  // Найдём элемент и обновим текст
  const dt = document.getElementById("datetime");
  if (dt) {
    dt.textContent = `Now: ${formatted}`;
  }
}

// Обновлять каждую секунду
setInterval(updateDateTime, 1000);
updateDateTime();


/* 1) Sound on Add to Cart */
function playDing() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();

    // два осциллятора для объёмного звука
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const g = ctx.createGain();

    // разные частоты — создают красивое созвучие
    o1.type = 'sine';
    o1.frequency.setValueAtTime(880, ctx.currentTime); // A5
    o2.type = 'triangle';
    o2.frequency.setValueAtTime(1320, ctx.currentTime); // E6

    // делаем звук плавным — без резких щелчков
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5);

    // подключаем всё
    o1.connect(g);
    o2.connect(g);
    g.connect(ctx.destination);

    // запускаем
    o1.start();
    o2.start();
    o1.stop(ctx.currentTime + 0.5);
    o2.stop(ctx.currentTime + 0.5);
  } catch (e) {
    console.warn('Audio not supported', e);
  }
}


/* Modify addToCart to play sound — if you already have addToCart defined, just make sure it calls playDing() */
const originalAddToCart = addToCart; // save original reference if exists
function addToCartWithSound(product) {
  // call original logic
  if (typeof originalAddToCart === 'function') originalAddToCart(product);
  // play sound
  playDing();
}
// Replace event handler to call addToCartWithSound (we will ensure event delegation uses it)
window._useAddToCartFn = addToCartWithSound; // store global ref (used below)

/* 2) Rating: store ratings in localStorage per product */
const RATINGS_KEY = "voidshop_ratings";

function getRatings() {
  return JSON.parse(localStorage.getItem(RATINGS_KEY) || "{}");
}
function saveRatings(r) {
  localStorage.setItem(RATINGS_KEY, JSON.stringify(r));
}

/* render saved rating for a single rating element */
function applyRatingToElement(ratingEl) {
  const id = ratingEl.dataset.id;
  const ratings = getRatings();
  const value = ratings[id] || 0;
  ratingEl.querySelectorAll('.star').forEach(st => {
    const v = Number(st.dataset.value);
    st.classList.toggle('active', v <= value);
  });
}

/* initialize ratings on page load and after renderProducts */
function initRatings() {
  document.querySelectorAll('.rating').forEach(applyRatingToElement);
}

/* rating event handling (delegation) */
document.addEventListener('click', function(e) {
  if (e.target.classList && e.target.classList.contains('star')) {
    const star = e.target;
    const ratingEl = star.closest('.rating');
    if (!ratingEl) return;
    const id = ratingEl.dataset.id;
    const value = Number(star.dataset.value);
    const ratings = getRatings();
    ratings[id] = value;
    saveRatings(ratings);
    applyRatingToElement(ratingEl);
    // quick UX feedback
    star.classList.add('active');
  }
});

/* 3) Animate cards when rendered (stagger) */
/* We'll modify renderProducts to add 'card-appear' and then add 'show' with stagger.
   So we need a helper to run after renderProducts completes. */
function animateCards(containerSelector = '#product-list') {
  const items = document.querySelectorAll(`${containerSelector} .col-md-4, ${containerSelector} .col-lg-3`);
  items.forEach((el, i) => {
    el.classList.add('card-appear');
    // stagger timeout
    setTimeout(() => el.classList.add('show'), i * 70);
  });
}

/* 4) Read more toggle (About section) */
document.addEventListener('DOMContentLoaded', () => {
  const aboutToggle = document.getElementById('about-toggle');
  const aboutMore = document.getElementById('about-more');
  if (aboutToggle && aboutMore) {
    aboutToggle.addEventListener('click', () => {
      const hidden = aboutMore.classList.toggle('hidden');
      aboutToggle.textContent = hidden ? 'Read more' : 'Read less';
    });
  }

  // apply ratings initially (in case products already rendered)
  initRatings();
});

/* 5) Ensure dynamic render uses our animation & rating init & addToCartWithSound */

/* 
  If your code calls renderProducts() (it does), we will wrap the original renderProducts call
  or add a small hook: after renderProducts runs we call animateCards() and initRatings().
  We'll monkey-patch renderProducts to call original + extras.
*/
if (typeof renderProducts === 'function') {
  const _origRender = renderProducts;
  renderProducts = function(filter = 'all') {
    _origRender(filter);
    // small timeout to ensure DOM nodes inserted
    setTimeout(() => {
      animateCards('#product-list');
      initRatings();

      // re-attach add-to-cart delegation to use sound wrapper:
      // if page uses body click delegation (like in your code),
      // we intercept clicks and route to addToCartWithSound
      // we will add an additional delegated listener once
      if (!window._addedAddToCartWithSoundListener) {
        window._addedAddToCartWithSoundListener = true;
        document.body.addEventListener('click', function(e) {
          if (e.target.classList && e.target.classList.contains('add-to-cart')) {
            const { id, name, price, img } = e.target.dataset;
            // use the sound wrapper
            addToCartWithSound({ id, name, price: parseFloat(price), img });
          }
        });
      }

    }, 50);
  };
}
