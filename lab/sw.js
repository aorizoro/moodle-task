// מטמון של קבצי האפליקציה, כדי שתיפתח גם בלי אינטרנט (הנתונים האחרונים נשמרים בנפרד בטלפון).
// הבקשות ל-Moodle לא עוברות כאן ולא נשמרות במטמון.
// the beta (…/beta/) and the regular app share one site: each keeps and cleans only its own cache
const CH = /\/lab\/$/.test(self.registration.scope) ? "lab-" : /\/beta\/$/.test(self.registration.scope) ? "beta-" : "";
const CACHE = "moodle-tasks-" + CH + "v161";
const SHELL = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "icon-any-192.png", "icon-any-512.png", "apple-touch-icon.png", "favicon-64.png", "badge-96.png", "logo.svg", "fonts/rubik-hebrew-wght-normal.woff2", "fonts/rubik-latin-wght-normal.woff2", "lg/lg.js", "lg/lg.css"];
self.addEventListener("install", e => {
  // "reload": straight from the site, not from the browser's own 10-minute cache (else a new version could install an old page)
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  const mine = k => CH ? k.startsWith("moodle-tasks-" + CH) : !k.startsWith("moodle-tasks-beta-") && !k.startsWith("moodle-tasks-lab-");
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && mine(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== self.location.origin) return;
  if (/\.mp4$/.test(u.pathname)) return;      // videos go straight to the network (phones ask for them in byte ranges)
  const doc = e.request.mode === "navigate" || /\/(index\.html)?$/.test(u.pathname);
  const fresh = e.request.cache === "reload" || e.request.cache === "no-store";      // "check for a new version": the network's answer, kept
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    // fetched again every time (checked with the site, cheap when unchanged) and kept for the next open
    const net = fetch(e.request.url, { cache: "no-cache", credentials: "same-origin" }).then(async r => {
      if (r.ok) {
        if (doc && hit && !fresh) {                    // the page itself changed: tell the open app a new version is ready
          const [a, b] = await Promise.all([c.match(e.request, { ignoreSearch: true }).then(x => x ? x.text() : ""), r.clone().text()]);
          if (a && a !== b) self.clients.matchAll({ type: "window" }).then(cs => cs.forEach(w => w.postMessage({ type: "updated" })));
        }
        await c.put(e.request, r.clone());
      }
      return r;
    }).catch(() => hit);
    if (fresh) return net.then(r => r || hit);
    return hit || net;
  }));
});
// התראות: השרת שולח את התזכורת בזמן שלה, וכאן היא מוצגת בטלפון. לחיצה פותחת את האפליקציה.
/* a deadline reminder: ask Moodle first whether it's already done (Michal, 22.11: reminders for tasks already submitted – the reminder was set
   when the app was last opened). Only a clear "submitted" from Moodle stops it; any doubt (offline, slow, unknown task) shows it as before */
const SWDB = "mtsw" + (CH ? "-" + CH.slice(0, -1) : "");
const kv = (key, val) => new Promise(res => {        // read (no val) or write one record of the app's small store
  try { const r = indexedDB.open(SWDB, 1); r.onupgradeneeded = () => r.result.createObjectStore("kv"); r.onerror = () => res(null);
    r.onsuccess = () => { const db = r.result; try {
      if (val === undefined) { const q = db.transaction("kv").objectStore("kv").get(key); q.onsuccess = () => { res(q.result || null); db.close(); }; q.onerror = () => { res(null); db.close(); }; }
      else { const tx = db.transaction("kv", "readwrite"); tx.objectStore("kv").put(val, key); tx.oncomplete = () => { res(true); db.close(); }; tx.onerror = tx.onabort = () => { res(null); db.close(); }; }
    } catch (e) { res(null); db.close(); } };
  } catch (e) { res(null); }
});
const swGet = () => kv("chk");
async function mcall(s, fn, p) {                     // the student's own token, to the student's own Moodle only
  const body = new URLSearchParams({ wstoken: s.t, wsfunction: fn, moodlewsrestformat: "json" });
  for (const [k, v] of Object.entries(p)) body.append(k, String(v));
  const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 6000);
  try { const r = await fetch(s.u + "/webservice/rest/server.php", { method: "POST", body, cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer", signal: ctl.signal });
    const j = await r.json(); if (!j || j.exception) throw new Error("moodle"); return j; }
  finally { clearTimeout(tm); }
}
async function doneAlready(tag, s) {
  const m = /^t:(.+):[^:]+$/.exec(tag || ""), x = m && s && s.k && s.k[m[1]];
  if (!x || !/^https:\/\//.test(s.u || "") || !s.t) return false;
  try {
    if (x.ty === "assign") { const a = (await mcall(s, "mod_assign_get_submission_status", { assignid: x.id })).lastattempt || {};
      return ((a.submission && a.submission.status) || (a.teamsubmission && a.teamsubmission.status)) === "submitted"; }
    if (x.ty === "quiz") { const j = await mcall(s, "mod_quiz_get_user_attempts", { quizid: x.id, status: "finished" }); return !!(j.attempts && j.attempts.length); }
    if (x.ty === "event") {        // Moodle drops an activity's deadline from the student's list once it's done (an automatic checker: on submission)
      // look where the deadline is NOW: a lecturer may have moved it since the app was last opened (an extension is not a submission)
      const ev = (await mcall(s, "core_calendar_get_calendar_event_by_id", { eventid: x.id })).event, ts = ev && Number(ev.timestart);
      if (!ts) return false;
      const j = await mcall(s, "core_calendar_get_action_events_by_timesort", { timesortfrom: ts - 3600, timesortto: ts + 3600, limitnum: 50 });
      return Array.isArray(j.events) && j.events.length < 50 && !j.events.some(e => e.id === x.id); }
  } catch (e) {}
  return false;
}
const SW_DONE = { he: "כבר הגשת ✓ לא נזכיר לך שוב על זה", en: "Already submitted ✓ No more reminders about it", fr: "Déjà rendu ✓ Plus de rappels pour ce devoir" };
async function dropRest(tag, s) {                    // the server forgets this task's later reminders too
  try { const sub = await self.registration.pushManager.getSubscription(), pre = tag.replace(/[^:]+$/, "");
    if (sub && s.p) await fetch(s.p + "/drop", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ endpoint: sub.endpoint, prefix: pre }) }); } catch (e) {}
}
/* the background check: a lecturer posted a new task or moved a deadline since the app was last opened. Runs when a reminder
   arrives (iPhone too: right after showing it) and every few hours where the phone offers it (an installed app on Android or a
   computer: "periodicsync"). Asks the student's own Moodle with the student's own token; tells the push server only the new reminder
   times and titles, as the app itself does. The app keeps what it knows in "chk"; what this check has seen since is kept in "bg". */
const BG_GAP = { push: 3 * 3600e3, periodic: 3600e3 };
const bgShort = n => String(n || "").replace(/^\s*\d{4,7}(\.\d+)*\s*-\s*/, "");
const bgName = n => { const v = String(n || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim(); return v.replace(/[\s\-–—:|·,]+$/u, "") || v; };
function bgNight(at, k) {                           // as the app's nightSafe: a days-before reminder never rings between 22:00 and 08:00, but at 20:00
  if (!/d$/.test(k)) return at;
  const d = new Date(at), h = d.getHours();
  if (h >= 8 && h < 22) return at;
  if (h < 8) d.setDate(d.getDate() - 1);
  d.setHours(20, 0, 0, 0); return d.getTime();
}
const bgClock = (ts, loc) => { const d = new Date(ts * 1000); try { return d.toLocaleString(loc || "he-IL", { weekday: "short", day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" }); } catch (e) { return d.toLocaleString(); } };
async function bgCheck(why) {
  try {
    const s = await kv("chk");
    if (!s || s.v !== 2 || !s.bg || !Array.isArray(s.all) || !/^https:\/\//.test(s.u || "") || !s.t || !s.tx) return;
    if (self.Notification && self.Notification.permission !== "granted") return;
    const st = (await kv("bg")) || {}, now = Date.now(), ns = Math.floor(now / 1000);
    if (st.at && now - st.at < (BG_GAP[why] || 3600e3) && now >= st.at) return;
    st.at = now; await kv("bg", st);           // marked first: two reminders a minute apart ask Moodle once
    const j = await mcall(s, "core_calendar_get_action_events_by_timesort", { timesortfrom: ns, timesortto: ns + 60 * 86400, limitnum: 50 });
    if (!j || !Array.isArray(j.events)) return;
    // one per activity, as the app keeps it: a due date over an "opens" one, a group's date over the course's
    const rank = e => (/open|start/i.test(e.eventtype || "") ? 0 : 4) + (Number(e.groupid) > 0 ? 1 : 0), by = new Map();
    for (const e of j.events) {
      if (e.modulename === "zoom" || /zoom|זום/i.test(e.name || "")) continue;       // online classes are the timetable's, not tasks
      const k = e.modulename && Number(e.instance) > 0 ? e.modulename + ":" + e.instance : "e:" + e.id, o = by.get(k);
      if (!o || rank(e) > rank(o) || (rank(e) === rank(o) && (e.timestart || 0) > (o.timestart || 0))) by.set(k, e);
    }
    const known = new Set(s.all), ign = new Set(s.ign || []), off = new Set(s.off || []), seen = st.seen || {}, fresh = [], moved = [];
    for (const [ak, e] of by) {
      const ts = Number(e.timestart) || 0, c = e.course || {}, cid = Number(c.id) || 0;
      if (!ts || ts <= ns || off.has(cid)) continue;
      const am = /^(assign|quiz):/.test(ak), key = am ? ak : "event:" + e.id;
      const cm = Number((/[?&]id=(\d+)/.exec(e.url || (e.action || {}).url || "") || [])[1]) || 0;
      if (ign.has(key) || (cm && ign.has("cm:" + cm))) continue;                      // hidden by the student, or a course turned off
      const x = { key, ty: am ? ak.split(":")[0] : "event", id: am ? Number(e.instance) : Number(e.id), due: ts, opens: rank(e) < 4 && /open|start/i.test(e.eventtype || ""),
        name: bgName((e.modulename && e.activityname) || e.name), course: (s.cn && s.cn[cid]) || bgShort(bgName(c.fullname)) };
      const was = seen[key]; seen[key] = { d: ts, t: now };
      if (!known.has(key) && !(cm && known.has("cm:" + cm)) && !was) { fresh.push(x); continue; }
      if (x.opens) continue;
      const kk = s.k && s.k[key], kd = kk ? kk.due : 0;
      if (kk && kk.x) continue;                                                         // an extension: the calendar shows the course's date
      /* before: what this check saw last, else the date the app showed (a student, 29.11: Infinitesimal was postponed before this check
         ever saw it, so no alert). Once told, this check remembers the new date, so a date that differs for good (a personal date in the
         calendar) tells once, never again; a date the app already shows is not news */
      const before = was ? was.d : kd;
      if (before && Math.abs(ts - before) > 60 && !(kd && Math.abs(kd - ts) <= 60)) moved.push(x);
    }
    for (const k of Object.keys(seen)) if (seen[k].d < ns - 86400) delete seen[k];
    st.seen = seen; await kv("bg", st);
    if (!fresh.length && !moved.length) return;
    // the server's reminders: this task's old ones out, new ones by the chosen times
    const chg = fresh.concat(moved).filter(x => !x.opens);
    if (chg.length && Array.isArray(s.it) && s.p) {
      const pre = chg.map(x => "t:" + x.key + ":");
      let items = s.it.filter(i => i.at > now && !pre.some(p => String(i.tag || "").startsWith(p)));
      for (const x of chg) for (const o of s.offs || []) {
        const at = bgNight((x.due - o.s) * 1000, o.k);
        if (at > now) items.push({ at, title: "⏰ " + x.course + ": " + x.name, body: s.tx.due.replace("{o}", o.x).replace("{c}", bgClock(x.due, s.loc)), tag: "t:" + x.key + ":" + o.k });
      }
      items = items.sort((a, b) => a.at - b.at).slice(0, 500);
      try {
        const sub = await self.registration.pushManager.getSubscription();
        if (sub) {
          const r = await fetch(s.p + "/sync", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sub: sub.toJSON ? sub.toJSON() : sub, items, lang: s.l }) });
          if (r.ok) { const s2 = (await kv("chk")) || s;                               // the app may have saved meanwhile: only the reminders and the new tasks are added
            if (s2.u === s.u) { s2.it = items; s2.k = s2.k || {}; for (const x of chg) s2.k[x.key] = { ty: x.ty, id: x.id, due: x.due }; await kv("chk", s2); } }
        }
      } catch (e) {}
    }
    const show = (title, body, tag) => self.registration.showNotification(title, { body, tag, icon: "icon-any-192.png", badge: "badge-96.png", dir: "auto", data: { tag } });
    if (fresh.length > 12) return;            // that many at once: the app's list was cut short, not a lecturer – nothing to tell
    if (fresh.length > 3) await show("🆕 MoodlePro", s.tx.nn.replace("{n}", fresh.length), "new:many");
    else for (const x of fresh) await show("🆕 " + x.course + ": " + x.name, s.tx.nw.replace("{c}", bgClock(x.due, s.loc)), "new:" + x.key);
    if (moved.length > 3) await show("📅 MoodlePro", s.tx.mvn.replace("{n}", moved.length), "mv:many");
    else for (const x of moved) await show("📅 " + x.course + ": " + x.name, s.tx.mv.replace("{c}", bgClock(x.due, s.loc)), "mv:" + x.key);
  } catch (e) {}
}
self.addEventListener("periodicsync", e => { if (e.tag === "mt-check") e.waitUntil(bgCheck("periodic")); });
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil((async () => {
    let quiet = false;
    if (/^t:/.test(d.tag || "")) {
      const s = await swGet();
      if (await doneAlready(d.tag, s)) {
        await dropRest(d.tag, s);
        // an iPhone must show something for every push (or it stops delivering them): one quiet line instead of the reminder, and none after it
        if (!/iPhone|iPad|iPod/.test(self.navigator.userAgent || "") && !(/Macintosh/.test(self.navigator.userAgent || "") && self.navigator.maxTouchPoints > 1)) quiet = true;
        else d = { title: String(d.title || "").replace(/^⏰\s*/, "✓ "), body: SW_DONE[s.l] || SW_DONE.he, tag: d.tag };
      }
    }
    if (!quiet) await self.registration.showNotification(d.title || "MoodlePro", {
      body: d.body || "", tag: d.tag || undefined, renotify: !!d.tag, icon: "icon-any-192.png", badge: "badge-96.png", dir: "auto",
      timestamp: d.at || Date.now(), data: { tag: d.tag || "" } });
    // a reply to the user's feedback while the app is open: it asks the server again now, so the number on "More" shows at once and not up to 5 minutes later
    if (/^fbt:/.test(d.tag || "")) { const cs = await self.clients.matchAll({ type: "window" }); cs.forEach(w => w.postMessage({ type: "fbtPush" })); }
    await bgCheck("push");                    // the reminder is already on screen; now see whether anything changed on Moodle
  })());
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  // a reminder about a task opens that task's page (proposal), not just the app
  const tg = (e.notification.data && e.notification.data.tag) || "", m = /^t:(.+):[^:]+$/.exec(tg) || /^(?:new|mv):((?:assign|quiz|event):\d+)$/.exec(tg), key = m ? m[1] : "";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    const c = cs.find(w => w.url.startsWith(self.registration.scope));
    // a reply to the user's feedback opens that conversation; a new message for the admin opens it in the admin screen
    const fb = /^(fbt|fba):([a-f0-9]{24})$/.exec(tg);
    if (c) { if (key) c.postMessage({ type: "openTask", key }); if (fb) c.postMessage({ type: fb[1] === "fbt" ? "openFbt" : "openFba", id: fb[2] }); return c.focus(); }
    return self.clients.openWindow(self.registration.scope + (key ? "#tk=" + encodeURIComponent(key) : fb ? "#" + fb[1] + "=" + fb[2] : ""));
  }));
});
