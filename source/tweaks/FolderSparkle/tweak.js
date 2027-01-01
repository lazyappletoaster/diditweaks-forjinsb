let on = true;
const TAG = 3432473;
function num() {
  const v = Number(pref("count"));
  return Math.max(2, Math.min(10, isFinite(v) ? v : 5));
}
function clear() {
  for (const folder of views("SBFolderView")) {
    try { const o = folder.viewWithTag_(TAG); if (o) o.removeFromSuperview(); } catch (e) {}
  }
}
function build(folder) {
  let box = null;
  try { box = folder.viewWithTag_(TAG); } catch (e) {}
  if (!box) {
    box = cls("UIView").alloc().init();
    box.setTag_(TAG);
    box.setUserInteractionEnabled_(false);
    box.setBackgroundColor_(cls("UIColor").clearColor());
    box.setAutoresizingMask_(18);
    folder.addSubview_(box);
    const n = Math.round(num());
    for (let i = 0; i < n; i++) {
      try {
        const size = 12 + Math.random() * 14;
        const label = cls("UILabel").alloc().init();
        label.setBackgroundColor_(cls("UIColor").clearColor());
        label.setUserInteractionEnabled_(false);
        label.setTextAlignment_(1);
        label.setText_(i % 2 ? "✨" : "✦");
        label.setFont_(cls("UIFont").systemFontOfSize_(size));
        label.setTextColor_(cls("UIColor").colorWithRed_green_blue_alpha_(1, 0.95, 0.75, 0.95));
        const b = folder.bounds();
        label.setFrame_([40 + Math.random() * Math.max(1, b[2] - 100), 40 + Math.random() * Math.max(1, b[3] - 100), size + 8, size + 8]);
        box.addSubview_(label);
        const pulse = cls("CABasicAnimation").animationWithKeyPath_("opacity");
        if (pulse) {
          pulse.setFromValue_(0.15);
          pulse.setToValue_(1);
          pulse.setDuration_(0.9 + Math.random() * 1.2);
          pulse.setAutoreverses_(true);
          pulse.setRepeatCount_(1e9);
          pulse.setTimeOffset_(Math.random() * 2);
          label.layer().addAnimation_forKey_(pulse, "DiditFolderSparkle");
        }
      } catch (e) {}
    }
  }
  try {
    const b = folder.bounds();
    box.setFrame_([0, 0, b[2], b[3]]);
    box.setHidden_(false);
  } catch (e) {}
}
function apply() {
  if (!on) { clear(); return; }
  for (const folder of views("SBFolderView")) build(folder);
}
apply();
onPrefs(() => { clear(); if (on) apply(); });
onSwitch(s => { on = s; apply(); });
every(2, apply);
