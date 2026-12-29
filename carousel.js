/* =============================================================================
 * carousel.js — the featured-games carousel on the front page.
 *
 * THE SCROLLER ITSELF IS CSS. .car-track is a scroll-snap flex row, so swipe,
 * trackpad, keyboard and the scrollbar already work with this file absent. All
 * this adds is the arrows, the dots and auto-advance — which is why the arrows
 * and dots ship with `hidden` on them in the HTML and are revealed here. A
 * control that does nothing because a script failed to load is worse than no
 * control at all.
 * ========================================================================== */
(function () {
  const car = document.getElementById("car");
  const track = document.getElementById("car-track");
  if (!car || !track) return;

  const slides = Array.from(track.querySelectorAll(".car-slide"));
  if (slides.length < 2) return;

  const prev = car.querySelector(".car-prev");
  const next = car.querySelector(".car-next");
  const dots = car.querySelector(".car-dots");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  let index = 0;

  /* Measured from the slides rather than assumed, because the gap and the border
   * both count and hard-coding the track width drifts the moment either changes. */
  function step() {
    return slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth;
  }

  function goTo(i, smooth) {
    index = (i + slides.length) % slides.length;
    track.scrollTo({
      left: index * step(),
      behavior: smooth && !reduce.matches ? "smooth" : "auto",
    });
    paint();
  }

  function paint() {
    if (dots) {
      Array.from(dots.children).forEach((d, i) =>
        d.setAttribute("aria-selected", String(i === index)));
    }
    /* The track is a live region; only the current slide should be announced. */
    slides.forEach((s, i) => s.toggleAttribute("inert", i !== index));
  }

  // ---- dots ----------------------------------------------------------------
  if (dots) {
    slides.forEach((s, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "car-dot";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", String(i === 0));
      b.setAttribute("aria-label", (s.getAttribute("aria-label") || "Slide " + (i + 1)));
      b.addEventListener("click", () => { stop(); goTo(i, true); });
      dots.appendChild(b);
    });
    dots.hidden = false;
  }

  // ---- arrows --------------------------------------------------------------
  if (prev && next) {
    prev.hidden = next.hidden = false;
    prev.addEventListener("click", () => { stop(); goTo(index - 1, true); });
    next.addEventListener("click", () => { stop(); goTo(index + 1, true); });
  }

  // ---- keyboard, on the track itself (it is focusable) ---------------------
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { stop(); goTo(index - 1, true); e.preventDefault(); }
    if (e.key === "ArrowRight") { stop(); goTo(index + 1, true); e.preventDefault(); }
  });

  /* Follow a scroll the user drove themselves, so the dots stay honest after a
   * swipe. Debounced: scroll fires continuously and this only cares where it
   * settled. */
  let settle;
  track.addEventListener("scroll", () => {
    clearTimeout(settle);
    settle = setTimeout(() => {
      const i = Math.round(track.scrollLeft / step());
      if (i !== index && i >= 0 && i < slides.length) { index = i; paint(); }
    }, 90);
  }, { passive: true });

  // ---- auto-advance --------------------------------------------------------
  /* Off entirely for prefers-reduced-motion: a carousel that moves on its own is
   * exactly the thing that setting is asking us not to do. */
  let timer = null;
  const DWELL = 7000;

  function start() {
    if (timer || reduce.matches) return;
    timer = setInterval(() => goTo(index + 1, true), DWELL);
  }
  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  car.addEventListener("mouseenter", stop);
  car.addEventListener("mouseleave", start);
  car.addEventListener("focusin", stop);
  car.addEventListener("pointerdown", stop);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

  // A resize changes the step, so the current slide has to be re-pinned.
  let rt;
  window.addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => goTo(index, false), 150);
  });

  paint();
  start();
})();
