let on = true;
const TAG = 3432471;
const KEY = "DiditClockSparkle";
function num() {
  const v = Number(pref("size"));
  return Math.max(8, Math.min(24, isFinite(v) ? v : 14));
}
function apply() {
  for (const tv of views("UIStatusBarTimeItemView")) {
    try {
      let sp = tv.viewWithTag_(TAG);
      if (!sp && on) {
        sp = cls("UILabel").alloc().init();
        sp.setTag_(TAG);
        sp.setUserInteractionEnabled_(false);
        sp.setBackgroundColor_(cls("UIColor").clearColor());
        sp.setTextAlignment_(1);
        sp.setText_(String(pref("symbol") || "✨"));
        const size = num();
        sp.setFont_(cls("UIFont").systemFontOfSize_(size));
        tv.addSubview_(sp);
        const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("transform.scale");
        if (anim) {
          anim.setValues_([0.5, 1.15, 0.5]);
          anim.setKeyTimes_([0, 0.5, 1]);
          anim.setDuration_(1.2);
          anim.setRepeatCount_(1e9);
          sp.layer().addAnimation_forKey_(anim, KEY);
        }
        const fade = cls("CAKeyframeAnimation").animationWithKeyPath_("opacity");
        if (fade) {
          fade.setValues_([0.4, 1, 0.4]);
          fade.setKeyTimes_([0, 0.5, 1]);
          fade.setDuration_(1.2);
          fade.setRepeatCount_(1e9);
          sp.layer().addAnimation_forKey_(fade, "DiditClockSparkleFade");
        }
      }
      if (sp) {
        const tf = tv.frame();
        const size = num();
        sp.setFont_(cls("UIFont").systemFontOfSize_(size));
        sp.setText_(String(pref("symbol") || "✨"));
        sp.setFrame_([Math.max(0, tf[2] - size * 0.4), -size * 0.5, size + 8, size + 10]);
        sp.setHidden_(!on);
      }
    } catch (e) {}
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, apply);
