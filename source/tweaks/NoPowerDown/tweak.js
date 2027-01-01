let on = true;
const classes = ["SBLockScreenPowerDownView", "SBUIPowerDownView", "SBLockScreenSlideUpToPowerOffView", "SBPowerDownView"];
function apply() {
  for (const c of classes) {
    for (const v of views(c)) {
      try { v.setHidden_(on); } catch (e) {}
    }
  }
  for (const lock of views("SBLockScreenView")) {
    for (const sub of lock.subviews()) {
      if (/PowerDown/i.test(String(sub.class()))) {
        try { sub.setHidden_(on); } catch (e) {}
      }
    }
  }
}
apply();
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
