let on = true;
let host = null;
let box = null;
const TAG = 3432458;
function num() {
  const v = Number(pref("speed"));
  return Math.max(0.4, Math.min(2.5, isFinite(v) ? v : 1));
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
    const size = 38;
    const label = cls("UILabel").alloc().init();
    label.setBackgroundColor_(cls("UIColor").clearColor());
    label.setUserInteractionEnabled_(false);
    label.setTextAlignment_(1);
    label.setText_("👻");
    label.setFont_(cls("UIFont").systemFontOfSize_(size));
    label.setFrame_([W + size, H * 0.55, size * 1.4, size * 1.4]);
    box.addSubview_(label);
    const dist = W + size * 3;
    const duration = (dist / 36) / num();
    const steps = 14;
    const vals = [], times = [];
    const phase = Math.random() * Math.PI * 2;
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      vals.push(NSValue.valueWithCGPoint_([-dist * t, Math.sin(phase + t * Math.PI * 5) * 18 - t * 80]));
      times.push(t);
    }
    const anim = CAK.animationWithKeyPath_("transform.translation");
    anim.setValues_(vals);
    anim.setKeyTimes_(times);
    anim.setDuration_(duration);
    anim.setCalculationMode_("linear");
    anim.setRepeatCount_(1e9);
    anim.setTimeOffset_(Math.random() * duration);
    label.layer().addAnimation_forKey_(anim, "DiditGhost");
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
every(2, ensure);
