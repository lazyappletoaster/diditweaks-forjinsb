let on = true;
const saved = new WeakMap();
const roots = [
  "SBUIPasscodeLockView", "SBUIPasscodeLockViewWithKeyboard",
  "SBUIPasscodeLockViewLongNumericKeypad", "SBUIPasscodeLockViewSimpleFixedDigitKeypad",
  "SBLockScreenPasscodeView",
];
function alpha() {
  if (!on || !pref("clearBackground")) return 1;
  const v = Number(pref("backgroundOpacity"));
  return Math.max(0, Math.min(100, isFinite(v) ? v : 0)) / 100;
}
function style(view, a, depth) {
  if (depth > 3) return;
  for (const sub of view.subviews()) {
    const n = String(sub.class());
    if (n.indexOf("Background") >= 0 || n.indexOf("Backdrop") >= 0 || n.indexOf("Blur") >= 0) {
      try { sub.setAlpha_(a); } catch (e) {}
    }
    style(sub, a, depth + 1);
  }
}
function apply() {
  const a = alpha();
  for (const c of roots) {
    for (const root of views(c)) {
      if (!saved.has(root)) {
        try { saved.set(root, root.backgroundColor()); } catch (e) {}
      }
      try {
        if (on && pref("clearBackground")) root.setBackgroundColor_(cls("UIColor").clearColor());
        else if (saved.has(root)) root.setBackgroundColor_(saved.get(root));
      } catch (e) {}
      style(root, a, 0);
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
