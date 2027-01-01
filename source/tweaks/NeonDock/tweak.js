let on = true;
const TAG = 3432472;
const colors = {
  Blue: [0.25, 0.6, 1], Pink: [1, 0.3, 0.7], Green: [0.25, 0.95, 0.5],
  Purple: [0.65, 0.35, 1], Orange: [1, 0.55, 0.15], Cyan: [0.25, 0.9, 0.95],
};
function num() {
  const v = Number(pref("thickness"));
  return Math.max(1, Math.min(8, isFinite(v) ? v : 3));
}
function apply() {
  if (!on) {
    for (const c of ["SBDockView", "SBFloatingDockView"]) {
      for (const dock of views(c)) {
        try { const o = dock.viewWithTag_(TAG); if (o) o.removeFromSuperview(); } catch (e) {}
      }
    }
    return;
  }
  const col = colors[pref("color")] || colors.Blue;
  for (const c of ["SBDockView", "SBFloatingDockView"]) {
    for (const dock of views(c)) {
      try {
        let o = dock.viewWithTag_(TAG);
        if (!o) {
          o = cls("UIView").alloc().init();
          o.setTag_(TAG);
          o.setUserInteractionEnabled_(false);
          o.setBackgroundColor_(cls("UIColor").clearColor());
          o.setAutoresizingMask_(18);
          try { o.layer().setCornerRadius_(30); } catch (e) {}
          const b = dock.bounds();
          o.setFrame_([0, 0, b[2], b[3]]);
          dock.addSubview_(o);
          const anim = cls("CABasicAnimation").animationWithKeyPath_("opacity");
          if (anim) {
            anim.setFromValue_(0.45);
            anim.setToValue_(1);
            anim.setDuration_(1.4);
            anim.setAutoreverses_(true);
            anim.setRepeatCount_(1e9);
            anim.setTimingFunction_(cls("CAMediaTimingFunction").functionWithName_("easeInEaseOut"));
            o.layer().addAnimation_forKey_(anim, "DiditNeonDockPulse");
          }
        }
        const b = dock.bounds();
        o.setFrame_([0, 0, b[2], b[3]]);
        const layer = o.layer();
        layer.setBorderWidth_(num());
        layer.setBorderColor_(cls("UIColor").colorWithRed_green_blue_alpha_(col[0], col[1], col[2], 1).CGColor());
        o.setHidden_(false);
      } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, apply);
