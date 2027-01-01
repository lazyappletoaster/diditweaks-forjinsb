let on = true;
let lastDrop = 0;
function num(key, def, mn, mx) {
  const v = Number(pref(key));
  return Math.max(mn, Math.min(mx, isFinite(v) ? v : def));
}
function drop() {
  const now = Date.now();
  if (now - lastDrop < 1000) return;
  lastDrop = now;
  let screen;
  try { screen = cls("UIScreen").mainScreen().bounds(); } catch (e) { return; }
  const W = screen[2];
  const H = screen[3];
  const duration = num("duration", 6, 3, 10);
  const bounce = num("bounce", 55, 0, 80) / 100;
  const grav = 1500;
  const dt = 0.05;
  const steps = Math.max(1, Math.ceil(duration / dt));
  const NSValue = cls("NSValue");
  if (!NSValue) return;
  let count = 0;
  for (const icon of views("SBIconView")) {
    try {
      if (!on) break;
      const win = icon.window();
      if (!win) continue;
      const c0 = icon.center();
      if (!c0) continue;
      const p = icon.convertPoint_toView_(c0, win);
      const sx = p[0];
      const sy = p[1];
      if (sy < -40 || sy > H + 40) continue;
      const b = icon.bounds();
      const w = b[2] || 58;
      const h = b[3] || 58;
      const floor = H - h / 2;
      const minX = w / 2;
      const maxX = W - w / 2;
      let x = sx;
      let y = sy;
      let vx = (Math.random() - 0.5) * 120;
      let vy = Math.random() * 80;
      const vals = [NSValue.valueWithCGPoint_([0, 0])];
      const times = [0];
      for (let i = 1; i <= steps; i++) {
        vy += grav * dt;
        x += vx * dt;
        y += vy * dt;
        if (y > floor) {
          y = floor;
          vy = -vy * bounce;
          if (Math.abs(vy) < 50) vy = 0;
          vx *= 0.9;
        }
        if (x < minX) { x = minX; vx = -vx * 0.5; }
        if (x > maxX) { x = maxX; vx = -vx * 0.5; }
        vals.push(NSValue.valueWithCGPoint_([x - sx, y - sy]));
        times.push(i / steps);
      }
      const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("transform.translation");
      if (!anim) return;
      anim.setValues_(vals);
      anim.setKeyTimes_(times);
      anim.setDuration_(duration);
      anim.setCalculationMode_("linear");
      icon.layer().addAnimation_forKey_(anim, "DiditGravity");
      count++;
    } catch (e) {}
  }
  if (count) log("GraviboardLite: dropped " + count + " icon(s)");
}
hook("UIApplication", "motionEnded:withEvent:", (self, orig, subtype, event) => {
  orig(subtype, event);
  if (on && Number(subtype) === 1) {
    try { drop(); } catch (e) { log("GraviboardLite: " + e); }
  }
});
onSwitch(s => { on = s; });
