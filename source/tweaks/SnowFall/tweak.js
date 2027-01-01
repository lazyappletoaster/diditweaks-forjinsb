let on = true;
let host = null;
let box = null;
let flakes = [];
const TAG = 3432412;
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
    try { f.layer().removeAllAnimations(); } catch (e) {}
  }
  flakes = [];
  if (box) { try { box.removeFromSuperview(); } catch (e) {} }
  box = null;
  host = null;
}
function build() {
  clear();
  if (!on) return;
  host = largestWindow();
  if (!host) return;
  let b;
  try { b = host.bounds(); } catch (e) { host = null; return; }
  const W = Math.max(1, b[2]);
  const H = Math.max(1, b[3]);
  const n = Math.round(num("count", 30, 10, 60));
  const c = colors[pref("color")] || colors.White;
  const speed = num("speed", 1.5, 1, 3);
  const NSValue = cls("NSValue");
  const CAK = cls("CAKeyframeAnimation");
  if (!NSValue || !CAK) return;
  try {
    box = cls("UIView").alloc().init();
    box.setTag_(TAG);
    box.setFrame_([0, 0, W, H]);
    box.setUserInteractionEnabled_(false);
    box.setBackgroundColor_(cls("UIColor").clearColor());
    host.addSubview_(box);
  } catch (e) { box = null; host = null; return; }
  for (let i = 0; i < n; i++) {
    try {
      const size = 3 + Math.random() * 5;
      const x = Math.random() * W;
      const view = cls("UIView").alloc().init();
      view.setFrame_([x, -size, size, size]);
      view.setUserInteractionEnabled_(false);
      view.setBackgroundColor_(cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 0.85));
      view.layer().setCornerRadius_(size / 2);
      box.addSubview_(view);
      const vy = 22 + Math.random() * 38;
      const duration = (H + 2 * size) / (vy * speed);
      const amp = 8 + Math.random() * 14;
      const phase = Math.random() * Math.PI * 2;
      const drift = (Math.random() - 0.5) * 60;
      const base = Math.sin(phase);
      const vals = [], times = [];
      const steps = 10;
      for (let k = 0; k <= steps; k++) {
        const t = k / steps;
        const dx = drift * t + amp * (Math.sin(phase + t * Math.PI * 2) - base);
        vals.push(NSValue.valueWithCGPoint_([dx, (H + 2 * size) * t]));
        times.push(t);
      }
      const anim = CAK.animationWithKeyPath_("transform.translation");
      anim.setValues_(vals);
      anim.setKeyTimes_(times);
      anim.setDuration_(duration);
      anim.setCalculationMode_("linear");
      anim.setRepeatCount_(1e9);
      anim.setTimeOffset_(Math.random() * duration);
      view.layer().addAnimation_forKey_(anim, "DiditSnow");
      flakes.push(view);
    } catch (e) {}
  }
}
function ensure() {
  if (!on) return;
  if (!box || !box.superview()) { build(); return; }
  try {
    const b = host && host.bounds ? host.bounds() : null;
    const c = box.bounds();
    if (!b || Math.abs(b[2] - c[2]) > 1 || Math.abs(b[3] - c[3]) > 1) build();
  } catch (e) { build(); }
}
function refresh() {
  if (on) build();
  else clear();
}
onPrefs(refresh);
onSwitch(s => { on = s; refresh(); });
build();
every(2, ensure);
