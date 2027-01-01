let on = true;
const methods = [
  ["SBFolderController", "animationDuration"],
  ["SBFolderView", "animationDuration"],
  ["SBFolderControllerAnimationCoordinator", "animationDuration"],
  ["SBFolderController", "openAnimationDuration"]
];
for (const [c, s] of methods) {
  try { hook(c, s, (self, orig) => (on ? 0 : orig())); } catch (e) {}
}
onSwitch(s => { on = s; });
