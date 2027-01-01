let on = true;
const TAG = 3432467;
const KEY = "DiditLockEmoji";
function num() {
  const v = Number(pref("size"));
  return Math.max(20, Math.min(72, isFinite(v) ? v : 40));
}
function removeAll() {
  for (const lock of views("SBLockScreenView")) {
    try { const l = lock.viewWithTag_(TAG); if (l) l.removeFromSuperview(); } catch (e) {}
  }
}
function apply() {
  if (!on) { removeAll(); return; }
  const size = num();
  const emoji = String(pref("emoji") || "😊");
  for (const lock of views("SBLockScreenView")) {
    try {
      let label = lock.viewWithTag_(TAG);
      if (!label) {
        label = cls("UILabel").alloc().init();
        label.setTag_(TAG);
        label.setUserInteractionEnabled_(false);
        label.setBackgroundColor_(cls("UIColor").clearColor());
        label.setTextAlignment_(1);
        lock.addSubview_(label);
      }
      const b = lock.bounds();
      const y = pref("position") === "Top" ? 120 : Math.max(60, b[3] - 230);
      label.setFont_(cls("UIFont").systemFontOfSize_(size));
      label.setText_(emoji);
      label.setFrame_([0, y, b[2], size + 14]);
      label.setHidden_(false);
      if (!label.layer().animationForKey_(KEY)) {
        const anim = cls("CABasicAnimation").animationWithKeyPath_("transform.scale");
        if (anim) {
          anim.setFromValue_(1);
          anim.setToValue_(1.09);
          anim.setDuration_(0.9);
          anim.setAutoreverses_(true);
          anim.setRepeatCount_(1e9);
          anim.setTimingFunction_(cls("CAMediaTimingFunction").functionWithName_("easeInEaseOut"));
          label.layer().addAnimation_forKey_(anim, KEY);
        }
      }
    } catch (e) {}
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, apply);
