let on = true;
const last = new WeakMap();
function num() {
  const v = Number(pref("amount"));
  return Math.max(3, Math.min(25, isFinite(v) ? v : 12)) / 100;
}
function jiggle(icon) {
  if (!on) return;
  const now = Date.now();
  if (last.has(icon) && now - last.get(icon) < 250) return;
  last.set(icon, now);
  const a = num();
  try {
    const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("transform.rotation.z");
    if (!anim) return;
    anim.setValues_([0, -a, a, -a * 0.7, a * 0.7, 0]);
    anim.setKeyTimes_([0, 0.2, 0.4, 0.6, 0.8, 1]);
    anim.setDuration_(0.45);
    icon.layer().addAnimation_forKey_(anim, "DiditIconJiggle");
  } catch (e) {}
}
hook("SBIconView", "touchesEnded:withEvent:", (self, orig, touches, event) => {
  orig(touches, event);
  jiggle(self);
});
onSwitch(s => { on = s; });
