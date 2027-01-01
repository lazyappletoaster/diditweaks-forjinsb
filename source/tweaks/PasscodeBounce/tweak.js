let on = true;
const classes = ["SBPasscodeNumberPadButton", "SBUIPasscodeNumberPadButton", "SBNumberPadButton", "SBPasscodeKeypadButton"];
const last = new WeakMap();
function num() {
  const v = Number(pref("strength"));
  return Math.max(5, Math.min(40, isFinite(v) ? v : 20)) / 100;
}
function bounce(button) {
  if (!on) return;
  const now = Date.now();
  if (last.has(button) && now - last.get(button) < 100) return;
  last.set(button, now);
  const s = num();
  const dip = 1 - s;
  const up = 1 + s;
  try { button.setTransform_([dip, 0, 0, dip, 0, 0]); } catch (e) {}
  after(0.06, () => { if (on) { try { button.setTransform_([up, 0, 0, up, 0, 0]); } catch (e) {} } });
  after(0.14, () => { try { button.setTransform_([1, 0, 0, 1, 0, 0]); } catch (e) {} });
}
for (const c of classes) {
  hook(c, "setHighlighted:", (self, orig, highlighted) => {
    orig(highlighted);
    if (highlighted) bounce(self);
  });
}
onSwitch(s => { on = s; });
