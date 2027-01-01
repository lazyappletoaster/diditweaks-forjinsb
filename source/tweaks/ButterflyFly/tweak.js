let on = true;
let host = null;
let box = null;
const TAG = 3432469;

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
  const n = Math.round(num("count", 3, 1, 6));
  const speed = num("speed", 1, 0.4, 2.5);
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
      const size = 22 + Math.random() * 16;
      const label = cls("UILabel").alloc().init();
      label.setBackgroundColor_(cls("UIColor").clearColor());
      label.setUserInteractionEnabled_(false);
      label.setTextAlignment_(1);
      label.setText_("🦋");
      label.setFont_(cls("UIFont").systemFontOfSize_(size));
      const y = H * (0.15 + Math.random() * 0.55);
      label.setFrame_([-size * 1.5, y, size * 1.5, size * 1.3]);
      box.addSubview_(label);
      const dist = W + size * 3;
      const duration = (dist / 26) / speed * (0.8 + Math.random() * 0.4);
      const amp = 14 + Math.random() * 16;
      const steps = 14;
      const vals = [], times = [];
      const phase = Math.random() * Math.PI * 2;
      for (let k = 0; k <= steps; k++) {
        const t = k / steps;
        vals.push(NSValue.valueWithCGPoint_([dist * t, Math.sin(phase + t * Math.PI * 6) * amp]));
        times.push(t);
      }
      const anim = CAK.animationWithKeyPath_("transform.translation");
      anim.setValues_(vals);
      anim.setKeyTimes_(times);
      anim.setDuration_(duration);
      anim.setCalculationMode_("linear");
      anim.setRepeatCount_(1e9);
      anim.setTimeOffset_(Math.random() * duration);
      label.layer().addAnimation_forKey_(anim, "DiditButterfly");
      const flap = cls("CABasicAnimation").animationWithKeyPath_("transform.scale.x");
      if (flap) {
        flap.setFromValue_(1);
        flap.setToValue_(0.65);
        flap.setDuration_(0.25);
        flap.setAutoreverses_(true);
        flap.setRepeatCount_(1e9);
        label.layer().addAnimation_forKey_(flap, "DiditButterflyFlap");
      }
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
