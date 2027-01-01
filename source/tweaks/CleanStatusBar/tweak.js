let on = true;
const groups = {
  hideTime: ["UIStatusBarTimeItemView", "SBStatusBarTimeItemView", "UIStatusBarTimeView"],
  hideBattery: ["UIStatusBarBatteryView", "UIStatusBarBatteryItemView", "UIStatusBarBatteryPercentItemView", "SBStatusBarBatteryView"],
  hideCarrier: ["UIStatusBarCarrierView", "UIStatusBarCarrierItemView", "UIStatusBarNameItemView", "SBStatusBarCarrierItemView"],
  hideSignal: ["UIStatusBarSignalStrengthItemView", "UIStatusBarSignalStrengthView", "SBStatusBarSignalStrengthItemView"],
  hideWiFi: ["UIStatusBarWiFiItemView", "UIStatusBarWiFiView", "UIStatusBarActivityItemView", "UIStatusBarDataNetworkItemView", "SBStatusBarWiFiItemView", "SBStatusBarWiFiView"],
  hideData: ["UIStatusBarDataNetworkItemView"],
  hideBluetooth: ["UIStatusBarBluetoothItemView", "UIStatusBarBluetoothView", "UIStatusBarBluetoothBatteryItemView", "SBStatusBarBluetoothItemView"],
  hideLocation: ["UIStatusBarLocationArrowView", "UIStatusBarLocationItemView", "UIStatusBarLocationView", "SBStatusBarLocationItemView"],
  hideAlarm: ["UIStatusBarAlarmItemView", "UIStatusBarAlarmView", "SBStatusBarAlarmItemView"],
  hideRotation: ["UIStatusBarOrientationLockItemView", "UIStatusBarRotationLockItemView", "UIStatusBarRotationLockView", "SBStatusBarRotationLockItemView"],
  hideAirplane: ["UIStatusBarAirplaneItemView", "UIStatusBarAirplaneModeItemView", "UIStatusBarAirplaneModeView", "SBStatusBarAirplaneItemView"],
  hideVPN: ["UIStatusBarVPNItemView", "UIStatusBarVPNView", "SBStatusBarVPNItemView"],
};

function want(key) {
  return on && !!pref(key);
}

for (const key in groups) {
  for (const c of groups[key]) {
    try {
      hook(c, "setAlpha:", (self, orig, alpha) => orig(want(key) ? 0 : alpha));
      hook(c, "setHidden:", (self, orig, hidden) => orig(want(key) ? 1 : hidden));
    } catch (e) {}
  }
}

function apply() {
  for (const key in groups) {
    const w = want(key);
    for (const c of groups[key]) {
      for (const v of views(c)) {
        try {
          v.setAlpha_(w ? 0 : 1);
          v.setHidden_(w);
        } catch (e) {}
      }
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
