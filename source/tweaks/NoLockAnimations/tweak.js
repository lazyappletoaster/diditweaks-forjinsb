let on = true;
const methods = [
  ["SBLockScreenViewController", "animationDuration"],
  ["SBLockScreenViewController", "unlockAnimationDuration"],
  ["SBLockScreenViewControllerBase", "animationDuration"],
  ["SBLockScreenManager", "lockAnimationDuration"],
  ["SBLockScreenManager", "unlockAnimationDuration"]
];
for (const [c, s] of methods) {
  try { hook(c, s, (self, orig) => (on ? 0 : orig())); } catch (e) {}
}
onSwitch(s => { on = s; });
