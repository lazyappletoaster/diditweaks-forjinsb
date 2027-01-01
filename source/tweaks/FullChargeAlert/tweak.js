let on = true;
const TAG = 3432432;

function battery() {
  try {
    const d = cls("UIDevice").currentDevice();
    if (!d) return { pct: -1, charging: false };
    d.setBatteryMonitoringEnabled_(true);
    const l = Number(d.batteryLevel());
    const pct = l >= 0 && l <= 1 ? Math.round(l * 100) : -1;
    const st = Number(d.batteryState());
    return { pct, charging: st === 2 || st === 3 };
  } catch (e) { return { pct: -1, charging: false }; }
}

function at() {
  const v = Number(pref("at"));
  return Math.max(90, Math.min(100, isFinite(v) ? v : 100));
}
function apply() {
  if (!on) return;
  const b = battery();
  const show = b.pct >= at() && b.charging;
  let best = null, area = 0;
  for (const w of views("UIWindow")) {
    try {
      if (w.isHidden()) continue;
      const r = w.bounds();
      const a = r[2] * r[3];
      if (a > area) { area = a; best = w; }
    } catch (e) {}
  }
  for (const w of views("UIWindow")) {
    if (w !== best) {
      try { const old = w.viewWithTag_(TAG); if (old) old.removeFromSuperview(); } catch (e) {}
    }
  }
  if (!best) return;
  let label = null;
  try { label = best.viewWithTag_(TAG); } catch (e) {}
  if (!label) {
    try {
      label = cls("UILabel").alloc().init();
      label.setTag_(TAG);
      label.setUserInteractionEnabled_(false);
      label.setTextAlignment_(1);
      label.setNumberOfLines_(0);
      label.setBackgroundColor_(cls("UIColor").colorWithRed_green_blue_alpha_(0.1, 0.5, 0.2, 0.9));
      label.setTextColor_(cls("UIColor").whiteColor());
      label.setFont_(cls("UIFont").boldSystemFontOfSize_(14));
      label.layer().setCornerRadius_(14);
      label.layer().setMasksToBounds_(true);
      best.addSubview_(label);
    } catch (e) { return; }
  }
  try {
    const r = best.bounds();
    const w = Math.min(300, r[2] - 40);
    label.setFrame_([(r[2] - w) / 2, r[3] * 0.12, w, 44]);
    label.setText_("✅ Battery is full. Unplug the cable.");
    label.setHidden_(!show);
  } catch (e) {}
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(5, apply);
