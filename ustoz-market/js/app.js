/* ==========================================================================
   UstozHub — Core Application Logic (Catalog, i18n, Theme, Cart, Admin)
   Author: No'monjon Alisherov
   ========================================================================== */

(function () {
  "use strict";

  const { TRANSLATIONS, STORAGE_KEYS, DataStore } = window.UstozMarket;
  const ADMIN_PASSWORD = "n1monjon_alisherov";

  const state = {
    lang: localStorage.getItem(STORAGE_KEYS.LANG) || "uz",
    theme: localStorage.getItem(STORAGE_KEYS.THEME) || "dark",
    products: DataStore.loadProducts(),
    cart: DataStore.loadCart(),
    activeCategory: "all",
    priceFilter: "all",
    searchQuery: "",
    isAdminAuthed: false,
    editingId: null,
  };

  if (!TRANSLATIONS[state.lang]) state.lang = "uz";
  if (state.theme !== "dark" && state.theme !== "light") state.theme = "dark";

  // DOM References
  const els = {
    header: document.getElementById("siteHeader"),
    themeToggle: document.getElementById("themeToggle"),
    langButtons: document.querySelectorAll(".lang-btn"),
    openCartBtn: document.getElementById("openCartBtn"),
    heroCartBtn: document.getElementById("heroCartBtn"),
    openAdminBtn: document.getElementById("openAdminBtn"),
    cartCount: document.getElementById("cartCount"),
    searchInput: document.getElementById("searchInput"),
    priceFilterGroup: document.getElementById("priceFilterGroup"),
    subjectFilters: document.getElementById("subjectFilters"),
    resultsCount: document.getElementById("resultsCount"),
    catalogGrid: document.getElementById("catalogGrid"),
    emptyState: document.getElementById("emptyState"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),

    // Modals
    detailsModal: document.getElementById("detailsModal"),
    detailsModalBody: document.getElementById("detailsModalBody"),
    cartModal: document.getElementById("cartModal"),
    cartItemsList: document.getElementById("cartItemsList"),
    cartFooter: document.getElementById("cartFooter"),
    cartTotalPrice: document.getElementById("cartTotalPrice"),
    clearCartBtn: document.getElementById("clearCartBtn"),
    proceedCheckoutBtn: document.getElementById("proceedCheckoutBtn"),

    // Checkout
    checkoutModal: document.getElementById("checkoutModal"),
    checkoutFormWrapper: document.getElementById("checkoutFormWrapper"),
    checkoutSummary: document.getElementById("checkoutSummary"),
    checkoutForm: document.getElementById("checkoutForm"),
    checkoutSuccess: document.getElementById("checkoutSuccess"),
    checkoutSuccessText: document.getElementById("checkoutSuccessText"),
    checkoutDownloads: document.getElementById("checkoutDownloads"),

    // Admin
    adminModal: document.getElementById("adminModal"),
    adminLoginView: document.getElementById("adminLoginView"),
    adminDashboardView: document.getElementById("adminDashboardView"),
    adminLoginForm: document.getElementById("adminLoginForm"),
    adminPassword: document.getElementById("adminPassword"),
    adminLoginError: document.getElementById("adminLoginError"),
    adminLogoutBtn: document.getElementById("adminLogoutBtn"),
    adminResetDefaultsBtn: document.getElementById("adminResetDefaultsBtn"),
    adminProductForm: document.getElementById("adminProductForm"),
    adminFormTitle: document.getElementById("adminFormTitle"),
    adminCancelEditBtn: document.getElementById("adminCancelEditBtn"),
    adminSubmitBtn: document.getElementById("adminSubmitBtn"),
    adminItemsList: document.getElementById("adminItemsList"),
    adminItemsCount: document.getElementById("adminItemsCount"),
    adminStatTotal: document.getElementById("adminStatTotal"),
    adminStatFree: document.getElementById("adminStatFree"),
    adminStatPaid: document.getElementById("adminStatPaid"),
    editProductId: document.getElementById("editProductId"),

    // Admin form fields
    prodCategory: document.getElementById("prodCategory"),
    prodPrice: document.getElementById("prodPrice"),
    prodFormats: document.getElementById("prodFormats"),
    prodGradeUz: document.getElementById("prodGradeUz"),
    prodTitleUz: document.getElementById("prodTitleUz"),
    prodTitleEn: document.getElementById("prodTitleEn"),
    prodTitleRu: document.getElementById("prodTitleRu"),
    prodVolumeUz: document.getElementById("prodVolumeUz"),
    prodNoteUz: document.getElementById("prodNoteUz"),
    prodNoteEn: document.getElementById("prodNoteEn"),
    prodNoteRu: document.getElementById("prodNoteRu"),
    prodIncludesUz: document.getElementById("prodIncludesUz"),
    prodDownloadUrl: document.getElementById("prodDownloadUrl"),

    toastContainer: document.getElementById("toastContainer"),
  };

  // =========================================================================
  // Helpers
  // =========================================================================

  function t(path, params = {}) {
    const parts = path.split(".");
    let val = TRANSLATIONS[state.lang];
    for (const key of parts) {
      val = val && val[key];
    }
    if (typeof val !== "string") return path;
    return val.replace(/\{(\w+)\}/g, (_, k) =>
      params[k] !== undefined ? params[k] : `{${k}}`
    );
  }

  function localized(field) {
    if (typeof field === "string") return field;
    if (!field || typeof field !== "object") return "";
    return field[state.lang] || field.uz || field.en || field.ru || "";
  }

  function localizedList(field) {
    if (Array.isArray(field)) return field;
    if (!field || typeof field !== "object") return [];
    return field[state.lang] || field.uz || field.en || field.ru || [];
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatPrice(amount, forceNumeric = false) {
    const num = Number(amount) || 0;
    if (num === 0 && !forceNumeric) {
      return t("catalog.freeLabel");
    }
    const formatted = num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return `${formatted} ${t("catalog.currency")}`;
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span>${escapeHtml(message)}</span>
    `;
    els.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.classList.add("toast-out");
      setTimeout(() => toast.remove(), 280);
    }, 2600);
  }

  // =========================================================================
  // Theme & Language Management
  // =========================================================================

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }

  function applyLanguage(lang, animate = true) {
    if (!TRANSLATIONS[lang]) return;
    state.lang = lang;
    localStorage.setItem(STORAGE_KEYS.LANG, lang);
    document.documentElement.setAttribute("lang", lang);

    if (animate) {
      document.body.classList.add("lang-switching");
    }

    const runUpdate = () => {
      els.langButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.lang === lang);
      });

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        el.textContent = t(key);
      });

      document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        el.setAttribute("placeholder", t(key));
      });

      renderFilters();
      renderCatalog();
      renderCart();
      if (state.isAdminAuthed) {
        renderAdminList();
        updateAdminFormHeading();
      }

      if (animate) {
        requestAnimationFrame(() => {
          document.body.classList.remove("lang-switching");
        });
      }
    };

    if (animate) {
      setTimeout(runUpdate, 120);
    } else {
      runUpdate();
    }
  }

  // =========================================================================
  // Modals Control
  // =========================================================================

  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add("is-open");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove("is-open");
    modalEl.setAttribute("aria-hidden", "true");
    const anyOpen = document.querySelector(".modal-overlay.is-open");
    if (!anyOpen) {
      document.body.classList.remove("modal-open");
    }
  }

  // =========================================================================
  // Scroll Reveal Observer
  // =========================================================================

  let revealObserver = null;

  function initRevealObserver() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((el) => {
        el.classList.add("is-visible");
      });
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    observeReveals();
  }

  function observeReveals() {
    if (!revealObserver) return;
    document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => {
      revealObserver.observe(el);
    });
  }

  // =========================================================================
  // Filters & Catalog Rendering
  // =========================================================================

  function getAvailableCategories() {
    const unique = new Set(state.products.map((p) => p.category));
    return ["all", ...Array.from(unique)];
  }

  function renderFilters() {
    const categories = getAvailableCategories();
    if (!categories.includes(state.activeCategory)) {
      state.activeCategory = "all";
    }

    els.subjectFilters.innerHTML = categories
      .map((cat) => {
        const label =
          cat === "all"
            ? t("catalog.allSubjects")
            : t(`subjects.${cat}`) !== `subjects.${cat}`
            ? t(`subjects.${cat}`)
            : cat;
        const activeClass = state.activeCategory === cat ? "active" : "";
        return `
          <button type="button" class="filter-pill ${activeClass}" data-category="${escapeHtml(cat)}">
            ${escapeHtml(label)}
          </button>
        `;
      })
      .join("");
  }

  function getFilteredProducts() {
    const q = state.searchQuery.trim().toLowerCase();
    return state.products.filter((item) => {
      if (state.activeCategory !== "all" && item.category !== state.activeCategory) {
        return false;
      }
      if (state.priceFilter === "free" && Number(item.price) !== 0) {
        return false;
      }
      if (state.priceFilter === "paid" && Number(item.price) === 0) {
        return false;
      }
      if (!q) return true;

      const subjectLabel = t(`subjects.${item.category}`).toLowerCase();
      const haystack = [
        localized(item.title),
        localized(item.grade),
        localized(item.volume),
        localized(item.note),
        item.formats,
        subjectLabel,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }

  function renderCatalog() {
    const filtered = getFilteredProducts();
    els.resultsCount.textContent = t("catalog.resultsCount", {
      count: filtered.length,
    });

    if (filtered.length === 0) {
      els.catalogGrid.innerHTML = "";
      els.emptyState.classList.remove("hidden");
      return;
    }

    els.emptyState.classList.add("hidden");

    els.catalogGrid.innerHTML = filtered
      .map((item, idx) => {
        const subjectName = t(`subjects.${item.category}`);
        const isFree = Number(item.price) === 0;
        const inCartItem = state.cart.find((c) => c.id === item.id);
        const addBtnLabel = inCartItem
          ? `${t("catalog.inCartBtn")} (${inCartItem.qty})`
          : isFree
          ? t("catalog.freeGetBtn")
          : t("catalog.addToCartBtn");

        return `
          <article class="bundle-card ${isFree ? "is-free-card" : ""} reveal" style="transition-delay: ${Math.min(idx * 55, 320)}ms;">
            <div class="bundle-card-top">
              <span class="subject-badge">${escapeHtml(subjectName)}</span>
              <div style="display:flex; align-items:center; gap:8px;">
                ${isFree ? `<span class="free-pill">${escapeHtml(t("catalog.freeLabel"))}</span>` : ""}
                <span class="grade-badge">${escapeHtml(localized(item.grade))}</span>
              </div>
            </div>

            <h3 class="bundle-title">${escapeHtml(localized(item.title))}</h3>

            <div class="bundle-volume-box">
              <span class="volume-chip">${escapeHtml(localized(item.volume))}</span>
              <span class="format-chip">${escapeHtml(item.formats)}</span>
            </div>

            <p class="bundle-note">${escapeHtml(localized(item.note))}</p>

            <div class="bundle-price-row">
              <span class="price-label">${escapeHtml(t("catalog.priceLabel"))}</span>
              <span class="price-value ${isFree ? "is-free" : ""}">${escapeHtml(formatPrice(item.price))}</span>
            </div>

            <div class="bundle-actions">
              <button type="button" class="btn btn-secondary" data-action="details" data-id="${escapeHtml(item.id)}">
                ${escapeHtml(t("catalog.detailsBtn"))}
              </button>
              <button type="button" class="btn btn-primary" data-action="add-cart" data-id="${escapeHtml(item.id)}">
                ${escapeHtml(addBtnLabel)}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    observeReveals();
  }

  // =========================================================================
  // Details Modal
  // =========================================================================

  function openDetailsModal(productId) {
    const item = state.products.find((p) => p.id === productId);
    if (!item) return;

    const subjectName = t(`subjects.${item.category}`);
    const includes = localizedList(item.includes);

    els.detailsModalBody.innerHTML = `
      <div class="details-header">
        <div class="bundle-card-top" style="margin-bottom: 10px; justify-content: flex-start;">
          <span class="subject-badge">${escapeHtml(subjectName)}</span>
          <span class="grade-badge">${escapeHtml(localized(item.grade))}</span>
          <span class="format-chip">${escapeHtml(item.formats)}</span>
        </div>
        <h2 class="details-title">${escapeHtml(localized(item.title))}</h2>
        <div class="volume-chip" style="margin-top: 6px;">${escapeHtml(localized(item.volume))}</div>
      </div>

      <p style="color: var(--text-secondary); font-size: 17px;">
        <strong style="color: var(--text-primary);">${escapeHtml(t("catalog.methodistLabel"))}</strong>
        ${escapeHtml(localized(item.note))}
      </p>

      <div class="details-includes">
        <h4>${escapeHtml(t("catalog.includesTitle"))}</h4>
        <ul class="details-list">
          ${includes.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
        </ul>
      </div>

      <div class="details-footer">
        <div>
          <span class="price-label" style="display:block;">${escapeHtml(t("catalog.priceLabel"))}</span>
          <span class="price-value">${escapeHtml(formatPrice(item.price))}</span>
        </div>
        <button type="button" class="btn btn-primary btn-lg" id="detailsAddCartBtn" data-id="${escapeHtml(item.id)}">
          ${escapeHtml(t("catalog.addToCartBtn"))}
        </button>
      </div>
    `;

    const addBtn = document.getElementById("detailsAddCartBtn");
    if (addBtn) {
      addBtn.addEventListener("click", () => {
        addToCart(item.id);
        closeModal(els.detailsModal);
      });
    }

    openModal(els.detailsModal);
  }

  // =========================================================================
  // Cart & Checkout
  // =========================================================================

  function syncCartWithCatalog() {
    const validIds = new Set(state.products.map((p) => p.id));
    state.cart = state.cart.filter((c) => validIds.has(c.id));
    DataStore.saveCart(state.cart);
  }

  function addToCart(productId) {
    const existing = state.cart.find((c) => c.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id: productId, qty: 1 });
    }
    DataStore.saveCart(state.cart);
    renderCart();
    renderCatalog();
    showToast(t("toast.addedToCart"));
  }

  function updateCartQty(productId, delta) {
    const idx = state.cart.findIndex((c) => c.id === productId);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    DataStore.saveCart(state.cart);
    renderCart();
    renderCatalog();
  }

  function removeFromCart(productId) {
    state.cart = state.cart.filter((c) => c.id !== productId);
    DataStore.saveCart(state.cart);
    renderCart();
    renderCatalog();
  }

  function clearCart(silent = false) {
    state.cart = [];
    DataStore.saveCart(state.cart);
    renderCart();
    renderCatalog();
    if (!silent) showToast(t("toast.cartCleared"));
  }

  function calculateCartTotal() {
    return state.cart.reduce((sum, entry) => {
      const product = state.products.find((p) => p.id === entry.id);
      return product ? sum + product.price * entry.qty : sum;
    }, 0);
  }

  function renderCart() {
    syncCartWithCatalog();
    const totalQty = state.cart.reduce((acc, c) => acc + c.qty, 0);
    els.cartCount.textContent = totalQty;

    const totalSum = calculateCartTotal();
    els.cartTotalPrice.textContent =
      state.cart.length > 0 && totalSum === 0
        ? t("catalog.freeLabel")
        : formatPrice(totalSum, true);

    if (state.cart.length === 0) {
      els.cartItemsList.innerHTML = `
        <div class="cart-empty">
          <h3>${escapeHtml(t("cart.emptyTitle"))}</h3>
          <p>${escapeHtml(t("cart.emptyDesc"))}</p>
        </div>
      `;
      els.proceedCheckoutBtn.disabled = true;
      els.proceedCheckoutBtn.style.opacity = "0.55";
      return;
    }

    els.proceedCheckoutBtn.disabled = false;
    els.proceedCheckoutBtn.style.opacity = "1";

    els.cartItemsList.innerHTML = state.cart
      .map((entry) => {
        const product = state.products.find((p) => p.id === entry.id);
        if (!product) return "";
        return `
          <div class="cart-item">
            <div class="cart-item-top">
              <div>
                <div class="cart-item-title">${escapeHtml(localized(product.title))}</div>
                <div class="cart-item-sub">${escapeHtml(localized(product.grade))} · ${escapeHtml(product.formats)}</div>
              </div>
              <button type="button" class="btn-link" data-cart-remove="${escapeHtml(product.id)}" style="color: var(--danger);">
                ${escapeHtml(t("cart.remove"))}
              </button>
            </div>
            <div class="cart-item-bottom">
              <div class="qty-controls">
                <button type="button" class="qty-btn" data-cart-dec="${escapeHtml(product.id)}">−</button>
                <span class="qty-value">${entry.qty}</span>
                <button type="button" class="qty-btn" data-cart-inc="${escapeHtml(product.id)}">+</button>
              </div>
              <span class="cart-item-price">${escapeHtml(formatPrice(product.price * entry.qty))}</span>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function openCheckoutModal() {
    if (state.cart.length === 0) return;

    closeModal(els.cartModal);
    els.checkoutFormWrapper.classList.remove("hidden");
    els.checkoutSuccess.classList.add("hidden");
    els.checkoutForm.reset();

    const rowsHtml = state.cart
      .map((entry) => {
        const product = state.products.find((p) => p.id === entry.id);
        if (!product) return "";
        return `
          <div class="checkout-summary-row">
            <span>${escapeHtml(localized(product.title))} × ${entry.qty}</span>
            <strong>${escapeHtml(formatPrice(product.price * entry.qty))}</strong>
          </div>
        `;
      })
      .join("");

    els.checkoutSummary.innerHTML = `
      ${rowsHtml}
      <div class="checkout-summary-total">
        <span>${escapeHtml(t("cart.total"))}</span>
        <span style="color: var(--emerald-500);">${escapeHtml(formatPrice(calculateCartTotal()))}</span>
      </div>
    `;

    openModal(els.checkoutModal);
  }

  // =========================================================================
  // Admin Panel (Password Protected CRUD)
  // =========================================================================

  function renderAdminView() {
    if (state.isAdminAuthed) {
      els.adminLoginView.classList.add("hidden");
      els.adminDashboardView.classList.remove("hidden");
      renderAdminList();
      updateAdminFormHeading();
    } else {
      els.adminDashboardView.classList.add("hidden");
      els.adminLoginView.classList.remove("hidden");
      els.adminLoginError.classList.add("hidden");
      els.adminPassword.value = "";
    }
  }

  function updateAdminFormHeading() {
    if (state.editingId) {
      els.adminFormTitle.textContent = t("admin.editTitle");
      els.adminSubmitBtn.textContent = t("admin.updateBtn");
      els.adminCancelEditBtn.classList.remove("hidden");
    } else {
      els.adminFormTitle.textContent = t("admin.addTitle");
      els.adminSubmitBtn.textContent = t("admin.saveBtn");
      els.adminCancelEditBtn.classList.add("hidden");
    }
  }

  function resetAdminForm() {
    state.editingId = null;
    els.editProductId.value = "";
    els.adminProductForm.reset();
    updateAdminFormHeading();
  }

  function fillAdminFormForEdit(productId) {
    const item = state.products.find((p) => p.id === productId);
    if (!item) return;

    state.editingId = productId;
    els.editProductId.value = productId;
    els.prodCategory.value = item.category || "math";
    els.prodPrice.value = Number(item.price) || 0;
    els.prodFormats.value = item.formats || "PPTX + PDF + DOCX";
    els.prodGradeUz.value = localized(item.grade);
    els.prodTitleUz.value = (item.title && item.title.uz) || "";
    els.prodTitleEn.value = (item.title && item.title.en) || "";
    els.prodTitleRu.value = (item.title && item.title.ru) || "";
    els.prodVolumeUz.value = localized(item.volume);
    els.prodNoteUz.value = (item.note && item.note.uz) || "";
    els.prodNoteEn.value = (item.note && item.note.en) || "";
    els.prodNoteRu.value = (item.note && item.note.ru) || "";
    els.prodIncludesUz.value = localizedList(item.includes).join("\n");
    if (els.prodDownloadUrl) els.prodDownloadUrl.value = item.downloadUrl || "";

    updateAdminFormHeading();
    els.prodTitleUz.focus();
  }

  function renderAdminList() {
    const freeCount = state.products.filter((p) => Number(p.price) === 0).length;
    const paidCount = state.products.length - freeCount;
    els.adminItemsCount.textContent = state.products.length;
    if (els.adminStatTotal) els.adminStatTotal.textContent = state.products.length;
    if (els.adminStatFree) els.adminStatFree.textContent = freeCount;
    if (els.adminStatPaid) els.adminStatPaid.textContent = paidCount;

    els.adminItemsList.innerHTML = state.products
      .map((item) => {
        return `
          <div class="admin-item-row">
            <div class="admin-item-info">
              <h4>${escapeHtml(localized(item.title))}</h4>
              <div class="admin-item-meta">
                ${escapeHtml(t(`subjects.${item.category}`))} · ${escapeHtml(localized(item.grade))} · <strong>${escapeHtml(formatPrice(item.price))}</strong>
              </div>
            </div>
            <div class="admin-item-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-admin-edit="${escapeHtml(item.id)}">
                ${escapeHtml(t("admin.editBtn"))}
              </button>
              <button type="button" class="btn btn-danger-outline btn-sm" data-admin-delete="${escapeHtml(item.id)}">
                ${escapeHtml(t("admin.deleteBtn"))}
              </button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function handleAdminProductSubmit(e) {
    e.preventDefault();

    const titleUz = els.prodTitleUz.value.trim();
    const titleEn = els.prodTitleEn.value.trim() || titleUz;
    const titleRu = els.prodTitleRu.value.trim() || titleUz;

    const noteUz = els.prodNoteUz.value.trim();
    const noteEn = els.prodNoteEn.value.trim() || noteUz;
    const noteRu = els.prodNoteRu.value.trim() || noteUz;

    const gradeText = els.prodGradeUz.value.trim();
    const volumeText = els.prodVolumeUz.value.trim();
    const includesLines = els.prodIncludesUz.value
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const safeIncludes =
      includesLines.length > 0 ? includesLines : [volumeText];

    const payload = {
      id: state.editingId || `bundle-custom-${Date.now()}`,
      category: els.prodCategory.value,
      formats: els.prodFormats.value.trim() || "PPTX + PDF + DOCX",
      price: Math.max(0, Number(els.prodPrice.value) || 0),
      downloadUrl: els.prodDownloadUrl ? els.prodDownloadUrl.value.trim() : "",
      grade: { uz: gradeText, en: gradeText, ru: gradeText },
      title: { uz: titleUz, en: titleEn, ru: titleRu },
      volume: { uz: volumeText, en: volumeText, ru: volumeText },
      note: { uz: noteUz, en: noteEn, ru: noteRu },
      includes: {
        uz: safeIncludes,
        en: safeIncludes,
        ru: safeIncludes,
      },
    };

    if (state.editingId) {
      const idx = state.products.findIndex((p) => p.id === state.editingId);
      if (idx !== -1) {
        // Preserve existing EN/RU grade/volume/includes if user edited in UZ and didn't change them
        const prev = state.products[idx];
        payload.grade = {
          uz: gradeText,
          en: state.lang === "en" ? gradeText : (prev.grade && prev.grade.en) || gradeText,
          ru: state.lang === "ru" ? gradeText : (prev.grade && prev.grade.ru) || gradeText,
        };
        payload.volume = {
          uz: volumeText,
          en: state.lang === "en" ? volumeText : (prev.volume && prev.volume.en) || volumeText,
          ru: state.lang === "ru" ? volumeText : (prev.volume && prev.volume.ru) || volumeText,
        };
        state.products[idx] = payload;
      }
      showToast(t("toast.itemUpdated"));
    } else {
      state.products.unshift(payload);
      showToast(t("toast.itemSaved"));
    }

    DataStore.saveProducts(state.products);
    resetAdminForm();
    renderFilters();
    renderCatalog();
    renderAdminList();
    renderCart();
  }

  function deleteProduct(productId) {
    if (!window.confirm(t("admin.confirmDelete"))) return;
    state.products = state.products.filter((p) => p.id !== productId);
    DataStore.saveProducts(state.products);
    if (state.editingId === productId) {
      resetAdminForm();
    }
    renderFilters();
    renderCatalog();
    renderAdminList();
    renderCart();
    showToast(t("toast.itemDeleted"));
  }

  function triggerProductDownload(product) {
    if (!product) return;
    const title = localized(product.title) || "UstozHub_Material";
    const safeName = title.replace(/[^a-zA-Z0-9\u0400-\u04FF_-]+/g, "_").replace(/^_+|_+$/g, "");

    if (product.downloadUrl) {
      const a = document.createElement("a");
      a.href = product.downloadUrl;
      a.download = product.downloadUrl.split("/").pop() || `${safeName}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }

    // Fallback: generate a real Word-compatible .doc file for custom free bundles
    const includes = localizedList(product.includes);
    const docHtml = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${escapeHtml(title)}</title></head>
      <body style="font-family:Arial,sans-serif;line-height:1.6;">
        <h1>${escapeHtml(title)}</h1>
        <p><strong>Sinf / Daraja:</strong> ${escapeHtml(localized(product.grade))}</p>
        <p><strong>Hajmi:</strong> ${escapeHtml(localized(product.volume))}</p>
        <p><strong>Formatlar:</strong> ${escapeHtml(product.formats)}</p>
        <p>${escapeHtml(localized(product.note))}</p>
        <h3>Tarkibi:</h3>
        <ul>${includes.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
        <hr><p>UstozHub · Loyiha muallifi: No'monjon Alisherov</p>
      </body></html>`;
    const blob = new Blob(["\ufeff", docHtml], { type: "application/msword;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${safeName}.doc`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  // =========================================================================
  // Event Listeners
  // =========================================================================

  function bindEvents() {
    // Sticky header scroll effect
    window.addEventListener(
      "scroll",
      () => {
        els.header.classList.toggle("scrolled", window.scrollY > 14);
      },
      { passive: true }
    );

    // Theme toggle
    els.themeToggle.addEventListener("click", () => {
      applyTheme(state.theme === "light" ? "dark" : "light");
    });

    // Language switch
    els.langButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if (nextLang !== state.lang) {
          applyLanguage(nextLang, true);
        }
      });
    });

    // Search
    els.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderCatalog();
    });

    // Price filter tabs (All / Free / Paid)
    if (els.priceFilterGroup) {
      els.priceFilterGroup.addEventListener("click", (e) => {
        const btn = e.target.closest(".price-tab");
        if (!btn) return;
        state.priceFilter = btn.dataset.priceFilter;
        els.priceFilterGroup.querySelectorAll(".price-tab").forEach((tab) => {
          tab.classList.toggle("active", tab === btn);
        });
        renderCatalog();
      });
    }

    // Subject filter pills
    els.subjectFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      state.activeCategory = btn.dataset.category;
      renderFilters();
      renderCatalog();
    });

    // Reset filters
    els.resetFiltersBtn.addEventListener("click", () => {
      state.activeCategory = "all";
      state.priceFilter = "all";
      state.searchQuery = "";
      els.searchInput.value = "";
      if (els.priceFilterGroup) {
        els.priceFilterGroup.querySelectorAll(".price-tab").forEach((tab) => {
          tab.classList.toggle("active", tab.dataset.priceFilter === "all");
        });
      }
      renderFilters();
      renderCatalog();
    });

    // Catalog card buttons (Details & Add to Cart)
    els.catalogGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-action]");
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === "details") openDetailsModal(id);
      if (action === "add-cart") addToCart(id);
    });

    // Cart open triggers
    els.openCartBtn.addEventListener("click", () => {
      renderCart();
      openModal(els.cartModal);
    });

    els.heroCartBtn.addEventListener("click", () => {
      renderCart();
      openModal(els.cartModal);
    });

    // Cart item actions
    els.cartItemsList.addEventListener("click", (e) => {
      const incBtn = e.target.closest("[data-cart-inc]");
      const decBtn = e.target.closest("[data-cart-dec]");
      const remBtn = e.target.closest("[data-cart-remove]");
      if (incBtn) updateCartQty(incBtn.dataset.cartInc, 1);
      if (decBtn) updateCartQty(decBtn.dataset.cartDec, -1);
      if (remBtn) removeFromCart(remBtn.dataset.cartRemove);
    });

    els.clearCartBtn.addEventListener("click", () => clearCart(false));
    els.proceedCheckoutBtn.addEventListener("click", openCheckoutModal);

    // Checkout form submit
    els.checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("orderName").value.trim();
      const phone = document.getElementById("orderPhone").value.trim();
      const totalNum = calculateCartTotal();
      const totalStr = formatPrice(totalNum, true);

      const orderedProducts = state.cart
        .map((entry) => state.products.find((p) => p.id === entry.id))
        .filter(Boolean);
      const freeProducts = orderedProducts.filter((p) => Number(p.price) === 0);

      if (freeProducts.length > 0 && totalNum === 0) {
        els.checkoutSuccessText.textContent = t("checkout.freeSuccessBody", {
          name,
        });
      } else {
        els.checkoutSuccessText.textContent = t("checkout.successBody", {
          name,
          phone,
          total: totalStr,
        });
      }

      if (els.checkoutDownloads) {
        if (freeProducts.length > 0) {
          els.checkoutDownloads.classList.remove("hidden");
          els.checkoutDownloads.innerHTML = freeProducts
            .map(
              (prod) => `
              <div class="checkout-download-item">
                <span>${escapeHtml(localized(prod.title))}</span>
                <button type="button" class="btn btn-primary btn-sm" data-redownload="${escapeHtml(prod.id)}">
                  ${escapeHtml(t("checkout.downloadBtn"))}
                </button>
              </div>
            `
            )
            .join("");

          els.checkoutDownloads.querySelectorAll("[data-redownload]").forEach((btn) => {
            btn.addEventListener("click", () => {
              const target = freeProducts.find((p) => p.id === btn.dataset.redownload);
              triggerProductDownload(target);
            });
          });

          // Automatically trigger downloads for each free item
          freeProducts.forEach((prod, index) => {
            setTimeout(() => triggerProductDownload(prod), index * 450);
          });
        } else {
          els.checkoutDownloads.classList.add("hidden");
          els.checkoutDownloads.innerHTML = "";
        }
      }

      els.checkoutFormWrapper.classList.add("hidden");
      els.checkoutSuccess.classList.remove("hidden");
      clearCart(true);
    });

    // Admin open
    els.openAdminBtn.addEventListener("click", () => {
      renderAdminView();
      openModal(els.adminModal);
      if (!state.isAdminAuthed) {
        setTimeout(() => els.adminPassword.focus(), 180);
      }
    });

    // Admin login
    els.adminLoginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (els.adminPassword.value === ADMIN_PASSWORD) {
        state.isAdminAuthed = true;
        els.adminLoginError.classList.add("hidden");
        renderAdminView();
        showToast(t("toast.adminLoggedIn"));
      } else {
        els.adminLoginError.classList.remove("hidden");
        els.adminPassword.focus();
      }
    });

    // Admin logout
    els.adminLogoutBtn.addEventListener("click", () => {
      state.isAdminAuthed = false;
      resetAdminForm();
      renderAdminView();
    });

    // Admin reset default catalog
    els.adminResetDefaultsBtn.addEventListener("click", () => {
      if (!window.confirm(t("admin.confirmReset"))) return;
      state.products = DataStore.resetProducts();
      resetAdminForm();
      renderFilters();
      renderCatalog();
      renderAdminList();
      renderCart();
      showToast(t("toast.catalogReset"));
    });

    // Admin product form submit & cancel
    els.adminProductForm.addEventListener("submit", handleAdminProductSubmit);
    els.adminCancelEditBtn.addEventListener("click", resetAdminForm);

    // Admin list edit / delete
    els.adminItemsList.addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-admin-edit]");
      const delBtn = e.target.closest("[data-admin-delete]");
      if (editBtn) fillAdminFormForEdit(editBtn.dataset.adminEdit);
      if (delBtn) deleteProduct(delBtn.dataset.adminDelete);
    });

    // Close modals via close buttons or backdrop click
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.closeModal);
        closeModal(target);
      });
    });

    document.querySelectorAll(".modal-overlay").forEach((overlay) => {
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeModal(overlay);
      });
    });

    // Escape key closes open modals
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-overlay.is-open").forEach((m) => {
          closeModal(m);
        });
      }
    });
  }

  // =========================================================================
  // Initialize
  // =========================================================================

  function init() {
    applyTheme(state.theme);
    initRevealObserver();
    applyLanguage(state.lang, false);
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
