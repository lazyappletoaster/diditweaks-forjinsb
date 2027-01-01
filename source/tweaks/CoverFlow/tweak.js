let on = true;
const IDENTITY = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
function angle() {
  const v = Number(pref("angle"));
  return Math.max(10, Math.min(60, isFinite(v) ? v : 40));
}
function reset() {
  for (const v of views("SBAppSwitcherPageView")) {
    try { v.layer().setTransform_(IDENTITY); } catch (e) {}
  }
}
function apply() {
  if (!on) { reset(); return; }
  const pages = views("SBAppSwitcherPageView");
  if (!pages.length) return;
  for (const v of pages) {
    try {
      let parent = v.superview();
      const b = parent ? parent.bounds() : cls("UIScreen").mainScreen().bounds();
      const c = v.center();
      const mid = b[0] + b[2] / 2;
      const half = Math.max(1, b[2] / 2);
      let t = (c[0] - mid) / half;
      if (t < -1) t = -1;
      if (t > 1) t = 1;
      const rad = -t * angle() * Math.PI / 180;
      const cs = Math.cos(rad);
      const sn = Math.sin(rad);
      const m34 = -0.0012;
      v.layer().setTransform_([cs, 0, sn, 0, 0, 1, 0, 0, -sn, 0, cs, m34, 0, 0, 0, 1]);
    } catch (e) {}
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(0.1, () => { if (on) apply(); });
