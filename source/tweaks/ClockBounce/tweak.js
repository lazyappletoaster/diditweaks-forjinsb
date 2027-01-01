let on = true;
let last = 0;
function num() {
  const v = Number(pref("strength"));
  return Math.max(5, Math.min(35, isFinite(v) ? v : 18)) / 100;
}
function bounce(view) {
  const now = Date.now();
  if (now - last < 150) return;
  last = now;
  const s = num();
  try {
    const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("transform.scale");
    if (!anim) return;
    anim.setValues_([1, 1 - s, 1 + s * 0.5, 1]);
    anim.setKeyTimes_([0, 0.35, 0.7, 1]);
    anim.setDuration_(0.28);
    view.layer().addAnimation_forKey_(anim, "DiditClockBounce");
  } catch (e) {}
}
hook("UIStatusBarTimeItemView", "setText:", (self, orig, value) => {
  orig(value);
  if (on) bounce(self);
});
onPrefs(() => {});
onSwitch(s => { on = s; });
