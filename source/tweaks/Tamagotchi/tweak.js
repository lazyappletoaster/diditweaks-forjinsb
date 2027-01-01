let on = true;
let host = null;
let box = null;
const TAG = 3432462;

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

function num() {
  const v = Number(pref("size"));
  return Math.max(24, Math.min(64, isFinite(v) ? v : 40));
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
  const size = num();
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
    label.setText_(String(pref("emoji") || "🐣"));
    label.setFont_(cls("UIFont").systemFontOfSize_(size));
    label.setFrame_([Math.max(12, W - size * 2.2), Math.max(80, H - 210), size + 8, size + 10]);
    box.addSubview_(label);
    const anim = CAK.animationWithKeyPath_("transform.translation");
    anim.setValues_([
      NSValue.valueWithCGPoint_([0, 0]), NSValue.valueWithCGPoint_([0, 0]),
      NSValue.valueWithCGPoint_([0, -26]), NSValue.valueWithCGPoint_([0, 0]),
      NSValue.valueWithCGPoint_([0, 0]), NSValue.valueWithCGPoint_([0, 0]),
      NSValue.valueWithCGPoint_([0, -14]), NSValue.valueWithCGPoint_([0, 0]),
      NSValue.valueWithCGPoint_([0, 0]),
    ]);
    anim.setKeyTimes_([0, 0.05, 0.16, 0.27, 0.45, 0.58, 0.65, 0.74, 1]);
    anim.setDuration_(2.2);
    anim.setRepeatCount_(1e9);
    label.layer().addAnimation_forKey_(anim, "DiditPetHop");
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
