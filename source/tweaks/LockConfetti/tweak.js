let on = true;
let wasLocked = false;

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
function burst() {
  const win = largestWindow();
  if (!win) return;
  let b;
  try { b = win.bounds(); } catch (e) { return; }
  const NSValue = cls("NSValue");
  const CAK = cls("CAKeyframeAnimation");
  if (!NSValue || !CAK) return;
  const palette = [[1, 0.2, 0.3], [1, 0.6, 0.1], [1, 0.9, 0.2], [0.2, 0.8, 0.4], [0.2, 0.6, 1], [0.7, 0.3, 1]];
  const cx = b[2] / 2;
  const cy = b[3] * 0.35;
  for (let i = 0; i < 30; i++) {
    try {
      const size = 5 + Math.random() * 6;
      const p = cls("UIView").alloc().init();
      p.setFrame_([cx, cy, size, size * 0.7]);
      p.setUserInteractionEnabled_(false);
      const c = palette[Math.floor(Math.random() * palette.length)];
      p.setBackgroundColor_(cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 1));
      win.addSubview_(p);
      const ang = Math.random() * Math.PI * 2;
      const dist = 70 + Math.random() * 180;
      const dx = Math.cos(ang) * dist;
      const dy = Math.sin(ang) * dist - 30;
      const anim = CAK.animationWithKeyPath_("transform.translation");
      anim.setValues_([NSValue.valueWithCGPoint_([0, 0]), NSValue.valueWithCGPoint_([dx * 0.6, dy * 0.7 - 25]), NSValue.valueWithCGPoint_([dx, dy + 70])]);
      anim.setKeyTimes_([0, 0.5, 1]);
      anim.setDuration_(1);
      p.layer().addAnimation_forKey_(anim, "DiditLockConfetti");
      const fade = cls("CABasicAnimation").animationWithKeyPath_("opacity");
      if (fade) {
        fade.setFromValue_(1);
        fade.setToValue_(0);
        fade.setDuration_(1);
        p.layer().addAnimation_forKey_(fade, "DiditLockConfettiFade");
      }
      after(1.1, () => { try { p.layer().removeAllAnimations(); p.removeFromSuperview(); } catch (e) {} });
    } catch (e) {}
  }
}
function check() {
  const now = locked();
  if (on && wasLocked && !now) {
    try { burst(); } catch (e) {}
  }
  wasLocked = now;
}
wasLocked = locked();
onSwitch(s => { on = s; wasLocked = locked(); });
every(0.8, check);
