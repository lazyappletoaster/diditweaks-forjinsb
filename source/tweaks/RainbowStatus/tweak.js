let on = true;
const TAG = 3432464;
const rainbow = [[1, 0.2, 0.25], [1, 0.6, 0.1], [1, 0.9, 0.2], [0.2, 0.8, 0.4], [0.2, 0.6, 1], [0.5, 0.3, 1]];
function num() {
  const v = Number(pref("thickness"));
  return Math.max(2, Math.min(8, isFinite(v) ? v : 3));
}
function apply() {
  for (const bar of views("UIStatusBar")) {
    try {
      let v = bar.viewWithTag_(TAG);
      if (!v && on) {
        v = cls("UIView").alloc().init();
        v.setTag_(TAG);
        v.setUserInteractionEnabled_(false);
        v.setBackgroundColor_(cls("UIColor").clearColor());
        bar.addSubview_(v);
        const vals = [];
        for (const c of rainbow) vals.push(cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 0.9));
        const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("backgroundColor");
        if (anim) {
          anim.setValues_(vals);
          anim.setDuration_(3);
          anim.setRepeatCount_(1e9);
          v.layer().addAnimation_forKey_(anim, "DiditRainbowStatus");
        }
      }
      if (v) {
        const b = bar.bounds();
        const t = num();
        v.setFrame_([0, b[3] - t, b[2], t]);
        v.setHidden_(!on);
      }
    } catch (e) {}
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, apply);
