/* Router, state and actions */
(function () {
  const { esc, icon, mark, toast, open, close, busy } = UI;
  const KEY = "dineloop-demo-v1";
  let S;
  try {
    S = JSON.parse(localStorage.getItem(KEY));
  } catch (e) {}
  S = S || DL.seed();
  S.serviceRequests = S.serviceRequests || [];
  S.venue.menu = S.venue.menu || [];
  const defaultWelcomeBanners = [
    "assets/carousel/welcome-promo-1.jpg",
    "assets/carousel/welcome-promo-2.jpg",
    "assets/carousel/offer.jpg",
  ];
  const savedWelcomeBanners = Array.isArray(S.venue.welcomeBanners)
    ? S.venue.welcomeBanners
    : [];
  S.venue.welcomeBanners = [
    savedWelcomeBanners[0] || S.venue.welcomeBanner || defaultWelcomeBanners[0],
    savedWelcomeBanners[1] || defaultWelcomeBanners[1],
    savedWelcomeBanners[2] || defaultWelcomeBanners[2],
  ];
  if (!S.venue.menu.length)
    S.venue.menu = [
      {
        name: "Drinks",
        items: [
          [
            "Hibiscus cooler",
            "Roselle, lime, ginger",
            "UGX 12,000",
            "assets/menu/hibiscus-cooler-user.jpg",
          ],
          [
            "Ginger spritz",
            "Fresh ginger, lime, soda",
            "UGX 18,000",
            "assets/menu/ginger-spritz-user.jpg",
          ],
        ],
      },
      {
        name: "Continental",
        items: [
          [
            "Lake Victoria fish",
            "Coconut, greens, roasted plantain",
            "UGX 62,000",
            "assets/menu/lake-victoria-fish-user.jpg",
          ],
          [
            "Market vegetables",
            "Charred greens, peanut dressing",
            "UGX 36,000",
            "assets/menu/market-vegetables-user.jpg",
          ],
        ],
      },
      {
        name: "Charcoal",
        items: [
          [
            "Ember chicken",
            "Smoked paprika, lemon, house slaw",
            "UGX 48,000",
            "assets/menu/ember-chicken-user.jpg",
          ],
          [
            "Short rib for two",
            "Coffee rub, greens, jus",
            "UGX 96,000",
            "assets/menu/short-rib-user.jpg",
          ],
        ],
      },
      {
        name: "Desserts",
        items: [
          [
            "Passion fruit cheesecake",
            "Vanilla cream, toasted seeds",
            "UGX 28,000",
            "assets/menu/passion-fruit-cheesecake-user.jpg",
          ],
        ],
      },
    ];
  const menuAssetByName = {
    "Hibiscus cooler": "assets/menu/hibiscus-cooler-user.jpg",
    "Ginger spritz": "assets/menu/ginger-spritz-user.jpg",
    "Lake Victoria fish": "assets/menu/lake-victoria-fish-user.jpg",
    "Market vegetables": "assets/menu/market-vegetables-user.jpg",
    "Ember chicken": "assets/menu/ember-chicken-user.jpg",
    "Short rib for two": "assets/menu/short-rib-user.jpg",
    "Passion fruit cheesecake": "assets/menu/passion-fruit-cheesecake-user.jpg",
  };
  S.venue.menu.forEach((c) =>
    (c.items || []).forEach((item) => {
      if (!item[3] && menuAssetByName[item[0]])
        item[3] = menuAssetByName[item[0]];
    }),
  );
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {}
  };
  let installPrompt = null;
  let installPopupShown = false;
  const installed = () =>
    window.matchMedia?.("(display-mode: standalone)").matches ||
    window.navigator.standalone === true ||
    document.referrer.startsWith("android-app://");
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    installPrompt = e;
    render();
  });
  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    render();
    toast("DineLoop installed on your device");
  });
  const blank = () => ({
    ob: { step: 0, found: false },
    qr: { campaign: "Join and earn", table: 7, color: "" },
    crm: { q: "", seg: "All", sort: "Recent" },
    loy: { member: 1 },
    menu: { cat: "All" },
    camp: {
      seg: "Regular",
      channel: "SMS",
      name: "Friday charcoal night",
      text: "Hi {first_name}, the charcoal is lit this Friday. Show this message for a free hibiscus cooler with any main.",
      offer: "Free hibiscus cooler with any main",
      expiry: "31 December",
      when: "Send now",
      at: "2026-12-18T11:00",
    },
    ref: { friend: "Free starter on first visit", pts: 100 },
    an: { range: "30 days" },
    set: { tab: "Google reviews" },
    form: {
      name: "",
      email: "",
      phone: "",
      bday: "",
      terms: false,
      mkt: false,
    },
    errors: {},
    review: { stars: 0, text: "", done: false },
  });
  let U = blank();
  const NAV = [
    ["dashboard", "Dashboard", "home"],
    ["customers", "Customers", "users"],
    ["loyalty", "Loyalty", "gift"],
    ["campaigns", "Campaigns", "send"],
    ["menu", "Menu", "home"],
    ["qr", "Table codes", "qr"],
    ["referrals", "Referrals", "share"],
    ["analytics", "Analytics", "chart"],
    ["settings", "Settings", "gear"],
  ];
  const KEYS = {
    onboarding: "ob",
    qr: "qr",
    customers: "crm",
    loyalty: "loy",
    campaigns: "camp",
    menu: "menu",
    referrals: "ref",
    analytics: "an",
    settings: "set",
  };
  const route = () => {
    const p = location.hash.replace(/^#\/?/, "").split("/");
    return p[0] === "guest"
      ? {
          guest: true,
          page: Guest[p[1]] && p[1] !== "steps" ? p[1] : "welcome",
        }
      : {
          guest: false,
          page:
            Views[p[0]] &&
            !["rows", "drawer", "preview", "audience"].includes(p[0])
              ? p[0]
              : "dashboard",
        };
  };
  const go = (h) => {
    location.hash = "#/" + h;
  };

  const link = () =>
    `https://dineloop-virid.vercel.app/s/${S.venue.slug}?t=${U.qr.table}&c=${{ "Join and earn": "join", "Holiday dinner referrals": "refer", "How was your visit?": "feedback" }[U.qr.campaign]}`;
  function qrSvg(size) {
    const q = qrcode(0, "H");
    q.addData(link());
    q.make();
    const n = q.getModuleCount(),
      m = 4,
      t = n + m * 2;
    let d = "";
    const finder = (r, c) =>
      (r < 7 && (c < 7 || c >= n - 7)) || (r >= n - 7 && c < 7);
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++)
        if (q.isDark(r, c) && !finder(r, c))
          d += `<rect x="${c + m + 0.04}" y="${r + m + 0.04}" width=".92" height=".92" rx=".3"/>`;
    const eye = (x, y) =>
      `<rect x="${x + m + 0.5}" y="${y + m + 0.5}" width="6" height="6" rx="1.6" fill="none" stroke="#17141F" stroke-width="1"/><rect x="${x + m + 2}" y="${y + m + 2}" width="3" height="3" rx=".8"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${t}" ${size ? `width="${size}" height="${size}"` : ""} role="img" aria-label="QR code for table ${U.qr.table}"><rect width="${t}" height="${t}" fill="#fff"/><g fill="#17141F">${d}${eye(0, 0)}${eye(n - 7, 0)}${eye(0, n - 7)}</g></svg>`;
  }
  const download = (name, blob) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  const csv = (name, rows) =>
    download(
      name,
      new Blob(
        [
          rows
            .map((r) =>
              r
                .map((x) => {
                  let s = String(x);
                  if (/^[=+\-@]/.test(s)) s = "'" + s;
                  return `"${s.replace(/"/g, '""')}"`;
                })
                .join(","),
            )
            .join("\n"),
        ],
        { type: "text/csv" },
      ),
    );

  let lastRoute = "";
  function render() {
    const r = route(),
      key = (r.guest ? "g/" : "") + r.page,
      changed = key !== lastRoute;
    lastRoute = key;
    const scr = document.querySelector(".screen")?.scrollTop || 0,
      y = scrollY,
      focus = document.activeElement?.dataset;
    const fk = !changed && focus?.act ? [focus.act, focus.v] : null;
    document.documentElement.style.setProperty("--brand", S.venue.color);
    const installCta = () => "";
    let body;
    if (r.guest) {
      body = `<main class="stage"><nav aria-label="Guest screens"><h2 style="margin-bottom:6px">Guest journey</h2><p class="muted small" style="margin-bottom:14px">What a guest sees after scanning at the table.</p>${Guest.steps.map((s) => `<a href="#/guest/${s[0]}" ${s[0] === r.page ? 'aria-current="page"' : ""}>${s[1]}</a>`).join("")}<button class="btn line sm" style="margin-top:14px" data-act="restart">Start as a new guest</button><a class="btn line sm" style="margin-top:8px" href="#/guest/member">Preview returning member</a></nav><div class="phone"><div class="screen">${installCta()}${Guest[r.page](S, r.page === "join" ? U : r.page === "refer" ? U.ref : U)}</div></div></main>`;
    } else if (r.page === "onboarding") {
      body = Views.onboarding(S, U.ob);
    } else {
      const cur = (p) => (p === r.page ? 'aria-current="page"' : "");
      const pending = S.serviceRequests.filter((x) => x.status === "pending");
      body = `<div class="shell"><nav class="side" aria-label="Main">${NAV.map((n) => `<a href="#/${n[0]}" ${cur(n[0])}>${icon(n[2])}${n[1]}</a>`).join("")}<div class="venue">${mark(S.venue)}<div class="grow"><b style="color:#fff">${esc(S.venue.name)}</b><div class="small">${esc(S.venue.area)}</div></div></div></nav><main class="main">${installCta()}${pending.length ? `<div class="admin-alert">${icon("users")} <span><b>${pending.length} table service request${pending.length > 1 ? "s" : ""}</b><small>Guests are waiting for assistance.</small></span><button class="btn sm dark" data-act="resolveRequest" data-v="${pending[0].id}">Mark handled</button></div>` : ""}${Views[r.page](S, U[KEYS[r.page]])}</main></div>
  <nav class="tabbar" aria-label="Main">${NAV.slice(0, 4)
    .map((n) => `<a href="#/${n[0]}" ${cur(n[0])}>${icon(n[2])}${n[1]}</a>`)
    .join(
      "",
    )}<button data-act="more" ${NAV.slice(4).some((n) => n[0] === r.page) ? 'aria-current="page"' : ""}>${icon("more")}More</button></nav>`;
    }
    document.getElementById("app").innerHTML = body;
    if (changed) {
      close();
      window.scrollTo(0, 0);
    } else {
      window.scrollTo(0, y);
      const s = document.querySelector(".screen");
      if (s) s.scrollTo(0, scr);
      if (fk)
        document
          .querySelector(
            `[data-act="${fk[0]}"]${fk[1] ? `[data-v="${CSS.escape(fk[1])}"]` : ""}`,
          )
          ?.focus({ preventScroll: true });
    }
    document.documentElement.scrollLeft = 0;
    document.body.scrollLeft = 0;
    document.querySelector(".stage")?.scrollTo(0, 0);
    document.querySelector(".phone")?.scrollTo(0, 0);
    if (!installed() && !installPopupShown) {
      installPopupShown = true;
      setTimeout(
        () =>
          open(
            `<div class="install-modal"><span class="install-modal-icon">${icon("down")}</span><h2>Keep DineLoop close</h2><p class="muted">Install the app for quicker access to menus, rewards, and table service.</p><button class="btn primary block" data-act="installApp">Install app</button><button class="install-later" data-act="close">Not now</button></div>`,
          ),
        0,
      );
    }
  }
  const update = () => {
    save();
    render();
  };
  const log = (c, t) => S.activity.unshift([c, t, "Just now"]);

  const A = {
    mode: (v) => go(v === "guest" ? "guest/welcome" : "dashboard"),
    go: (v) => go(v),
    close: () => close(),
    guestSlide: (v) => {
      window.guestSlide = +v;
      render();
    },
    welcomeBannerSlide: (v) => {
      window.welcomeBannerSlide = +v;
      render();
    },
    installApp: async () => {
      if (!installPrompt) {
        close();
        return toast(
          "Use your browser menu and choose “Install DineLoop” or “Add to Home Screen”",
        );
      }
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      close();
      render();
    },
    more: () =>
      open(
        `<h2>More</h2><div class="stack" style="margin-top:14px">${NAV.slice(4)
          .map(
            (n) =>
              `<a class="btn line" href="#/${n[0]}" data-act="close">${icon(n[2])}${n[1]}</a>`,
          )
          .join("")}</div>`,
      ),
    color: (v) => {
      S.venue.color = v;
      update();
    },
    obback: () => {
      U.ob.step--;
      render();
    },
    obnext: () => {
      if (!S.venue.name.trim())
        return toast("Enter your restaurant name to continue");
      if (U.ob.step < 3) {
        U.ob.step++;
        update();
      } else {
        S.venue.slug = S.venue.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
        U.ob = blank().ob;
        save();
        go("dashboard");
        setTimeout(() => toast(`${S.venue.name} is set up`), 50);
      }
    },
    gsearch: (v, el) =>
      busy(el, () => {
        U.ob.found = true;
        render();
      }),
    gpick: () => {
      S.venue.google = `${S.venue.name}, ${S.venue.area.split(",")[0]}`;
      S.integrations.google = true;
      update();
      toast("Google profile connected");
    },
    resolve: (v) => {
      S.feedback[v].done = true;
      update();
      toast("Marked as followed up");
    },
    qrcolor: (v) => {
      U.qr.color = v;
      render();
    },
    copy: (v) => {
      const ok = () => toast("Link copied"),
        no = () =>
          toast("Copy blocked by the browser. Select the link and copy it.");
      navigator.clipboard
        ? navigator.clipboard.writeText(v).then(ok, no)
        : no();
    },
    svg: () => {
      download(
        `table-${U.qr.table}-qr.svg`,
        new Blob([qrSvg(1024)], { type: "image/svg+xml" }),
      );
      toast("SVG downloaded");
    },
    png: () => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        c.width = c.height = 1024;
        c.getContext("2d").drawImage(img, 0, 0, 1024, 1024);
        c.toBlob((b) => {
          download(`table-${U.qr.table}-qr.png`, b);
          toast("PNG downloaded");
        });
      };
      img.src =
        "data:image/svg+xml;charset=utf-8," + encodeURIComponent(qrSvg(1024));
    },
    print: () => window.print(),
    scan: () => {
      A.restart(null, null, true);
      U.review = blank().review;
      go(
        U.qr.campaign === "How was your visit?"
          ? "guest/review"
          : U.qr.campaign === "Join and earn"
            ? "guest/welcome"
            : "guest/refer",
      );
    },
    requestServer: () => {
      const table = +U.qr.table || 7;
      const existing = S.serviceRequests.find(
        (r) => r.table === table && r.status === "pending",
      );
      if (existing) return toast("Your server has already been notified");
      S.serviceRequests.unshift({
        id: Date.now(),
        table,
        guest: S.guest.first || "Guest",
        request: "Please come to the table",
        notified: "Cashier",
        status: "pending",
        when: "Just now",
      });
      log("v", `Cashier notified for table ${table}`);
      update();
      toast("Cashier notified — a waiter is on the way");
    },
    memberPreview: () => {
      S.guest.returning = true;
      S.guest.first = "Amara";
      S.guest.joined = true;
      save();
      go("guest/member");
    },
    resolveRequest: (v) => {
      const r = S.serviceRequests.find((x) => x.id === +v);
      if (r) {
        r.status = "done";
        r.when = "Just now";
        log("g", `Table ${r.table} request handled`);
        update();
        toast(`Table ${r.table} marked as handled`);
      }
    },
    menuCat: (v) => {
      U.menu.cat = v;
      render();
    },
    addMenuCategory: () =>
      open(
        `<h2>Add menu category</h2><form id="menu-category" class="stack" style="margin-top:14px"><label class="field">Category name<input name="n" required maxlength="30" placeholder="Breakfast"></label><button class="btn primary">Create category</button></form>`,
      ),
    addMenuItem: (v) =>
      open(
        `<h2>Add item to ${esc(v)}</h2><form id="menu-item" class="stack" style="margin-top:14px"><input type="hidden" name="category" value="${esc(v)}"><label class="field">Food or drink name<input name="n" required maxlength="60" placeholder="Ember chicken"></label><label class="field">Description<textarea name="d" rows="3" required maxlength="140" placeholder="Smoked paprika, lemon, house slaw"></textarea></label><label class="field">Price<input name="p" required maxlength="30" placeholder="UGX 48,000"></label><label class="field">Image (optional)<input name="image" type="file" accept="image/png,image/jpeg,image/webp"><span class="muted small">Use a clear food or drink photo up to 10 MB.</span></label><button class="btn primary">Add to menu</button></form>`,
      ),
    seg: (v) => {
      U.crm.seg = v;
      render();
    },
    sort: (v) => {
      U.crm.sort = v;
      render();
    },
    clear: () => {
      U.crm = blank().crm;
      render();
    },
    cust: (v) => open(Views.drawer(S.customers.find((c) => c.id === +v)), true),
    msg: (v) => {
      close();
      Object.assign(U.camp, { seg: v });
      A.cseg(v, null, true);
      go("campaigns");
    },
    addpts: (v) => {
      const c = S.customers.find((c) => c.id === +v);
      c.points += 50;
      S.totals.issued += 50;
      log("g", `50 points added for ${c.name}`);
      update();
      open(Views.drawer(c), true);
      toast("50 points added");
    },
    optout: (v) => {
      const c = S.customers.find((c) => c.id === +v);
      c.mkt = false;
      update();
      open(Views.drawer(c), true);
      toast("Consent withdrawn. No more marketing to this guest.");
    },
    csv: () => {
      csv("ember-grain-guests.csv", [
        [
          "Name",
          "Phone",
          "Email",
          "Segment",
          "Visits",
          "Spend UGX",
          "Points",
          "Marketing consent",
        ],
        ...S.customers.map((c) => [
          c.name,
          c.phone,
          c.email,
          c.seg,
          c.visits,
          c.spend,
          c.points,
          c.mkt ? "yes" : "no",
        ]),
      ]);
      toast("Guest list exported");
    },
    csv2: () => {
      csv("dineloop-campaigns.csv", [
        ["Campaign", "Channel", "Delivered", "Redeemed", "Sales UGX"],
        ...S.sent.map((x) => [
          x.name,
          x.channel,
          x.sent,
          x.redeemed,
          x.revenue,
        ]),
      ]);
      toast("Campaign report exported");
    },
    toggle: (v) => {
      const r = S.rewards.find((r) => r.id === v);
      r.active = !r.active;
      update();
      toast(`${r.name} ${r.active ? "is now active" : "is paused"}`);
    },
    newreward: () =>
      open(
        `<h2>Add a reward</h2><form id="reward" class="stack" style="margin-top:14px"><label class="field">Reward<input name="n" required maxlength="50" placeholder="Passion fruit cheesecake"></label><label class="field">Points needed<input name="p" type="number" min="1" required placeholder="300"></label><button class="btn primary">Add reward</button></form>`,
      ),
    ownerredeem: (v) => {
      const r = S.rewards.find((r) => r.id === v),
        c = S.customers.find((c) => c.id === +U.loy.member);
      open(
        `<h2>Redeem ${esc(r.name)}?</h2><p class="muted" style="margin:8px 0 18px">${r.pts} points will come off ${esc(c.name)}’s balance.</p><button class="btn primary block" data-act="confirmredeem" data-v="${v}">Confirm redemption</button>`,
      );
    },
    confirmredeem: (v, el) =>
      busy(
        el,
        () => {
          const r = S.rewards.find((r) => r.id === v),
            c = S.customers.find((c) => c.id === +U.loy.member);
          if (c.points < r.pts) return close();
          c.points -= r.pts;
          r.used++;
          log("g", `${c.name} redeemed ${r.name}`);
          close();
          update();
          toast("Reward redeemed");
        },
        600,
      ),
    saved: () => {
      save();
      toast("Saved");
    },
    cseg: (v, el, quiet) => {
      const m = U.camp;
      if (Object.values(PREF).includes(m.text)) m.text = PREF[v];
      m.seg = v;
      m.name = {
        All: "Friday charcoal night",
        New: "Come back soon",
        Regular: "Friday charcoal night",
        VIP: "Chef’s table",
        "At risk": "We miss you",
      }[v];
      m.offer =
        { New: "Dessert on the house", VIP: "No offer", "At risk": "No offer" }[
          v
        ] || "Free hibiscus cooler with any main";
      if (!quiet) render();
    },
    channel: (v) => {
      U.camp.channel = v;
      render();
    },
    when: (v) => {
      U.camp.when = v;
      render();
    },
    send: (v, el) => {
      const m = U.camp,
        n = Views.audience(S, m.seg).length;
      if (m.when === "Schedule") {
        if (!m.at || m.at < "2026-12-16T15:00")
          return toast("Pick a time after 3 pm today");
        if (
          S.privacy.quiet &&
          (m.at.slice(11) < "09:00" || m.at.slice(11) >= "20:00")
        )
          return toast("That time is in quiet hours. Pick 9 am to 8 pm.");
      }
      open(
        `<h2>${m.when === "Schedule" ? "Schedule" : "Send"} “${esc(m.name)}”?</h2><p class="muted" style="margin:8px 0 18px">${m.channel} to ${n} ${m.seg === "All" ? "" : m.seg + " "}guest${n > 1 ? "s" : ""} with marketing consent.</p><button class="btn primary block" data-act="confirmsend">Confirm</button>`,
      );
    },
    confirmsend: (v, el) =>
      busy(
        el,
        () => {
          const m = U.camp,
            n = Views.audience(S, m.seg).length;
          if (m.when === "Schedule") {
            S.scheduled.push({
              name: m.name,
              channel: m.channel,
              seg: m.seg,
              at: m.at,
            });
            toast("Campaign scheduled");
          } else {
            S.sent.unshift({
              name: m.name,
              seg: m.seg,
              channel: m.channel,
              sent: n,
              opened: null,
              redeemed: 0,
              revenue: 0,
              when: "Today",
            });
            log("v", `${m.name} sent to ${n} guests`);
            toast(`Sent to ${n} guests (simulated)`);
          }
          close();
          update();
        },
        1100,
      ),
    unschedule: (v) => {
      S.scheduled.splice(v, 1);
      update();
      toast("Scheduled campaign cancelled");
    },
    range: (v) => {
      U.an.range = v;
      render();
    },
    tab: (v) => {
      U.set.tab = v;
      render();
    },
    integ: (v, el) => {
      if (S.integrations[v])
        return open(
          `<h2>Disconnect?</h2><p class="muted" style="margin:8px 0 18px">Features that depend on it will stop until you reconnect.</p><button class="btn dark block" data-act="disconnect" data-v="${v}">Disconnect</button>`,
        );
      busy(
        el,
        () => {
          S.integrations[v] = true;
          update();
          toast("Connected (simulated)");
        },
        1000,
      );
    },
    disconnect: (v) => {
      S.integrations[v] = false;
      close();
      update();
      toast("Disconnected");
    },
    invite: () =>
      open(
        `<h2>Invite a teammate</h2><form id="invite" class="stack" style="margin-top:14px"><label class="field">Name<input name="n" required></label><label class="field">Email<input name="e" type="email" required></label><label class="field">Role<select name="r"><option>Front of house</option><option>Manager</option><option>Marketing</option></select></label><button class="btn primary">Send invite</button></form>`,
      ),
    reset: () => {
      S = DL.seed();
      U = blank();
      update();
      toast("Demo data reset");
    },
    restart: (v, el, quiet) => {
      Object.assign(S.guest, {
        first: "",
        joined: false,
        returning: false,
        points: 0,
      });
      U.form = blank().form;
      U.errors = {};
      U.review = blank().review;
      save();
      if (!quiet) {
        go("guest/welcome");
        render();
      }
    },
    notice: () =>
      open(
        `<h2>Privacy notice</h2><p style="margin-top:10px">${esc(S.venue.name)} keeps your name, contact details, birthday, visits and feedback to run rewards. Offers are sent only if you tick the second box. You can ask to see, correct or delete your data at any time. Data is deleted after ${S.privacy.retention} without a visit.</p><p class="muted small" style="margin-top:10px">Draft wording for the demo. Have it legally reviewed before launch.</p>`,
      ),
    star: (v) => {
      U.review.stars = +v;
      render();
    },
    feedback: (v, el) =>
      busy(
        el,
        () => {
          const r = U.review,
            who = S.guest.returning
              ? "Amara Nakato"
              : S.guest.joined && S.customers[0].isGuest
                ? S.customers[0].name
                : "A guest";
          r.done = true;
          if (r.stars < 4) {
            S.feedback.unshift({
              name: who,
              stars: r.stars,
              text: r.text || "No comment left.",
              when: "Today",
              done: false,
            });
            log("v", `Private feedback from ${who}`);
          } else log("g", `New ${r.stars}-star rating from ${who}`);
          const me = S.customers.find((c) => c.name === who);
          if (me) {
            me.rating = r.stars;
            me.reviews++;
          }
          update();
        },
        700,
      ),
    google: () =>
      open(
        `<h2>Opening Google reviews</h2><p class="muted" style="margin-top:8px">In the live product this opens ${esc(S.venue.name)}’s Google review form in a new tab. Nothing is posted from this demo.</p>`,
      ),
    returning: () => {
      S.guest.returning = !S.guest.returning;
      update();
      window.scrollTo(0, 0);
      const s = document.querySelector(".screen");
      if (s) s.scrollTop = 0;
    },
    redeem: (v) => {
      const r = S.rewards.find((r) => r.id === v);
      open(
        `<h2>Redeem ${esc(r.name)}?</h2><p class="muted" style="margin:8px 0 18px">Do this when your server is at the table. ${r.pts} points will be used.</p><button class="btn brand block" data-act="guestcode" data-v="${v}">Get my code</button>`,
      );
    },
    guestcode: (v) => {
      const r = S.rewards.find((r) => r.id === v),
        c = S.guest.returning ? S.customers.find((c) => c.id === 1) : null,
        have = c ? c.points : S.guest.points;
      if (have < r.pts) return close();
      if (c) c.points -= r.pts;
      else S.guest.points -= r.pts;
      r.used++;
      log("g", `${c ? c.name : S.guest.first} redeemed ${r.name}`);
      update();
      open(
        `<h2>Show this to your server</h2><div class="code">EG-${1000 + Math.floor(Math.random() * 9000)}</div><p class="muted">${esc(r.name)}. Valid for 15 minutes.</p>`,
      );
    },
    share: (v) => {
      if (navigator.share)
        navigator.share({ title: S.venue.name, url: v }).catch(() => {});
      else A.copy(v);
    },
  };
  const PREF = {
    All: "Hi {first_name}, the charcoal is lit this Friday. Show this message for a free hibiscus cooler with any main.",
    New: "Hi {first_name}, lovely to have you at {venue}. Come back this week and dessert is on us.",
    Regular:
      "Hi {first_name}, the charcoal is lit this Friday. Show this message for a free hibiscus cooler with any main.",
    VIP: "{first_name}, we are holding a chef’s table on Saturday for our closest guests. Would you like a seat?",
    "At risk":
      "It has been a while, {first_name}. Your table is waiting, with a starter on the house.",
  };

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el || el.disabled) return;
    A[el.dataset.act]?.(el.dataset.v, el);
  });
  document.addEventListener("keydown", (e) => {
    if (
      (e.key === "Enter" || e.key === " ") &&
      e.target.matches("tr[data-act]")
    ) {
      e.preventDefault();
      A[e.target.dataset.act](e.target.dataset.v, e.target);
    }
  });
  function bind(el) {
    const p = el.dataset.bind.split("."),
      val = el.type === "checkbox" ? el.checked : el.value;
    const roots = {
      venue: S.venue,
      rewards: S.rewards,
      team: S.team,
      privacy: S.privacy,
      ob: U.ob,
      qr: U.qr,
      loy: U.loy,
      camp: U.camp,
      ref: U.ref,
      form: U.form,
      review: U.review,
    };
    let o = roots[p[0]];
    for (let i = 1; i < p.length - 1; i++) o = o[p[i]];
    o[p.at(-1)] = val;
    save();
  }
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (el.hasAttribute("data-search")) {
      U.crm.q = el.value;
      document.getElementById("rows").innerHTML = Views.rows(S, U.crm);
      return;
    }
    if (!el.dataset.bind) return;
    bind(el);
    if (
      el.dataset.bind.startsWith("camp.") &&
      document.getElementById("preview")
    ) {
      document.getElementById("preview").innerHTML = Views.preview(S, U.camp);
      const b = document.querySelector("[data-act=send]");
      if (b)
        b.disabled = !(
          U.camp.text.trim() &&
          Views.audience(S, U.camp.seg).length &&
          S.integrations[U.camp.channel.toLowerCase()]
        );
    }
    if (el.dataset.bind === "venue.name") {
      const n = document.getElementById("pv-name");
      if (n) n.textContent = el.value;
    }
    if (el.dataset.bind === "venue.color")
      document.documentElement.style.setProperty("--brand", el.value);
  });
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset.file) {
      const f = el.files[0],
        key = el.dataset.file,
        banner = key.match(/^welcomeBanner([0-2])$/),
        limit = banner ? 10e6 : 1e6;
      if (!f) return;
      if (!f.type.startsWith("image/") || f.size > limit)
        return toast(
          banner
            ? "Choose an image up to 10 MB"
            : "Choose a PNG or JPG under 1 MB",
        );
      const rd = new FileReader();
      rd.onload = () => {
        if (banner) S.venue.welcomeBanners[+banner[1]] = rd.result;
        else S.venue[key] = rd.result;
        update();
        toast(banner ? "Welcome carousel image updated" : "Logo added");
      };
      rd.readAsDataURL(f);
      return;
    }
    if (el.matches("select[data-bind]")) {
      bind(el);
      render();
    }
  });
  document.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    if (f.id === "reward") {
      const n = f.n.value.trim(),
        p = +f.p.value;
      if (!n || p < 1) return;
      S.rewards.push({
        id: "r" + Date.now(),
        name: n,
        pts: p,
        active: true,
        used: 0,
      });
      S.rewards.sort((a, b) => a.pts - b.pts);
      close();
      update();
      toast("Reward added");
    }
    if (f.id === "invite") {
      S.team.push([f.n.value, f.e.value, f.r.value]);
      close();
      update();
      toast("Invite sent (simulated)");
    }
    if (f.id === "menu-category") {
      const n = f.n.value.trim();
      if (!n) return;
      const exists = S.venue.menu.some(
        (c) => c.name.toLowerCase() === n.toLowerCase(),
      );
      if (exists) return toast("That category already exists");
      S.venue.menu.push({ name: n, items: [] });
      close();
      update();
      toast(`${n} category created`);
    }
    if (f.id === "menu-item") {
      const category = f.category.value,
        n = f.n.value.trim(),
        d = f.d.value.trim(),
        p = f.p.value.trim(),
        file = f.image.files[0];
      if (!n || !d || !p) return;
      const add = (image) => {
        const cat = S.venue.menu.find((c) => c.name === category);
        if (!cat) return toast("That menu category no longer exists");
        cat.items.push([n, d, p, image || ""]);
        close();
        update();
        toast(`${n} added to ${category}`);
      };
      if (file) {
        if (!file.type.startsWith("image/") || file.size > 10e6)
          return toast("Choose a PNG, JPG, or WebP up to 10 MB");
        const rd = new FileReader();
        rd.onload = () => add(rd.result);
        rd.readAsDataURL(file);
      } else add("");
    }
    if (f.id === "join") {
      const d = U.form,
        er = {};
      if (d.name.trim().length < 2) er.name = "Enter your name";
      if (!/^\S+@\S+\.\S+$/.test(d.email))
        er.email = "Enter an email like name@example.com";
      if (d.phone.replace(/\D/g, "").length < 9)
        er.phone = "Enter a phone number with at least 9 digits";
      if (!d.terms) er.terms = "Tick this box to join";
      U.errors = er;
      if (Object.keys(er).length) {
        render();
        document.querySelector("[aria-invalid=true]")?.focus();
        return;
      }
      busy(f.querySelector("[type=submit]"), () => {
        const first = d.name.trim().split(" ")[0],
          digits = (s) => s.replace(/\D/g, "").slice(-9);
        const dup = S.customers.find(
          (c) =>
            digits(c.phone) === digits(d.phone) ||
            c.email.toLowerCase() === d.email.toLowerCase(),
        );
        if (dup) {
          U.errors = {
            phone:
              "This phone or email already has an account. In the live product we send a one-time code to sign in.",
          };
          return render();
        }
        S.customers.forEach((c) => delete c.isGuest);
        S.customers.unshift({
          id: Date.now(),
          isGuest: true,
          name: d.name.trim(),
          phone: d.phone,
          email: d.email,
          seg: "New",
          visits: 1,
          spend: 0,
          points: +S.venue.welcome,
          rating: 0,
          reviews: 0,
          last: "Today",
          mkt: d.mkt,
          bday: d.bday
            ? new Date(d.bday + "T12:00").toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
              })
            : "",
        });
        Object.assign(S.guest, {
          first,
          joined: true,
          returning: false,
          points: +S.venue.welcome,
        });
        S.totals.issued += +S.venue.welcome;
        S.totals.guests++;
        log("v", `${d.name.trim()} joined from table ${U.qr.table}`);
        save();
        go("guest/joined");
      });
    }
  });
  window.App = { link, qrSvg };
  addEventListener("hashchange", render);
  setInterval(() => {
    const r = route();
    if (r.guest && r.page === "welcome" && !document.querySelector(".scrim")) {
      window.welcomeBannerSlide = ((window.welcomeBannerSlide || 0) + 1) % 3;
      render();
    }
  }, 3000);
  if (!location.hash) history.replaceState(null, "", "#/dashboard");
  render();
})();
