let on = true;
let active = null;
let lastSpin = 0;
function num(key, def, mn, mx, step) {
  const v = Number(pref(key));
  let n = Math.max(mn, Math.min(mx, isFinite(v) ? v : def));
  if (step) n = Math.round(n / step) * step;
  return n;
}
function finish() {
  if (!active) return;
  const a = active;
  active = null;
  try { a.stop(); } catch (e) {}
  for (const icon of a.icons) {
    try { icon.setTransform_([1, 0, 0, 1, 0, 0]); } catch (e) {}
  }
}
function spin() {
  if (!on || active) return;
  const now = Date.now();
  if (now - lastSpin < 1000) return;
  lastSpin = now;
  const icons = views("SBIconView");
  if (!icons.length) return;
  const turns = Math.round(num("turns", 1, 1, 5));
  const duration = num("duration", 1.2, 0.5, 3, 0.5);
  const start = Date.now();
  const stop = every(0.03, () => {
    if (!on) { finish(); return; }
    const p = Math.min(1, (Date.now() - start) / (duration * 1000));
    const eased = p * p * (3 - 2 * p);
    const a = turns * Math.PI * 2 * eased;
    const c = Math.cos(a);
    const s = Math.sin(a);
    for (const icon of icons) {
      try { icon.setTransform_([c, s, -s, c, 0, 0]); } catch (e) {}
    }
    if (p >= 1) finish();
  });
  active = { stop, icons };
}
for (const c of ["UIApplication", "UIWindow", "SBHomeScreenViewController"]) {
  hook(c, "motionEnded:withEvent:", (self, orig, subtype, event) => {
    orig(subtype, event);
    if (on && Number(subtype) === 1) spin();
  });
}
onSwitch(s => { on = s; if (!s) finish(); });
