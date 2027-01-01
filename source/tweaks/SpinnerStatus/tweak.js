let on = true;
const TAG = 3432465;
const KEY = "DiditSpinner";
function apply() {
  for (const tv of views("UIStatusBarTimeItemView")) {
    try {
      const parent = tv.superview();
      if (!parent) continue;
      let sp = null;
      try { sp = parent.viewWithTag_(TAG); } catch (e) {}
      if (!sp && on) {
        sp = cls("UILabel").alloc().init();
        sp.setTag_(TAG);
        sp.setUserInteractionEnabled_(false);
        sp.setBackgroundColor_(cls("UIColor").clearColor());
        sp.setTextAlignment_(1);
        sp.setTextColor_(cls("UIColor").whiteColor());
        sp.setFont_(cls("UIFont").boldSystemFontOfSize_(13));
        sp.setText_(String(pref("symbol") || "✦"));
        parent.addSubview_(sp);
      }
      if (sp) {
        const tf = tv.frame();
        sp.setFrame_([tf[0] + tf[2] + 3, tf[1] + (tf[3] - 18) / 2, 20, 18]);
        sp.setHidden_(!on);
        if (on && !sp.layer().animationForKey_(KEY)) {
          const anim = cls("CABasicAnimation").animationWithKeyPath_("transform.rotation.z");
          if (anim) {
            anim.setFromValue_(0);
            anim.setToValue_(Math.PI * 2);
            anim.setDuration_(1.2);
            anim.setRepeatCount_(1e9);
            sp.layer().addAnimation_forKey_(anim, KEY);
          }
        }
      }
    } catch (e) {}
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, apply);
