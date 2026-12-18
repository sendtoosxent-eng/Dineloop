/* Guest mobile screens */
(function () {
  const { esc, icon, mark } = UI;
  const G = (window.Guest = {});
  G.steps = [
    ["welcome", "Guest hub"],
    ["member", "Returning member"],
    ["menu", "View the menu"],
    ["offers", "Today’s offers"],
    ["join", "Join for rewards"],
    ["joined", "Points earned"],
    ["review", "Feedback and review"],
    ["rewards", "My rewards"],
    ["profile", "My profile"],
    ["wifi", "Wi‑Fi password"],
    ["refer", "Refer a friend"],
  ];
  const hero = (S, title, sub, meta = "", location = false) =>
    `<div class="g-hero"><div class="row">${mark(S.venue).replace('class="mark"', 'class="mark" style="background:rgba(255,255,255,.18)"')}<span><b>${esc(S.venue.name)}</b>${location ? `<small class="venue-location">${sub}</small>` : ""}</span></div><h1>${title}</h1>${location ? "" : `<p>${sub}</p>`}${meta}</div>`;
  const foot = "";
  const defaultWelcomeBanners = [
    "assets/carousel/welcome-promo-1.jpg",
    "assets/carousel/welcome-promo-2.jpg",
    "assets/carousel/offer.jpg",
  ];
  const welcomeBanners = (S) =>
    Array.isArray(S.venue.welcomeBanners) && S.venue.welcomeBanners.length
      ? S.venue.welcomeBanners
      : defaultWelcomeBanners;
  const welcomeCarousel = (S) => {
    const imgs = welcomeBanners(S).slice(0, 3),
      slide = (window.welcomeBannerSlide || 0) % imgs.length;
    return `<section class="guest-welcome-carousel" aria-label="Welcome highlights"><div class="guest-welcome-track" style="transform:translateX(-${slide * 100}%)">${imgs.map((src, i) => `<div class="guest-welcome-slide"><img src="${esc(src)}" alt="${esc(S.venue.name)} welcome highlight ${i + 1}"></div>`).join("")}</div><div class="guest-welcome-controls">${imgs.map((_, i) => `<button data-act="welcomeBannerSlide" data-v="${i}" aria-label="Show welcome image ${i + 1}" aria-current="${slide === i ? "true" : "false"}"></button>`).join("")}</div></section>`;
  };
  const name = (S) => (S.guest.returning ? "Amara" : S.guest.first);
  const pts = (S) =>
    S.guest.returning
      ? S.customers.find((c) => c.id === 1).points
      : S.guest.points;
  const menuImages = {
    "Ember chicken": "assets/menu/ember-chicken-user.jpg",
    "Lake Victoria fish": "assets/menu/lake-victoria-fish-user.jpg",
    "Market vegetables": "assets/menu/market-vegetables-user.jpg",
    "Passion fruit cheesecake": "assets/menu/passion-fruit-cheesecake-user.jpg",
    "Hibiscus cooler": "assets/menu/hibiscus-cooler-user.jpg",
    "Ginger spritz": "assets/menu/ginger-spritz-user.jpg",
    "Short rib for two": "assets/menu/short-rib-user.jpg",
  };
  const menuImage = (name, cat) =>
    menuImages[name] ||
    {
      Drinks: "assets/menu/ginger-spritz-user.jpg",
      Desserts: "assets/menu/passion-fruit-cheesecake-user.jpg",
    }[cat] ||
    "assets/menu/market-vegetables-user.jpg";
  G.welcome = (S) =>
    hero(
      S,
      name(S) ? `Hi ${esc(name(S))} ,` : "Welcome to your table",
      esc(S.venue.area),
      `<div class="hero-table-context"><div><b>Make yourself at home</b><small>Menu, offers, and rewards for tonight.</small></div><span class="guest-table-badge">${icon("qr")} Table 7</span></div>`,
      true,
    ) +
    `<div class="g-body guest-home"><section class="guest-carousel" aria-label="Tonight at ${esc(S.venue.name)}"><div class="guest-carousel-track" style="transform:translateX(-${(window.guestSlide || 0) * 100}%)"><article class="guest-slide"><img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80" alt="Warmly lit restaurant dining room"><div class="guest-slide-copy"><span class="eyebrow">Settle in</span><b>A good table, a good evening</b><small>Take your time. We’ll bring the hospitality.</small></div></article><article class="guest-slide"><img src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80" alt="Freshly prepared restaurant dish"><div class="guest-slide-copy"><span class="eyebrow">From the kitchen</span><b>Something delicious is waiting</b><small>Browse the menu and find your next favourite.</small></div></article><article class="guest-slide"><img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80" alt="Guest enjoying a restaurant experience"><div class="guest-slide-copy"><span class="eyebrow">Offers of the week</span><b>A little more to enjoy</b><small>Fresh specials and member perks.</small></div></article></div><div class="guest-carousel-controls">${[0, 1, 2].map((i) => `<button data-act="guestSlide" data-v="${i}" aria-label="Show welcome slide ${i + 1}" aria-current="${(window.guestSlide || 0) === i ? "true" : "false"}"></button>`).join("")}</div></section>
<div class="guest-actions guest-action-grid"><a class="guest-action feature" href="#/guest/menu"><span class="guest-action-image"><img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80" alt="A beautifully plated dish"></span><span class="guest-action-content"><span class="guest-icon">${icon("menu")}</span><span><b>View the menu</b><small>Browse food and drinks</small></span><span class="guest-action-arrow">→</span></span></a><a class="guest-action" href="#/guest/rewards"><span class="guest-action-image"><img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=700&q=80" alt="A guest enjoying a restaurant visit"></span><span class="guest-action-content"><span class="guest-icon violet">${icon("gift")}</span><span><b>Your rewards</b><small>${S.guest.joined || S.guest.returning ? `${pts(S)} points available` : "Join to start earning"}</small></span><span class="guest-action-arrow">→</span></span></a><a class="guest-action" href="#/guest/offers"><span class="guest-action-image"><img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=700&q=80" alt="A warm restaurant table setting"></span><span class="guest-action-content"><span class="guest-icon gold">${icon("star")}</span><span><b>Offers tonight</b><small>Specials and member perks</small></span><span class="guest-action-arrow">→</span></span></a><a class="guest-action" href="#/guest/wifi"><span class="guest-action-image"><img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=80" alt="A welcoming restaurant interior"></span><span class="guest-action-content"><span class="guest-icon neutral">${icon("link")}</span><span><b>Guest Wi‑Fi</b><small>Get connected in one tap</small></span><span class="guest-action-arrow">→</span></span></a></div>
<section class="guest-offer"><div><span class="eyebrow">Tonight’s welcome</span><h3>Free hibiscus cooler</h3><p>Show this screen with any main course before 8pm.</p></div><a class="btn line sm" href="#/guest/offers">View offer</a></section><div class="guest-home-footer">${S.guest.joined || S.guest.returning ? "" : `<a class="btn brand block" href="#/guest/join">Join and get ${S.venue.welcome} points</a>`}<a class="small muted" href="#/guest/review">Just leave feedback</a></div>${foot}</div>`;

  const rawWelcome = G.welcome;
  G.welcome = (S, u) =>
    rawWelcome(S, u)
      .replaceAll(
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
        "assets/carousel/restaurant.jpg",
      )
      .replaceAll(
        "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80",
        "assets/carousel/dish.jpg",
      )
      .replaceAll(
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80",
        "assets/carousel/offer.jpg",
      )
      .replaceAll(
        "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80",
        "assets/carousel/dish.jpg",
      )
      .replaceAll(
        "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=700&q=80",
        "assets/carousel/offer.jpg",
      )
      .replaceAll(
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=80",
        "assets/carousel/restaurant.jpg",
      )
      .replace(
        '<div class="g-body guest-home">',
        `<div class="g-body guest-home">${welcomeCarousel(S)}`,
      );
  G.menu = (S) =>
    hero(
      S,
      "Tonight’s menu",
      "Take your time. The kitchen is ready when you are.",
    ) +
    `<div class="g-body"><div class="menu-group"><span class="eyebrow">From the charcoal</span>${[
      ["Ember chicken", "Smoked paprika, lemon, house slaw", "UGX 48,000"],
      ["Lake Victoria fish", "Coconut, greens, roasted plantain", "UGX 62,000"],
      ["Market vegetables", "Charred greens, peanut dressing", "UGX 36,000"],
    ]
      .map(
        (x) =>
          `<div class="menu-item"><span><b>${x[0]}</b><small>${x[1]}</small></span><strong>${x[2]}</strong></div>`,
      )
      .join(
        "",
      )}</div><div class="menu-group"><span class="eyebrow">To finish</span>${[
      [
        "Passion fruit cheesecake",
        "Vanilla cream, toasted seeds",
        "UGX 28,000",
      ],
      ["Hibiscus cooler", "Roselle, lime, ginger", "UGX 12,000"],
    ]
      .map(
        (x) =>
          `<div class="menu-item"><span><b>${x[0]}</b><small>${x[1]}</small></span><strong>${x[2]}</strong></div>`,
      )
      .join(
        "",
      )}</div><a class="btn line block" href="#/guest/welcome">Back to guest hub</a>${foot}</div>`;
  G.menu = (S) => {
    const cats = S.venue.menu || [],
      cat = window.AppMenuCategory || "All",
      active = cat === "All" ? cats : cats.filter((c) => c.name === cat);
    return (
      hero(
        S,
        "Tonight’s menu",
        "Take your time. The kitchen is ready when you are.",
      ) +
      `<div class="g-body"><div class="menu-tabs" role="tablist"><button class="${cat === "All" ? "on" : ""}" data-menu-cat="All">All</button>${cats.map((c) => `<button class="${cat === c.name ? "on" : ""}" data-menu-cat="${esc(c.name)}">${esc(c.name)}</button>`).join("")}</div>${active.map((c) => `<div class="menu-group"><span class="eyebrow">${esc(c.name)}</span>${c.items.map((x) => `<div class="menu-item"><img src="${menuImage(x[0], c.name)}" alt=""><span><b>${esc(x[0])}</b><small>${esc(x[1])}</small></span><strong>${esc(x[2])}</strong></div>`).join("")}</div>`).join("")}<a class="btn line block" href="#/guest/welcome">Back to guest hub</a>${foot}</div>`
    );
  };

  G.offers = (S) =>
    hero(
      S,
      "Offers of the day",
      "A few good reasons to stay for one more course.",
    ) +
    `<div class="g-body"><div class="offer-card warm"><span class="eyebrow">Tonight only · until 8pm</span><h2>Free hibiscus cooler</h2><p>With any charcoal main. No code needed—show this screen to your server.</p><span class="chip gold">Today’s special</span></div><div class="offer-card violet"><span class="eyebrow">Every Wednesday</span><h2>Double points night</h2><p>Earn 2× points on dinner and unlock your next reward faster.</p><span class="chip">Members</span></div><a class="btn brand block" href="#/guest/join">Join to unlock member offers</a><a class="btn line block" href="#/guest/welcome">Back to guest hub</a>${foot}</div>`;

  G.wifi = (S) =>
    hero(S, "Guest Wi‑Fi", "You’re welcome to stay a little longer.") +
    `<div class="g-body"><section class="wifi-card"><span class="eyebrow">Network</span><h2>EmberGuest</h2><div class="wifi-password"><span>Password</span><b>emberandgrain</b><button class="btn sm line" data-act="copy" data-v="emberandgrain">Copy</button></div><p class="muted small">Please keep this password within the restaurant. By connecting, you agree to our guest network terms.</p></section><a class="btn line block" href="#/guest/welcome">Back to guest hub</a>${foot}</div>`;

  G.profile = (S) => {
    const member = S.guest.joined || S.guest.returning;
    if (!member)
      return (
        hero(S, "Your profile", "Join once and we’ll keep your rewards here.") +
        `<div class="g-body"><section class="card"><h2>Keep your rewards</h2><p class="muted small" style="margin-top:6px">Save your details to see points, birthday perks, and offers whenever you return.</p></section><a class="btn brand block" href="#/guest/join">Join now</a><a class="btn line block" href="#/guest/welcome">Back to guest hub</a>${foot}</div>`
      );
    const c = S.guest.returning
      ? S.customers.find((c) => c.id === 1)
      : S.customers.find((c) => c.isGuest);
    return (
      hero(S, `Hi, ${esc(name(S))}`, `${esc(S.venue.name)} member profile`) +
      `<div class="g-body"><section class="profile-card"><div class="profile-avatar">${esc((name(S) || "G").slice(0, 1).toUpperCase())}</div><div><span class="eyebrow">Current balance</span><h2>${pts(S)} points</h2><p class="muted small">${c?.email || "Rewards member"} · ${c?.visits || 1} visit${(c?.visits || 1) > 1 ? "s" : ""}</p></div></section><div class="profile-grid"><div><span class="eyebrow">Next reward</span><b>${S.rewards.find((r) => r.pts > pts(S))?.name || "All unlocked"}</b></div><div><span class="eyebrow">Birthday perk</span><b>Ready every year</b></div></div><a class="btn brand block" href="#/guest/rewards">View rewards</a><a class="btn line block" href="#/guest/welcome">Back to guest hub</a>${foot}</div>`
    );
  };
  G.join = (S, u) => {
    const f = u.form,
      e = u.errors;
    const field = (k, label, type, ac, extra = "") =>
      `<label class="field">${label}<input type="${type}" autocomplete="${ac}" data-bind="form.${k}" value="${esc(f[k])}" ${e[k] ? 'aria-invalid="true"' : ""} ${extra}>${e[k] ? `<span class="err">${e[k]}</span>` : ""}</label>`;
    return (
      hero(
        S,
        "Join the table",
        `Start earning rewards at ${esc(S.venue.name)}`,
      ) +
      `<form class="g-body" id="join" novalidate><h1 style="font-size:30px">Your details</h1><p class="muted">${esc(S.venue.name)} uses these to keep your points and rewards.</p>
${field("name", "Name", "text", "name")}${field("email", "Email", "email", "email")}${field("phone", "Phone", "tel", "tel", 'placeholder="+256 7XX XXX XXX"')}${field("bday", "Birthday (optional, for your treat)", "date", "bday")}
<label class="check"><input type="checkbox" data-bind="form.terms" ${f.terms ? "checked" : ""}><span>I agree that ${esc(S.venue.name)} stores my details to run my rewards. <button type="button" data-act="notice" style="text-decoration:underline">Read the privacy notice</button>${e.terms ? `<br><span class="err">${e.terms}</span>` : ""}</span></label>
<label class="check"><input type="checkbox" data-bind="form.mkt" ${f.mkt ? "checked" : ""}><span>Send me offers by SMS or email. Optional, and you can stop any time.</span></label>
<button class="btn brand block" type="submit">Join now</button>${foot}</form>`
    );
  };
  G.joined = (S) =>
    !S.guest.joined
      ? hero(S, "Not a member yet", "Join first to collect your points.") +
        `<div class="g-body"><a class="btn brand block" href="#/guest/join">Join now</a></div>`
      : `<div class="g-body" style="text-align:center;justify-content:center"><div class="burst"><div><b>+${S.venue.welcome}</b>points</div></div><h1 style="font-size:30px;margin-top:22px">You’re in, ${esc(S.guest.first)}</h1><p class="muted">${Math.max(0, S.rewards[0].pts - S.guest.points)} more points gets you a ${esc(S.rewards[0].name)}. Show your phone number when you pay.</p><a class="btn brand block" href="#/guest/review">Tell us about your visit</a><a class="btn line block" href="#/guest/rewards">See my rewards</a>${foot}</div>`;

  /* Both paths offer the Google link: no review gating, no reward for reviewing. */
  G.review = (S, u) => {
    const r = u.review,
      s = r.stars,
      happy = s >= 4;
    const stars = `<div class="stars" role="group" aria-label="Your rating">${[1, 2, 3, 4, 5].map((i) => `<button data-act="star" data-v="${i}" class="${i <= s ? "on" : ""}" aria-label="${i} star${i > 1 ? "s" : ""}" aria-pressed="${i === s}">${icon("star")}</button>`).join("")}</div>`;
    const google = (cls) =>
      S.integrations.google
        ? `<button class="btn ${cls} block" data-act="google">Review us on Google</button>`
        : "";
    if (r.done)
      return (
        hero(
          S,
          happy ? "Thank you" : "Thank you for telling us",
          happy
            ? "It means a lot to our kitchen."
            : "A manager will read this today.",
        ) +
        `<div class="g-body">${happy ? `<section class="card lift"><h3>Share it on Google?</h3><p class="muted small" style="margin:6px 0 14px">It helps other people find us.</p>${google("brand")}</section>` : `<section class="card lift"><h3>Sent privately to the manager</h3><p class="muted small" style="margin-top:6px">${S.guest.joined ? "We may contact you to put it right." : "Ask for the manager if you would like to talk now."}</p></section>${google("line")}`}<a class="btn ${happy ? "line" : "brand"} block" href="#/guest/rewards">See my rewards</a>${foot}</div>`
      );
    return `<div class="g-body" style="padding-top:40px;text-align:center"><h1 style="font-size:30px">How was your visit${name(S) ? ", " + esc(name(S)) : ""}?</h1>${stars}
${s ? `<label class="field" style="text-align:left">${happy ? "What did you enjoy?" : "What should we have done better?"} (optional)<textarea rows="4" maxlength="300" data-bind="review.text">${esc(r.text)}</textarea></label><button class="btn brand block" data-act="feedback">Send feedback</button>${google("line")}` : '<p class="muted">Tap a star to rate.</p>'}${foot}</div>`;
  };

  G.rewards = (S) => {
    const p = pts(S),
      member = S.guest.returning || S.guest.joined;
    if (!member)
      return (
        hero(S, "Your rewards", "Nothing here yet.") +
        `<div class="g-body">${UI.empty("Join to start earning", `You get ${S.venue.welcome} points straight away.`, '<a class="btn brand" href="#/guest/join">Join now</a>')}<button class="btn line" data-act="returning">Preview a returning member</button></div>`
      );
    const act = S.rewards.filter((r) => r.active),
      next = act.find((r) => r.pts > p),
      visits = S.guest.returning ? 18 : 1,
      ready = act.filter((r) => r.pts <= p);
    return (
      hero(
        S,
        `<span class="num">${p}</span> points`,
        `${visits} visit${visits > 1 ? "s" : ""} so far`,
      ) +
      `<div class="g-body"><section class="card lift"><b>${next ? `${next.pts - p} points to ${esc(next.name)}` : "Every reward is unlocked"}</b><div class="bar" style="margin-top:10px"><i style="width:${next ? (p / next.pts) * 100 : 100}%;background:var(--brand)"></i></div></section>
<h2>Ready to redeem</h2>${ready.length ? ready.map((r) => `<div class="offer row between"><span><b>${esc(r.name)}</b><div class="muted small">${r.pts} points</div></span><button class="btn brand sm" data-act="redeem" data-v="${r.id}">Redeem</button></div>`).join("") : '<p class="muted small">Your first reward unlocks on the ladder below.</p>'}
<h2>Reward ladder</h2><ul class="ladder" style="--violet:var(--brand)">${act.map((r) => `<li class="${p >= r.pts ? "done" : ""}"><span class="dot num">${p >= r.pts ? icon("check") : r.pts}</span><span class="grow"><b>${esc(r.name)}</b><div class="muted small">${r.pts} points</div></span></li>`).join("")}</ul>
<section class="card"><h3>Birthday reward</h3><p class="muted small">${esc(S.venue.birthday)}.</p></section><a class="btn line block" href="#/guest/refer">Invite a friend</a><button class="small muted" data-act="returning">${S.guest.returning ? "Back to my own account" : "Preview a returning member"}</button>${foot}</div>`
    );
  };

  G.refer = (S, u) => {
    const who = (name(S) || "friend").toLowerCase().replace(/[^a-z]/g, ""),
      link = `https://dineloop.example/r/${S.venue.slug}/${who}7K`;
    const list = S.guest.returning ? S.guest.referrals : [];
    const done = list.filter((x) => x[2] === 3).length;
    return (
      hero(
        S,
        "Bring a friend",
        `They get: ${esc(u.friend.toLowerCase())}. You get ${u.pts} points after their visit.`,
      ) +
      `<div class="g-body"><section class="card lift stack"><label class="field">Your invite link<input readonly value="${link}" onfocus="this.select()"></label><button class="btn brand" data-act="share" data-v="${link}">${icon("share")} Share invite</button></section>
<h2>Your progress</h2><p class="muted small">${done} of 3 friends visited. Three visits earns a bonus dessert.</p><div class="bar"><i style="width:${(done / 3) * 100}%;background:var(--brand)"></i></div>
${list.length ? `<div class="list">${list.map((x) => `<div><span class="dot g">${x[0][0]}</span><span class="grow"><b>${x[0]}</b><div class="muted small">${x[1]}</div></span></div>`).join("")}</div>` : UI.empty("No invites yet", "Friends appear here once they use your link.")}${foot}</div>`
    );
  };
  G.menu = (S) => {
    const cats = S.venue.menu || [],
      cat = window.AppMenuCategory || "All";
    const active = cat === "All" ? cats : cats.filter((c) => c.name === cat);
    return (
      hero(S, "Tonight’s menu", "Browse by category and take your time.") +
      `<div class="g-body"><div class="menu-tabs" role="tablist"><button class="${cat === "All" ? "on" : ""}" data-menu-cat="All">All</button>${cats.map((c) => `<button class="${cat === c.name ? "on" : ""}" data-menu-cat="${esc(c.name)}">${esc(c.name)}</button>`).join("")}</div>${active.map((c) => `<div class="menu-group"><span class="eyebrow">${esc(c.name)}</span>${c.items.map((x) => `<div class="menu-item"><span><b>${esc(x[0])}</b><small>${esc(x[1])}</small></span><strong>${esc(x[2])}</strong></div>`).join("")}</div>`).join("")}<a class="btn line block" href="#/guest/welcome">Back to guest hub</a>${foot}</div>`
    );
  };
  G.menu = (S) => {
    const cats = S.venue.menu || [],
      cat = window.AppMenuCategory || "All",
      active = cat === "All" ? cats : cats.filter((c) => c.name === cat);
    return (
      hero(S, "Tonight’s menu", "Browse by category and take your time.") +
      `<div class="g-body menu-body"><div class="menu-tabs" role="tablist"><button class="${cat === "All" ? "on" : ""}" data-menu-cat="All">All</button>${cats.map((c) => `<button class="${cat === c.name ? "on" : ""}" data-menu-cat="${esc(c.name)}">${esc(c.name)}</button>`).join("")}</div>${active.map((c) => `<div class="menu-group"><span class="eyebrow">${esc(c.name)}</span>${c.items.map((x) => `<div class="menu-item"><img src="${esc(x[3] || menuImage(x[0], c.name))}" alt=""><span><b>${esc(x[0])}</b><small>${esc(x[1])}</small></span><strong>${esc(x[2])}</strong></div>`).join("")}</div>`).join("")}${foot}</div>`
    );
  };
  G.member = (S) => {
    const c = S.customers.find((c) => c.id === 1) || S.customers[0],
      points = c.points,
      next = S.rewards.find((r) => r.pts > points);
    return (
      hero(
        S,
        "Welcome back, Amara",
        `${esc(S.venue.name)} member · ${c.visits} visits`,
      ) +
      `<div class="g-body"><section class="member-hero"><div><span class="eyebrow">Your loyalty wallet</span><h2>${points} points</h2><p>${next ? `${next.pts - points} points to ${esc(next.name)}` : "All rewards unlocked"}</p></div><span class="member-tier">VIP</span></section><div class="member-quick"><a href="#/guest/menu"><b>Menu</b><small>Order inspiration</small></a><a href="#/guest/rewards"><b>Rewards</b><small>${S.rewards.filter((r) => r.pts <= points).length} ready</small></a><a href="#/guest/profile"><b>Profile</b><small>View account</small></a><a href="#/guest/wifi"><b>Wi‑Fi</b><small>Connect</small></a></div><section class="card offer-highlight"><span class="eyebrow">For you today</span><h3 style="margin-top:6px">Double points on dinner</h3><p class="muted small">Stay for a charcoal main tonight and earn 2× points.</p><a class="small" href="#/guest/offers">View all offers →</a></section><section class="card"><div class="row between"><h3>Recent visits</h3><span class="muted small">Last 30 days</span></div><div class="visit-row"><span><b>Ember & Grain</b><small>Today · Dinner</small></span><strong>+120 pts</strong></div><div class="visit-row"><span><b>Ember & Grain</b><small>3 days ago · Lunch</small></span><strong>+240 pts</strong></div></section><a class="btn line block" href="#/guest/refer">Refer a friend · earn 100 points</a><a class="small muted" style="text-align:center" href="#/guest/welcome">Back to guest hub</a>${foot}</div>`
    );
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-menu-cat]");
    if (!b) return;
    window.AppMenuCategory = b.dataset.menuCat;
    const el = document.querySelector(".screen");
    if (el) {
      el.innerHTML = Guest.menu(
        JSON.parse(localStorage.getItem("dineloop-demo-v1")),
        "menu",
      );
    }
  });
  const guestViewNav = (page, S) => {
    const home = S.guest.returning ? "member" : "welcome",
      current = page === "member" || page === "welcome" ? "home" : page;
    return `<button class="floating-service" data-act="requestServer" aria-label="Call my server" title="Call my server">${icon("dish")}<span>Call my server</span></button><nav class="guest-tabbar guest-tabbar-inline" aria-label="Guest navigation"><a href="#/guest/${home}" ${current === "home" ? 'aria-current="page"' : ""}>${icon("home")}<span>Home</span></a><a href="#/guest/menu" ${current === "menu" ? 'aria-current="page"' : ""}>${icon("menu")}<span>Menu</span></a><a href="#/guest/rewards" ${current === "rewards" ? 'aria-current="page"' : ""}>${icon("gift")}<span>Rewards</span></a><a href="#/guest/offers" ${current === "offers" ? 'aria-current="page"' : ""}>${icon("star")}<span>Offers</span></a><a href="#/guest/profile" ${current === "profile" ? 'aria-current="page"' : ""}>${icon("users")}<span>Profile</span></a></nav>`;
  };
  Object.keys(G)
    .filter((k) => typeof G[k] === "function")
    .forEach((page) => {
      const view = G[page];
      G[page] = (S, u) => {
        if (page === "member") S.guest.returning = true;
        return view(S, u) + guestViewNav(page, S);
      };
    });
})();
