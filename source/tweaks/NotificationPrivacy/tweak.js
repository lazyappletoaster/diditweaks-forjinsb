let on = true;
const roots = [
  "NCNotificationListCell", "NCNotificationShortLookView", "NCNotificationListView",
  "NCNotificationStructuredListView",
];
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
function hideLabels(root, depth, hide) {
  if (depth > 4) return;
  for (const sub of root.subviews()) {
    const n = String(sub.class());
    if (n.indexOf("Label") >= 0) {
      try {
        if (hide) {
          sub.setHidden_(true);
          hidden.add(sub);
        } else if (hidden.has(sub)) {
          sub.setHidden_(false);
          hidden.delete(sub);
        }
      } catch (e) {}
      continue;
    }
    hideLabels(sub, depth + 1, hide);
  }
}
function apply() {
  const hide = on && locked();
  for (const c of roots) {
    for (const v of views(c)) hideLabels(v, 0, hide);
  }
}
apply();
onSwitch(s => { on = s; apply(); });
every(1, apply);
