let on = true;
function speed() {
  if (!on) return 1;
  const v = Number(pref("speed"));
  return Math.max(1, Math.min(5, isFinite(v) ? v : 2));
}
const methods = [
  ["SBIconAnimationAnimator", "duration"],
  ["SBIconZoomAnimator", "duration"],
  ["SBIconFadeAnimator", "duration"],
  ["SBIconCrossfadeAnimator", "duration"],
  ["SBAppSwitcherViewController", "animationDuration"],
  ["SBHomeScreenViewController", "animationDuration"],
  ["SBIconController", "defaultAnimationDuration"],
  ["SBUIController", "defaultAnimationDuration"],
  ["SBLockScreenViewController", "animationDuration"],
];
for (const [c, s] of methods) {
  hook(c, s, (self, orig) => {
    const d = Number(orig());
    return isFinite(d) ? d / speed() : d;
  });
}
function apply() {
  const s = speed();
  for (const w of views("UIWindow")) {
    try { w.layer().setSpeed_(s); } catch (e) {}
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(3, () => { if (on) apply(); });
