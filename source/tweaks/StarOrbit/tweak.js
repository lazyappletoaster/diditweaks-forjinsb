let on = true;
let host = null;
let box = null;
const TAG = 3432474;

function locked() {
  for (const [c, s] of [
    ["SBLockScreenManager", "isLockScreenShowing"],
    ["SBLockScreenManager", "isLockScreenActive"],
    ["SBLockScreenManager", "isDeviceLocked"],
  ]) {
    try {
      const inst = cls(c).sharedInstance();
      if (inst && inst.respondsToSelector_(s)) {
        const v = inst.call(s);
        if (v === true || v === 1) return true;
        if (v === false || v === 0) return false;
      }
    } catch (e) {}
  }
  return false;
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

function num() {
  const v = Number(pref("speed"));
  return Math.max(3, Math.min(20, isFinite(v) ? v : 8));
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
  try {
    box = cls("UIView").alloc().init();
    box.setTag_(TAG);
    box.setFrame_([0, 0, W, H]);
    box.setUserInteractionEnabled_(false);
    box.setBackgroundColor_(cls("UIColor").clearColor());
    host.addSubview_(box);
    const pivotSize = 180;
    const pivot = cls("UIView").alloc().init();
    pivot.setFrame_([(W - pivotSize) / 2, Math.max(40, H * 0.18 - pivotSize / 2), pivotSize, pivotSize]);
    pivot.setBackgroundColor_(cls("UIColor").clearColor());
    pivot.setUserInteractionEnabled_(false);
    box.addSubview_(pivot);
    for (let i = 0; i < 2; i++) {
      const star = cls("UILabel").alloc().init();
      star.setBackgroundColor_(cls("UIColor").clearColor());
      star.setUserInteractionEnabled_(false);
      star.setTextAlignment_(1);
      star.setText_(i ? "✨" : "⭐");
      star.setFont_(cls("UIFont").systemFontOfSize_(i ? 16 : 18));
      star.setFrame_([pivotSize / 2 - 12, i ? pivotSize - 10 : 0, 24, 24]);
      pivot.addSubview_(star);
    }
    const spin = cls("CABasicAnimation").animationWithKeyPath_("transform.rotation.z");
    if (spin) {
      spin.setFromValue_(0);
      spin.setToValue_(Math.PI * 2);
      spin.setDuration_(num());
      spin.setRepeatCount_(1e9);
      pivot.layer().addAnimation_forKey_(spin, "DiditStarOrbit");
    }
  } catch (e) { box = null; host = null; }
}
function apply() {
  if (!on || !locked()) { clear(); return; }
  if (!box || !box.superview()) { build(); return; }
  try {
    const b = host && host.bounds ? host.bounds() : null;
    const c = box.bounds();
    if (!b || Math.abs(b[2] - c[2]) > 1 || Math.abs(b[3] - c[3]) > 1) build();
  } catch (e) { build(); }
}
apply();
onPrefs(() => { if (on) build(); });
onSwitch(s => { on = s; apply(); });
every(1, apply);
