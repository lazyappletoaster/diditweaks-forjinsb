let on = true;
function alpha() {
  if (!on) return 1;
  const v = Number(pref("opacity"));
  return Math.max(0, Math.min(100, isFinite(v) ? v : 0)) / 100;
}
function apply() {
  const a = alpha();
  for (const c of ["SBFolderBackgroundView", "SBFolderBackdropView", "SBFolderBackgroundEffectView"]) {
    for (const v of views(c)) {
      try { v.setAlpha_(a); } catch (e) {}
    }
  }
  for (const folder of views("SBFolderView")) {
    for (const sub of folder.subviews()) {
      const n = String(sub.class());
      if (n.indexOf("Background") >= 0 || n.indexOf("Backdrop") >= 0 || n.indexOf("Blur") >= 0) {
        try { sub.setAlpha_(a); } catch (e) {}
      }
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
