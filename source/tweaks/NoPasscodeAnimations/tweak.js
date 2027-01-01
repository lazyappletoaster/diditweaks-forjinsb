let on = true;
const methods = [
  ["SBPasscodeController", "animationDuration"],
  ["SBLockScreenPasscodeViewController", "animationDuration"],
  ["SBUIPasscodeLockView", "animationDuration"],
  ["SBPasscodeNumberPadButton", "animationDuration"],
  ["SBPasscodeNumberPadButton", "highlightAnimationDuration"]
];
for (const [c, s] of methods) {
  try { hook(c, s, (self, orig) => (on ? 0 : orig())); } catch (e) {}
}
onSwitch(s => { on = s; });
