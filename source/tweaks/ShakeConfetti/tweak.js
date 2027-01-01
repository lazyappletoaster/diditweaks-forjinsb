let on = true;
let last = 0;

function largestWindow() {
  let best = null, area = 0;
  for (const w of views("UIWindow")) {
    try {
      if (w.isHidden()) continue;
      const b = w.bounds();
      const a = b[2] * b[3];
      if (a > area) { area = a; best = w; }
    } catch (e) {}
  }
  return best;
}
function burst() {
  const win = largestWindow();
  if (!win) return;
  let b;
  try { b = win.bounds(); } catch (e) { return; }
  const NSValue = cls("NSValue");
  const CAK = cls("CAKeyframeAnimation");
  if (!NSValue || !CAK) return;
  const palette = [[1, 0.2, 0.3], [1, 0.6, 0.1], [1, 0.9, 0.2], [0.2, 0.8, 0.4], [0.2, 0.6, 1], [0.7, 0.3, 1]];
  const cx = b[2] / 2;
  const cy = b[3] * 0.42;
  for (let i = 0; i < 36; i++) {
    try {
      const size = 5 + Math.random() * 6;
      const p = cls("UIView").alloc().init();
      p.setFrame_([cx, cy, size, size * 0.7]);
      p.setUserInteractionEnabled_(false);
      const c = palette[Math.floor(Math.random() * palette.length)];
      p.setBackgroundColor_(cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 1));
      win.addSubview_(p);
      const ang = Math.random() * Math.PI * 2;
      const dist = 80 + Math.random() * 200;
      const dx = Math.cos(ang) * dist;
      const dy = Math.sin(ang) * dist - 40;
      const anim = CAK.animationWithKeyPath_("transform.translation");
      anim.setValues_([NSValue.valueWithCGPoint_([0, 0]), NSValue.valueWithCGPoint_([dx * 0.6, dy * 0.7 - 30]), NSValue.valueWithCGPoint_([dx, dy + 80])]);
      anim.setKeyTimes_([0, 0.5, 1]);
      anim.setDuration_(1.1);
      p.layer().addAnimation_forKey_(anim, "DiditConfetti");
      const rot = cls("CABasicAnimation").animationWithKeyPath_("transform.rotation.z");
      if (rot) {
        rot.setFromValue_(0);
        rot.setToValue_((Math.random() - 0.5) * 12);
        rot.setDuration_(1.1);
        p.layer().addAnimation_forKey_(rot, "DiditConfettiSpin");
      }
      const fade = cls("CABasicAnimation").animationWithKeyPath_("opacity");
      if (fade) {
        fade.setFromValue_(1);
        fade.setToValue_(0);
        fade.setDuration_(1.1);
        p.layer().addAnimation_forKey_(fade, "DiditConfettiFade");
      }
      after(1.2, () => { try { p.layer().removeAllAnimations(); p.removeFromSuperview(); } catch (e) {} });
    } catch (e) {}
  }
}

hook("UIApplication", "motionEnded:withEvent:", (self, orig, subtype, event) => {
  orig(subtype, event);
  if (!on || Number(subtype) !== 1) return;
  const now = Date.now();
  if (now - last < 900) return;
  last = now;
  try { burst(); } catch (e) {}
});
onSwitch(s => { on = s; });
