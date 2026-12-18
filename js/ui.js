/* Reusable components. Every component is a function that returns an HTML string. */
(function () {
  const paths = {
    home: "M3 11l9-8 9 8M5 10v10h14V10",
    menu: "M4 6h16M4 12h16M4 18h16",
    dish: "M3 12h18M5 12a7 7 0 0 1 14 0M4 16h16M7 20h10",
    user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21a8 8 0 0 1 16 0",
    users:
      "M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 10a4 4 0 1 0-8 0 4 4 0 0 0 0 8M22 20v-2a4 4 0 0 0-3-3.900M16 2.100a4 4 0 0 1 0 7.800",
    gift: "M4 11v10h16V11M2 7h20v4H2zM12 7v14M12 7H8a2.500 2.500 0 1 1 4-3 2.500 2.500 0 1 1 4 3z",
    send: "M22 2L11 13M22 2l-7 20-4-9-9-4z",
    qr: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM21 14v.100M21 18v3h-3M14 21h.100",
    chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M12 2v3M12 19v3M4.900 4.900L7 7M17 17l2.100 2.100M2 12h3M19 12h3M4.900 19.100L7 17M17 7l2.100-2.100",
    star: "M12 2.500l2.900 6 6.600.900-4.800 4.600 1.200 6.500-5.900-3.200-5.900 3.200 1.200-6.500L2.500 9.400l6.600-.900z",
    check: "M4 12.500l5 5L20 6.500",
    link: "M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1",
    down: "M12 3v12M7 10l5 5 5-5M4 21h16",
    print: "M6 9V3h12v6M6 18H3v-7h18v7h-3M7 15h10v6H7z",
    close: "M5 5l14 14M19 5L5 19",
    search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14M21 21l-5-5",
    lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
    share: "M12 15V3M8 7l4-4 4 4M5 11v10h14V11",
    more: "M5 12h.100M12 12h.100M19 12h.100",
  };
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (m) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[m],
    );
  const icon = (n) =>
    `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[n]}"/></svg>`;
  const ugx = (n) => "UGX " + Math.round(n).toLocaleString("en-US");
  const short = (n) =>
    n >= 1e6
      ? "UGX " + (n / 1e6).toFixed(2) + "M"
      : "UGX " + Math.round(n / 1e3) + "K";
  const logo = `<svg viewBox="0 0 40 24" fill="none" stroke="#8B63FF" stroke-width="3.5" aria-hidden="true"><path d="M20 12c-3-5-6-8-10-8a8 8 0 0 0 0 16c4 0 7-3 10-8s6-8 10-8a8 8 0 0 1 0 16c-4 0-7-3-10-8z"/></svg>`;
  const mark = (v) =>
    `<span class="mark">${
      v.logo
        ? `<img src="${v.logo}" alt="">`
        : esc(
            v.name
              .split(/\s+/)
              .filter((w) => /^\w/.test(w))
              .slice(0, 2)
              .map((w) => w[0])
              .join("")
              .toUpperCase(),
          )
    }</span>`;
  const initials = (n) =>
    esc(
      n
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join(""),
    );
  const chip = (s) =>
    `<span class="chip ${s === "At risk" ? "risk" : s}">${s}</span>`;
  const head = (t, sub, actions = "") =>
    `<header class="head"><div><h1>${t}</h1><p>${sub}</p></div><div class="row">${actions}</div></header>`;
  const stat = (label, val, delta = "") =>
    `<div class="stat"><span>${label}</span><b class="num">${val}</b>${delta ? `<div class="up">${delta}</div>` : ""}</div>`;
  const seg = (act, opts, cur) =>
    `<div class="seg" role="group">${opts.map((o) => `<button data-act="${act}" data-v="${o}" aria-pressed="${o === cur}">${o}</button>`).join("")}</div>`;
  const empty = (t, d, btn = "") =>
    `<div class="empty"><h3>${t}</h3><p>${d}</p>${btn}</div>`;
  /* bar chart: data = [[label,value]] ; last bar is highlighted; each bar is hoverable and focusable */
  const bars = (data, fmt, h = 230, w = 640) => {
    const max = Math.max(...data.map((d) => d[1])),
      slot = w / data.length;
    return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${data.map((d) => d[0] + " " + fmt(d[1])).join(", ")}">${data
      .map((d, i) => {
        const bh = (d[1] / max) * (h - 52),
          x = i * slot + slot * 0.18,
          y = h - 24 - bh;
        return `<g tabindex="0"><rect x="${i * slot}" y="0" width="${slot}" height="${h}" fill="transparent"/><rect class="col ${i === data.length - 1 ? "now" : ""}" x="${x}" y="${y}" width="${slot * 0.64}" height="${bh}" rx="8"/><text class="tip" x="${i * slot + slot / 2}" y="${y - 8}" text-anchor="middle">${fmt(d[1])}</text><text x="${i * slot + slot / 2}" y="${h - 5}" text-anchor="middle">${d[0]}</text></g>`;
      })
      .join("")}</svg>`;
  };

  let toastT;
  function toast(m) {
    document.querySelector(".toast")?.remove();
    clearTimeout(toastT);
    const d = document.createElement("div");
    d.className = "toast";
    d.setAttribute("role", "status");
    d.textContent = m;
    document.body.appendChild(d);
    toastT = setTimeout(() => d.remove(), 2800);
  }
  let lastFocus, overlay;
  function open(html, side) {
    close();
    lastFocus = document.activeElement;
    overlay = document.createElement("div");
    overlay.className = "scrim" + (side ? " side-r" : "");
    overlay.innerHTML = `<div class="${side ? "drawer" : "modal"}" role="dialog" aria-modal="true"><div class="row" style="justify-content:flex-end;margin:0"><button class="btn sm line" data-act="close" aria-label="Close">${icon("close")}</button></div>${html}</div>`;
    overlay.addEventListener("mousedown", (e) => {
      if (e.target === overlay) close();
    });
    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";
    overlay.querySelector("button").focus();
  }
  function close() {
    if (!overlay) return;
    overlay.remove();
    overlay = null;
    document.body.style.overflow = "";
    lastFocus?.isConnected && lastFocus.focus();
  }
  document.addEventListener("keydown", (e) => {
    if (!overlay) return;
    if (e.key === "Escape") close();
    if (e.key === "Tab") {
      const f = [
        ...overlay.querySelectorAll("button,a[href],input,select,textarea"),
      ].filter((x) => !x.disabled);
      const a = f[0],
        z = f.at(-1);
      if (e.shiftKey && document.activeElement === a) {
        z.focus();
        e.preventDefault();
      } else if (!e.shiftKey && document.activeElement === z) {
        a.focus();
        e.preventDefault();
      }
    }
  });
  /* fake latency so loading states are visible */
  function busy(btn, done, ms = 800) {
    const t = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span class="spin"></span> Working';
    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = t;
      done();
    }, ms);
  }
  window.UI = {
    esc,
    icon,
    ugx,
    short,
    logo,
    mark,
    initials,
    chip,
    head,
    stat,
    seg,
    empty,
    bars,
    toast,
    open,
    close,
    busy,
  };
})();
