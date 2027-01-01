let on = true;
let host = null;
let box = null;
const TAG = 3432460;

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

function num(key, def, mn, mx) {
  const v = Number(pref(key));
  return Math.max(mn, Math.min(mx, isFinite(v) ? v : def));
}
function clear() {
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
  const n = Math.round(num("count", 5, 1, 8));
  const speed = num("speed", 1, 0.4, 2);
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
      const size = 30 + Math.random() * 34;
      const label = cls("UILabel").alloc().init();
      label.setBackgroundColor_(cls("UIColor").clearColor());
      label.setUserInteractionEnabled_(false);
      label.setTextAlignment_(1);
      label.setText_("☁️");
      label.setFont_(cls("UIFont").systemFontOfSize_(size));
      label.setAlpha_(0.85);
      const y = 40 + Math.random() * Math.max(1, H * 0.4);
      label.setFrame_([-size * 1.6, y, size * 1.6, size * 1.2]);
      box.addSubview_(label);
      const dist = W + size * 3.2;
      const duration = (W / 22) / speed * (0.8 + Math.random() * 0.5);
      const anim = CAK.animationWithKeyPath_("transform.translation");
      anim.setValues_([NSValue.valueWithCGPoint_([0, 0]), NSValue.valueWithCGPoint_([dist, 0])]);
      anim.setKeyTimes_([0, 1]);
      anim.setDuration_(duration);
      anim.setCalculationMode_("linear");
      anim.setRepeatCount_(1e9);
      anim.setTimeOffset_(Math.random() * duration);
      label.layer().addAnimation_forKey_(anim, "DiditCloud");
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
onPrefs(() => { if (on) build(); });
onSwitch(s => { on = s; if (on) build(); else clear(); });
build();
every(3, ensure);
