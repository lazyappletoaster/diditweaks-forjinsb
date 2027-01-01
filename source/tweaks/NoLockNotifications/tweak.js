let on = true;
const classes = [
  "NCNotificationListCell", "NCNotificationListView", "NCNotificationListSection",
  "NCNotificationShortLookView", "NCNotificationStructuredListView",
  "NCNotificationListCollectionView", "NCLockScreenNotificationView",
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
function hideIn(root, depth, hide) {
  if (depth > 3) return;
  for (const sub of root.subviews()) {
    const n = String(sub.class());
    if (/Notification|Bulletin/i.test(n)) {
      try {
        sub.setHidden_(hide);
        if (hide) hidden.add(sub);
        else hidden.delete(sub);
      } catch (e) {}
      continue;
    }
    hideIn(sub, depth + 1, hide);
  }
}
function apply() {
  const hide = on && locked();
  for (const c of classes) {
    for (const v of views(c)) {
      try {
        if (hide) {
          v.setHidden_(true);
          hidden.add(v);
        } else if (hidden.has(v)) {
          v.setHidden_(false);
          hidden.delete(v);
        }
      } catch (e) {}
    }
  }
  for (const lock of views("SBLockScreenView")) hideIn(lock, 0, hide);
}
apply();
onSwitch(s => { on = s; apply(); });
every(1, apply);
