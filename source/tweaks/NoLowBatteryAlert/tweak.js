let on = true;
const turns = [];
const classes = ["SBLowBatteryAlertItem", "SBLowPowerAlertItem", "SBLowPowerWarningAlertItem", "SBLowBatteryWarningViewController"];
const methods = ["activate", "present", "presentAlert", "_presentAlert", "show"];
for (const c of classes) {
  for (const s of methods) {
    try { turns.push(always(c, s, 0)); } catch (e) {}
  }
}
function apply() {
  const active = on && !!pref("suppressLowPower");
  for (const turn of turns) {
    try { turn(active); } catch (e) {}
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
