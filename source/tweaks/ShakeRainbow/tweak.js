let on = true;
let last = 0;
const rainbow = [[1, 0.2, 0.25], [1, 0.6, 0.1], [1, 0.9, 0.2], [0.2, 0.8, 0.4], [0.2, 0.6, 1], [0.5, 0.3, 1]];
function largestWindow() {
  let best = null, area = 0;
  for (const w of views("UIWindow")) {
    try {
      if (w.isHidden()) continue;
      const b = w.bounds();
      const a = b[2] * b[3];
      if (a > area) { area = a; best = w; }
    } catch (e) {}
  }
  return best;
}
function flash() {
  const win = largestWindow();
  if (!win) return;
  try {
    const b = win.bounds();
    const v = cls("UIView").alloc().init();
    v.setFrame_([0, 0, b[2], b[3]]);
    v.setUserInteractionEnabled_(false);
    v.setBackgroundColor_(cls("UIColor").clearColor());
    win.addSubview_(v);
    const vals = [];
    for (const c of rainbow) vals.push(cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 0.45));
    const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("backgroundColor");
    if (!anim) { v.removeFromSuperview(); return; }
    anim.setValues_(vals);
    anim.setDuration_(1.1);
    anim.setRepeatCount_(1);
    v.layer().addAnimation_forKey_(anim, "DiditRainbowFlash");
    const fade = cls("CABasicAnimation").animationWithKeyPath_("opacity");
    if (fade) {
      fade.setFromValue_(1);
      fade.setToValue_(0);
      fade.setDuration_(1.1);
      v.layer().addAnimation_forKey_(fade, "DiditRainbowFade");
    }
    after(1.2, () => { try { v.layer().removeAllAnimations(); v.removeFromSuperview(); } catch (e) {} });
  } catch (e) {}
}
hook("UIApplication", "motionEnded:withEvent:", (self, orig, subtype, event) => {
  orig(subtype, event);
  if (!on || Number(subtype) !== 1) return;
  const now = Date.now();
  if (now - last < 900) return;
  last = now;
  try { flash(); } catch (e) {}
});
onSwitch(s => { on = s; });
