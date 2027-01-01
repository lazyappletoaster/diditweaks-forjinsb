let on = true;
const KEY = "DiditWiFiPulse";
function num() {
  const v = Number(pref("amount"));
  return Math.max(5, Math.min(35, isFinite(v) ? v : 15)) / 100;
}
function clear() {
  for (const c of ["UIStatusBarWiFiItemView", "UIStatusBarWiFiView", "SBStatusBarWiFiItemView"]) {
    for (const v of views(c)) {
      try { v.layer().removeAnimationForKey_(KEY); } catch (e) {}
    }
  }
}
function apply() {
  if (!on) { clear(); return; }
  for (const c of ["UIStatusBarWiFiItemView", "UIStatusBarWiFiView", "SBStatusBarWiFiItemView"]) {
    for (const v of views(c)) {
      try {
        const layer = v.layer();
        if (layer.animationForKey_(KEY)) continue;
        const anim = cls("CABasicAnimation").animationWithKeyPath_("transform.scale");
        if (!anim) return;
        anim.setFromValue_(1);
        anim.setToValue_(1 + num());
        anim.setDuration_(0.85);
        anim.setAutoreverses_(true);
        anim.setRepeatCount_(1e9);
        anim.setTimingFunction_(cls("CAMediaTimingFunction").functionWithName_("easeInEaseOut"));
        layer.addAnimation_forKey_(anim, KEY);
      } catch (e) {}
    }
  }
}
apply();
onPrefs(() => { clear(); if (on) apply(); });
onSwitch(s => { on = s; apply(); });
every(2, apply);
