let on = true;
const TAG = 3432421;
const stock = ["UIStatusBarBatteryView", "UIStatusBarBatteryItemView"];
function level() {
  try {
    const d = cls("UIDevice").currentDevice();
    d.setBatteryMonitoringEnabled_(true);
    const v = Number(d.batteryLevel());
    return v >= 0 && v <= 1 ? Math.round(v * 100) : -1;
  } catch (e) { return -1; }
}
function barText() {
  const pct = level();
  if (pct < 0) return null;
  const full = Math.round(pct / 20);
  let bar = "";
  for (let i = 0; i < 5; i++) bar += i < full ? "▰" : "▱";
  return bar + " " + pct + (pref("showPercent") === false ? "" : "%");
}
function apply() {
  for (const c of stock) {
    for (const v of views(c)) {
      try { v.setAlpha_(on ? 0 : 1); } catch (e) {}
    }
  }
  for (const bar of views("UIStatusBar")) {
    let label = null;
    try { label = bar.viewWithTag_(TAG); } catch (e) {}
    if (!label) {
      try {
        label = cls("UILabel").alloc().init();
        label.setTag_(TAG);
        label.setUserInteractionEnabled_(false);
        label.setBackgroundColor_(cls("UIColor").clearColor());
        label.setTextColor_(cls("UIColor").whiteColor());
        label.setTextAlignment_(2);
        label.setFont_(cls("UIFont").monospacedDigitSystemFontOfSize_weight_(12, 0.4));
        const f = bar.bounds();
        label.setFrame_([f[2] - 104, (f[3] - 18) / 2, 92, 18]);
        bar.addSubview_(label);
      } catch (e) { label = null; }
    }
    if (label) {
      try {
        const s = barText();
        label.setText_(s || "");
        label.setHidden_(!on || !s);
      } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(3, apply);
