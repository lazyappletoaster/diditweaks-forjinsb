let on = true;
const TAG = 3432401;
function device() {
  try { return cls("UIDevice").currentDevice(); } catch (e) { return null; }
}
function level() {
  const d = device();
  if (!d) return -1;
  try {
    d.setBatteryMonitoringEnabled_(true);
    const v = Number(d.batteryLevel());
    return v >= 0 && v <= 1 ? Math.round(v * 100) : -1;
  } catch (e) { return -1; }
}
function charging() {
  const d = device();
  if (!d) return false;
  try { return Number(d.batteryState()) === 2; } catch (e) { return false; }
}
function apply() {
  const bars = views("UIStatusBar");
  if (!bars.length) return;
  const pct = level();
  if (pct < 0) return;
  let text = String(pct) + (pref("percentSign") === false ? "" : "%");
  if (charging() && pref("showCharging")) text += "⚡";
  for (const bar of bars) {
    let label = null;
    try { label = bar.viewWithTag_(TAG); } catch (e) {}
    if (!label) {
      try {
        label = cls("UILabel").alloc().init();
        label.setTag_(TAG);
        const font = cls("UIFont").monospacedDigitSystemFontOfSize_weight_(12, 0.4);
        if (font) label.setFont_(font);
        label.setTextColor_(cls("UIColor").whiteColor());
        label.setBackgroundColor_(cls("UIColor").clearColor());
        label.setTextAlignment_(2);
        const f = bar.bounds();
        const w = 64;
        label.setFrame_([f[2] - w - 58, (f[3] - 18) / 2, w, 18]);
        bar.addSubview_(label);
      } catch (e) { label = null; }
    }
    if (label) {
      try {
        label.setText_(text);
        label.setHidden_(!on);
        label.setAlpha_(on ? 1 : 0);
      } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(5, () => { if (on) apply(); });
