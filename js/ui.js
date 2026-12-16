/**
 * TWISTMS Real Estate - UI motion & interaction
 * Scroll progress, header state, count-up, staggered reveals, 3D tilt.
 * Motion respects prefers-reduced-motion.
 */
(function () {
  "use strict";
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function scrollUI() {
    const header = document.querySelector(".site-header");
    const bar = document.querySelector(".scroll-progress");
    const chips = document.querySelector(".hero-chips");
    let ticking = false;
    function update() {
      const y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      const topBtn = document.getElementById("back-to-top-btn");
      if (header) header.classList.toggle("scrolled", y > 8);
      if (bar) bar.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
      if (topBtn) topBtn.classList.toggle("show", y > 360);
      if (chips && !reduce && window.innerWidth > 1000 && y < 750) {
        chips.style.transform = "translate3d(0," + (y * 0.08).toFixed(1) + "px,0)";
      }
      ticking = false;
    }
    update();
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    document.addEventListener("click", e => {
      if (e.target.closest && e.target.closest("#back-to-top-btn")) {
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }
    });
  }

  function stagger() {
    document.querySelectorAll(".cat-grid, .why-grid, .cities-grid, .split-cta, .process-steps, .office-showcase").forEach(group => {
      Array.from(group.children).forEach((el, i) => { el.style.transitionDelay = (i * 75) + "ms"; });
    });
  }

  function countUp() {
    const nodes = document.querySelectorAll("[data-count]");
    if (!nodes.length || reduce || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target, end = Number(el.dataset.count) || 0, t0 = performance.now(), dur = 1300;
        (function tick(t) {
          const p = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(end * eased);
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
        obs.unobserve(el);
      });
    }, { threshold: 0.6 });
    nodes.forEach(n => { n.textContent = "0"; io.observe(n); });
  }

  function tilt() {
    if (reduce || !finePointer) return;
    document.addEventListener("pointermove", e => {
      const el = e.target.closest && e.target.closest(".tilt, .listing-card");
      document.querySelectorAll(".tilt-active").forEach(a => { if (a !== el) { a.classList.remove("tilt-active"); a.style.transform = ""; } });
      if (!el) return;
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.classList.add("tilt-active");
      el.style.transform = "perspective(900px) rotateX(" + (-y * 5).toFixed(2) + "deg) rotateY(" + (x * 6).toFixed(2) + "deg) translateY(-4px)";
    }, { passive: true });
    document.addEventListener("pointerleave", () => {
      document.querySelectorAll(".tilt-active").forEach(a => { a.classList.remove("tilt-active"); a.style.transform = ""; });
    });
  }

  function cardSliders() {
    function goToSlide(wrap, nextIdx) {
      const count = Number(wrap.getAttribute("data-slide-count")) || 1;
      if (count <= 1) return;
      const idx = ((nextIdx % count) + count) % count;
      wrap.scrollLeft = 0;
      wrap.setAttribute("data-slide-idx", String(idx));
      const track = wrap.querySelector(".card-slides");
      if (track) track.style.transform = "translate3d(-" + (idx * 100) + "%, 0, 0)";
      const dots = wrap.querySelectorAll(".card-dot");
      if (dots.length) {
        const activeDot = idx % dots.length;
        dots.forEach((d, i) => d.classList.toggle("active", i === activeDot));
      }
      const counter = wrap.querySelector(".card-photo-count");
      if (counter) counter.textContent = (idx + 1) + " / " + count;
      const slides = wrap.querySelectorAll(".card-slide");
      const badge = wrap.querySelector(".badge-sample");
      if (badge && slides[idx]) {
        const cap = slides[idx].getAttribute("data-caption");
        if (cap) badge.textContent = cap;
      }
    }

    document.addEventListener("click", e => {
      const navBtn = e.target.closest && e.target.closest(".card-nav-btn");
      if (navBtn) {
        e.preventDefault();
        e.stopPropagation();
        const wrap = navBtn.closest(".listing-image-wrap");
        if (!wrap) return;
        const cur = Number(wrap.getAttribute("data-slide-idx")) || 0;
        goToSlide(wrap, cur + (navBtn.classList.contains("next") ? 1 : -1));
        return;
      }
      const dot = e.target.closest && e.target.closest(".card-dot");
      if (dot) {
        e.preventDefault();
        e.stopPropagation();
        const wrap = dot.closest(".listing-image-wrap");
        if (!wrap) return;
        goToSlide(wrap, Number(dot.getAttribute("data-slide-to")) || 0);
      }
    }, true);

    let touchStartX = 0, touchStartY = 0, touchWrap = null, touchCard = null;
    document.addEventListener("touchstart", e => {
      if (!e.touches || e.touches.length !== 1) return;
      const card = e.target.closest && e.target.closest(".listing-card");
      if (!card) return;
      const wrap = card.querySelector(".listing-image-wrap[data-slide-count]");
      if (!wrap || (Number(wrap.getAttribute("data-slide-count")) || 1) <= 1) return;
      const t = e.touches[0];
      const r = wrap.getBoundingClientRect();
      if (t.clientX >= r.left && t.clientX <= r.right && t.clientY >= r.top && t.clientY <= r.bottom) {
        touchStartX = t.clientX;
        touchStartY = t.clientY;
        touchWrap = wrap;
        touchCard = card;
      }
    }, { passive: true });

    document.addEventListener("touchend", e => {
      if (!touchWrap || !e.changedTouches || !e.changedTouches.length) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
        const cur = Number(touchWrap.getAttribute("data-slide-idx")) || 0;
        goToSlide(touchWrap, cur + (dx < 0 ? 1 : -1));
        if (touchCard) touchCard.dataset.justSwiped = String(Date.now());
      }
      touchWrap = null;
      touchCard = null;
    }, { passive: true });
  }

  function clickableCards() {
    document.addEventListener("click", e => {
      const card = e.target.closest && e.target.closest(".listing-card[data-href]");
      if (!card) return;
      if (card.dataset.justSwiped && Date.now() - Number(card.dataset.justSwiped) < 400) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if (e.target.closest("a, button, input, select, textarea, label")) return;
      if (window.getSelection && window.getSelection().toString().trim()) return;
      const href = card.getAttribute("data-href");
      if (!href) return;
      if (e.metaKey || e.ctrlKey) {
        window.open(href, "_blank", "noopener");
      } else {
        window.location.href = href;
      }
    });
    document.addEventListener("auxclick", e => {
      if (e.button !== 1) return;
      const card = e.target.closest && e.target.closest(".listing-card[data-href]");
      if (!card || e.target.closest("a, button")) return;
      const href = card.getAttribute("data-href");
      if (href) {
        e.preventDefault();
        window.open(href, "_blank", "noopener");
      }
    });
    document.addEventListener("keydown", e => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target;
      if (!card || !card.matches || !card.matches(".listing-card[data-href]")) return;
      const href = card.getAttribute("data-href");
      if (href) {
        e.preventDefault();
        window.location.href = href;
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    scrollUI(); stagger(); countUp(); tilt(); cardSliders(); clickableCards();
  });
})();
