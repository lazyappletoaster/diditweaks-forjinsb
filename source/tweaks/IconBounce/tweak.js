let on = true;
const last = new WeakMap();
function num() {
  const v = Number(pref("strength"));
  return Math.max(5, Math.min(40, isFinite(v) ? v : 20)) / 100;
}
function bounce(icon) {
  if (!on) return;
  const now = Date.now();
  if (last.has(icon) && now - last.get(icon) < 120) return;
  last.set(icon, now);
  const s = num();
  const dip = 1 - s;
  const up = 1 + s;
  try { icon.setTransform_([dip, 0, 0, dip, 0, 0]); } catch (e) {}
  after(0.07, () => { if (on) { try { icon.setTransform_([up, 0, 0, up, 0, 0]); } catch (e) {} } });
  after(0.16, () => { try { icon.setTransform_([1, 0, 0, 1, 0, 0]); } catch (e) {} });
}
hook("SBIconView", "touchesEnded:withEvent:", (self, orig, touches, event) => {
  orig(touches, event);
  bounce(self);
});
hook("SBIconView", "handleTapGesture:", (self, orig, gesture) => {
  orig(gesture);
  bounce(self);
});
hook("SBIconView", "_handleTapGesture:", (self, orig, gesture) => {
  orig(gesture);
  bounce(self);
});
onSwitch(s => { on = s; });
