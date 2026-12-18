/* Owner screens */
(function () {
  const {
    esc,
    icon,
    ugx,
    short,
    mark,
    initials,
    chip,
    head,
    stat,
    seg,
    empty,
    bars,
  } = UI;
  const V = (window.Views = {});
  const SEGS = ["All", "New", "Regular", "VIP", "At risk"];
  const PREFILL = {
    All: "Hi {first_name}, the charcoal is lit this Friday. Show this message for a free hibiscus cooler with any main.",
    New: "Hi {first_name}, lovely to have you at {venue}. Come back this week and dessert is on us.",
    Regular:
      "Hi {first_name}, the charcoal is lit this Friday. Show this message for a free hibiscus cooler with any main.",
    VIP: "{first_name}, we are holding a chef’s table on Saturday for our closest guests. Would you like a seat?",
    "At risk":
      "It has been a while, {first_name}. Your table is waiting, with a starter on the house.",
  };

  /* ---------- onboarding ---------- */
  V.onboarding = (S, u) => {
    const v = S.venue,
      step = u.step;
    const colors = [
      "#A8432A",
      "#E4572E",
      "#F4A261",
      "#E9C46A",
      "#2A9D8F",
      "#1F5C4A",
      "#0F766E",
      "#264653",
      "#1D3A6E",
      "#5B5BD6",
      "#7B2CBF",
      "#7A1F3D",
      "#C1121F",
      "#8A6414",
      "#222222",
      "#111827",
    ];
    const body = [
      `<h1>Start with your restaurant</h1><p class="muted">Guests see this when they scan the code on their table.</p>
 <label class="field">Restaurant name<input data-bind="venue.name" value="${esc(v.name)}"></label>
 <label class="field">Neighbourhood and city<input data-bind="venue.area" value="${esc(v.area)}"></label>`,
      `<h1>Make it look like yours</h1><p class="muted">Your logo and colour appear on guest screens and table cards.</p>
 <label class="field">Logo (optional, PNG or JPG under 1 MB)<input type="file" accept="image/*" data-file="logo"></label>
 <div class="field">Brand colour<div class="swatches">${colors.map((c) => `<button style="background:${c}" data-act="color" data-v="${c}" aria-label="Colour ${c}" aria-pressed="${v.color === c}"></button>`).join("")}</div><label class="custom-color">Choose any colour<input type="color" data-bind="venue.color" value="${esc(v.color)}"><span class="muted small">Use the picker to select any brand colour.</span></label></div>`,
      `<h1>Connect your Google profile</h1><p class="muted">After a visit, every guest gets the same link to review you on Google.</p>
 <label class="field">Search for your business<input data-bind="ob.q" value="${esc(u.q ?? v.name)}"></label>
 <button class="btn line" data-act="gsearch">${icon("search")} Search</button>
 ${u.found ? `<button class="pick" data-act="gpick" aria-pressed="${!!v.google}">${mark(v)}<span class="grow"><b>${esc(v.name)}</b><br><span class="muted small">${esc(v.area)}. 4.7 stars from 312 reviews (sample)</span></span>${v.google ? icon("check") : ""}</button>` : ""}`,
      `<h1>Set up your rewards</h1><p class="muted">Start simple. You can change all of this later.</p>
 <label class="field">Spend needed for 1 point (UGX)<input type="number" min="100" step="100" data-bind="venue.pointsPer" value="${v.pointsPer}"></label>
 <label class="field">Welcome points for joining<input type="number" min="0" data-bind="venue.welcome" value="${v.welcome}"></label>
 <label class="field">First reward, at 100 points<input data-bind="rewards.0.name" value="${esc(S.rewards[0].name)}"></label>
 <label class="field">Birthday reward<input data-bind="venue.birthday" value="${esc(v.birthday)}"></label>`,
    ][step];
    return `<div class="onb"><section class="stack"><div class="steps" aria-label="Step ${step + 1} of 4">${[0, 1, 2, 3].map((i) => `<i class="${i <= step ? "on" : ""}"></i>`).join("")}</div>${body}
<div class="row between" style="margin-top:12px">${step ? '<button class="btn line" data-act="obback">Back</button>' : '<a class="btn line" href="#/dashboard">Skip to demo dashboard</a>'}
<button class="btn primary" data-act="obnext">${step === 3 ? "Finish setup" : "Continue"}</button></div></section>
<aside><div class="tent" aria-label="Preview of your table card"><header>${mark(v)}<h2 id="pv-name">${esc(v.name)}</h2><div class="small">${esc(v.area)}</div></header><footer style="padding-top:18px"><h3>Scan, join, get rewarded</h3><p class="muted small">${v.welcome} points the moment you join</p><p style="margin-top:12px"><span class="chip gold">100 points: ${esc(S.rewards[0].name)}</span></p></footer></div></aside></div>`;
  };

  /* ---------- dashboard ---------- */
  V.dashboard = (S) => {
    const t = S.totals,
      open = S.feedback.filter((f) => !f.done);
    const loop = [
      ["qr", "2,140", "Scans", "qr"],
      ["users", "1,284", "Joined", "customers"],
      ["star", "702", "Gave feedback", "analytics"],
      ["gift", "126", "Redeemed", "loyalty"],
      ["chart", "463", "Came back", "analytics"],
    ];
    return (
      head(
        `Good afternoon, ${esc(S.owner)}`,
        `${DL.today}. ${esc(S.venue.name)} is having a steady lunch.`,
        `<a class="btn line" href="#/onboarding">Run setup again</a><a class="btn primary" href="#/campaigns">${icon("send")} New campaign</a>`,
      ) +
      `<div class="stats">${stat("Revenue today", short(t.revenue), "Up 8% on last Wednesday")}${stat("Active guests", t.guests, "In the restaurant now")}${stat("Repeat visit rate", t.repeat + "%", "Up 6 points in 30 days")}${stat("Points issued today", t.issued.toLocaleString())}${stat("Google rating", t.rating + " / 5", t.reviews + " reviews")}</div>
<div class="grid" style="margin-top:18px">
<section class="card ink c12"><div class="row between"><h2>Your guest loop, last 30 days</h2><a class="btn sm line" style="color:var(--ink)" href="#/analytics">Open analytics</a></div>
<div class="loop">${loop.map((l) => `<button data-act="go" data-v="${l[3]}"><span class="node">${icon(l[0])}</span><b class="num">${l[1]}</b><span>${l[2]}</span></button>`).join("")}</div><p class="loopnote muted">Guests who come back scan again, and the loop restarts.</p></section>
<section class="card c8"><div class="row between"><h2>Sales, last 7 days</h2><span class="muted small">Today is still open</span></div>${bars(S.week, short)}</section>
<section class="card c4"><h2>Quick actions</h2><div class="stack">
<a class="btn line block" href="#/qr">${icon("qr")} Print table codes</a><a class="btn line block" href="#/loyalty">${icon("gift")} Redeem a reward</a><a class="btn line block" href="#/customers">${icon("users")} Find a guest</a><a class="btn line block" href="#/guest/welcome">${icon("share")} Preview guest experience</a></div></section>
<section class="card c7"><h2>Recent activity</h2><div class="list">${S.activity
        .slice(0, 5)
        .map(
          (a) =>
            `<div><span class="dot ${a[0]}">${icon(a[0] === "v" ? "users" : "star")}</span><span class="grow">${esc(a[1])}<div class="muted small">${a[2]}</div></span></div>`,
        )
        .join("")}</div></section>
<section class="card c5"><h2>Private feedback to answer</h2>${open.length ? `<div class="list">${open.map((f) => `<div><span class="grow"><b>${esc(f.name)}</b> <span class="chip risk">${f.stars} of 5</span><p class="small">${esc(f.text)}</p><button class="btn sm line" style="margin-top:8px" data-act="resolve" data-v="${S.feedback.indexOf(f)}">Mark as followed up</button></span></div>`).join("")}</div>` : empty("All caught up", "New private feedback appears here.")}</section></div>`
    );
  };

  /* ---------- QR ---------- */
  V.qr = (S, u) => {
    const v = S.venue,
      q = u;
    return (
      head(
        "Table codes",
        "One code per table and campaign. Scans open the guest page in the phone’s browser, with no app to install.",
      ) +
      `<div class="grid"><section class="card c6 stack noprint"><label class="field">Campaign<select data-bind="qr.campaign">${["Join and earn", "Holiday dinner referrals", "How was your visit?"].map((o) => `<option ${o === q.campaign ? "selected" : ""}>${o}</option>`).join("")}</select></label>
<label class="field">Table<select data-bind="qr.table">${Array.from({ length: 14 }, (_, i) => `<option ${+q.table === i + 1 ? "selected" : ""}>${i + 1}</option>`).join("")}</select></label>
<div class="field">Card colour<div class="swatches">${[v.color, "#17141F", "#6A35FF", "#1F5C4A"].map((c) => `<button style="background:${c}" data-act="qrcolor" data-v="${c}" aria-label="Colour ${c}" aria-pressed="${(q.color || v.color) === c}"></button>`).join("")}</div></div>
<label class="field">Guest link<input readonly value="${esc(App.link())}" onfocus="this.select()"></label>
<div class="row"><button class="btn primary" data-act="copy" data-v="${esc(App.link())}">${icon("link")} Copy link</button><button class="btn line" data-act="png">${icon("down")} PNG</button><button class="btn line" data-act="svg">${icon("down")} SVG</button><button class="btn line" data-act="print">${icon("print")} Print card</button></div>
<button class="btn dark" data-act="scan">Simulate a guest scan</button>
<p class="muted small">The demo link uses a placeholder domain, so scanning it with a phone will not open a live page.</p></section>
<section class="card c6 printable" style="background:var(--ivory-2)"><div class="tent" style="--qr:${q.color || v.color}"><header>${mark(v)}<h2>${esc(v.name)}</h2></header><div class="qr">${App.qrSvg()}</div><footer><h3>${q.campaign === "How was your visit?" ? "Tell us how it went" : q.campaign === "Join and earn" ? "Scan, join, get rewarded" : "Bring a friend, both get a treat"}</h3><p class="muted small">Table ${q.table}</p></footer></div></section></div>`
    );
  };

  /* ---------- CRM ---------- */
  V.rows = (S, u) => {
    const q = u.q.toLowerCase();
    let list = S.customers.filter(
      (c) =>
        (u.seg === "All" || c.seg === u.seg) &&
        (c.name + c.phone + c.email).toLowerCase().includes(q),
    );
    if (u.sort === "Spend") list.sort((a, b) => b.spend - a.spend);
    else if (u.sort === "Visits") list.sort((a, b) => b.visits - a.visits);
    if (!list.length)
      return empty(
        "No guests match",
        "Try another name, number or segment.",
        '<button class="btn line" data-act="clear">Clear search</button>',
      );
    return `<table class="cards"><thead><tr><th>Guest</th><th>Segment</th><th>Visits</th><th>Total spend</th><th>Points</th><th>Last visit</th><th>Marketing</th></tr></thead><tbody>${list
      .map(
        (c) => `<tr class="click" tabindex="0" data-act="cust" data-v="${c.id}">
<td data-l="Guest"><span class="row" style="gap:10px;flex-wrap:nowrap"><span class="dot v">${initials(c.name)}</span><span><b>${esc(c.name)}</b><div class="muted small">${esc(c.phone)}</div></span></span></td><td data-l="Segment">${chip(c.seg)}</td><td data-l="Visits" class="num">${c.visits}</td><td data-l="Total spend" class="num">${ugx(c.spend)}</td><td data-l="Points" class="num">${c.points}</td><td data-l="Last visit">${c.last}</td><td data-l="Marketing">${c.mkt ? "Opted in" : '<span class="muted">No consent</span>'}</td></tr>`,
      )
      .join("")}</tbody></table>`;
  };
  V.customers = (S, u) =>
    head(
      "Customers",
      `${S.customers.length} sample profiles, built from table scans and visits.`,
      `<button class="btn line" data-act="csv">${icon("down")} Export CSV</button>`,
    ) +
    `<section class="card"><div class="row between">${seg("seg", SEGS, u.seg)}<div class="row"><input class="input" style="width:min(260px,100%)" type="search" placeholder="Search name, phone or email" aria-label="Search guests" data-search value="${esc(u.q)}">${seg("sort", ["Recent", "Spend", "Visits"], u.sort)}</div></div><div class="scroll" id="rows">${V.rows(S, u)}</div>
<p class="muted small" style="margin-top:12px">New: 1 or 2 visits. Regular: 3 or more. VIP: top spenders with 15 or more visits. At risk: no visit in 45 days.</p></section>`;
  V.drawer = (
    c,
  ) => `<div class="row"><span class="dot v" style="width:52px;height:52px;font-size:16px">${initials(c.name)}</span><div><h2>${esc(c.name)}</h2>${chip(c.seg)}</div></div>
<div class="stats" style="grid-template-columns:1fr 1fr;margin:20px 0;box-shadow:none">${stat("Visits", c.visits)}${stat("Total spend", short(c.spend))}${stat("Points", c.points)}${stat("Latest rating", c.rating ? c.rating + " ★" : "None")}</div>
<div class="list"><div><span class="muted grow">Phone</span>${esc(c.phone)}</div><div><span class="muted grow">Email</span><span style="overflow-wrap:anywhere">${esc(c.email)}</span></div><div><span class="muted grow">Birthday</span>${c.bday || "Not given"}</div><div><span class="muted grow">Last visit</span>${c.last}</div><div><span class="muted grow">Marketing consent</span><span class="chip ${c.mkt ? "New" : "risk"}">${c.mkt ? "Given at table scan" : "Not given"}</span></div></div>
<div class="row" style="margin-top:20px"><button class="btn primary" data-act="msg" data-v="${c.seg}" ${c.mkt ? "" : "disabled"}>Message ${c.seg} guests</button><button class="btn line" data-act="addpts" data-v="${c.id}">Add 50 points</button>${c.mkt ? `<button class="btn line" data-act="optout" data-v="${c.id}">Withdraw consent</button>` : ""}</div>`;

  /* ---------- loyalty ---------- */
  V.loyalty = (S, u) => {
    const m = S.customers.find((c) => c.id === +u.member) || S.customers[0],
      active = S.rewards.filter((r) => r.active),
      next = active.find((r) => r.pts > m.points);
    return (
      head(
        "Loyalty program",
        `Guests earn 1 point for every UGX ${(+S.venue.pointsPer).toLocaleString()} spent, plus ${S.venue.welcome} points when they join.`,
        `<a class="btn line" href="#/referrals">${icon("share")} Referrals</a><button class="btn primary" data-act="newreward">Add reward</button>`,
      ) +
      `<div class="grid"><section class="card c7"><h2>Reward ladder</h2>${S.rewards.length ? `<div class="list">${S.rewards.map((r) => `<div><span class="dot g num">${r.pts}</span><span class="grow"><b>${esc(r.name)}</b><div class="muted small">${r.used} redeemed this month</div></span><input type="checkbox" class="switch" data-act="toggle" data-v="${r.id}" ${r.active ? "checked" : ""} aria-label="${esc(r.name)} active"></div>`).join("")}</div>` : empty("No rewards yet", "Add one so guests have something to earn.")}</section>
<section class="card c5 ink"><h2>Redeem at the table</h2><label class="field">Guest<select data-bind="loy.member">${S.customers.map((c) => `<option value="${c.id}" ${c.id === m.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></label>
<p style="margin-top:16px"><b class="display" style="font-size:46px">${m.points}</b> points, ${m.visits} visit${m.visits > 1 ? "s" : ""}</p><div class="bar" style="background:var(--ink-3);margin:8px 0"><i style="width:${next ? (m.points / next.pts) * 100 : 100}%"></i></div><p class="muted small">${next ? `${next.pts - m.points} points to ${esc(next.name)}` : "Every reward is unlocked"}</p>
<div class="stack" style="margin-top:16px;gap:8px">${active.map((r) => `<div class="row between"><span class="small">${esc(r.name)}</span><button class="btn sm primary" data-act="ownerredeem" data-v="${r.id}" ${m.points < r.pts ? "disabled" : ""}>Redeem ${r.pts}</button></div>`).join("")}</div></section>
<section class="card c12"><div class="row between"><h2>Birthday reward</h2><span class="chip gold">2 birthdays in the next 14 days</span></div><div class="row"><input class="input grow" data-bind="venue.birthday" value="${esc(S.venue.birthday)}" aria-label="Birthday reward"><button class="btn line" data-act="saved">Save reward</button></div></section></div>`
    );
  };

  /* ---------- campaigns ---------- */
  V.audience = (S, sg) =>
    S.customers.filter((c) => c.mkt && (sg === "All" || c.seg === sg));
  V.preview = (S, m) =>
    `<div class="msg">${esc(m.text.replaceAll("{first_name}", "Amara").replaceAll("{venue}", S.venue.name)) || '<span class="muted">Your message appears here.</span>'}</div>${m.offer !== "No offer" ? `<div class="offer" style="margin-top:10px"><b>${esc(m.offer)}</b><div class="small muted">Valid until ${esc(m.expiry)}. One per guest.</div></div>` : ""}<p class="muted small" style="margin-top:10px">${m.channel === "SMS" ? `${m.text.length + 24} characters including opt-out, ${Math.ceil((m.text.length + 24) / 160)} SMS per guest. ` : ""}Reply STOP to opt out.</p>`;
  V.campaigns = (S, m) => {
    const n = V.audience(S, m.seg).length,
      connected = S.integrations[m.channel.toLowerCase()];
    return (
      head(
        "Campaigns",
        "Send an offer to guests who agreed to hear from you.",
      ) +
      `<div class="grid"><section class="card c7 stack"><div class="field">Segment${seg("cseg", SEGS, m.seg)}</div><div class="field">Channel${seg("channel", ["SMS", "Email", "WhatsApp"], m.channel)}</div>
${connected ? "" : `<div class="note">${icon("lock")}<span>${m.channel} is not connected. <a href="#/settings">Connect it in settings</a> to send.</span></div>`}
<label class="field">Campaign name<input data-bind="camp.name" value="${esc(m.name)}"></label>
<label class="field">Message<textarea rows="4" maxlength="320" data-bind="camp.text">${esc(m.text)}</textarea></label>
<div class="row"><label class="field grow">Offer card<select data-bind="camp.offer">${["Free hibiscus cooler with any main", "Dessert on the house", "Double points this weekend", "No offer"].map((o) => `<option ${o === m.offer ? "selected" : ""}>${o}</option>`).join("")}</select></label><label class="field grow">Valid until<input data-bind="camp.expiry" value="${esc(m.expiry)}"></label></div>
<div class="field">When${seg("when", ["Send now", "Schedule"], m.when)}</div>
${m.when === "Schedule" ? `<label class="field">Date and time (Kampala)<input type="datetime-local" data-bind="camp.at" min="2026-12-16T15:00" value="${m.at}"></label>` : ""}
<div class="row between"><span class="muted small"><b>${n}</b> of the sample guests in this segment can receive it</span><button class="btn primary" data-act="send" ${n && connected && m.text.trim() ? "" : "disabled"}>${icon("send")} ${m.when === "Schedule" ? "Schedule campaign" : "Send campaign"}</button></div></section>
<section class="card c5" style="background:var(--ivory-2)"><h2>Preview</h2><p class="small muted" style="margin-bottom:10px">From ${esc(S.venue.name)}, shown for Amara</p><div id="preview">${V.preview(S, m)}</div></section>
<section class="card c12"><h2>Delivery results</h2>${S.scheduled.length ? `<div class="list" style="margin-bottom:12px">${S.scheduled.map((x, i) => `<div><span class="grow"><b>${esc(x.name)}</b><div class="small muted">${x.channel} to ${x.seg}, ${x.at.replace("T", " at ")}</div></span><span class="chip gold">Scheduled</span><button class="btn sm line" data-act="unschedule" data-v="${i}">Cancel</button></div>`).join("")}</div>` : ""}
<div class="scroll"><table class="cards"><thead><tr><th>Campaign</th><th>Segment</th><th>Delivered</th><th>Opened</th><th>Redeemed</th><th>Attributed sales</th></tr></thead><tbody>${S.sent.map((x) => `<tr><td data-l="Campaign"><b>${esc(x.name)}</b><div class="muted small">${x.channel}, ${x.when}</div></td><td data-l="Segment">${x.seg}</td><td data-l="Delivered" class="num">${x.sent}</td><td data-l="Opened" class="num">${x.channel === "SMS" ? "Not tracked" : (x.opened ?? "Waiting")}</td><td data-l="Redeemed" class="num">${x.redeemed}</td><td data-l="Attributed sales" class="num">${ugx(x.revenue)}</td></tr>`).join("")}</tbody></table></div></section></div>`
    );
  };

  /* ---------- referrals (owner) ---------- */
  V.referrals = (S, u) =>
    head(
      "Referrals",
      "Regulars bring friends. Both get rewarded after the friend’s first paid visit.",
      `<a class="btn line" href="#/guest/refer">See the guest view</a>`,
    ) +
    `<div class="stats">${stat("Links shared", "184")}${stat("Friends joined", "57", "31% of links")}${stat("First visits", "39")}${stat("Sales from referred guests", short(3940000))}</div>
<div class="grid" style="margin-top:18px"><section class="card c6 stack"><h2>Program rules</h2><label class="field">Friend gets<select data-bind="ref.friend">${["Free starter on first visit", "10% off first visit", "50 bonus points"].map((o) => `<option ${o === u.friend ? "selected" : ""}>${o}</option>`).join("")}</select></label><label class="field">Referrer earns (points)<input type="number" min="0" data-bind="ref.pts" value="${u.pts}"></label><button class="btn primary" data-act="saved">Save rules</button></section>
<section class="card c6"><h2>Top referrers</h2><div class="list">${[
      ["Esther Namubiru", 7],
      ["Amara Nakato", 5],
      ["Irene Kyomuhendo", 3],
    ]
      .map(
        (x) =>
          `<div><span class="dot v">${initials(x[0])}</span><span class="grow"><b>${x[0]}</b></span><span class="num">${x[1]} friends visited</span></div>`,
      )
      .join("")}</div></section></div>`;

  /* ---------- analytics ---------- */
  V.analytics = (S, u) => {
    const D = {
      "30 days": {
        k: ["UGX 18.4M", "41%", "86", "126"],
        lift: [
          ["Wk 1", 3.1],
          ["Wk 2", 3.9],
          ["Wk 3", 5.2],
          ["Wk 4", 6.2],
        ],
        rep: [
          ["Wk 1", 35],
          ["Wk 2", 37],
          ["Wk 3", 39],
          ["Wk 4", 41],
        ],
        f: [2140, 1284, 463, 188],
      },
      "90 days": {
        k: ["UGX 44.7M", "38%", "231", "341"],
        lift: [
          ["Oct", 11.2],
          ["Nov", 15.1],
          ["Dec", 18.4],
        ],
        rep: [
          ["Oct", 29],
          ["Nov", 35],
          ["Dec", 41],
        ],
        f: [5870, 3310, 1140, 496],
      },
    }[u.range];
    const f = D.f,
      names = [
        "Scanned a table code",
        "Joined",
        "Made a second visit",
        "Made a third visit",
      ];
    return (
      head(
        "Analytics",
        "How the loop is paying off. All figures are sample data.",
        `${seg("range", ["30 days", "90 days"], u.range)}<button class="btn line" data-act="csv2">${icon("down")} Export</button>`,
      ) +
      `<div class="stats">${stat("Revenue lift from members", D.k[0])}${stat("Repeat visit rate", D.k[1])}${stat("Google review link opens", D.k[2])}${stat("Rewards redeemed", D.k[3])}</div>
<div class="grid" style="margin-top:18px"><section class="card c6"><h2>Revenue lift (UGX millions)</h2>${bars(D.lift, (n) => n + "M", 230, 420)}<p class="muted small">Member spend above the same guests’ pre-joining average.</p></section>
<section class="card c6"><h2>Repeat visit rate</h2>${bars(D.rep, (n) => n + "%", 230, 420)}<p class="muted small">Share of guests with two or more visits.</p></section>
<section class="card c12"><h2>From first scan to regular</h2><div class="funnel">${f.map((n, i) => `<div><b class="small">${names[i]}</b><span class="track"><i style="width:${(n / f[0]) * 100}%"></i></span><span class="num small"><b>${n.toLocaleString()}</b>${i ? ` <span class="muted">${Math.round((n / f[i - 1]) * 100)}%</span>` : ""}</span></div>`).join("")}</div><p class="muted small">Each percentage is the share of the step above.</p></section>
<section class="card c12"><h2>Campaign performance</h2><div class="list">${S.sent.map((x) => `<div style="flex-wrap:wrap"><span style="width:220px"><b>${esc(x.name)}</b><div class="muted small">${x.channel}</div></span><span class="grow" style="min-width:120px"><div class="bar"><i style="width:${x.sent ? Math.min(100, (x.redeemed / x.sent) * 350) : 0}%"></i></div></span><span class="num small">${x.sent ? Math.round((x.redeemed / x.sent) * 100) : 0}% redeemed, ${short(x.revenue)}</span></div>`).join("")}</div></section></div>`
    );
  };

  /* ---------- settings ---------- */
  V.menu = (S, u) => {
    const cats = S.venue.menu || [];
    const current =
      u.cat === "All" ? cats : cats.filter((c) => c.name === u.cat);
    return (
      head(
        "Menu",
        "Add dishes, drinks, prices, and images guests can preview before ordering.",
        '<button class="btn primary" data-act="addMenuCategory">Add category</button>',
      ) +
      `<section class="card"><div class="row between"><div class="seg" role="group"><button data-act="menuCat" data-v="All" aria-pressed="${u.cat === "All"}">All</button>${cats.map((c) => `<button data-act="menuCat" data-v="${esc(c.name)}" aria-pressed="${u.cat === c.name}">${esc(c.name)}</button>`).join("")}</div><span class="muted small">${cats.length} categories</span></div><div class="menu-admin-grid" style="margin-top:18px">${current.map((c) => `<div class="card menu-admin-card"><div class="row between"><h2>${esc(c.name)}</h2><div class="row"><span class="chip">${c.items.length} items</span><button class="btn sm line" data-act="addMenuItem" data-v="${esc(c.name)}">Add item</button></div></div>${c.items.length ? c.items.map((i) => `<div class="menu-admin-item">${i[3] ? `<img src="${esc(i[3])}" alt="">` : ""}<span class="grow"><b>${esc(i[0])}</b><small>${esc(i[1])}</small></span><strong>${esc(i[2])}</strong></div>`).join("") : `<p class="muted small">No items yet. Add the first dish or drink for guests to preview.</p>`}</div>`).join("")}</div></section>`
    );
  };
  V.settings = (S, u) => {
    const t = u.tab,
      I = S.integrations;
    const row = (k, n, d) =>
      `<div><span class="dot ${I[k] ? "v" : ""}">${icon(I[k] ? "check" : "link")}</span><span class="grow"><b>${n}</b><div class="muted small">${d}</div></span><span class="chip ${I[k] ? "New" : ""}">${I[k] ? "Connected" : "Not connected"}</span><button class="btn sm ${I[k] ? "line" : "primary"}" data-act="integ" data-v="${k}">${I[k] ? "Disconnect" : "Connect"}</button></div>`;
    const body = {
      Branding: `<div class="stack"><p class="muted small">Guests see these three images at the top of the welcome screen. They slide automatically every 3 seconds.</p>${(
        S.venue.welcomeBanners || [
          "assets/carousel/welcome-promo-1.jpg",
          "assets/carousel/welcome-promo-2.jpg",
          "assets/carousel/offer.jpg",
        ]
      )
        .slice(0, 3)
        .map(
          (src, i) =>
            `<label class="field">Welcome image ${i + 1} (PNG or JPG under 10 MB)<input type="file" accept="image/*" data-file="welcomeBanner${i}"></label><img class="settings-banner-preview" src="${esc(src)}" alt="Current welcome image ${i + 1}">`,
        )
        .join("")}</div>`,
      "Google reviews": `<div class="list">${row("google", "Google Business profile", I.google ? esc(S.venue.google) : "Guests cannot be sent to Google until this is connected")}</div><div class="note" style="margin-top:14px">${icon("lock")}<span>Every guest is offered the Google link, whatever they rate. Google’s policy bans asking only happy guests and rewarding reviews, so points are never tied to them.</span></div>`,
      POS: `<div class="list">${row("pos", "Point of sale", "Sends bill totals so points are added automatically. Until then, staff add them by hand.")}</div>`,
      Messaging: `<div class="list">${row("email", "Email", "Sends from your restaurant’s address")}${row("sms", "SMS", "Needs a registered sender name")}${row("whatsapp", "WhatsApp", "Needs a WhatsApp Business account and approved templates")}</div>`,
      Team: `<div class="list">${S.team.map((m, i) => `<div style="flex-wrap:wrap"><span class="dot">${initials(m[0])}</span><span class="grow"><b>${esc(m[0])}</b><div class="muted small">${esc(m[1])}</div></span>${m[2] === "Owner" ? '<span class="chip VIP">Owner</span>' : `<select class="input" style="width:auto" data-bind="team.${i}.2" aria-label="Role for ${esc(m[0])}">${["Manager", "Front of house", "Marketing"].map((r) => `<option ${r === m[2] ? "selected" : ""}>${r}</option>`).join("")}</select>`}</div>`).join("")}</div><button class="btn primary" style="margin-top:14px" data-act="invite">Invite teammate</button>`,
      "Privacy and consent": `<div class="list"><div><span class="grow"><b>Confirm marketing sign-up by message</b><div class="muted small">Guests tap a link before receiving offers</div></span><input type="checkbox" class="switch" data-bind="privacy.doubleOpt" ${S.privacy.doubleOpt ? "checked" : ""} aria-label="Confirm marketing sign-up"></div><div><span class="grow"><b>Quiet hours</b><div class="muted small">No messages between 8 pm and 9 am</div></span><input type="checkbox" class="switch" data-bind="privacy.quiet" ${S.privacy.quiet ? "checked" : ""} aria-label="Quiet hours"></div><div style="flex-wrap:wrap"><span class="grow"><b>Delete inactive guest data after</b></span><select class="input" style="width:auto" data-bind="privacy.retention" aria-label="Retention period">${["12 months", "24 months", "36 months"].map((o) => `<option ${o === S.privacy.retention ? "selected" : ""}>${o}</option>`).join("")}</select></div></div><p class="muted small" style="margin-top:14px">Plan the production build around Uganda’s Data Protection and Privacy Act, 2019, and have a lawyer review the consent wording.</p><button class="btn line" style="margin-top:10px" data-act="reset">Reset demo data</button>`,
    }[t];
    return (
      head("Settings", "Connections, people and guest privacy.") +
      `${seg("tab", ["Branding", "Google reviews", "POS", "Messaging", "Team", "Privacy and consent"], t)}<section class="card" style="margin-top:16px;max-width:820px"><h2>${t}</h2>${body}</section>`
    );
  };
})();
