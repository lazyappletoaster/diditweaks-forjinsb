let on = true;
let host = null;
let box = null;
const TAG = 3432461;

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
  const size = num("size", 34, 22, 56);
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
    const label = cls("UILabel").alloc().init();
    label.setBackgroundColor_(cls("UIColor").clearColor());
    label.setUserInteractionEnabled_(false);
    label.setTextAlignment_(1);
    label.setText_(String(pref("emoji") || "🐈"));
    label.setFont_(cls("UIFont").systemFontOfSize_(size));
    const y = Math.max(60, H - 140);
    label.setFrame_([-size * 1.6, y, size * 1.6, size * 1.4]);
    box.addSubview_(label);
    const dist = W + size * 3.2;
    const duration = (W / 42) / speed;
    const steps = 16;
    const vals = [], times = [];
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      vals.push(NSValue.valueWithCGPoint_([dist * t, -Math.abs(Math.sin(t * Math.PI * 12)) * 4]));
      times.push(t);
    }
    const anim = CAK.animationWithKeyPath_("transform.translation");
    anim.setValues_(vals);
    anim.setKeyTimes_(times);
    anim.setDuration_(duration);
    anim.setCalculationMode_("linear");
    anim.setRepeatCount_(1e9);
    label.layer().addAnimation_forKey_(anim, "DiditCatWalk");
  } catch (e) { box = null; host = null; }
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
