let on = true;
let weSet = false;

function locked() {
  for (const [c, s] of [
    ["SBLockScreenManager", "isLockScreenShowing"],
    ["SBLockScreenManager", "isLockScreenActive"],
    ["SBLockScreenManager", "isDeviceLocked"],
  ]) {
    try {
      const inst = cls(c).sharedInstance();
      if (inst && inst.respondsToSelector_(s)) {
        const v = inst.call(s);
        if (v === true || v === 1) return true;
        if (v === false || v === 0) return false;
      }
    } catch (e) {}
  }
  return false;
}

function setLPM(state) {
  try { cls("NSProcessInfo").processInfo().setLowPowerModeEnabled_(state); } catch (e) {}
}
function apply() {
  if (!on) return;
  if (locked()) {
    if (!weSet) { setLPM(true); weSet = true; }
  } else if (weSet) {
    setLPM(false);
    weSet = false;
  }
}
apply();
onSwitch(s => {
  on = s;
  if (!on && weSet) { setLPM(false); weSet = false; }
  if (on) apply();
});
every(1.5, apply);
