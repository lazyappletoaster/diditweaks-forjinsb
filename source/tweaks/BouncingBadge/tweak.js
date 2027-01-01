let on = true;
const KEY = "DiditBadgePulse";
function num() {
  const v = Number(pref("amount"));
  return Math.max(5, Math.min(35, isFinite(v) ? v : 18)) / 100;
}
function apply() {
  for (const v of views("SBIconBadgeView")) {
    try {
      const layer = v.layer();
      if (!on) { layer.removeAnimationForKey_(KEY); continue; }
      if (layer.animationForKey_(KEY)) continue;
      const anim = cls("CABasicAnimation").animationWithKeyPath_("transform.scale");
      if (!anim) return;
      anim.setFromValue_(1);
      anim.setToValue_(1 + num());
      anim.setDuration_(0.65);
      anim.setAutoreverses_(true);
      anim.setRepeatCount_(1e9);
      anim.setTimingFunction_(cls("CAMediaTimingFunction").functionWithName_("easeInEaseOut"));
      layer.addAnimation_forKey_(anim, KEY);
    } catch (e) {}
  }
}
apply();
onPrefs(() => { if (on) apply(); });
onSwitch(s => { on = s; apply(); });
every(2, apply);
