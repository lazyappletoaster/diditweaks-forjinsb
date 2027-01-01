let on = true;
const classes = ["BNBannerView", "NCNotificationBannerView", "SBNotificationBannerView"];
function peak() {
  const v = Number(pref("scale"));
  return Math.max(1, Math.min(1.3, isFinite(v) ? v / 100 : 1.12));
}
function bounce(view) {
  if (!on) return;
  const p = peak();
  try {
    const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("transform.scale");
    if (!anim) return;
    anim.setValues_([1, 0.86, p, 1]);
    anim.setKeyTimes_([0, 0.35, 0.7, 1]);
    anim.setDuration_(0.32);
    view.layer().addAnimation_forKey_(anim, "DiditBannerBounce");
  } catch (e) {}
}
for (const c of classes) {
  hook(c, "didMoveToWindow", (self, orig) => {
    orig();
    bounce(self);
  });
}
onSwitch(s => { on = s; });
