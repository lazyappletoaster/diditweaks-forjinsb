let on = true;
const classes = ["SBPasscodeDotsView", "SBUIPasscodeDotsView", "SBPasscodeEntryDotsView", "SBPasscodeTextField"];
const DOT = /^[•●◦·\u2022\s]+$/;
function hideIn(root, depth) {
  if (depth > 3) return;
  for (const sub of root.subviews()) {
    const n = String(sub.class());
    if (/Dot|Bullet/i.test(n)) {
      try { sub.setHidden_(on); } catch (e) {}
      continue;
    }
    if (n.indexOf("UILabel") >= 0) {
      try {
        const t = String(sub.text() || "");
        if (DOT.test(t) && t.replace(/\s/g, "").length > 0) sub.setHidden_(on);
      } catch (e) {}
    }
    hideIn(sub, depth + 1);
  }
}
function apply() {
  const hide = on && !!pref("hideDots");
  for (const c of classes) {
    for (const v of views(c)) {
      try { v.setHidden_(hide); } catch (e) {}
    }
  }
  for (const c of ["SBUIPasscodeLockView", "SBUIPasscodeLockViewWithKeyboard", "SBUIPasscodeLockViewLongNumericKeypad", "SBUIPasscodeLockViewSimpleFixedDigitKeypad", "SBLockScreenPasscodeView"]) {
    for (const root of views(c)) {
      hideIn(root, 0);
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
