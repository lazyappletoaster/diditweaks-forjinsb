let on = true;
function alpha() {
  if (!on) return 1;
  const v = Number(pref("opacity"));
  return Math.max(0, Math.min(100, isFinite(v) ? v : 0)) / 100;
}
function fadeIn(root, a, depth) {
  if (depth > 3) return;
  for (const sub of root.subviews()) {
    const n = String(sub.class());
    if (/Background|Backdrop|Blur/i.test(n)) {
      try { sub.setAlpha_(a); } catch (e) {}
    }
    fadeIn(sub, a, depth + 1);
  }
}
function apply() {
  const a = alpha();
  for (const c of ["NCNotificationCenterBackgroundView", "NCNotificationCenterBackdropView", "NCNotificationCenterView", "NCNotificationStructuredListView"]) {
    for (const v of views(c)) {
      if (/Background|Backdrop/i.test(c)) {
        try { v.setAlpha_(a); } catch (e) {}
      } else {
        fadeIn(v, a, 0);
      }
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
