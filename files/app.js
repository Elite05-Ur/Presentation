(() => {
  const D = document,
    R = D.documentElement;
  try {
    R.dataset.theme = localStorage.theme || "dark";
  } catch (e) {}
  const tb = D.getElementById("theme");
  const lab = () => {
    if (tb)
      tb.textContent = R.dataset.theme === "dark" ? "Light mode" : "Dark mode";
  };
  if (tb) {
    lab();
    tb.onclick = () => {
      R.dataset.theme = R.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.theme = R.dataset.theme;
      } catch (e) {}
      lab();
    };
  }
  window.typeText = (el, str, sp = 16) => {
    const t = (el._t = Symbol());
    let i = 0;
    el.textContent = "";
    el.classList.add("typing");
    (function f() {
      if (el._t !== t) return;
      el.textContent = str.slice(0, ++i);
      if (i < str.length) setTimeout(f, sp);
      else el.classList.remove("typing");
    })();
  };
  const typeIn = (el, delay) => {
    const t = (el._t = Symbol());
    if (!el._n) {
      el._n = [];
      (function wk(n) {
        n.childNodes.forEach((c) =>
          c.nodeType === 3 ? el._n.push([c, c.textContent]) : wk(c),
        );
      })(el);
    }
    el._n.forEach(([c, s]) => (c.textContent = s));
    el.style.minHeight = el.offsetHeight + "px";
    el._n.forEach(([c]) => (c.textContent = ""));
    const all = el._n.reduce((a, [, s]) => a + s.length, 0),
      sp = Math.max(10, Math.min(34, 1800 / all));
    let k = 0;
    setTimeout(function f() {
      if (el._t !== t) return;
      el.classList.add("typing");
      k++;
      let r = k;
      el._n.forEach(([c, s]) => {
        c.textContent = s.slice(0, Math.max(0, Math.min(s.length, r)));
        r -= s.length;
      });
      if (k < all) setTimeout(f, sp);
      else {
        el.style.minHeight = "";
        el.classList.remove("typing");
      }
    }, delay);
  };
  const typeAll = (r) =>
    r
      .querySelectorAll(".type")
      .forEach((e) =>
        typeIn(
          e,
          (parseFloat(e.style.getPropertyValue("--d")) || 0) * 1000 + 300,
        ),
      );
  const SPEED = 0.12;
  const home = D.body.classList.contains("home");
  let warp = home ? 45 : 1;
  window.kick = (v) => {
    warp = Math.max(warp, v);
  };
  const cv = D.getElementById("sky"),
    x = cv.getContext("2d");
  let W,
    H,
    S = [],
    mx = 0,
    my = 0;
  const fit = () => {
    W = cv.width = innerWidth;
    H = cv.height = innerHeight;
    S = Array.from({ length: Math.round((W * H) / 7000) }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      z: Math.random() * 0.9 + 0.1,
    }));
  };
  fit();
  addEventListener("resize", fit);
  addEventListener("pointermove", (e) => {
    mx = e.clientX / W - 0.5;
    my = e.clientY / H - 0.5;
  });
  (function f() {
    warp = Math.max(1, warp * 0.972);
    x.clearRect(0, 0, W, H);
    x.fillStyle = x.strokeStyle = getComputedStyle(R)
      .getPropertyValue("--star")
      .trim();
    const wp = warp > 1.15;
    for (const s of S) {
      if (wp) {
        const dx = s.x - W / 2,
          dy = s.y - H / 2,
          k = 0.0025 * (warp - 1) * s.z,
          ox = s.x,
          oy = s.y;
        s.x += dx * k;
        s.y += dy * k;
        if (s.x < 0 || s.x > W || s.y < 0 || s.y > H) {
          s.x = W / 2 + (Math.random() - 0.5) * W * 0.15;
          s.y = H / 2 + (Math.random() - 0.5) * H * 0.15;
        }
        x.globalAlpha = 0.5 + s.z * 0.5;
        x.lineWidth = s.z * 1.8;
        x.beginPath();
        x.moveTo(ox - dx * k * 3, oy - dy * k * 3);
        x.lineTo(s.x, s.y);
        x.stroke();
      }
      s.y += s.z * SPEED;
      if (s.y > H) s.y = 0;
      x.globalAlpha = 0.3 + s.z * 0.7;
      x.beginPath();
      x.arc(s.x - mx * s.z * 40, s.y - my * s.z * 40, s.z * 1.6, 0, 7);
      x.fill();
    }
    requestAnimationFrame(f);
  })();
  const delays = (el, base) =>
    el
      .querySelectorAll(".fx")
      .forEach((n, i) => n.style.setProperty("--d", base + i * 0.13 + "s"));
  const pgs = [...D.querySelectorAll(".pg")];

  /* self-check: shows a red bar if style.css or parts.js is missing / old */
  addEventListener("load", () => {
    const miss = [];
    if (!getComputedStyle(R).getPropertyValue("--c1").trim())
      miss.push("style.css");
    if (pgs.length && !window.__parts) miss.push("parts.js");
    if (miss.length) {
      const b = D.createElement("div");
      b.style.cssText =
        "position:fixed;top:0;left:0;right:0;z-index:99;background:#b00020;color:#fff;padding:10px;font:600 14px sans-serif;text-align:center";
      b.textContent =
        "Missing or wrong file: " +
        miss.join(", ") +
        ". Keep every file in one folder with the exact name, then press Ctrl+F5.";
      D.body.append(b);
    }
  });
  if (!pgs.length) {
    delays(D.body, 2.1);
    D.body.classList.add("in");
    typeAll(D.body);
    return;
  }
  const B = D.body.dataset,
    n = pgs.length;
  let i = 0,
    busy = 0;
  const nav = D.createElement("div");
  nav.className = "nav";
  nav.innerHTML =
    '<button class="btn" id="bk"></button><div class="dots">' +
    pgs.map(() => "<i></i>").join("") +
    '</div><button class="btn pri" id="nx"></button>';
  D.body.append(nav);
  const hb = D.createElement("a");
  hb.className = "btn homebtn";
  hb.href = "../index.html";
  hb.textContent = "Home";
  D.body.append(hb);
  const bk = D.getElementById("bk"),
    nx = D.getElementById("nx");
  const upd = () => {
    nav
      .querySelectorAll(".dots i")
      .forEach((d, j) => d.classList.toggle("on", j === i));
    nx.textContent = i === n - 1 ? "Next: " + B.name : "Next";
    bk.textContent = i === 0 ? "Home" : "Back";
  };
  const show = (p) => {
    p.classList.add("act");
    delays(p, 0.15);
    typeAll(p);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => p.classList.add("in")),
    );
  };
  const go = (k) => {
    if (k < 0) {
      location.href = "../index.html";
      return;
    }
    if (k >= n) {
      location.href = B.next;
      return;
    }
    if (busy) return;
    busy = 1;
    const o = pgs[i];
    o.classList.remove("in");
    setTimeout(() => {
      o.classList.remove("act");
      i = k;
      scrollTo(0, 0);
      show(pgs[i]);
      upd();
      busy = 0;
    }, 350);
  };
  bk.onclick = () => go(i - 1);
  nx.onclick = () => go(i + 1);
  addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT") return;
    if (e.key === "ArrowRight") go(i + 1);
    if (e.key === "ArrowLeft") go(i - 1);
  });
  show(pgs[0]);
  upd();
})();
