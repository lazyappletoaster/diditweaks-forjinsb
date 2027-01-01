let on = true;
const methods = [
  ["SBWallpaperController", "setZoomFactor:"],
  ["SBWallpaperController", "_setZoomFactor:"],
  ["SBWallpaperViewController", "setZoomFactor:"],
  ["SBWallpaperEffectView", "setZoomFactor:"],
  ["SBWallpaperController", "setParallaxFactor:"],
  ["SBWallpaperController", "_setParallaxFactor:"],
  ["SBHomeScreenViewController", "setWallpaperScale:"],
  ["SBIconController", "setWallpaperScale:"],
];
for (const [c, s] of methods) {
  hook(c, s, (self, orig, value) => orig(on ? 0 : value));
}
onSwitch(s => { on = s; });
