let on = true;
const TAG = 3432409;
function charging() {
  try {
    const d = cls("UIDevice").currentDevice();
    d.setBatteryMonitoringEnabled_(true);
    return Number(d.batteryState()) === 2;
  } catch (e) { return false; }
}
function apply() {
  const bars = views("UIStatusBar");
  if (!bars.length) return;
  const show = on && charging();
  const symbol = String(pref("symbol") || "⚡");
  const raw = Number(pref("size"));
  const size = Math.max(8, Math.min(20, isFinite(raw) ? raw : 12));
  for (const bar of bars) {
    let label = null;
    try { label = bar.viewWithTag_(TAG); } catch (e) {}
    if (!label) {
      try {
        label = cls("UILabel").alloc().init();
        label.setTag_(TAG);
        label.setBackgroundColor_(cls("UIColor").clearColor());
        label.setTextAlignment_(1);
        const f = bar.bounds();
        label.setFrame_([f[2] - 116, (f[3] - 20) / 2, 22, 20]);
        bar.addSubview_(label);
      } catch (e) { label = null; }
    }
    if (label) {
      try {
        label.setFont_(cls("UIFont").boldSystemFontOfSize_(size));
        label.setTextColor_(cls("UIColor").colorWithRed_green_blue_alpha_(1, 0.85, 0.15, 1));
        label.setText_(symbol);
        label.setHidden_(!show);
      } catch (e) {}
    }
  }
}
function pulse() {
  if (!on || !pref("pulse")) return;
  const s = 1 + Math.sin(Date.now() / 280) * 0.12;
  for (const bar of views("UIStatusBar")) {
    try {
      const label = bar.viewWithTag_(TAG);
      if (label && !label.isHidden()) label.setTransform_([s, 0, 0, s, 0, 0]);
    } catch (e) {}
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(1.5, apply);
every(0.15, pulse);
