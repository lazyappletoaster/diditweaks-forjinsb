let on = true;
let flakes = [];
let host = null;
const colors = {
  White: [1, 1, 1], Blue: [0.75, 0.88, 1], Pink: [1, 0.8, 0.9], Yellow: [1, 0.95, 0.7],
};
function num(key, def, mn, mx) {
  const v = Number(pref(key));
  return Math.max(mn, Math.min(mx, isFinite(v) ? v : def));
}
function largestWindow() {
  let best = null, area = 0;
  for (const w of views("UIWindow")) {
    try {
      if (w.isHidden()) continue;
      const b = w.bounds();
      const a = b[2] * b[3];
      if (a > area) { area = a; best = w; }
    } catch (e) {}
  }
  return best;
}
function clear() {
  for (const f of flakes) {
    try { f.view.removeFromSuperview(); } catch (e) {}
  }
  flakes = [];
}
function build() {
  clear();
  host = largestWindow();
  if (!host) return;
  const b = host.bounds();
  const n = Math.round(num("count", 30, 10, 60));
  const c = colors[pref("color")] || colors.White;
  for (let i = 0; i < n; i++) {
    try {
      const size = 3 + Math.random() * 5;
      const view = cls("UIView").alloc().init();
      const x = Math.random() * Math.max(1, b[2]);
      const y = Math.random() * Math.max(1, b[3]);
      view.setFrame_([x, y, size, size]);
      view.setUserInteractionEnabled_(false);
      view.setBackgroundColor_(cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 0.85));
      view.layer().setCornerRadius_(size / 2);
      host.addSubview_(view);
      flakes.push({
        view, x, y, size,
        vy: 20 + Math.random() * 35,
        drift: (Math.random() - 0.5) * 18,
        phase: Math.random() * 6.28,
      });
    } catch (e) {}
  }
}
function tick() {
  if (!on) return;
  if (!flakes.length) {
    build();
    if (!flakes.length) return;
  }
  try {
    if (!flakes[0].view.superview()) { build(); return; }
  } catch (e) { build(); return; }
  const b = host && host.bounds ? host.bounds() : null;
  if (!b) return;
  const speed = num("speed", 1.5, 1, 3);
  const dt = 0.05;
  const t = Date.now() / 400;
  for (const f of flakes) {
    f.y += f.vy * speed * dt;
    f.x += (f.drift + Math.sin(t + f.phase) * 12) * dt;
    if (f.y > b[3] + f.size) {
      f.y = -f.size;
      f.x = Math.random() * Math.max(1, b[2]);
    }
    if (f.x < -f.size) f.x = b[2] + f.size;
    if (f.x > b[2] + f.size) f.x = -f.size;
    try { f.view.setFrame_([f.x, f.y, f.size, f.size]); } catch (e) {}
  }
}
function refresh() {
  if (on) build();
  else clear();
}
onPrefs(refresh);
onSwitch(s => { on = s; refresh(); });
every(0.05, tick);
