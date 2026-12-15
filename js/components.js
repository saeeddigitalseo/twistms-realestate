/**
 * TWISTMS Real Estate - Shared UI Components
 * Injects Header, Footer, Mobile Navigation Drawer, Theme Toggle, and Sticky WhatsApp/Call Bars.
 */

(function () {
  "use strict";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("twistms_theme", theme);
    } catch (e) {}
  }

  function initTheme() {
    let saved = "light";
    try {
      saved = localStorage.getItem("twistms_theme") || "light";
    } catch (e) {}
    applyTheme(saved);
  }

  function isActive(href, currentPath) {
    const parts = href.split("?");
    const a = parts[0].replace(/\.html$/i, "") || "index";
    const b = (currentPath || "index").replace(/\.html$/i, "") || "index";
    if (a !== b) return false;
    return parts[1] ? window.location.search.indexOf(parts[1]) !== -1 : true;
  }

  function renderHeader() {
    const root = document.getElementById("header-placeholder");
    if (!root) return;

    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    const navItems = [
      { label: "Home", href: "index.html" },
      { label: "Listings", href: "listings.html" },
      { label: "Installments", href: "financing.html" },
      { label: "About", href: "about.html" },
      { label: "Contact", href: "contact.html" }
    ];

    const desktopLinks = navItems
      .map(item => `<a href="${item.href}" class="nav-link ${isActive(item.href, currentPath) ? "active" : ""}">${item.label}</a>`)
      .join("");

    const mobileLinks = navItems
      .map(item => `<a href="${item.href}" class="mobile-nav-link ${isActive(item.href, currentPath) ? "active" : ""}"><span>${item.label}</span><span aria-hidden="true" style="opacity:.45;">&rarr;</span></a>`)
      .join("");

    root.innerHTML = `
      <a href="#main-content" class="skip-link">Skip to main content</a>
      <header class="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand-link" aria-label="TWISTMS Real Estate Home">
            <img src="${SITE_DATA.assets.logoMark}" alt="TWISTMS Logo" class="brand-logo-img" onerror="this.style.display='none'">
            <div class="brand-text-wrap">
              <span class="brand-name">${SITE_DATA.business.name}</span>
            </div>
          </a>

          <nav class="nav-desktop" aria-label="Primary Navigation">
            ${desktopLinks}
          </nav>

          <div class="header-actions">
            <button type="button" id="theme-toggle-btn" class="icon-btn" aria-label="Toggle Light and Dark Mode" title="Toggle Theme">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
            </button>
            <a href="sell.html" class="btn btn-gold btn-sm header-cta-desktop">List Your Property</a>
            <button type="button" id="mobile-menu-open" class="icon-btn mobile-menu-btn" aria-label="Open Navigation Menu">
              <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            </button>
          </div>
        </div>
      </header>

      <!-- Mobile Drawer -->
      <div id="mobile-drawer" class="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile Menu">
        <div class="mobile-drawer-panel">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="font-family:var(--font-heading); font-size:1.1rem; color:var(--color-primary);">TWISTMS Menu</strong>
            <button type="button" id="mobile-menu-close" class="icon-btn" aria-label="Close Menu">&times;</button>
          </div>
          <nav class="mobile-nav-list">
            ${mobileLinks}
            <a href="sell.html" class="btn btn-gold btn-block" style="margin-top:0.75rem;">List Your Property</a>
          </nav>
          <div style="margin-top:auto; padding-top:1rem; border-top:1px solid var(--border-color-subtle); font-size:0.85rem; display:flex; flex-direction:column; gap:0.5rem;">
            <div>
              <div>Direct Phone / WhatsApp:</div>
              <a href="${SITE_DATA.contact.phoneTel}" style="font-weight:700; color:var(--color-gold);">${SITE_DATA.contact.phoneFormatted}</a>
            </div>
            <a href="${SITE_DATA.contact.whatsappCommunity}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm btn-block">Join WhatsApp Community</a>
          </div>
        </div>
      </div>
    `;

    document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });

    const drawer = document.getElementById("mobile-drawer");
    const setDrawer = open => {
      if (!drawer) return;
      drawer.classList.toggle("open", open);
      document.body.classList.toggle("drawer-open", open);
    };
    document.getElementById("mobile-menu-open")?.addEventListener("click", () => setDrawer(true));
    document.getElementById("mobile-menu-close")?.addEventListener("click", () => setDrawer(false));
    drawer?.addEventListener("click", e => {
      if (e.target === drawer) setDrawer(false);
    });
    drawer?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setDrawer(false)));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && drawer?.classList.contains("open")) setDrawer(false);
    });
  }

  function renderFooter() {
    const root = document.getElementById("footer-placeholder");
    if (!root) return;

    root.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:1rem;">
                <img src="${SITE_DATA.assets.logoMark}" alt="TWISTMS Logo" style="width:48px; height:48px; border-radius:50%; border:2px solid var(--color-gold);" onerror="this.style.display='none'">
                <div>
                  <div style="font-family:var(--font-heading); font-size:1.25rem; font-weight:700; color:#ffffff;">${SITE_DATA.business.name}</div>
                </div>
              </div>
              <p style="font-size:0.9rem; color:#c8d4c5; line-height:1.6;">
                ${SITE_DATA.business.description}
              </p>
            </div>

            <div>
              <h3 class="footer-heading">Company</h3>
              <ul class="footer-links">
                <li><a href="about.html">About TWISTMS</a></li>
                <li><a href="contact.html">Contact Us</a></li>
                <li><a href="privacy.html">Privacy Policy</a></li>
                <li><a href="terms.html">Terms of Service</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">Contact &amp; Offices</h3>
              <p style="font-size:0.9rem; margin-bottom:0.5rem;">
                <strong>Phone / WhatsApp:</strong><br>
                <a href="${SITE_DATA.contact.phoneTel}" style="color:var(--color-gold); font-weight:700;">${SITE_DATA.contact.phoneFormatted}</a>
              </p>
              <p style="font-size:0.9rem; margin-bottom:0.65rem; line-height:1.55;">
                <strong>Email:</strong><br>
                <a href="${SITE_DATA.contact.emailHref}" style="color:var(--color-gold); font-weight:600; word-break:break-word;">${SITE_DATA.contact.email}</a><br>
                <a href="${SITE_DATA.contact.secondaryEmailHref}" style="color:var(--color-gold); font-weight:600; word-break:break-word;">${SITE_DATA.contact.secondaryEmail}</a>
              </p>
              <div class="footer-office">
                <strong>Lahore Office (HQ)</strong>
                <span>3rd Floor, Siddiq Trade Centre, Gulberg III, Lahore</span>
              </div>
              <div class="footer-office">
                <strong>Islamabad Office (Capital)</strong>
                <span>Executive Heights, Blue Area, Islamabad</span>
              </div>
              <p class="footer-hours">Mon&ndash;Sat, 9:00 AM &ndash; 7:30 PM</p>
              <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                <a href="${SITE_DATA.contact.facebook}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="color:#fff; border-color:rgba(255,255,255,0.3);">Facebook</a>
                <a href="${SITE_DATA.contact.tiktok}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="color:#fff; border-color:rgba(255,255,255,0.3);">TikTok</a>
                <a href="${SITE_DATA.contact.whatsappCommunity}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">WhatsApp Community</a>
              </div>
            </div>

            <div>
              <h3 class="footer-heading">Office Locations</h3>
              <div class="footer-map-tabs" role="tablist" aria-label="Select office map">
                <button type="button" role="tab" aria-selected="true" class="footer-map-tab active" data-office-idx="0">Lahore HQ</button>
                <button type="button" role="tab" aria-selected="false" class="footer-map-tab" data-office-idx="1">Islamabad</button>
              </div>
              <div class="footer-map-frame">
                <iframe id="footer-office-iframe" title="TWISTMS Office Location Map" src="${SITE_DATA.business.offices[0].mapEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
              </div>
              <a id="footer-office-map-link" href="${SITE_DATA.business.offices[0].mapLink}" target="_blank" rel="noopener noreferrer" class="footer-map-link">Open Lahore HQ in Google Maps <span aria-hidden="true">&rarr;</span></a>
            </div>
          </div>

          <div class="footer-bottom">
            <div>&copy; ${new Date().getFullYear()} ${SITE_DATA.business.name}. All rights reserved.</div>
            <div class="footer-credit">
              <span class="footer-credit-label">Developed by</span>
              <span class="footer-agency">
                <img src="assets/logo/quantaxore-mark.png" alt="QuantaXore" class="footer-agency-logo" width="22" height="22" loading="lazy">
                <span class="footer-agency-name">Quanta<span>Xore</span></span>
              </span>
              <span class="footer-credit-sep" aria-hidden="true">&bull;</span>
              <span class="footer-credit-label">Developer:</span>
              <a href="https://www.linkedin.com/in/muhammad-saeed01" target="_blank" rel="noopener noreferrer" class="footer-dev-link" title="M. Saeed on LinkedIn">
                <span>M. Saeed</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      <!-- Back to Top Button -->
      <button type="button" id="back-to-top-btn" class="back-to-top" aria-label="Back to top" title="Back to top">
        <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"></polyline></svg>
      </button>

      <!-- Floating Desktop WhatsApp Button -->
      <a href="${SITE_DATA.contact.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="floating-wa-btn" aria-label="Chat on WhatsApp" title="WhatsApp ${SITE_DATA.contact.phoneFormatted}">
        <svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
      </a>

      <!-- Sticky Mobile Bottom Bar -->
      <div class="mobile-sticky-bar">
        <a href="${SITE_DATA.contact.phoneTel}" class="btn btn-primary" style="flex:1;">
          <svg width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          <span>Call Now</span>
        </a>
        <a href="${SITE_DATA.contact.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="flex:1;">
          <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
          <span>WhatsApp</span>
        </a>
      </div>
    `;

    const mapIframe = document.getElementById("footer-office-iframe");
    const mapLink = document.getElementById("footer-office-map-link");
    root.querySelectorAll(".footer-map-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        const idx = Number(tab.getAttribute("data-office-idx")) || 0;
        const office = SITE_DATA.business.offices[idx];
        if (!office || !mapIframe) return;
        root.querySelectorAll(".footer-map-tab").forEach(t => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", active);
        });
        mapIframe.src = office.mapEmbed;
        if (mapLink) {
          mapLink.href = office.mapLink;
          mapLink.innerHTML = `Open ${office.city} Office in Google Maps <span aria-hidden="true">&rarr;</span>`;
        }
      });
    });
  }

  function initScrollObserver() {
    const items = document.querySelectorAll("[data-animate]");
    if (!("IntersectionObserver" in window)) {
      items.forEach(el => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    items.forEach(el => obs.observe(el));
  }

  initTheme();
  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    initScrollObserver();
  });
})();
