let on = true;
function charging() {
  try {
    const d = cls("UIDevice").currentDevice();
    if (!d) return false;
    d.setBatteryMonitoringEnabled_(true);
    const s = Number(d.batteryState());
    return s === 2 || s === 3;
  } catch (e) { return false; }
}
function want() { return on && (!pref("chargingOnly") || charging()); }
hook("UIApplication", "setIdleTimerDisabled:", (self, orig, value) => orig(want() ? true : value));
function apply() {
  if (!want()) return;
  try { cls("UIApplication").sharedApplication().setIdleTimerDisabled_(true); } catch (e) {}
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; if (on) apply(); });
every(5, () => { if (want()) apply(); });
