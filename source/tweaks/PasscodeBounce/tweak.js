let on = true;
const classes = ["SBPasscodeNumberPadButton", "SBUIPasscodeNumberPadButton", "SBNumberPadButton", "SBPasscodeKeypadButton"];
const last = new WeakMap();
function num() {
  const v = Number(pref("strength"));
  return Math.max(5, Math.min(40, isFinite(v) ? v : 20)) / 100;
}
function bounce(button) {
  if (!on) return;
  const now = Date.now();
  if (last.has(button) && now - last.get(button) < 100) return;
  last.set(button, now);
  const s = num();
  const dip = 1 - s;
  const up = 1 + s;
  try {
    const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("transform.scale");
    if (!anim) return;
    anim.setValues_([1, dip, up, 1]);
    anim.setKeyTimes_([0, 0.35, 0.7, 1]);
    anim.setDuration_(0.2);
    button.layer().addAnimation_forKey_(anim, "DiditPasscodeBounce");
  } catch (e) {}
}
for (const c of classes) {
  hook(c, "setHighlighted:", (self, orig, highlighted) => {
    orig(highlighted);
    if (highlighted) bounce(self);
  });
}
onSwitch(s => { on = s; });
