let on = true;
function alpha() {
  if (!on) return 1;
  const v = Number(pref("opacity"));
  return Math.max(0, Math.min(100, isFinite(v) ? v : 0)) / 100;
}
function hideIn(root, a, depth) {
  if (depth > 2) return;
  for (const sub of root.subviews()) {
    const n = String(sub.class());
    if (/Background|Backdrop|Blur/i.test(n)) {
      try { sub.setAlpha_(a); } catch (e) {}
    }
    hideIn(sub, a, depth + 1);
  }
}
function apply() {
  const a = alpha();
  for (const c of ["CCUIControlCenterBackgroundView", "CCUIBackgroundView", "CCUIControlCenterBackdropView"]) {
    for (const v of views(c)) {
      try { v.setAlpha_(a); } catch (e) {}
    }
  }
  for (const c of ["CCUIControlCenterContainerView", "CCUIControlCenterView", "CCUIModuleCollectionView"]) {
    for (const root of views(c)) {
      hideIn(root, a, 0);
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
