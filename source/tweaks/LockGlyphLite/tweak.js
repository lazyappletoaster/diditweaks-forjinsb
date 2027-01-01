let on = true;
let rings = [];
const TAG = 3432406;
const colors = {
  White: [1, 1, 1], Green: [0.25, 0.9, 0.45], Blue: [0.25, 0.6, 1],
  Pink: [1, 0.4, 0.7], Purple: [0.7, 0.45, 1], Cyan: [0.3, 0.9, 1],
};
function num(key, def, mn, mx) {
  const v = Number(pref(key));
  return Math.max(mn, Math.min(mx, isFinite(v) ? v : def));
}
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
function color() {
  const c = colors[pref("color")] || colors.White;
  return cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 1);
}
function clearRings() {
  for (const r of rings) {
    try { r.layer().removeAllAnimations(); } catch (e) {}
    try { r.removeFromSuperview(); } catch (e) {}
  }
  rings = [];
}
function pulse(ring, onPulse) {
  try {
    const layer = ring.layer();
    if (!onPulse) {
      layer.removeAnimationForKey_("DiditPulse");
      return;
    }
    if (layer.animationForKey_("DiditPulse")) return;
    const anim = cls("CABasicAnimation").animationWithKeyPath_("transform.scale");
    if (!anim) return;
    anim.setFromValue_(1);
    anim.setToValue_(1.06);
    anim.setDuration_(0.7);
    anim.setAutoreverses_(true);
    anim.setRepeatCount_(1e9);
    anim.setTimingFunction_(cls("CAMediaTimingFunction").functionWithName_("easeInEaseOut"));
    layer.addAnimation_forKey_(anim, "DiditPulse");
  } catch (e) {}
}
function apply() {
  const show = on && locked();
  if (!show) { clearRings(); return; }
  const size = num("size", 72, 40, 120);
  const onPulse = on && !!pref("pulse");
  const next = [];
  for (const lock of views("SBLockScreenView")) {
    try {
      let ring = lock.viewWithTag_(TAG);
      if (!ring) {
        ring = cls("UIView").alloc().init();
        ring.setTag_(TAG);
        ring.setUserInteractionEnabled_(false);
        ring.layer().setCornerRadius_(size / 2);
        ring.layer().setBorderWidth_(3);
        ring.layer().setBorderColor_(color().CGColor());
        ring.setBackgroundColor_(cls("UIColor").colorWithRed_green_blue_alpha_(0.09, 0.09, 0.09, 0.35));
        lock.addSubview_(ring);
      }
      ring.layer().setCornerRadius_(size / 2);
      try { ring.layer().setBorderColor_(color().CGColor()); } catch (e) {}
      const b = lock.bounds();
      ring.setFrame_([(b[2] - size) / 2, b[3] - size - 90, size, size]);
      pulse(ring, onPulse);
      next.push(ring);
    } catch (e) {}
  }
  rings = next;
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(1, apply);
