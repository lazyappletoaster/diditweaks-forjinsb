let on = true;
const TAG = 3432420;
function num(key, def, mn, mx) {
  const v = Number(pref(key));
  return Math.max(mn, Math.min(mx, isFinite(v) ? v : def));
}
function clear() {
  for (const w of views("UIWindow")) {
    try { const v = w.viewWithTag_(TAG); if (v) v.removeFromSuperview(); } catch (e) {}
  }
}
function apply() {
  if (!on) { clear(); return; }
  let best = null, area = 0;
  for (const w of views("UIWindow")) {
    try {
      if (w.isHidden()) continue;
      const b = w.bounds();
      const a = b[2] * b[3];
      if (a > area) { area = a; best = w; }
    } catch (e) {}
  }
  if (!best) return;
  let v = null;
  try { v = best.viewWithTag_(TAG); } catch (e) {}
  if (!v) {
    try {
      v = cls("UIView").alloc().init();
      v.setTag_(TAG);
      v.setUserInteractionEnabled_(false);
      v.setBackgroundColor_(cls("UIColor").blackColor());
      best.addSubview_(v);
    } catch (e) { return; }
  }
  try {
    const b = best.bounds();
    v.setFrame_([0, 0, b[2], b[3]]);
    v.setAlpha_(num("level", 25, 0, 70) / 100);
  } catch (e) {}
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
