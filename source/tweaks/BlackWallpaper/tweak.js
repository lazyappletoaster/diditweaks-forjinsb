let on = true;
const lockClasses = ["SBWallpaperView", "SBLockScreenWallpaperView", "SBLockScreenWallpaperParallaxView"];
const homeClasses = ["SBHomeScreenWallpaperView"];
function apply() {
  for (const c of lockClasses) {
    for (const v of views(c)) {
      try { v.setHidden_(on); } catch (e) {}
    }
  }
  const hideHome = on && !pref("keepHome");
  for (const c of homeClasses) {
    for (const v of views(c)) {
      try { v.setHidden_(hideHome); } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(1.5, apply);
