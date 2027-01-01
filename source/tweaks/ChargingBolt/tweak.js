let on = true;
const TAG = 3432409;
function charging() {
  try {
    const d = cls("UIDevice").currentDevice();
    d.setBatteryMonitoringEnabled_(true);
    return Number(d.batteryState()) === 2;
  } catch (e) { return false; }
}
function pulse(label, show, onPulse) {
  try {
    const layer = label.layer();
    if (!show || !onPulse) {
      layer.removeAnimationForKey_("DiditBolt");
      return;
    }
    if (layer.animationForKey_("DiditBolt")) return;
    const anim = cls("CABasicAnimation").animationWithKeyPath_("transform.scale");
    if (!anim) return;
    anim.setFromValue_(1);
    anim.setToValue_(1.12);
    anim.setDuration_(0.55);
    anim.setAutoreverses_(true);
    anim.setRepeatCount_(1e9);
    anim.setTimingFunction_(cls("CAMediaTimingFunction").functionWithName_("easeInEaseOut"));
    layer.addAnimation_forKey_(anim, "DiditBolt");
  } catch (e) {}
}
function apply() {
  const bars = views("UIStatusBar");
  if (!bars.length) return;
  const show = on && charging();
  const symbol = String(pref("symbol") || "⚡");
  const raw = Number(pref("size"));
  const size = Math.max(8, Math.min(20, isFinite(raw) ? raw : 12));
  const onPulse = on && !!pref("pulse");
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
      pulse(label, show, onPulse);
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(1.5, apply);
