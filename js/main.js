/**
 * TWISTMS Real Estate - Homepage Controller
 */

(function () {
  "use strict";

  let currentFilter = "all";

  async function renderFeatured() {
    const container = document.getElementById("featured-listings-container");
    if (!container) return;

    const allFeatured = await API.getFeaturedListings();
    const featured = allFeatured.filter(i => currentFilter === "all" || i.type === currentFilter);
    if (!featured.length) {
      container.innerHTML = `<p style="grid-column:1/-1; text-align:center;">No featured listings available.</p>`;
      return;
    }

    container.innerHTML = featured.map((item, idx) => {
      const statusClass = item.status.toLowerCase() === "available" ? "available" : "sold";
      const statusLabel = item.status.toLowerCase() === "available" ? "For Sale" : "Sold";
      const rawImgs = (item.images && item.images.length) ? item.images : [{ src: "assets/images/hero-land.jpg", alt: item.title, caption: "Sample image" }];
      const imgs = rawImgs.slice(0, 5);
      const slidesHtml = imgs.map((im, i) => `<img src="${im.src}" alt="${im.alt || item.title}" data-caption="${im.caption || "Sample image"}" class="listing-image card-slide" loading="lazy" decoding="async">`).join("");
      const dotsHtml = imgs.length > 1
        ? `<button type="button" class="card-nav-btn prev" aria-label="Previous photo">&#8249;</button>
           <button type="button" class="card-nav-btn next" aria-label="Next photo">&#8250;</button>
           <div class="card-dots" role="tablist" aria-label="Listing photos">${imgs.slice(0, 2).map((_, i) => `<button type="button" class="card-dot ${i === 0 ? "active" : ""}" data-slide-to="${i}" aria-label="Photo ${i + 1}"></button>`).join("")}</div>
           <span class="card-photo-count">1 / ${imgs.length}</span>`
        : "";
      const tags = (item.tags || []).map(t => `<span class="tag-chip">${t}</span>`).join("");
      const detailUrl = `/p/${encodeURIComponent(item.id).replace(/%3A/gi, ":")}`;

      return `
        <article class="listing-card card-enter" data-href="${detailUrl}" tabindex="0" style="--stagger:${idx * 65}ms">
          <div class="listing-image-wrap" data-slide-idx="0" data-slide-count="${imgs.length}">
            <div class="card-slides">${slidesHtml}</div>
            <span class="badge-sample">${imgs[0].caption || "Sample image"}</span>
            <span class="badge-status ${statusClass}">${statusLabel}</span>
            <span class="badge-code">${item.id}</span>
            ${dotsHtml}
          </div>
          <div class="listing-body">
            <div class="listing-price">${item.price.formatted}</div>
            <h3 class="listing-title"><a href="${detailUrl}">${item.title}</a></h3>
            <div class="listing-location">${item.society}, ${item.city}</div>
            <div class="listing-tags">${tags}</div>
            <div class="listing-meta">
              <span class="listing-size">${item.size.display}</span>
              <div class="listing-actions">
                <a href="${detailUrl}" class="btn btn-outline btn-sm">Details</a>
                <button type="button" class="btn btn-whatsapp btn-sm btn-feat-wa" data-id="${item.id}">WhatsApp</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    container.querySelectorAll(".btn-feat-wa").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const target = API.findListingSync(btn.getAttribute("data-id"));
        if (target) {
          API.sendWhatsAppInquiry("listing", {
            id: target.id,
            title: target.title,
            price: target.price.formatted,
            society: target.society,
            city: target.city
          });
        }
      });
    });

    setTimeout(() => {
      container.querySelectorAll("[data-animate]").forEach(el => el.classList.add("is-visible"));
    }, 50);
  }

  function initHomeCalculator() {
    const priceSel = document.getElementById("calc-price-select");
    const downSel = document.getElementById("calc-down-select");
    const tenureSel = document.getElementById("calc-tenure-select");
    const monthlyEl = document.getElementById("calc-preview-monthly");
    const downEl = document.getElementById("calc-preview-down");
    const balEl = document.getElementById("calc-preview-balance");
    const waBtn = document.getElementById("calc-whatsapp-btn");

    if (!priceSel || !monthlyEl) return;

    let currentCalc = null;

    function updateCalc() {
      currentCalc = API.calculateInstallment(priceSel.value, downSel.value, tenureSel.value);
      monthlyEl.textContent = currentCalc.monthlyFormatted;
      monthlyEl.classList.remove("bump"); void monthlyEl.offsetWidth; monthlyEl.classList.add("bump");
      downEl.textContent = `${currentCalc.downPaymentFormatted} (${currentCalc.downPercent}%)`;
      balEl.textContent = currentCalc.balanceFormatted;
    }

    priceSel.addEventListener("change", updateCalc);
    downSel.addEventListener("change", updateCalc);
    tenureSel.addEventListener("change", updateCalc);

    waBtn?.addEventListener("click", () => {
      if (!currentCalc) updateCalc();
      API.sendWhatsAppInquiry("financing", {
        total: currentCalc.totalFormatted,
        downPayment: currentCalc.downPaymentFormatted,
        downPercent: currentCalc.downPercent,
        months: currentCalc.months,
        monthly: currentCalc.monthlyFormatted
      });
    });

    updateCalc();
  }

  function initFeaturedChips() {
    const chips = document.querySelectorAll(".chip-row .chip");
    chips.forEach(chip => chip.addEventListener("click", () => {
      chips.forEach(c => c.classList.toggle("active", c === chip));
      currentFilter = chip.dataset.filter;
      renderFeatured();
    }));
  }

  function initHeroSearchWidget() {
    const form = document.getElementById("hero-search-form");
    const modeInput = document.getElementById("search-mode");
    const typeInput = document.getElementById("search-type");
    const subtypeInput = document.getElementById("search-subtype");
    const submitBtn = document.getElementById("zsearch-submit-btn");
    const typeWrap = document.getElementById("zsearch-type-wrap");
    const trigger = document.getElementById("zsearch-type-trigger");
    const triggerLabel = document.getElementById("zsearch-type-label");
    const popover = document.getElementById("zsearch-type-popover");
    const rowBottom = document.getElementById("zsearch-row-bottom");
    const bedsWrap = document.getElementById("zsearch-beds-wrap");

    if (!form || !trigger || !popover) return;

    // 1. Buy / Rent toggle
    const priceSelect = document.getElementById("search-max-price");
    const buyPriceOptions = `
      <option value="any">Price Range</option>
      <option value="5000000">Up to PKR 50 Lakh</option>
      <option value="10000000">Up to PKR 1 Crore</option>
      <option value="25000000">Up to PKR 2.5 Crore</option>
      <option value="50000000">Up to PKR 5 Crore</option>
    `;
    const rentPriceOptions = `
      <option value="any">Monthly Rent</option>
      <option value="100000">Up to PKR 1 Lakh / mo</option>
      <option value="200000">Up to PKR 2 Lakh / mo</option>
      <option value="400000">Up to PKR 4 Lakh / mo</option>
      <option value="800000">Up to PKR 8 Lakh / mo</option>
      <option value="1500000">Up to PKR 15 Lakh / mo</option>
    `;

    const modeBtns = form.querySelectorAll(".zsearch-mode-btn");
    modeBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-mode") || "buy";
        modeBtns.forEach(b => {
          const isAct = b === btn;
          b.classList.toggle("active", isAct);
          b.setAttribute("aria-pressed", isAct ? "true" : "false");
        });
        if (modeInput) modeInput.value = mode;
        if (priceSelect) {
          priceSelect.innerHTML = mode === "rent" ? rentPriceOptions : buyPriceOptions;
        }
        form.setAttribute("action", "listings.html");
        if (submitBtn) submitBtn.textContent = "Search";
      });
    });

    // 2. Popover open/close
    function setOpen(open) {
      popover.hidden = !open;
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
    }

    trigger.addEventListener("click", e => {
      e.stopPropagation();
      setOpen(popover.hidden);
    });

    document.addEventListener("click", e => {
      if (!popover.hidden && typeWrap && !typeWrap.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && !popover.hidden) {
        setOpen(false);
        trigger.focus();
      }
    });

    // 3. Category Tabs (Homes / Plots / Commercial)
    const tabs = popover.querySelectorAll(".zsearch-tab");
    const panels = popover.querySelectorAll(".zsearch-panel");
    const opts = popover.querySelectorAll(".zsearch-opt");

    function updateBedsVisibility(tabName) {
      const showBeds = tabName === "homes";
      if (bedsWrap) bedsWrap.hidden = !showBeds;
      if (rowBottom) rowBottom.classList.toggle("no-beds", !showBeds);
    }

    function selectOption(optBtn, closeAfter) {
      opts.forEach(o => o.classList.toggle("active", o === optBtn));
      const tVal = optBtn.getAttribute("data-type") || "all";
      const sVal = optBtn.getAttribute("data-subtype") || "";
      const lbl = optBtn.getAttribute("data-label") || "Homes";
      if (typeInput) typeInput.value = tVal;
      if (subtypeInput) subtypeInput.value = sVal;
      if (triggerLabel) triggerLabel.textContent = lbl;
      if (closeAfter) setOpen(false);
    }

    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-tab") || "homes";
        tabs.forEach(t => {
          const isAct = t === tab;
          t.classList.toggle("active", isAct);
          t.setAttribute("aria-selected", isAct ? "true" : "false");
        });
        panels.forEach(p => {
          const match = p.getAttribute("data-panel") === target;
          p.hidden = !match;
          p.classList.toggle("active", match);
        });
        updateBedsVisibility(target);
        const firstOpt = popover.querySelector(`.zsearch-panel[data-panel="${target}"] .zsearch-opt`);
        if (firstOpt) selectOption(firstOpt, false);
      });
    });

    opts.forEach(opt => {
      opt.addEventListener("click", () => {
        selectOption(opt, true);
      });
    });

    // 4. Cascading Province Buttons -> Division -> District -> Tehsil
    const provBtns = form.querySelectorAll(".zsearch-prov-btn");
    const heroCascade = window.PK_LOCATIONS
      ? window.PK_LOCATIONS.initCascade({
          mode: "filter",
          provinceEl: document.getElementById("search-province"),
          divisionEl: document.getElementById("search-division"),
          districtEl: document.getElementById("search-district"),
          tehsilEl: document.getElementById("search-tehsil"),
          onChange: vals => {
            provBtns.forEach(b => {
              b.classList.toggle("active", b.getAttribute("data-province") === vals.province);
            });
          }
        })
      : null;

    provBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const prov = btn.getAttribute("data-province") || "all";
        provBtns.forEach(b => b.classList.toggle("active", b === btn));
        if (heroCascade) heroCascade.setValues({ province: prov }, false);
      });
    });

    // 5. Clean Form Submit (Buy & Rent -> listings.html)
    form.addEventListener("submit", e => {
      e.preventDefault();
      const mode = modeInput ? modeInput.value : "buy";
      const reg = heroCascade ? heroCascade.getValues() : { province: "all", division: "all", district: "all", tehsil: "all" };
      const type = typeInput ? typeInput.value : "all";
      const subtype = subtypeInput ? subtypeInput.value : "";
      const loc = (document.getElementById("search-location")?.value || "").trim();
      const size = document.getElementById("search-size")?.value || "any";
      const beds = document.getElementById("search-beds")?.value || "any";
      const maxPrice = document.getElementById("search-max-price")?.value || "any";

      const qs = new URLSearchParams();
      qs.set("purpose", mode === "rent" ? "rent" : "buy");
      if (reg.province && reg.province !== "all") qs.set("province", reg.province);
      if (reg.division && reg.division !== "all") qs.set("division", reg.division);
      if (reg.district && reg.district !== "all") qs.set("district", reg.district);
      if (reg.tehsil && reg.tehsil !== "all") qs.set("tehsil", reg.tehsil);
      if (subtype && subtype !== "all") {
        qs.set("subtype", subtype);
      } else if (type && type !== "all") {
        qs.set("type", type);
      }
      if (loc) qs.set("search", loc);
      if (size && size !== "any") qs.set("size", size);
      if (bedsWrap && !bedsWrap.hidden && beds && beds !== "any") qs.set("beds", beds);
      if (maxPrice && maxPrice !== "any") qs.set("maxPrice", maxPrice);
      window.location.href = `listings.html?${qs.toString()}`;
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeroSearchWidget();
    initFeaturedChips();
    renderFeatured();
    initHomeCalculator();
  });
})();
