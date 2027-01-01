let on = true;
const TAG = 3432411;
function num(key, def, mn, mx) {
  const v = Number(pref(key));
  return Math.max(mn, Math.min(mx, isFinite(v) ? v : def));
}
function removeAll() {
  for (const lock of views("SBLockScreenView")) {
    try {
      const l = lock.viewWithTag_(TAG);
      if (l) l.removeFromSuperview();
    } catch (e) {}
  }
}
function apply() {
  const text = String(pref("text") || "");
  if (!on || !text) { removeAll(); return; }
  const size = num("size", 14, 10, 22);
  for (const lock of views("SBLockScreenView")) {
    try {
      let label = lock.viewWithTag_(TAG);
      if (!label) {
        label = cls("UILabel").alloc().init();
        label.setTag_(TAG);
        label.setBackgroundColor_(cls("UIColor").clearColor());
        label.setUserInteractionEnabled_(false);
        label.setTextColor_(cls("UIColor").colorWithRed_green_blue_alpha_(1, 1, 1, 0.9));
        label.setTextAlignment_(1);
        label.setNumberOfLines_(0);
        lock.addSubview_(label);
      }
      const b = lock.bounds();
      const w = Math.max(1, b[2] - 40);
      const y = pref("position") === "Top" ? 120 : Math.max(40, b[3] - 140);
      label.setFrame_([20, y, w, 44]);
      label.setFont_(cls("UIFont").systemFontOfSize_(size));
      label.setText_(text);
      label.setHidden_(false);
    } catch (e) {}
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
