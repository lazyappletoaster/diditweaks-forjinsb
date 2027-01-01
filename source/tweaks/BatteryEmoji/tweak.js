let on = true;
const TAG = 3432410;
const batteryClasses = ["UIStatusBarBatteryView", "UIStatusBarBatteryItemView", "UIStatusBarBatteryPercentItemView"];
function state() {
  try {
    const d = cls("UIDevice").currentDevice();
    d.setBatteryMonitoringEnabled_(true);
    const l = Number(d.batteryLevel());
    const pct = l >= 0 && l <= 1 ? Math.round(l * 100) : -1;
    const charging = Number(d.batteryState()) === 2;
    return { pct, charging };
  } catch (e) { return { pct: -1, charging: false }; }
}
function face(pct) {
  if (pct > 80) return "😄";
  if (pct > 60) return "🙂";
  if (pct > 40) return "😐";
  if (pct > 20) return "😟";
  return "😫";
}
function apply() {
  const hideIcon = on && !!pref("hideBatteryIcon");
  for (const c of batteryClasses) {
    for (const v of views(c)) {
      try { v.setAlpha_(hideIcon ? 0 : 1); } catch (e) {}
    }
  }
  if (!on) {
    for (const bar of views("UIStatusBar")) {
      try { const l = bar.viewWithTag_(TAG); if (l) l.setHidden_(true); } catch (e) {}
    }
    return;
  }
  const bars = views("UIStatusBar");
  if (!bars.length) return;
  const st = state();
  if (st.pct < 0) return;
  const text = face(st.pct) + " " + (pref("showPercent") === false ? "" : st.pct + "%");
  for (const bar of bars) {
    let label = null;
    try { label = bar.viewWithTag_(TAG); } catch (e) {}
    if (!label) {
      try {
        label = cls("UILabel").alloc().init();
        label.setTag_(TAG);
        label.setBackgroundColor_(cls("UIColor").clearColor());
        label.setTextColor_(cls("UIColor").whiteColor());
        label.setTextAlignment_(2);
        label.setFont_(cls("UIFont").systemFontOfSize_(13));
        const f = bar.bounds();
        label.setFrame_([f[2] - 140, (f[3] - 20) / 2, 86, 20]);
        bar.addSubview_(label);
      } catch (e) { label = null; }
    }
    if (label) {
      try {
        label.setText_(text);
        label.setHidden_(false);
      } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(5, () => { if (on) apply(); });
