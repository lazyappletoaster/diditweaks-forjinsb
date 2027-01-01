let on = true;
let last = 0;
function strength() {
  const v = Number(pref("strength"));
  return Math.max(5, Math.min(40, isFinite(v) ? v : 20)) / 100;
}
function bounce() {
  const s = strength();
  for (const icon of views("SBIconView")) {
    try {
      const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("transform.scale");
      if (!anim) return;
      anim.setValues_([1, 1 + s, 1 - s * 0.5, 1 + s * 0.3, 1]);
      anim.setKeyTimes_([0, 0.25, 0.5, 0.75, 1]);
      anim.setDuration_(0.55);
      icon.layer().addAnimation_forKey_(anim, "DiditShakeBounce");
    } catch (e) {}
  }
}
hook("UIApplication", "motionEnded:withEvent:", (self, orig, subtype, event) => {
  orig(subtype, event);
  if (!on || Number(subtype) !== 1) return;
  const now = Date.now();
  if (now - last < 600) return;
  last = now;
  try { bounce(); } catch (e) {}
});
onSwitch(s => { on = s; });
