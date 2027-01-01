let on = true;
const methods = [
  ["SBAppSwitcherViewController", "animationDuration"],
  ["SBAppSwitcherController", "animationDuration"],
  ["SBAppSwitcherPageView", "animationDuration"],
  ["SBAppSwitcherView", "animationDuration"]
];
for (const [c, s] of methods) {
  try { hook(c, s, (self, orig) => (on ? 0 : orig())); } catch (e) {}
}
onSwitch(s => { on = s; });
