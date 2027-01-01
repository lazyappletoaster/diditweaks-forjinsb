let on = true;
let host = null;
let box = null;
const TAG = 3432463;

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
  const v = Number(pref("size"));
  return Math.max(14, Math.min(44, isFinite(v) ? v : 24));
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
  } catch (e) { box = null; host = null; return; }
  for (let i = 0; i < 3; i++) {
    try {
      const s = size * (0.7 + i * 0.25);
      const label = cls("UILabel").alloc().init();
      label.setBackgroundColor_(cls("UIColor").clearColor());
      label.setUserInteractionEnabled_(false);
      label.setTextAlignment_(1);
      label.setText_("💤");
      label.setFont_(cls("UIFont").systemFontOfSize_(s));
      label.setAlpha_(0.9);
      label.setFrame_([W * 0.66 + i * 16, Math.max(70, H * 0.22) + 40, s + 10, s + 12]);
      box.addSubview_(label);
      const move = CAK.animationWithKeyPath_("transform.translation");
      move.setValues_([NSValue.valueWithCGPoint_([0, 0]), NSValue.valueWithCGPoint_([12, -34]), NSValue.valueWithCGPoint_([24, -70])]);
      move.setKeyTimes_([0, 0.5, 1]);
      move.setDuration_(2.4);
      move.setRepeatCount_(1e9);
      move.setTimeOffset_(i * 0.8);
      label.layer().addAnimation_forKey_(move, "DiditZzzMove");
      const fade = CAK.animationWithKeyPath_("opacity");
      fade.setValues_([0, 0.9, 0]);
      fade.setKeyTimes_([0, 0.5, 1]);
      fade.setDuration_(2.4);
      fade.setRepeatCount_(1e9);
      fade.setTimeOffset_(i * 0.8);
      label.layer().addAnimation_forKey_(fade, "DiditZzzFade");
    } catch (e) {}
  }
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
