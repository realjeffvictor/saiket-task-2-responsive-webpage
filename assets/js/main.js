document.addEventListener("DOMContentLoaded", () => {
  const products = [
    {
      id: 1,
      name: "Artisan Pastry Box",
      category: "pastries",
      price: 24,
      img: "https://placehold.co/600x360/131a2e/F59E0B?text=Pastry+Box",
      desc: "Assorted morning bakes packed fresh for gatherings."
    },
    {
      id: 2,
      name: "Wireless Creator Mic",
      category: "gear",
      price: 59,
      img: "https://placehold.co/600x360/131a2e/F59E0B?text=Creator+Mic",
      desc: "Compact clip-on audio setup for mobile shoots."
    },
    {
      id: 3,
      name: "Weekend Hosting Bundle",
      category: "bundles",
      price: 75,
      img: "https://placehold.co/600x360/131a2e/F59E0B?text=Hosting+Bundle",
      desc: "Snacks, serveware, and table accents in one kit."
    },
    {
      id: 4,
      name: "Spiced Chin-Chin Tin",
      category: "pastries",
      price: 14,
      img: "https://placehold.co/600x360/131a2e/F59E0B?text=Chin-Chin+Tin",
      desc: "Crunchy classic snack sealed for travel."
    },
    {
      id: 5,
      name: "Desk Tripod Stand",
      category: "gear",
      price: 29,
      img: "https://placehold.co/600x360/131a2e/F59E0B?text=Tripod+Stand",
      desc: "Stable tabletop mount for tutorials and calls."
    },
    {
      id: 6,
      name: "Starter Creator Pack",
      category: "bundles",
      price: 92,
      img: "https://placehold.co/600x360/131a2e/F59E0B?text=Starter+Pack",
      desc: "Core gear and desk accessories at a bundle rate."
    }
  ];

  const cart = new Map();
  const productGrid = document.getElementById("productGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const promoToggleBtn = document.getElementById("promoToggleBtn");
  const promoBanner = document.getElementById("promoBanner");
  const cartCount = document.getElementById("cartCount");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartTotal = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutDemoBtn = document.getElementById("checkoutDemoBtn");
  const form = document.getElementById("newsletterForm");
  const nameInput = document.getElementById("customerName");
  const emailInput = document.getElementById("customerEmail");
  const termsInput = document.getElementById("agreeTerms");
  const formStatus = document.getElementById("formStatus");
  const yearEl = document.getElementById("year");
  const heroSearchForm = document.getElementById("heroSearchForm");
  const heroSearchInput = document.getElementById("heroSearchInput");
  const heroCategoryChips = document.querySelectorAll(".hero-category-chip");
  const dealCountdown = document.getElementById("dealCountdown");

  let activeCategory = "all";
  let searchQuery = "";

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Count down to the next local midnight for the featured flash deal.
  if (dealCountdown) {
    const updateDealCountdown = () => {
      const now = new Date();
      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0);
      const secondsLeft = Math.max(0, Math.floor((midnight - now) / 1000));
      const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
      const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
      const seconds = String(secondsLeft % 60).padStart(2, "0");
      dealCountdown.textContent = `Ends in ${hours}:${minutes}:${seconds}`;
    };

    updateDealCountdown();
    window.setInterval(updateDealCountdown, 1000);
  }

  // Render catalog cards by category and optional name search
  const renderProducts = (category = activeCategory, query = searchQuery) => {
    activeCategory = category;
    searchQuery = query.trim().toLowerCase();

    const filtered = products.filter((item) => {
      const matchesCategory = category === "all" || item.category === category;
      const matchesSearch = !searchQuery || item.name.toLowerCase().includes(searchQuery);
      return matchesCategory && matchesSearch;
    });

    productGrid.innerHTML = filtered.length
      ? filtered.map((item) => `
          <div class="col-sm-6 col-lg-4">
            <div class="card product-card h-100">
              <img src="${item.img}" alt="${item.name}" class="product-img w-100" />
              <div class="card-body d-flex flex-column">
                <div class="d-flex justify-content-between align-items-start mb-1">
                  <h5 class="card-title text-white mb-0">${item.name}</h5>
                  <span class="fw-bold gold-text">$${item.price}</span>
                </div>
                <p class="card-text text-muted-light small flex-grow-1">${item.desc}</p>
                <button
                  type="button"
                  class="btn btn-gold btn-sm mt-2 add-to-cart-btn"
                  data-id="${item.id}"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        `).join("")
      : `<div class="col-12"><p class="text-muted text-center py-4 mb-0">No products found.</p></div>`;
  };

  // Update cart badge, drawer rows, and subtotal
  const updateCartUI = () => {
    let totalQty = 0;
    let subtotal = 0;

    if (cart.size === 0) {
      cartItemsList.innerHTML = `<li class="list-group-item text-muted-light small">Your cart is empty.</li>`;
    } else {
      cartItemsList.innerHTML = Array.from(cart.values()).map(({ product, qty }) => {
        totalQty += qty;
        subtotal += product.price * qty;
        return `
          <li class="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <div class="fw-semibold">${product.name}</div>
              <small class="text-muted-light">$${product.price} × ${qty}</small>
            </div>
            <button
              type="button"
              class="btn btn-sm btn-outline-light remove-item-btn"
              data-id="${product.id}"
              aria-label="Remove ${product.name}"
            >
              ×
            </button>
          </li>
        `;
      }).join("");
    }

    cartCount.textContent = String(totalQty);
    cartTotal.textContent = subtotal.toFixed(2);
  };

  const addProductToCart = (productId) => {
    const product = products.find((item) => item.id === productId);
    if (!product) return;

    const existing = cart.get(productId);
    cart.set(productId, { product, qty: existing ? existing.qty + 1 : 1 });
    updateCartUI();
  };

  // Filter buttons toggle
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => {
        b.classList.remove("active", "btn-gold");
        b.classList.add("btn-outline-gold");
      });
      btn.classList.add("active", "btn-gold");
      btn.classList.remove("btn-outline-gold");
      activeCategory = btn.dataset.category;
      renderProducts(activeCategory, searchQuery);

      heroCategoryChips.forEach((chip) => {
        chip.classList.toggle("active", chip.dataset.category === activeCategory);
      });
    });
  });

  // Hero category chips
  heroCategoryChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      heroCategoryChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeCategory = chip.dataset.category;
      renderProducts(activeCategory, searchQuery);

      filterButtons.forEach((btn) => {
        const isActive = btn.dataset.category === activeCategory;
        btn.classList.toggle("active", isActive);
        btn.classList.toggle("btn-gold", isActive);
        btn.classList.toggle("btn-outline-gold", !isActive);
      });
    });
  });

  // Hero search form: live filtering and submit handling
  heroSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    searchQuery = heroSearchInput.value.trim();
    renderProducts(activeCategory, searchQuery);
  });

  heroSearchInput.addEventListener("input", () => {
    searchQuery = heroSearchInput.value.trim();
    renderProducts(activeCategory, searchQuery);
  });

  // Add to cart delegation
  productGrid.addEventListener("click", (event) => {
    const button = event.target.closest(".add-to-cart-btn");
    if (!button) return;

    addProductToCart(Number(button.dataset.id));
  });

  document.querySelectorAll(".hero-deal-card .add-to-cart-btn, .bestseller-card .add-to-cart-btn")
    .forEach((button) => {
      button.addEventListener("click", () => addProductToCart(Number(button.dataset.id)));
    });

  // Remove item from cart
  cartItemsList.addEventListener("click", (event) => {
    const button = event.target.closest(".remove-item-btn");
    if (!button) return;
    cart.delete(Number(button.dataset.id));
    updateCartUI();
  });

  clearCartBtn.addEventListener("click", () => {
    cart.clear();
    updateCartUI();
  });

  checkoutDemoBtn.addEventListener("click", () => {
    if (cart.size === 0) {
      alert("Add an item to your cart first.");
      return;
    }
    alert("Demo checkout complete! (No real payment processed.)");
    cart.clear();
    updateCartUI();
  });

  // Today's Deals scrolls to the flash sale banner
  promoToggleBtn.addEventListener("click", () => {
    promoBanner.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Newsletter validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameOk = nameInput.value.trim().length >= 2;
    const emailOk = emailRegex.test(emailInput.value.trim());
    const termsOk = termsInput.checked;

    nameInput.classList.toggle("is-invalid", !nameOk);
    emailInput.classList.toggle("is-invalid", !emailOk);
    termsInput.classList.toggle("is-invalid", !termsOk);

    if (!nameOk || !emailOk || !termsOk) {
      formStatus.className = "alert alert-danger";
      formStatus.textContent = "Please complete all required fields validly.";
      return;
    }

    formStatus.className = "alert alert-success";
    formStatus.textContent = `You're in, ${nameInput.value.trim()}! 🎉 Watch your inbox for flash sales and exclusive deals from Olohi Mart.`;
    form.reset();
    [nameInput, emailInput, termsInput].forEach((el) => el.classList.remove("is-invalid"));
  });

  renderProducts("all");
  updateCartUI();
});
