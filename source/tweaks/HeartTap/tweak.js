let on = true;
function num() {
  const v = Number(pref("size"));
  return Math.max(14, Math.min(50, isFinite(v) ? v : 28));
}
function spawn(win, x, y) {
  const NSValue = cls("NSValue");
  const CAK = cls("CAKeyframeAnimation");
  if (!NSValue || !CAK) return;
  const base = num();
  for (let i = 0; i < 3; i++) {
    try {
      const s = base * (0.6 + Math.random() * 0.6);
      const label = cls("UILabel").alloc().init();
      label.setBackgroundColor_(cls("UIColor").clearColor());
      label.setUserInteractionEnabled_(false);
      label.setTextAlignment_(1);
      label.setText_(i === 0 ? "❤️" : (i === 1 ? "💕" : "💖"));
      label.setFont_(cls("UIFont").systemFontOfSize_(s));
      label.setFrame_([x + (Math.random() - 0.5) * 30 - s / 2, y, s + 10, s + 12]);
      win.addSubview_(label);
      const dx = (Math.random() - 0.5) * 50;
      const move = CAK.animationWithKeyPath_("transform.translation");
      move.setValues_([NSValue.valueWithCGPoint_([0, 0]), NSValue.valueWithCGPoint_([dx, -60 - Math.random() * 40])]);
      move.setKeyTimes_([0, 1]);
      move.setDuration_(0.9);
      label.layer().addAnimation_forKey_(move, "DiditHeartMove");
      const scale = CAK.animationWithKeyPath_("transform.scale");
      scale.setValues_([0.3, 1.2, 1]);
      scale.setKeyTimes_([0, 0.45, 1]);
      scale.setDuration_(0.9);
      label.layer().addAnimation_forKey_(scale, "DiditHeartScale");
      const fade = cls("CABasicAnimation").animationWithKeyPath_("opacity");
      if (fade) {
        fade.setFromValue_(1);
        fade.setToValue_(0);
        fade.setDuration_(0.9);
        label.layer().addAnimation_forKey_(fade, "DiditHeartFade");
      }
      after(1, () => { try { label.layer().removeAllAnimations(); label.removeFromSuperview(); } catch (e) {} });
    } catch (e) {}
  }
}
hook("UIWindow", "sendEvent:", (self, orig, event) => {
  orig(event);
  if (!on) return;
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
        if (p) spawn(self, p[0], p[1]);
      } catch (e) {}
    }
  } catch (e) {}
});
onSwitch(s => { on = s; });
