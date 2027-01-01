let on = true;
const hidden = new WeakSet();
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
function apply() {
  const hide = on && locked();
  for (const v of views("UIStatusBar")) {
    try {
      if (hide) {
        v.setAlpha_(0);
        hidden.add(v);
      } else if (hidden.has(v)) {
        v.setAlpha_(1);
        hidden.delete(v);
      }
    } catch (e) {}
  }
}
apply();
onSwitch(s => { on = s; apply(); });
every(1, apply);
