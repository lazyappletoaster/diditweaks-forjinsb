let on = true;
const TAG = 3432466;
function charging() {
  try {
    const d = cls("UIDevice").currentDevice();
    d.setBatteryMonitoringEnabled_(true);
    const s = Number(d.batteryState());
    return s === 2 || s === 3;
  } catch (e) { return false; }
}
function apply() {
  const show = on && charging();
  let bat = null;
  for (const c of ["UIStatusBarBatteryView", "UIStatusBarBatteryItemView"]) {
    const list = views(c);
    if (list.length) { bat = list[0]; break; }
  }
  if (!bat) return;
  let parent = null, bf = null;
  try { parent = bat.superview(); bf = bat.frame(); } catch (e) { return; }
  if (!parent || !bf) return;
  const spots = [
    [bf[0] - 8, bf[1] - 6, 0],
    [bf[0] + bf[2] - 4, bf[1] - 8, 0.45],
    [bf[0] + bf[2] / 2 - 6, bf[1] + bf[3] - 6, 0.9],
  ];
  for (let i = 0; i < spots.length; i++) {
    try {
      let sp = parent.viewWithTag_(TAG + i);
      if (!sp && on) {
        sp = cls("UILabel").alloc().init();
        sp.setTag_(TAG + i);
        sp.setUserInteractionEnabled_(false);
        sp.setBackgroundColor_(cls("UIColor").clearColor());
        sp.setTextAlignment_(1);
        sp.setText_("✨");
        sp.setFont_(cls("UIFont").systemFontOfSize_(10 + i));
        parent.addSubview_(sp);
        const pulse = cls("CAKeyframeAnimation").animationWithKeyPath_("opacity");
        if (pulse) {
          pulse.setValues_([0, 1, 0]);
          pulse.setKeyTimes_([0, 0.5, 1]);
          pulse.setDuration_(1.4);
          pulse.setRepeatCount_(1e9);
          pulse.setTimeOffset_(spots[i][2]);
          sp.layer().addAnimation_forKey_(pulse, "DiditChargeSparkle");
        }
        const scale = cls("CAKeyframeAnimation").animationWithKeyPath_("transform.scale");
        if (scale) {
          scale.setValues_([0.6, 1.15, 0.6]);
          scale.setKeyTimes_([0, 0.5, 1]);
          scale.setDuration_(1.4);
          scale.setRepeatCount_(1e9);
          scale.setTimeOffset_(spots[i][2]);
          sp.layer().addAnimation_forKey_(scale, "DiditChargeSparkleScale");
        }
      }
      if (sp) {
        sp.setFrame_([spots[i][0], spots[i][1], 16, 16]);
        sp.setHidden_(!show);
      }
    } catch (e) {}
  }
}
apply();
onSwitch(s => { on = s; apply(); });
every(2, apply);
