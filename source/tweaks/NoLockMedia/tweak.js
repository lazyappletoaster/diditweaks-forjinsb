let on = true;
const classes = [
  "SBLockScreenNowPlayingView", "SBLockScreenMediaControlsView", "SBLockScreenMediaView",
  "SBLockScreenArtworkView", "MRUNowPlayingView", "SBMediaNowPlayingView",
];
function hideIn(root, depth) {
  if (depth > 3) return;
  for (const sub of root.subviews()) {
    const n = String(sub.class());
    if (/NowPlaying|MediaControls|MediaView|ArtworkView/i.test(n)) {
      try { sub.setHidden_(on); } catch (e) {}
      continue;
    }
    hideIn(sub, depth + 1);
  }
}
function apply() {
  for (const c of classes) {
    for (const v of views(c)) {
      try { v.setHidden_(on); } catch (e) {}
    }
  }
  for (const lock of views("SBLockScreenView")) hideIn(lock, 0);
}
apply();
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
