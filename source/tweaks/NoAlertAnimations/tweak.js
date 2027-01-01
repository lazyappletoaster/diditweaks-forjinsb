let on = true;
const methods = [
  ["UIAlertController", "animationDuration"],
  ["SBAlertItem", "animationDuration"],
  ["SBAlertItemsController", "animationDuration"],
  ["SBAlertController", "animationDuration"]
];
for (const [c, s] of methods) {
  try { hook(c, s, (self, orig) => (on ? 0 : orig())); } catch (e) {}
}
onSwitch(s => { on = s; });
