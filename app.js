/* ===== BLACKOUT V1 — Shared Header, Footer, Quote Drawer & Interactions ===== */
(function () {
  const NAV_ITEMS = [
    { href: "machines.html", label: "Machines" },
    { href: "attachments.html", label: "Attachments" },
    { href: "wraps.html", label: "Wraps" },
    { href: "land-work.html", label: "Land Work" },
    { href: "gallery.html", label: "Gallery" },
    { href: "contact.html", label: "Contact" },
  ];

  const currentFile = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  // Populate logo images
  if (window.BLACKOUT_LOGO) {
    document.querySelectorAll("[data-logo]").forEach((img) => {
      img.src = window.BLACKOUT_LOGO;
    });
  }

  // Populate shared V1 photos from window.IMGS
  if (window.IMGS) {
    document.querySelectorAll("[data-img]").forEach((el) => {
      const key = el.getAttribute("data-img");
      if (window.IMGS[key]) el.src = window.IMGS[key];
    });
  }

  // Populate shared V1 line-art SVGs from window.SVG
  if (window.SVG) {
    document.querySelectorAll("[data-svg]").forEach((el) => {
      const key = el.getAttribute("data-svg");
      if (window.SVG[key]) el.innerHTML = window.SVG[key];
    });
  }

  // Render Header
  const hdrMount = document.getElementById("site-header");
  if (hdrMount) {
    const navLinks = NAV_ITEMS.map((item) => {
      const active = currentFile === item.href ? ' class="is-active" aria-current="page"' : "";
      return `<a href="${item.href}"${active}>${item.label}</a>`;
    }).join("");

    const mobileLinks = NAV_ITEMS.map((item) => {
      const active = currentFile === item.href ? ' class="wide is-active" aria-current="page"' : ' class="wide"';
      return `<a href="${item.href}"${active}>${item.label}</a>`;
    }).join("");

    hdrMount.innerHTML = `
      <header class="hdr solid" id="hdr">
        <a class="hdr-logo" href="index.html" aria-label="Blackout Equipment Home">
          <img src="${window.BLACKOUT_LOGO || ""}" alt="BLACKOUT">
        </a>
        <nav class="hdr-nav" aria-label="Primary">${navLinks}</nav>
        <button class="hdr-q" id="qOpen" type="button" aria-label="Open quote list">Quote list <b id="qN">0</b></button>
        <button class="burger" id="burger" type="button" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span></button>
      </header>
      <div class="menu" id="menu" aria-hidden="true">
        ${mobileLinks}
        <p class="mono">Blackout Equipment · V1 Approved</p>
      </div>
    `;
  }

  // Render Footer
  const ftMount = document.getElementById("site-footer");
  if (ftMount) {
    const ftNav = NAV_ITEMS.map((item) => `<a href="${item.href}">${item.label}</a>`).join("");
    ftMount.innerHTML = `<footer class="ft">
  <div class="wrap ft-grid">
    <div><h4>Blackout Equipment</h4><ul><li>Pre-owned skid steers, track loaders and front attachments.</li><li>Indianapolis, Indiana</li><li>blackoutequip.com</li></ul></div>
    <div><h4>Shop</h4><ul><li><a class="uline" href="machines.html">Machines</a></li><li><a class="uline" href="attachments.html">Attachments</a></li><li><a class="uline" href="wraps.html">Wraps</a></li><li><a class="uline" href="land-work.html">Land Work</a></li><li><a class="uline" href="gallery.html">Gallery</a></li><li><a class="uline" href="contact.html">Contact</a></li></ul></div>
    <div><h4>Contact</h4><ul><li>Louis Samuels</li><li>Phone <span class="smp">To be supplied</span></li><li>Email <span class="smp">To be supplied</span></li></ul></div>
  </div>
  <div class="ft-big" data-rv="wipe"><img src="${window.BLACKOUT_LOGO || ""}" alt=""></div>
  <div class="ft-base mono"><span>© Blackout Equipment</span><span>Indianapolis, IN</span></div>
</footer>`;
  }

  // Render Quote Drawer
  const dlgMount = document.getElementById("site-quote");
  if (dlgMount) {
    dlgMount.innerHTML = `
      <div class="dlg" id="dlg" role="dialog" aria-modal="true" aria-labelledby="dlgTitle">
        <div class="dlg-bg" id="dlgBg"></div>
        <div class="dlg-p">
          <div class="dlg-h">
            <div>
              <p class="mono" style="color:var(--signal)">Quote List</p>
              <h2 class="wide" id="dlgTitle" style="font-size:clamp(24px,3vw,34px);margin-top:4px">Request a quote</h2>
            </div>
            <button class="dlg-x" id="dlgX" type="button" aria-label="Close quote drawer">✕</button>
          </div>
          <div class="dlg-b">
            <div class="dlg-list" id="dlgList"></div>
            <form id="qForm" novalidate>
              <div class="fld">
                <label class="mono" for="qName">Your Name</label>
                <input id="qName" name="name" type="text" required placeholder="Full name">
              </div>
              <div class="fld">
                <label class="mono" for="qPhone">Phone or Email</label>
                <input id="qPhone" name="contact" type="text" required placeholder="Best number or email">
              </div>
              <div class="fld">
                <label class="mono" for="qNotes">Notes / Delivery Location</label>
                <textarea id="qNotes" name="notes" rows="3" placeholder="Machine interest, attachment compatibility, wrap or land work details"></textarea>
              </div>
              <button class="btn btn-sig" type="submit" style="width:100%"><span>Send Quote Request</span><span class="ar"></span></button>
              <p class="mono" id="qStatus" style="margin-top:12px;color:var(--dust)"></p>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  // Quote state in localStorage
  const STORAGE_KEY = "blackout_v1_quote_items";
  function getQuote() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }
  function saveQuote(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    renderQuote();
  }

  function renderQuote() {
    const items = getQuote();
    const qN = document.getElementById("qN");
    const qOpen = document.getElementById("qOpen");
    const dlgList = document.getElementById("dlgList");
    if (qN) qN.textContent = String(items.length);
    if (qOpen) {
      qOpen.classList.remove("bump");
      void qOpen.offsetWidth;
      qOpen.classList.add("bump");
    }
    if (dlgList) {
      if (!items.length) {
        dlgList.innerHTML = '<p class="mono" style="color:var(--dust);padding:12px 0">No items added yet. Use "+ Quote" on any machine, attachment, or service.</p>';
      } else {
        dlgList.innerHTML = items
          .map(
            (item, idx) => `
          <div class="dlg-item">
            <div>
              <strong>${item.name}</strong>
              <div class="mono" style="color:var(--dust);font-size:10px;margin-top:2px">${item.cat || "Equipment"}</div>
            </div>
            <button type="button" data-rm="${idx}" aria-label="Remove ${item.name}">✕</button>
          </div>`
          )
          .join("");
        dlgList.querySelectorAll("[data-rm]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const list = getQuote();
            list.splice(Number(btn.getAttribute("data-rm")), 1);
            saveQuote(list);
          });
        });
      }
    }
  }

  // Global add-to-quote handler
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-quote]");
    if (!btn) return;
    const name = btn.getAttribute("data-add-quote");
    const cat = btn.getAttribute("data-quote-cat") || "Equipment";
    const list = getQuote();
    if (!list.some((i) => i.name === name)) {
      list.push({ name, cat });
      saveQuote(list);
    }
    const dlg = document.getElementById("dlg");
    if (dlg) dlg.classList.add("on");
  });

  // Drawer open/close
  const dlg = document.getElementById("dlg");
  const qOpen = document.getElementById("qOpen");
  const dlgX = document.getElementById("dlgX");
  const dlgBg = document.getElementById("dlgBg");
  if (qOpen && dlg) qOpen.addEventListener("click", () => dlg.classList.add("on"));
  if (dlgX && dlg) dlgX.addEventListener("click", () => dlg.classList.remove("on"));
  if (dlgBg && dlg) dlgBg.addEventListener("click", () => dlg.classList.remove("on"));

  // Quote form submit (static prototype notice)
  const qForm = document.getElementById("qForm");
  if (qForm) {
    qForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("qName").value.trim();
      const contact = document.getElementById("qPhone").value.trim();
      const status = document.getElementById("qStatus");
      if (!name || !contact) {
        status.style.color = "var(--signal)";
        status.textContent = "Please enter your name and phone or email.";
        return;
      }
      status.style.color = "var(--bone)";
      status.textContent = "Quote request recorded (static V1 preview — connect WordPress form handler on deployment).";
    });
  }

  // Mobile menu toggle
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  if (burger && menu) {
    burger.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-open");
      burger.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-hidden", String(!open));
    });
  }

  // Scroll reveal
  const rvs = document.querySelectorAll("[data-rv]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );
    rvs.forEach((el) => io.observe(el));
    const revealVisible = () => {
      document.querySelectorAll("[data-rv]:not(.in)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight + 60) el.classList.add("in");
      });
    };
    window.addEventListener("scroll", revealVisible, { passive: true });
    revealVisible();
  } else {
    rvs.forEach((el) => el.classList.add("in"));
  }

  // Header hide/show on scroll
  let lastY = window.scrollY;
  const hdr = document.getElementById("hdr");
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (hdr && !document.body.classList.contains("menu-open")) {
        if (y > 120 && y > lastY) hdr.classList.add("hide");
        else hdr.classList.remove("hide");
      }
      lastY = y;
    },
    { passive: true }
  );

  renderQuote();
})();
