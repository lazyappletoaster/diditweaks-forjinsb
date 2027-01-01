let on = true;
let last = 0;
function clear() {
  try { cls("NSURLCache").sharedURLCache().removeAllCachedResponses(); } catch (e) {}
  try { cls("NSURLCache").setSharedURLCache_(cls("NSURLCache").alloc().initWithMemoryCapacity_diskCapacity_diskPath_(0, 0, null)); } catch (e) {}
}
function minutes() {
  const v = Number(pref("minutes"));
  return Math.max(1, Math.min(30, isFinite(v) ? v : 5)) * 60000;
}
function tick() {
  if (!on) return;
  const now = Date.now();
  if (now - last >= minutes()) { last = now; clear(); }
}
last = Date.now();
onPrefs(() => { last = 0; tick(); });
onSwitch(s => { on = s; if (on) { last = 0; tick(); } });
every(15, tick);
