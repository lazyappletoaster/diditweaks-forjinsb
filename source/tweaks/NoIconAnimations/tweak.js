let on = true;
const methods = [
  ["SBIconAnimationAnimator", "duration"],
  ["SBIconZoomAnimator", "duration"],
  ["SBIconFadeAnimator", "duration"],
  ["SBIconCrossfadeAnimator", "duration"],
  ["SBIconController", "defaultAnimationDuration"],
  ["SBHomeScreenViewController", "animationDuration"],
  ["SBIconListView", "animationDuration"]
];
for (const [c, s] of methods) {
  try { hook(c, s, (self, orig) => (on ? 0 : orig())); } catch (e) {}
}
onSwitch(s => { on = s; });
