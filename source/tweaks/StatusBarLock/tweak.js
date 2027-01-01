let on = true;
const TAG = 3432402;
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
  const bars = views("UIStatusBar");
  if (!bars.length) return;
  const show = on && (!pref("onlyWhenLocked") || locked());
  const symbol = String(pref("symbol") || "🔒");
  const sizeRaw = Number(pref("size"));
  const size = Math.max(8, Math.min(20, isFinite(sizeRaw) ? sizeRaw : 12));
  for (const bar of bars) {
    let label = null;
    try { label = bar.viewWithTag_(TAG); } catch (e) {}
    if (!label) {
      try {
        label = cls("UILabel").alloc().init();
        label.setTag_(TAG);
        label.setBackgroundColor_(cls("UIColor").clearColor());
        label.setTextAlignment_(1);
        const f = bar.bounds();
        label.setFrame_([f[2] - 132, (f[3] - 20) / 2, 22, 20]);
        bar.addSubview_(label);
      } catch (e) { label = null; }
    }
    if (label) {
      try {
        label.setFont_(cls("UIFont").systemFontOfSize_(size));
        label.setText_(symbol);
        label.setHidden_(!show);
      } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
