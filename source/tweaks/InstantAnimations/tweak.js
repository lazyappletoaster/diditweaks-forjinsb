let on = true;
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
  ["SBFolderController", "animationDuration"],
  ["SBFolderView", "animationDuration"],
  ["SBIconListView", "animationDuration"],
  ["SBAppSwitcherController", "animationDuration"],
  ["UIStatusBar", "animationDuration"],
];
for (const [c, s] of methods) {
  try { hook(c, s, (self, orig) => (on ? 0 : orig())); } catch (e) {}
}
onSwitch(s => { on = s; });
