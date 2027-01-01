let on = true;
let last = 0;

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

function num() {
  const v = Number(pref("strength"));
  return Math.max(10, Math.min(60, isFinite(v) ? v : 30)) / 100;
}
function flash() {
  if (!on) return;
  const now = Date.now();
  if (now - last < 250) return;
  last = now;
  const win = largestWindow();
  if (!win) return;
  try {
    const b = win.bounds();
    const v = cls("UIView").alloc().init();
    v.setFrame_([0, 0, b[2], b[3]]);
    v.setUserInteractionEnabled_(false);
    v.setBackgroundColor_(cls("UIColor").whiteColor());
    win.addSubview_(v);
    const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("opacity");
    if (!anim) { v.removeFromSuperview(); return; }
    anim.setValues_([0, num(), 0]);
    anim.setKeyTimes_([0, 0.15, 1]);
    anim.setDuration_(0.32);
    v.layer().addAnimation_forKey_(anim, "DiditScreenFlash");
    after(0.36, () => { try { v.layer().removeAllAnimations(); v.removeFromSuperview(); } catch (e) {} });
  } catch (e) {}
}
hook("SBIconView", "handleTapGesture:", (self, orig, gesture) => {
  orig(gesture);
  flash();
});
hook("SBIconView", "_handleTapGesture:", (self, orig, gesture) => {
  orig(gesture);
  flash();
});
onPrefs(() => {});
onSwitch(s => { on = s; });
