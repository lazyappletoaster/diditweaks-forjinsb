let on = true;
const classes = ["BNBannerView", "NCNotificationBannerView", "SBNotificationBannerView"];
function peak() {
  const v = Number(pref("scale"));
  return Math.max(1, Math.min(1.3, isFinite(v) ? v / 100 : 1.12));
}
function bounce(view) {
  if (!on) return;
  const p = peak();
  try { view.setTransform_([0.86, 0, 0, 0.86, 0, 0]); } catch (e) {}
  after(0.08, () => { if (on) { try { view.setTransform_([p, 0, 0, p, 0, 0]); } catch (e) {} } });
  after(0.18, () => { try { view.setTransform_([1, 0, 0, 1, 0, 0]); } catch (e) {} });
}
for (const c of classes) {
  hook(c, "didMoveToWindow", (self, orig) => {
    orig();
    bounce(self);
  });
}
function reset() {
  for (const c of classes) {
    for (const v of views(c)) {
      try { v.setTransform_([1, 0, 0, 1, 0, 0]); } catch (e) {}
    }
  }
}
onSwitch(s => { on = s; if (!s) reset(); });
