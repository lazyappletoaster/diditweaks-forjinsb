let on = true;
const KEY = "DiditBatteryDance";
function num() {
  const v = Number(pref("amount"));
  return Math.max(3, Math.min(25, isFinite(v) ? v : 12)) / 100;
}
function clear() {
  for (const c of ["UIStatusBarBatteryView", "UIStatusBarBatteryItemView"]) {
    for (const v of views(c)) {
      try { v.layer().removeAnimationForKey_(KEY); } catch (e) {}
    }
  }
}
function apply() {
  if (!on) { clear(); return; }
  const a = num();
  for (const c of ["UIStatusBarBatteryView", "UIStatusBarBatteryItemView"]) {
    for (const v of views(c)) {
      try {
        const layer = v.layer();
        if (layer.animationForKey_(KEY)) continue;
        const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("transform.rotation.z");
        if (!anim) return;
        anim.setValues_([0, -a, a, -a * 0.7, a * 0.7, 0]);
        anim.setKeyTimes_([0, 0.2, 0.4, 0.6, 0.8, 1]);
        anim.setDuration_(1.8);
        anim.setRepeatCount_(1e9);
        layer.addAnimation_forKey_(anim, KEY);
      } catch (e) {}
    }
  }
}
apply();
onPrefs(() => { clear(); if (on) apply(); });
onSwitch(s => { on = s; apply(); });
every(2, apply);
