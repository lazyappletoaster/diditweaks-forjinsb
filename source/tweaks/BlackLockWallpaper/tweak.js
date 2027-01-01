let on = true;
const wallpaperClasses = ["SBWallpaperView", "SBLockScreenWallpaperView", "SBLockScreenWallpaperParallaxView", "SBHomeScreenWallpaperView"];
function locked() {
  for (const [c, s] of [
    ["SBLockScreenManager", "isLockScreenShowing"],
    ["SBLockScreenManager", "isLockScreenActive"],
    ["SBLockScreenManager", "isDeviceLocked"],
  ]) {
    try {
      const inst = cls(c).sharedInstance();
      if (inst && inst.respondsToSelector_(s)) {
        const v = inst.call(s);
        if (v === true || v === 1) return true;
        if (v === false || v === 0) return false;
      }
    } catch (e) {}
  }
  return false;
}
function apply() {
  const hide = on && (!pref("onlyWhenLocked") || locked());
  for (const c of wallpaperClasses) {
    for (const v of views(c)) {
      try { v.setHidden_(hide); } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(1.5, () => { if (on) apply(); });
