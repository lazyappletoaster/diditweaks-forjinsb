let on = true;
function num() {
  const v = Number(pref("size"));
  return Math.max(14, Math.min(48, isFinite(v) ? v : 26));
}
function list() {
  const s = String(pref("text") || "✨ 💖 🎉");
  const parts = s.split(/\s+/).filter(Boolean);
  return parts.length ? parts : ["✨"];
}
function spawn(win, x, y) {
  try {
    const emoji = list();
    const s = num();
    const label = cls("UILabel").alloc().init();
    label.setBackgroundColor_(cls("UIColor").clearColor());
    label.setUserInteractionEnabled_(false);
    label.setTextAlignment_(1);
    label.setText_(emoji[Math.floor(Math.random() * emoji.length)]);
    label.setFont_(cls("UIFont").systemFontOfSize_(s));
    label.setFrame_([x - s / 2, y - s / 2, s + 10, s + 12]);
    win.addSubview_(label);
    const NSValue = cls("NSValue");
    const CAK = cls("CAKeyframeAnimation");
    if (NSValue && CAK) {
      const scale = CAK.animationWithKeyPath_("transform.scale");
      scale.setValues_([0.2, 1.35, 1, 0.75]);
      scale.setKeyTimes_([0, 0.4, 0.75, 1]);
      scale.setDuration_(0.75);
      label.layer().addAnimation_forKey_(scale, "DiditTouchEmojiScale");
      const move = CAK.animationWithKeyPath_("transform.translation");
      move.setValues_([NSValue.valueWithCGPoint_([0, 0]), NSValue.valueWithCGPoint_([(Math.random() - 0.5) * 30, -60])]);
      move.setKeyTimes_([0, 1]);
      move.setDuration_(0.75);
      label.layer().addAnimation_forKey_(move, "DiditTouchEmojiMove");
    }
    const fade = cls("CABasicAnimation").animationWithKeyPath_("opacity");
    if (fade) {
      fade.setFromValue_(1);
      fade.setToValue_(0);
      fade.setDuration_(0.75);
      label.layer().addAnimation_forKey_(fade, "DiditTouchEmojiFade");
    }
    after(0.85, () => { try { label.layer().removeAllAnimations(); label.removeFromSuperview(); } catch (e) {} });
  } catch (e) {}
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
