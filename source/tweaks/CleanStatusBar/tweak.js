let on = true;
const groups = {
  hideTime: ["UIStatusBarTimeItemView", "SBStatusBarTimeItemView"],
  hideBattery: ["UIStatusBarBatteryView", "UIStatusBarBatteryItemView", "UIStatusBarBatteryPercentItemView"],
  hideCarrier: ["UIStatusBarCarrierView", "UIStatusBarNameItemView", "SBStatusBarCarrierItemView"],
  hideSignal: ["UIStatusBarSignalStrengthItemView"],
  hideWiFi: ["UIStatusBarWiFiItemView", "UIStatusBarActivityItemView", "UIStatusBarDataNetworkItemView"],
  hideData: ["UIStatusBarDataNetworkItemView"],
};
function want(key) {
  return on && !!pref(key);
}
function apply() {
  for (const key in groups) {
    for (const c of groups[key]) {
      for (const v of views(c)) {
        try { v.setHidden_(want(key)); } catch (e) {}
      }
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
