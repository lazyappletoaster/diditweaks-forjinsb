let on = true;
const colors = {
  White: [1, 1, 1], Red: [1, 0.23, 0.19], Orange: [1, 0.58, 0],
  Yellow: [1, 0.8, 0], Green: [0.2, 0.78, 0.35], Blue: [0, 0.48, 1],
  Cyan: [0.2, 0.8, 1], Purple: [0.69, 0.32, 0.87],
};
function color(name) {
  const c = colors[name] || colors.White;
  return cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 1);
}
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
function apply() {
  if (!on) return;
  const st = state();
  let name = pref("normalColor") || "White";
  if (st.charging && pref("colorWhenCharging")) {
    name = pref("chargingColor") || "Green";
  } else if (st.pct >= 0 && st.pct <= Number(pref("lowThreshold") || 20)) {
    name = pref("lowColor") || "Red";
  }
  const c = color(name);
  for (const cn of ["UIStatusBarBatteryView", "UIStatusBarBatteryItemView", "UIStatusBarBatteryPercentItemView"]) {
    for (const v of views(cn)) {
      try { v.setTintColor_(c); } catch (e) {}
      for (const sub of v.subviews()) {
        try { sub.setTintColor_(c); } catch (e) {}
      }
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; if (s) apply(); });
every(3, () => { if (on) apply(); });
