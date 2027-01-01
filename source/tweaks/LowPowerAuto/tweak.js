let on = true;
let weSet = false;

function battery() {
  try {
    const d = cls("UIDevice").currentDevice();
    if (!d) return { pct: -1, charging: false };
    d.setBatteryMonitoringEnabled_(true);
    const l = Number(d.batteryLevel());
    const pct = l >= 0 && l <= 1 ? Math.round(l * 100) : -1;
    const st = Number(d.batteryState());
    return { pct, charging: st === 2 || st === 3 };
  } catch (e) { return { pct: -1, charging: false }; }
}

function threshold() {
  const v = Number(pref("at"));
  return Math.max(5, Math.min(50, isFinite(v) ? v : 20));
}
function setLPM(state) {
  try { cls("NSProcessInfo").processInfo().setLowPowerModeEnabled_(state); } catch (e) {}
}
function apply() {
  if (!on) return;
  const b = battery();
  if (b.pct < 0) return;
  const t = threshold();
  if (b.pct <= t && !(pref("chargingSkip") && b.charging)) {
    if (!weSet) {
      setLPM(true);
      weSet = true;
    }
  } else if (b.pct > t + 5 && weSet) {
    setLPM(false);
    weSet = false;
  }
}
apply();
onPrefs(apply);
onSwitch(s => {
  on = s;
  if (!on && weSet) { setLPM(false); weSet = false; }
  if (on) apply();
});
every(10, apply);
