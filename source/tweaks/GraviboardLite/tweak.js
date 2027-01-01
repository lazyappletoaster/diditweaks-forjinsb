let on = true;
let active = null;
let lastDrop = 0;
const saved = new WeakMap();
function num(key, def, mn, mx) {
  const v = Number(pref(key));
  return Math.max(mn, Math.min(mx, isFinite(v) ? v : def));
}
function finish(restore) {
  if (!active) return;
  const a = active;
  active = null;
  try { a.stop(); } catch (e) {}
  if (restore) {
    for (const it of a.items) {
      try {
        const c = saved.get(it.icon);
        if (c) it.icon.setCenter_([c[0], c[1]]);
      } catch (e) {}
    }
  }
}
function drop() {
  const now = Date.now();
  if (now - lastDrop < 1000) return;
  lastDrop = now;
  finish(true);
  let screen;
  try { screen = cls("UIScreen").mainScreen().bounds(); } catch (e) { return; }
  const items = [];
  for (const icon of views("SBIconView")) {
    try {
      const c = icon.center();
      if (!c) continue;
      if (c[1] < -40 || c[1] > screen[3] + 40) continue;
      if (!saved.has(icon)) saved.set(icon, [c[0], c[1]]);
      const b = icon.bounds();
      items.push({
        icon,
        w: b[2] || 58,
        h: b[3] || 58,
        vx: (Math.random() - 0.5) * 120,
        vy: Math.random() * 80,
      });
    } catch (e) {}
  }
  if (!items.length) return;
  const grav = 1500;
  const bounce = num("bounce", 55, 0, 80) / 100;
  let last = Date.now();
  const stop = every(0.03, () => {
    if (!on) { finish(true); return; }
    const t = Date.now();
    const dt = Math.min(0.05, Math.max(0.005, (t - last) / 1000));
    last = t;
    for (const it of items) {
      it.vy += grav * dt;
      try {
        const c = it.icon.center();
        let x = c[0] + it.vx * dt;
        let y = c[1] + it.vy * dt;
        const floor = screen[3] - it.h / 2;
        if (y > floor) {
          y = floor;
          it.vy = -it.vy * bounce;
          if (Math.abs(it.vy) < 50) it.vy = 0;
          it.vx *= 0.9;
        }
        if (x < it.w / 2) { x = it.w / 2; it.vx = -it.vx * 0.5; }
        if (x > screen[2] - it.w / 2) { x = screen[2] - it.w / 2; it.vx = -it.vx * 0.5; }
        it.icon.setCenter_([x, y]);
      } catch (e) {}
    }
  });
  active = { stop, items };
  const mine = active;
  const duration = num("duration", 6, 3, 10);
  after(duration, () => { if (active === mine) finish(true); });
}
for (const c of ["UIApplication", "UIWindow", "SBHomeScreenViewController"]) {
  hook(c, "motionEnded:withEvent:", (self, orig, subtype, event) => {
    orig(subtype, event);
    if (on && Number(subtype) === 1) drop();
  });
}
onSwitch(s => { on = s; if (!s) finish(true); });
