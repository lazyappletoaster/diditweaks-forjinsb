let on = true;
let last = 0;
function clean() {
  try { cls("NSURLCache").sharedURLCache().removeAllCachedResponses(); } catch (e) {}
  try {
    cls("NSNotificationCenter").defaultCenter().postNotificationName_object_(
      "UIApplicationDidReceiveMemoryWarningNotification", null
    );
  } catch (e) {}
  try {
    const app = cls("UIApplication").sharedApplication();
    if (app && app.respondsToSelector_("_performMemoryWarning")) app.call("_performMemoryWarning");
  } catch (e) {}
}
function minutes() {
  const v = Number(pref("minutes"));
  return Math.max(1, Math.min(15, isFinite(v) ? v : 2)) * 60000;
}
function tick() {
  if (!on) return;
  const now = Date.now();
  if (now - last >= minutes()) {
    last = now;
    clean();
  }
}
last = Date.now();
onPrefs(() => { last = 0; tick(); });
onSwitch(s => { on = s; if (on) { last = 0; tick(); } });
every(10, tick);
