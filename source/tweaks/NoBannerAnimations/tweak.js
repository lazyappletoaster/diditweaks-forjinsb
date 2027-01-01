let on = true;
const methods = [
  ["NCNotificationBannerView", "animationDuration"],
  ["BNBannerView", "animationDuration"],
  ["SBNotificationBannerView", "animationDuration"],
  ["SBBannerController", "animationDuration"],
  ["NCNotificationBannerView", "bannerAnimationDuration"]
];
for (const [c, s] of methods) {
  try { hook(c, s, (self, orig) => (on ? 0 : orig())); } catch (e) {}
}
onSwitch(s => { on = s; });
