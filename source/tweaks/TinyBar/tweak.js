let on = true;
const classes = ["BNBannerView", "NCNotificationBannerView", "SBNotificationBannerView"];
function scale() {
  if (!on) return 1;
  const v = Number(pref("scale"));
  return Math.max(50, Math.min(100, isFinite(v) ? v : 85)) / 100;
}
function apply() {
  const s = scale();
  for (const c of classes) {
    for (const v of views(c)) {
      try { v.setTransform_([s, 0, 0, s, 0, 0]); } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(1, () => { if (on) apply(); });
