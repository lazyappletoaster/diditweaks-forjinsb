let on = true;
const TAG = 3432448;
const rainbow = [[1, 0.2, 0.25], [1, 0.6, 0.1], [1, 0.9, 0.2], [0.2, 0.8, 0.4], [0.2, 0.6, 1], [0.5, 0.3, 1]];
function num() {
  const v = Number(pref("opacity"));
  return Math.max(10, Math.min(70, isFinite(v) ? v : 35)) / 100;
}
function apply() {
  for (const c of ["SBDockView", "SBFloatingDockPlatterView"]) {
    for (const dock of views(c)) {
      try {
        let o = dock.viewWithTag_(TAG);
        if (!o) {
          if (!on) continue;
          o = cls("UIView").alloc().init();
          o.setTag_(TAG);
          o.setUserInteractionEnabled_(false);
          o.setAutoresizingMask_(18);
          try { o.layer().setCornerRadius_(30); } catch (e) {}
          const b = dock.bounds();
          o.setFrame_([0, 0, b[2], b[3]]);
          dock.insertSubview_atIndex_(o, 0);
          const vals = [];
          for (const col of rainbow) vals.push(cls("UIColor").colorWithRed_green_blue_alpha_(col[0], col[1], col[2], num()));
          const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("backgroundColor");
          if (anim) {
            anim.setValues_(vals);
            anim.setDuration_(5);
            anim.setRepeatCount_(1e9);
            o.layer().addAnimation_forKey_(anim, "DiditRainbowDock");
          }
        }
        o.setHidden_(!on);
      } catch (e) {}
    }
  }
  if (!on) {
    for (const c of ["SBDockView", "SBFloatingDockPlatterView"]) {
      for (const dock of views(c)) {
        try { const o = dock.viewWithTag_(TAG); if (o) o.removeFromSuperview(); } catch (e) {}
      }
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, apply);
