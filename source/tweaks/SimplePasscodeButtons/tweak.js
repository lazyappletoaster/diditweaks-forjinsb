let on = true;
const classes = ["SBPasscodeNumberPadButton", "SBUIPasscodeNumberPadButton", "SBNumberPadButton", "SBPasscodeKeypadButton"];
const LETTERS = /^[A-Za-z]{1,5}$/;
function hideIn(root, depth) {
  if (depth > 2) return;
  for (const sub of root.subviews()) {
    const n = String(sub.class());
    if (n.indexOf("UILabel") >= 0) {
      try {
        const t = String(sub.text() || "");
        if (LETTERS.test(t)) sub.setHidden_(on && pref("hideLetters"));
      } catch (e) {}
    }
    hideIn(sub, depth + 1);
  }
}
function apply() {
  for (const c of classes) {
    for (const button of views(c)) {
      hideIn(button, 0);
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
