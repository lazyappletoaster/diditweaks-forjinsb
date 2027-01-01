let on = true;
const methods = [
  ["UIStatusBar", "animationDuration"],
  ["UIStatusBarItemView", "animationDuration"],
  ["UIStatusBarForegroundView", "animationDuration"],
  ["SBStatusBarStateAggregator", "animationDuration"]
];
for (const [c, s] of methods) {
  try { hook(c, s, (self, orig) => (on ? 0 : orig())); } catch (e) {}
}
onSwitch(s => { on = s; });
