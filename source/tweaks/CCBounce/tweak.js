let on = true;
const seen = new WeakSet();
const roots = ["CCUIControlCenterContainerView", "CCUIControlCenterView", "CCUIModuleCollectionView"];
function num() {
  const v = Number(pref("strength"));
  return Math.max(2, Math.min(20, isFinite(v) ? v : 8)) / 100;
}
function apply() {
  if (!on) return;
  const s = num();
  for (const c of roots) {
    for (const v of views(c)) {
      try {
        if (seen.has(v)) continue;
        seen.add(v);
        const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("transform.scale");
        if (!anim) return;
        anim.setValues_([1 - s, 1 + s * 0.5, 1]);
        anim.setKeyTimes_([0, 0.6, 1]);
        anim.setDuration_(0.35);
        anim.setTimingFunction_(cls("CAMediaTimingFunction").functionWithName_("easeOut"));
        v.layer().addAnimation_forKey_(anim, "DiditCCBounce");
      } catch (e) {}
    }
  }
}
apply();
onPrefs(() => {});
onSwitch(s => { on = s; if (on) apply(); });
every(0.5, apply);
