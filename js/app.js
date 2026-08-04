/* ==========================================================================
   FASHIONAURA - CORE APPLICATION JAVASCRIPT
   State Management, Product Catalog, Cart, Wishlist, Modals & UI Controls
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. PRODUCT CATALOG DATABASE (24 REALISTIC PREMIUM ITEMS)
// --------------------------------------------------------------------------
const PRODUCTS_DATA = [
  {
    id: 1,
    name: "Luxury Silk Evening Blazer",
    category: "women",
    price: 149.99,
    oldPrice: 199.99,
    rating: 4.9,
    reviews: 128,
    badge: "hot",
    tag: "Winter Collection",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80",
    description: "Handcrafted Italian silk blend blazer featuring structured shoulders and a refined slim tailored silhouette.",
    colors: ["#1A1E29", "#EBF4FF", "#FF7A59"],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 2,
    name: "Urban Minimalist Trench Coat",
    category: "women",
    price: 189.50,
    oldPrice: 220.00,
    rating: 4.8,
    reviews: 94,
    badge: "new",
    tag: "Trending",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    description: "Water-resistant cotton gabardine trench coat with removable belt, storm flap, and horn buttons.",
    colors: ["#FDFBF7", "#1A1E29", "#FFC857"],
    sizes: ["S", "M", "L"]
  },
  {
    id: 3,
    name: "Executive Wool Tailored Suit",
    category: "men",
    price: 299.00,
    oldPrice: 350.00,
    rating: 5.0,
    reviews: 67,
    badge: "hot",
    tag: "Formal Wear",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    description: "Super 120s Australian merino wool 2-piece suit featuring satin lining and notched lapel.",
    colors: ["#1A1E29", "#5A6578", "#5B8DEF"],
    sizes: ["38R", "40R", "42R", "44R"]
  },
  {
    id: 4,
    name: "Casual Vintage Denim Jacket",
    category: "men",
    price: 89.99,
    oldPrice: 119.99,
    rating: 4.7,
    reviews: 215,
    badge: "sale",
    tag: "Outerwear",
    image: "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?auto=format&fit=crop&w=800&q=80",
    description: "100% organic heavy denim trucker jacket washed for a authentic distressed vintage look.",
    colors: ["#5B8DEF", "#1A1E29"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 5,
    name: "Pastel Knit Cashmere Sweater",
    category: "women",
    price: 112.00,
    oldPrice: 145.00,
    rating: 4.9,
    reviews: 86,
    badge: "new",
    tag: "Winter",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
    description: "Ultra-soft Mongolian cashmere knit with ribbed cuffs and relaxed drop shoulder design.",
    colors: ["#F3F0FF", "#FFF9F2", "#FF5E97"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: 6,
    name: "Classic Leather Crossbody Bag",
    category: "accessories",
    price: 125.00,
    oldPrice: 160.00,
    rating: 4.8,
    reviews: 142,
    badge: "hot",
    tag: "Accessories",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    description: "Full-grain Italian leather purse with gold magnetic clasp and adjustable leather shoulder strap.",
    colors: ["#FF7A59", "#1A1E29", "#FFC857"],
    sizes: ["One Size"]
  },
  {
    id: 7,
    name: "Kids Floral Summer Dress",
    category: "kids",
    price: 49.99,
    oldPrice: 65.00,
    rating: 4.9,
    reviews: 58,
    badge: "sale",
    tag: "Summer",
    image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80",
    description: "Breathable 100% organic cotton printed dress with soft lining and elastic waistband.",
    colors: ["#FF5E97", "#EBF4FF"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"]
  },
  {
    id: 8,
    name: "Modern Urban Street Sneaker",
    category: "accessories",
    price: 135.00,
    oldPrice: 170.00,
    rating: 4.9,
    reviews: 310,
    badge: "new",
    tag: "Footwear",
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80",
    description: "Lightweight cushioned mesh sneakers with durable rubber outsole and ergonomic arch support.",
    colors: ["#FFFFFF", "#1A1E29", "#00B8D9"],
    sizes: ["EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44"]
  },
  {
    id: 9,
    name: "Monochrome Tailored Trousers",
    category: "men",
    price: 79.99,
    oldPrice: 99.99,
    rating: 4.6,
    reviews: 74,
    badge: "new",
    tag: "Pants",
    image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=800&q=80",
    description: "Slim-fit cropped smart trousers with front pleats and side slant pockets.",
    colors: ["#1A1E29", "#5A6578"],
    sizes: ["30", "32", "34", "36"]
  },
  {
    id: 10,
    name: "Bohemian Printed Midi Skirt",
    category: "women",
    price: 68.50,
    oldPrice: 85.00,
    rating: 4.7,
    reviews: 89,
    badge: "sale",
    tag: "Summer",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80",
    description: "Flowy tier midi skirt made with eco-friendly viscose fabric and elastic cinch top.",
    colors: ["#FF7A59", "#FFC857"],
    sizes: ["S", "M", "L"]
  },
  {
    id: 11,
    name: "Polar Fleece Winter Parka",
    category: "men",
    price: 210.00,
    oldPrice: 260.00,
    rating: 4.9,
    reviews: 112,
    badge: "hot",
    tag: "Winter",
    image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=800&q=80",
    description: "Heavyweight insulated down jacket with faux fur trim hood and water-repellent shell.",
    colors: ["#1A1E29", "#4CAF50"],
    sizes: ["M", "L", "XL", "XXL"]
  },
  {
    id: 12,
    name: "Kids Explorer Denim Dungarees",
    category: "kids",
    price: 42.00,
    oldPrice: 55.00,
    rating: 4.8,
    reviews: 43,
    badge: "new",
    tag: "Casual",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80",
    description: "Durable adjustable cotton overalls with reinforced knee panels and utility chest pocket.",
    colors: ["#5B8DEF"],
    sizes: ["3-4Y", "5-6Y", "7-8Y"]
  },
  {
    id: 13,
    name: "Luxury Chronograph Wristwatch",
    category: "accessories",
    price: 249.99,
    oldPrice: 320.00,
    rating: 5.0,
    reviews: 185,
    badge: "hot",
    tag: "Watches",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
    description: "Stainless steel quartz movement watch with scratch-resistant sapphire crystal glass and leather strap.",
    colors: ["#1A1E29", "#FFC857"],
    sizes: ["42mm"]
  },
  {
    id: 14,
    name: "Silk Satin Slip Evening Dress",
    category: "women",
    price: 159.00,
    oldPrice: 195.00,
    rating: 4.9,
    reviews: 96,
    badge: "hot",
    tag: "Formal Wear",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
    description: "Floor-length bias-cut silk satin dress with cowl neckline and adjustable spaghetti straps.",
    colors: ["#7B68EE", "#1A1E29", "#FF5E97"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: 15,
    name: "Kids Sporty Tracksuit Set",
    category: "kids",
    price: 54.99,
    oldPrice: 70.00,
    rating: 4.7,
    reviews: 51,
    badge: "sale",
    tag: "Sportswear",
    image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=800&q=80",
    description: "Two-piece zip hoodie and jogger pants made with quick-dry fleece cotton blend.",
    colors: ["#00B8D9", "#5B8DEF"],
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"]
  },
  {
    id: 16,
    name: "UV Protection Polarized Sunglasses",
    category: "accessories",
    price: 75.00,
    oldPrice: 95.00,
    rating: 4.8,
    reviews: 130,
    badge: "new",
    tag: "Eyewear",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
    description: "Classic acetate frame sunglasses with 100% UV400 anti-glare polarized lenses.",
    colors: ["#1A1E29", "#FFC857"],
    sizes: ["Standard"]
  },
  {
    id: 17,
    name: "Oversized Cotton Graphic Hoodie",
    category: "men",
    price: 65.00,
    oldPrice: 85.00,
    rating: 4.6,
    reviews: 164,
    badge: "sale",
    tag: "Streetwear",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
    description: "Heavyweight 400gsm French terry cotton hoodie featuring kangaroo pouch and embroidered typography.",
    colors: ["#1A1E29", "#FAF8F5", "#FF7A59"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 18,
    name: "Pleated Linen Summer Shirt",
    category: "men",
    price: 58.00,
    oldPrice: 72.00,
    rating: 4.7,
    reviews: 82,
    badge: "new",
    tag: "Summer",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
    description: "Relaxed resort collar linen shirt designed for maximum breathability in warm weather.",
    colors: ["#FAF8F5", "#EBF4FF"],
    sizes: ["M", "L", "XL"]
  },
  {
    id: 19,
    name: "Minimalist Leather Minimal Wallet",
    category: "accessories",
    price: 39.99,
    oldPrice: 50.00,
    rating: 4.9,
    reviews: 210,
    badge: "hot",
    tag: "Leather",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    description: "Slim RFID-blocking cardholder made from vegetable-tanned leather.",
    colors: ["#1A1E29", "#FF7A59"],
    sizes: ["One Size"]
  },
  {
    id: 20,
    name: "Kids Wool Beanie & Scarf Set",
    category: "kids",
    price: 29.99,
    oldPrice: 40.00,
    rating: 4.8,
    reviews: 62,
    badge: "sale",
    tag: "Winter",
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80",
    description: "Cozy knit pom-pom hat and matching fleece-lined neck warmer scarf.",
    colors: ["#FF5E97", "#5B8DEF"],
    sizes: ["One Size"]
  },
  {
    id: 21,
    name: "High-Waisted Flare Denim Jeans",
    category: "women",
    price: 85.00,
    oldPrice: 110.00,
    rating: 4.7,
    reviews: 140,
    badge: "new",
    tag: "Denim",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
    description: "Retro 70s inspired stretch denim jeans with flared leg and flattering high-rise waistband.",
    colors: ["#5B8DEF", "#1A1E29"],
    sizes: ["25", "26", "27", "28", "29", "30"]
  },
  {
    id: 22,
    name: "Waterproof Sport Gym Duffel",
    category: "accessories",
    price: 69.99,
    oldPrice: 90.00,
    rating: 4.8,
    reviews: 95,
    badge: "sale",
    tag: "Bags",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    description: "Multi-compartment travel duffel bag with isolated shoe compartment and water-resistant nylon.",
    colors: ["#1A1E29", "#00B8D9"],
    sizes: ["35L"]
  },
  {
    id: 23,
    name: "Velvet Cocktail Party Blazer",
    category: "women",
    price: 175.00,
    oldPrice: 210.00,
    rating: 4.9,
    reviews: 78,
    badge: "hot",
    tag: "Party Wear",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
    description: "Rich plush velvet blazer with satin lapel trims and double-breasted button closure.",
    colors: ["#7B68EE", "#1A1E29"],
    sizes: ["S", "M", "L"]
  },
  {
    id: 24,
    name: "Kids Puffer Padded Vest",
    category: "kids",
    price: 45.00,
    oldPrice: 60.00,
    rating: 4.8,
    reviews: 38,
    badge: "new",
    tag: "Winter",
    image: "https://images.unsplash.com/photo-1604467794349-0b74285de7e7?auto=format&fit=crop&w=800&q=80",
    description: "Lightweight sleeveless thermal vest with full zipper closure and warm synthetic fill.",
    colors: ["#FFC857", "#00B8D9"],
    sizes: ["4-5Y", "6-7Y", "8-9Y"]
  }
];

// --------------------------------------------------------------------------
// 2. STATE MANAGEMENT & LOCAL STORAGE PERSISTENCE
// --------------------------------------------------------------------------
let state = {
  cart: JSON.parse(localStorage.getItem('fashionaura_cart')) || [],
  wishlist: JSON.parse(localStorage.getItem('fashionaura_wishlist')) || []
};

function saveState() {
  localStorage.setItem('fashionaura_cart', JSON.stringify(state.cart));
  localStorage.setItem('fashionaura_wishlist', JSON.stringify(state.wishlist));
  updateBadges();
}

function updateBadges() {
  const cartBadges = document.querySelectorAll('.cart-badge');
  const wishlistBadges = document.querySelectorAll('.wishlist-badge');

  const totalCartCount = state.cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalWishlistCount = state.wishlist.length;

  cartBadges.forEach(b => b.textContent = totalCartCount);
  wishlistBadges.forEach(b => b.textContent = totalWishlistCount);
}

// --------------------------------------------------------------------------
// 3. TOAST NOTIFICATION SYSTEM
// --------------------------------------------------------------------------
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// --------------------------------------------------------------------------
// 4. PRODUCT CARD RENDERER
// --------------------------------------------------------------------------
function createProductCardHTML(product) {
  const isWishlisted = state.wishlist.includes(product.id);
  
  return `
    <div class="product-card reveal reveal-up" data-id="${product.id}">
      <div class="product-img-wrapper">
        <span class="product-badge badge-${product.badge}">${product.badge}</span>
        <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id}, event)" title="Wishlist">
          <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
        </button>
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <div class="quick-view-overlay">
          <button class="btn btn-glass" onclick="openQuickView(${product.id})">
            <i class="fas fa-eye"></i> Quick View
          </button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-title" title="${product.name}">${product.name}</h3>
        <div class="product-rating">
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
          <i class="fas fa-star-half-alt"></i>
          <span>(${product.rating})</span>
        </div>
        <div class="product-bottom">
          <div class="product-price">
            <span class="current-price">$${product.price.toFixed(2)}</span>
            <span class="old-price">$${product.oldPrice.toFixed(2)}</span>
          </div>
          <button class="add-cart-btn" onclick="addToCart(${product.id})" title="Add to Cart">
            <i class="fas fa-shopping-bag"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

// --------------------------------------------------------------------------
// 5. CART & WISHLIST ACTIONS
// --------------------------------------------------------------------------
function toggleWishlist(productId, e) {
  if (e) e.stopPropagation();
  const index = state.wishlist.indexOf(productId);
  const btn = e ? e.currentTarget : null;

  if (index > -1) {
    state.wishlist.splice(index, 1);
    if (btn) {
      btn.classList.remove('active');
      btn.querySelector('i').className = 'far fa-heart';
    }
    showToast('Removed from Wishlist', 'info');
  } else {
    state.wishlist.push(productId);
    if (btn) {
      btn.classList.add('active');
      btn.querySelector('i').className = 'fas fa-heart';
    }
    showToast('Added to Wishlist!', 'success');
  }
  saveState();
}

function addToCart(productId, quantity = 1, size = null, color = null) {
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;

  const existingItem = state.cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size || product.sizes[0],
      color: color || product.colors[0],
      quantity: quantity
    });
  }

  saveState();
  renderCartDrawer();
  openCartDrawer();
  showToast(`Added "${product.name}" to bag!`, 'success');
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.id !== productId);
  saveState();
  renderCartDrawer();
  showToast('Item removed from cart', 'info');
}

function updateCartQuantity(productId, delta) {
  const item = state.cart.find(i => i.id === productId);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      saveState();
      renderCartDrawer();
    }
  }
}

function renderCartDrawer() {
  const container = document.getElementById('cart-items-container');
  const subtotalEl = document.getElementById('cart-subtotal');
  if (!container) return;

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding: 50px 20px; color: var(--text-muted);">
        <i class="fas fa-shopping-bag" style="font-size: 3rem; margin-bottom: 16px; opacity:0.3;"></i>
        <p>Your shopping bag is currently empty.</p>
      </div>
    `;
    if (subtotalEl) subtotalEl.textContent = '$0.00';
    return;
  }

  let subtotal = 0;
  container.innerHTML = state.cart.map(item => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <h4 style="font-size: 0.95rem; margin-bottom:4px;">${item.name}</h4>
          <p style="font-size: 0.8rem; color: var(--text-muted);">Size: ${item.size}</p>
          <div style="display:flex; align-items:center; justify-content:space-between; margin-top:8px;">
            <div style="display:flex; align-items:center; gap:8px; background:var(--bg-secondary); padding:2px 8px; border-radius:12px;">
              <button onclick="updateCartQuantity(${item.id}, -1)">-</button>
              <span style="font-size:0.85rem; font-weight:600;">${item.quantity}</span>
              <button onclick="updateCartQuantity(${item.id}, 1)">+</button>
            </div>
            <span style="font-weight:700;">$${itemTotal.toFixed(2)}</span>
          </div>
        </div>
        <button onclick="removeFromCart(${item.id})" style="color:var(--text-light);"><i class="fas fa-trash"></i></button>
      </div>
    `;
  }).join('');

  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
}

function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('modal-backdrop');
  if (drawer) drawer.classList.add('active');
  if (overlay) overlay.classList.add('active');
}

function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('modal-backdrop');
  if (drawer) drawer.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
}

// --------------------------------------------------------------------------
// 6. QUICK VIEW MODAL
// --------------------------------------------------------------------------
function openQuickView(productId) {
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('quick-view-modal');
  const content = document.getElementById('quick-view-content');
  if (!modal || !content) return;

  content.innerHTML = `
    <div style="display:grid; grid-template-columns:1fr 1.1fr; gap:30px; padding:30px;">
      <div style="border-radius:16px; overflow:hidden;">
        <img src="${product.image}" alt="${product.name}" style="width:100%; height:400px; object-fit:cover;" />
      </div>
      <div>
        <span class="section-tag">${product.tag}</span>
        <h2 style="font-size: 1.8rem; margin: 10px 0;">${product.name}</h2>
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:15px;">
          <span style="font-size:1.5rem; font-weight:800; color:var(--text-main);">$${product.price.toFixed(2)}</span>
          <span style="text-decoration:line-through; color:var(--text-light);">$${product.oldPrice.toFixed(2)}</span>
        </div>
        <p style="color:var(--text-muted); font-size:0.95rem; margin-bottom:20px; line-height:1.6;">${product.description}</p>
        
        <div style="margin-bottom:20px;">
          <label style="font-weight:600; display:block; margin-bottom:8px;">Select Size</label>
          <div style="display:flex; gap:8px;">
            ${product.sizes.map((s, idx) => `
              <button class="btn btn-outline" style="padding:6px 16px; border-radius:8px; ${idx===0?'border-color:var(--accent-purple); color:var(--accent-purple);':''}">${s}</button>
            `).join('')}
          </div>
        </div>

        <div style="display:flex; gap:16px; margin-top:30px;">
          <button class="btn btn-primary" style="flex:1;" onclick="addToCart(${product.id}); closeQuickView();">
            <i class="fas fa-shopping-bag"></i> Add To Bag
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

function closeQuickView() {
  const modal = document.getElementById('quick-view-modal');
  if (modal) modal.classList.remove('active');
}

// --------------------------------------------------------------------------
// 7. GLOBAL INITIALIZATION & UI LISTENERS
// --------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  // Update state badges
  updateBadges();
  renderCartDrawer();

  // Sticky Navbar & Scroll Progress Indicator
  const navbar = document.querySelector('.navbar');
  const scrollProgress = document.querySelector('.scroll-progress');
  const backToTopBtn = document.querySelector('.float-top');

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / scrollHeight) * 100;

    if (scrollProgress) scrollProgress.style.width = `${progress}%`;

    if (scrollTop > 80) {
      navbar?.classList.add('scrolled');
      backToTopBtn?.classList.add('visible');
    } else {
      navbar?.classList.remove('scrolled');
      backToTopBtn?.classList.remove('visible');
    }
  });

  // Back to Top Button
  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Mobile Hamburger Toggle
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  hamburger?.addEventListener('click', () => {
    navMenu?.classList.toggle('active');
  });

  // Custom Cursor Tracker (Desktop)
  if (window.innerWidth > 992) {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    const follower = document.createElement('div');
    follower.className = 'custom-cursor-follower';
    document.body.appendChild(cursor);
    document.body.appendChild(follower);

    document.addEventListener('mousemove', (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;

      follower.animate({
        left: `${e.clientX}px`,
        top: `${e.clientY}px`
      }, { duration: 500, fill: 'forwards' });
    });

    document.querySelectorAll('a, button, .product-card').forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  }

  // Button Ripple Effect
  document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const circle = document.createElement('span');
      circle.className = 'ripple';
      circle.style.left = `${e.clientX - rect.left}px`;
      circle.style.top = `${e.clientY - rect.top}px`;
      this.appendChild(circle);
      setTimeout(() => circle.remove(), 600);
    });
  });
});
