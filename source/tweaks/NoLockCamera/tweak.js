let on = true;
const cameraClasses = ["SBLockScreenCameraButton", "SBUILockScreenCameraButton", "SBLockScreenCameraView", "SBLockScreenCameraGrabberView", "SBLockScreenCameraControllerView"];
const flashlightClasses = ["SBLockScreenFlashlightButton", "SBUILockScreenFlashlightButton", "SBLockScreenFlashlightView", "SBLockScreenActionButton"];
function hideIn(root, depth) {
  if (depth > 3) return;
  for (const sub of root.subviews()) {
    const n = String(sub.class());
    if (/Camera/i.test(n) && pref("hideCamera")) {
      try { sub.setHidden_(on); } catch (e) {}
      continue;
    }
    if (/Flashlight|Torch/i.test(n) && pref("hideFlashlight")) {
      try { sub.setHidden_(on); } catch (e) {}
      continue;
    }
    hideIn(sub, depth + 1);
  }
}
function apply() {
  for (const c of cameraClasses) {
    for (const v of views(c)) {
      try { v.setHidden_(on && !!pref("hideCamera")); } catch (e) {}
    }
  }
  for (const c of flashlightClasses) {
    for (const v of views(c)) {
      try { v.setHidden_(on && !!pref("hideFlashlight")); } catch (e) {}
    }
  }
  for (const root of views("SBLockScreenView")) {
    hideIn(root, 0);
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
