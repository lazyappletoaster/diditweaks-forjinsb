let on = true;
const KEY = "DiditIconTwinkle";
function num() {
  const v = Number(pref("amount"));
  return Math.max(5, Math.min(45, isFinite(v) ? v : 20)) / 100;
}
function clear() {
  for (const icon of views("SBIconView")) {
    try { icon.layer().removeAnimationForKey_(KEY); } catch (e) {}
  }
}
function apply() {
  if (!on) { clear(); return; }
  const low = 1 - num();
  for (const icon of views("SBIconView")) {
    try {
      const layer = icon.layer();
      if (layer.animationForKey_(KEY)) continue;
      const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("opacity");
      if (!anim) return;
      anim.setValues_([1, low, 1]);
      anim.setKeyTimes_([0, 0.5, 1]);
      anim.setDuration_(1.8);
      anim.setRepeatCount_(1e9);
      anim.setTimeOffset_(Math.random() * 1.8);
      layer.addAnimation_forKey_(anim, KEY);
    } catch (e) {}
  }
}
apply();
onPrefs(() => { clear(); if (on) apply(); });
onSwitch(s => { on = s; apply(); });
every(3, apply);
