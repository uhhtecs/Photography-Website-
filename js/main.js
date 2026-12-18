/* ---------- SETTINGS: edit these ---------- */
const CONFIG = {
  email: "YOUR-BUSINESS-EMAIL@example.com", // replace with your real business email
  formEndpoint: ""                          // optional: Formspree URL, e.g. "https://formspree.io/f/xxxxxxx"
};
/* ------------------------------------------ */
const $ = (s, el = document) => el.querySelector(s);

// Email placeholder -> real email everywhere
document.querySelectorAll("[data-email]").forEach(a => { a.href = "mailto:" + CONFIG.email; a.textContent = CONFIG.email; });
$("#yr").textContent = new Date().getFullYear();

// Hero name: letter-by-letter reveal
const nm = $("#heroName");
nm.innerHTML = [...nm.textContent].map((c, i) => `<span style="--i:${i}" aria-hidden="true">${c}</span>`).join("");

// Nav: solid on scroll + mobile menu
const nav = $("#nav"), burger = $("#burger"), menu = $("#menu");
const onScroll = () => nav.classList.toggle("solid", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
const setMenu = open => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); document.body.style.overflow = open ? "hidden" : ""; };
burger.onclick = () => setMenu(!menu.classList.contains("open"));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Gallery
const gal = $("#gallery"), fil = $("#filters");
let current = "all", shown = [];
fil.innerHTML = CATEGORIES.map(c => `<button role="tab" data-c="${c.id}" class="${c.id === "all" ? "on" : ""}">${c.label}</button>`).join("");
fil.onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  fil.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
  current = b.dataset.c; render();
};
function render() {
  shown = PHOTOS.filter(p => current === "all" || p.categories.includes(current));
  if (!shown.length) {
    const label = CATEGORIES.find(c => c.id === current).label.toLowerCase();
    gal.innerHTML = `<div class="empty">New ${label} work is on the way. <a href="#book">Book a ${label} session</a> or follow along on <a href="https://www.instagram.com/shotbytecc/" target="_blank" rel="noopener">Instagram</a>.</div>`;
    return;
  }
  gal.innerHTML = shown.map((p, i) => `<button class="item" style="--d:${i * .07}s" data-i="${i}" data-title="${p.title}" aria-label="View ${p.title}"><img src="${p.src}" alt="${p.alt}" width="${p.w}" height="${p.h}" loading="lazy"></button>`).join("");
}
gal.onclick = e => { const b = e.target.closest(".item"); if (b) openLB(+b.dataset.i); };
render();

// Lightbox
const lb = $("#lb"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
let idx = 0, lastFocus;
function show(i) {
  idx = (i + shown.length) % shown.length;
  const p = shown[idx]; lbImg.src = p.src; lbImg.alt = p.alt; lbCap.textContent = p.title;
  lbImg.style.animation = "none"; void lbImg.offsetWidth; lbImg.style.animation = "";
  $("#lbP").hidden = $("#lbN").hidden = shown.length < 2;
}
function openLB(i) { lastFocus = document.activeElement; lb.hidden = false; document.body.style.overflow = "hidden"; show(i); $("#lbX").focus(); }
function closeLB() { lb.hidden = true; document.body.style.overflow = ""; lastFocus && lastFocus.focus(); }
$("#lbX").onclick = closeLB; $("#lbP").onclick = () => show(idx - 1); $("#lbN").onclick = () => show(idx + 1);
lb.onclick = e => { if (e.target === lb) closeLB(); };
addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLB(); if (e.key === "ArrowLeft") show(idx - 1); if (e.key === "ArrowRight") show(idx + 1);
});
let tx = 0;
lb.addEventListener("touchstart", e => tx = e.touches[0].clientX, { passive: true });
lb.addEventListener("touchend", e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) show(idx + (d < 0 ? 1 : -1)); });

// Booking form
const form = $("#bookForm"), status = $("#formStatus");
$("#dateField").min = new Date().toISOString().split("T")[0];
const say = (m, err) => { status.textContent = m; status.classList.toggle("err", !!err); };
form.addEventListener("submit", async e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const text = `Booking request for ShotByTecc\n\nName: ${d.name}\nEmail: ${d.email}\nType: ${d.type}\nPreferred date: ${d.date || "Flexible"}\n\n${d.message}`;
  if (CONFIG.formEndpoint) {
    say("Sending...");
    try {
      const r = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
      if (!r.ok) throw 0;
      form.reset(); say("Thank you! Your request was sent and I'll be in touch soon.");
    } catch { say("Something went wrong. Please DM @shotbytecc on Instagram instead.", true); }
  } else if (CONFIG.email.includes("YOUR-BUSINESS-EMAIL")) {
    try { await navigator.clipboard.writeText(text); } catch {}
    say("Booking email isn't connected yet. Your request was copied. Please send it by DM to @shotbytecc on Instagram.", true);
  } else {
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Booking request: " + d.type)}&body=${encodeURIComponent(text)}`;
    say("Opening your email app with your request ready to send.");
  }
});
