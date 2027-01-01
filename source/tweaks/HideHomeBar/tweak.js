let on = true;
for (const c of ["SBHomeScreenViewController", "SBAppSwitcherViewController", "SBLockScreenViewController", "SBFolderController"]) {
  try { always(c, "prefersHomeIndicatorAutoHidden", 1); } catch (e) {}
}
function apply() {
  for (const c of ["SBHomeGrabberView", "SBHomeIndicatorView"]) {
    for (const v of views(c)) {
      try { v.setHidden_(on); } catch (e) {}
    }
  }
}
apply();
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
