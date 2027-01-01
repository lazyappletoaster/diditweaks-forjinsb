let on = true;
const KEY = "DiditWobble";
function num() {
  const v = Number(pref("amount"));
  return Math.max(1, Math.min(10, isFinite(v) ? v : 4)) / 100;
}
function clear() {
  for (const icon of views("SBIconView")) {
    try { icon.layer().removeAnimationForKey_(KEY); } catch (e) {}
  }
}
function apply() {
  if (!on) { clear(); return; }
  const a = num();
  for (const icon of views("SBIconView")) {
    try {
      const layer = icon.layer();
      if (layer.animationForKey_(KEY)) continue;
      const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("transform.rotation.z");
      if (!anim) return;
      anim.setValues_([-a, a, -a]);
      anim.setKeyTimes_([0, 0.5, 1]);
      anim.setDuration_(1.5);
      anim.setRepeatCount_(1e9);
      anim.setTimeOffset_(Math.random() * 1.5);
      layer.addAnimation_forKey_(anim, KEY);
    } catch (e) {}
  }
}
apply();
onPrefs(() => { clear(); if (on) apply(); });
onSwitch(s => { on = s; apply(); });
every(3, apply);
