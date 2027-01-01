let on = true;
let last = 0;
const palette = [[1, 0.2, 0.3], [1, 0.6, 0.1], [1, 0.9, 0.2], [0.2, 0.8, 0.4], [0.2, 0.6, 1], [0.7, 0.3, 1]];
function amount() {
  const v = Number(pref("amount"));
  return Math.max(6, Math.min(30, isFinite(v) ? v : 14));
}
function burst(win, x, y) {
  const NSValue = cls("NSValue");
  const CAK = cls("CAKeyframeAnimation");
  if (!NSValue || !CAK) return;
  const n = Math.round(amount());
  for (let i = 0; i < n; i++) {
    try {
      const size = 5 + Math.random() * 6;
      const p = cls("UIView").alloc().init();
      p.setFrame_([x - size / 2, y - size / 2, size, size * 0.65]);
      p.setUserInteractionEnabled_(false);
      const c = palette[Math.floor(Math.random() * palette.length)];
      p.setBackgroundColor_(cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 1));
      win.addSubview_(p);
      const ang = Math.random() * Math.PI * 2;
      const dist = 50 + Math.random() * 110;
      const dx = Math.cos(ang) * dist;
      const dy = Math.sin(ang) * dist - 30;
      const anim = CAK.animationWithKeyPath_("transform.translation");
      anim.setValues_([NSValue.valueWithCGPoint_([0, 0]), NSValue.valueWithCGPoint_([dx * 0.6, dy * 0.7 - 25]), NSValue.valueWithCGPoint_([dx, dy + 55])]);
      anim.setKeyTimes_([0, 0.5, 1]);
      anim.setDuration_(0.75);
      p.layer().addAnimation_forKey_(anim, "DiditConfetti");
      const rot = cls("CABasicAnimation").animationWithKeyPath_("transform.rotation.z");
      if (rot) {
        rot.setFromValue_(0);
        rot.setToValue_((Math.random() - 0.5) * 10);
        rot.setDuration_(0.75);
        p.layer().addAnimation_forKey_(rot, "DiditConfettiSpin");
      }
      const fade = cls("CABasicAnimation").animationWithKeyPath_("opacity");
      if (fade) {
        fade.setFromValue_(1);
        fade.setToValue_(0);
        fade.setDuration_(0.75);
        p.layer().addAnimation_forKey_(fade, "DiditConfettiFade");
      }
      after(0.85, () => { try { p.layer().removeAllAnimations(); p.removeFromSuperview(); } catch (e) {} });
    } catch (e) {}
  }
}
hook("UIWindow", "sendEvent:", (self, orig, event) => {
  orig(event);
  if (!on) return;
  const now = Date.now();
  if (now - last < 80) return;
  try {
    const touches = event.allTouches();
    if (!touches) return;
    const list = touches.allObjects();
    const count = Number(list.count());
    for (let i = 0; i < count; i++) {
      try {
        const t = list.objectAtIndex_(i);
        if (Number(t.phase()) !== 0) continue;
        const p = t.locationInWindow();
        if (p) {
          last = now;
          burst(self, p[0], p[1]);
        }
      } catch (e) {}
    }
  } catch (e) {}
});
onSwitch(s => { on = s; });
