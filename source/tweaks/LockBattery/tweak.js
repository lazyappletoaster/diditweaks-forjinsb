let on = true;
const TAG = 3432423;
function removeAll() {
  for (const lock of views("SBLockScreenView")) {
    try { const l = lock.viewWithTag_(TAG); if (l) l.removeFromSuperview(); } catch (e) {}
  }
}
function level() {
  try {
    const d = cls("UIDevice").currentDevice();
    d.setBatteryMonitoringEnabled_(true);
    const v = Number(d.batteryLevel());
    return v >= 0 && v <= 1 ? Math.round(v * 100) : -1;
  } catch (e) { return -1; }
}
function charging() {
  try {
    const d = cls("UIDevice").currentDevice();
    d.setBatteryMonitoringEnabled_(true);
    return Number(d.batteryState()) === 2;
  } catch (e) { return false; }
}
function apply() {
  if (!on) { removeAll(); return; }
  const pct = level();
  if (pct < 0) return;
  const text = "🔋 " + pct + "%" + (charging() && pref("showCharging") ? " ⚡" : "");
  for (const lock of views("SBLockScreenView")) {
    try {
      let label = lock.viewWithTag_(TAG);
      if (!label) {
        label = cls("UILabel").alloc().init();
        label.setTag_(TAG);
        label.setUserInteractionEnabled_(false);
        label.setBackgroundColor_(cls("UIColor").clearColor());
        label.setTextColor_(cls("UIColor").whiteColor());
        label.setTextAlignment_(1);
        lock.addSubview_(label);
      }
      const b = lock.bounds();
      label.setFont_(cls("UIFont").boldSystemFontOfSize_(16));
      label.setFrame_([0, Math.max(60, b[3] - 108), b[2], 24]);
      label.setText_(text);
      label.setHidden_(false);
    } catch (e) {}
  }
}
apply();
onSwitch(s => { on = s; apply(); });
every(3, apply);
