let on = true;
const KEY = "DiditJelly";
function num() {
  const v = Number(pref("amount"));
  return Math.max(1, Math.min(8, isFinite(v) ? v : 3)) / 100;
}
function clear() {
  for (const c of ["SBDockView", "SBFloatingDockView"]) {
    for (const v of views(c)) {
      try { v.layer().removeAnimationForKey_(KEY); } catch (e) {}
    }
  }
}
function apply() {
  if (!on) { clear(); return; }
  const s = num();
  for (const c of ["SBDockView", "SBFloatingDockView"]) {
    for (const v of views(c)) {
      try {
        const layer = v.layer();
        if (layer.animationForKey_(KEY)) continue;
        const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("transform.scale");
        if (!anim) return;
        anim.setValues_([1, 1 + s, 1 - s, 1 + s * 0.6, 1]);
        anim.setKeyTimes_([0, 0.2, 0.45, 0.7, 1]);
        anim.setDuration_(2.4);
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
