# Didi Tweaks

70 famous SpringBoard tweaks recreated as JavaScript tweaks for [jinsb](https://github.com/34306/jinsb). Aiming for more than a thousand tweaks in the future until Dopamine 4.
They use the jinsb source format (`source.json`, `tweaks/<Name>/package.json`, `tweaks/<Name>/tweak.js`).

No tweak here repeats a tweak that jinsb already has. The built-in native tweaks (NetHUD, 2nd, MilkyWay,
Atria, Dock5, DuoMirror, Cylinder, Themes, Fonts, KeyboardStyle, ClipLog, RealActionButton), the built-in
source tweaks (ClearDock, LabelFade, NoPageDots) and the app tweaks are not included.

Note: Closing the jinsb app stops tweaks that run inside jinsb. With jinsb 2.4.0 or later and "Stay without jinsb" on, source tweaks stay in SpringBoard and keep running.

## Add the source to jinsb

The built source is at the repo root (`repo.json`, `packages/`, `icons/`). Put it on HTTPS
(GitHub Pages works with the included workflow), then add the address in jinsb's Sources tab. For example,
after Pages is on:

    https://<user>.github.io/<repo>/

Or build it again:

    python3 tools/build_source.py            # writes repo.json at the repo root
    python3 tools/build_source.py -o public  # writes it in another folder

## Tweaks

### Home Screen

| Tweak | What it does |
| --- | --- |
| NoIconLabels | Hides the names under the home screen icons |
| NoDock | Hides the dock |
| Infinidock | More icons in the dock, with paging |
| Boxy | Changes icon spacing |
| Iconoclasm | Custom rows and columns for the icon grid |
| Springtomize Lite | A small set of home screen changes in one tweak |
| HideSearchPill | Hides the home screen search pill |
| NoSpotlight | Turns off Spotlight |
| HideHomeBar | Hides the home indicator |
| IconRenamer | Gives app icons your own names |
| Iconomatic | Adds a shadow to app icons |
| ColorBadges | Colors badges with the app color |
| HideBadges | Hides notification badges |
| Badgeomizer | Changes the badge size |
| ShrinkIcons | Makes app icons smaller |
| NoIconParallax | Stops the icon parallax effect |
| FolderEnhancer | More rows and columns in folders |
| ClearFolder | Removes the folder background |
| AppLibraryHide | Hides the App Library |
| NoIconWiggle | Stops the icon edit (jiggle) mode |

### Status Bar

| Tweak | What it does |
| --- | --- |
| Zeppelin | Custom carrier text |
| StatusTimeFormat | Custom status bar clock format |
| HideTime | Hides the status bar clock |
| BatteryPercent | Shows the battery percentage |
| HideBattery | Hides the battery icon |
| StatusBarColor | Tints the status bar text and icons |
| CleanStatusBar | Hides chosen status bar items |
| BatteryColor | Colors the battery by level and charging |
| StatusBarLock | Shows a lock symbol when locked |
| HideCarrier | Hides the carrier name |

### Lock Screen

| Tweak | What it does |
| --- | --- |
| ClearLockBlur | Removes the lock screen wallpaper blur |
| HideLockClock | Hides the lock screen clock |
| HideLockDate | Hides the lock screen date |
| SleekCode | Clears the passcode background |
| SimplePasscodeButtons | Hides the letters under the passcode numbers |
| NoLockCamera | Hides the lock screen camera and flashlight controls |
| BlackLockWallpaper | Turns the lock screen wallpaper black |

### App Switcher

| Tweak | What it does |
| --- | --- |
| GridSwitcher | Shows app switcher cards in a grid |
| NoSwitcherLabels | Hides app names in the app switcher |
| ClearSwitcherBackground | Removes the app switcher background |

### Control Center

| Tweak | What it does |
| --- | --- |
| CClean | Clears the Control Center background |

### System

| Tweak | What it does |
| --- | --- |
| FastAnimations | Speeds up SpringBoard animations |
| NoWallpaperZoom | Stops wallpaper zoom and parallax |
| ColorBanners | Colors notification banners by app |
| NoBlur | Removes blur effects |
| NoPowerDown | Hides the slide to power off control |
| NoLowBatteryAlert | Turns off low battery alerts |
| NoPasscodeDots | Hides the passcode dots |
| TinyBar | Makes notification banners smaller |
| ReduceMotion | Stops parallax and motion effects |

### Fun

| Tweak | What it does |
| --- | --- |
| TouchVisualizer | Shows a circle where you touch the screen |
| SnowFall | Lets snow fall over the home screen |
| GraviboardLite | Shake the device to drop icons with gravity, then put them back |
| IconBounce | Makes app icons bounce when tapped |
| HapticIcons | Gives a small haptic tap when an icon is pressed |
| NyanCat | Moves a small Nyan Cat or your own text across the top |
| LockGlyphLite | Shows a glowing ring at the bottom of the lock screen |
| ColorDock | Tints the dock glass |
| PasscodeBounce | Makes passcode keys bounce when pressed |
| BannerBounce | Makes notification banners pop and bounce |
| CoverFlow | Tilts app switcher cards like a cover flow |
| SonusLite | Replaces the volume HUD with a small pill |
| ColorFolders | Tints folder backgrounds |
| ChargingBolt | Shows a pulsing bolt while charging |
| EmojiClock | Shows the status bar time with emoji clock faces |
| SpinIcons | Shake the device to spin the icons |
| BatteryEmoji | Shows a face for the battery level |
| LockNote | Shows your own text on the lock screen |
| CCTint | Tints the Control Center controls |
| DockBounce | Makes dock icons bounce when tapped |

## Notes

These are recreations written for the jinsb JavaScript runtime. iOS class names can change between iOS
versions. If a class or method is not there, the script logs a line in jinsb's log and keeps going where it can.

Moving tweaks (SnowFall, NyanCat, pulses and bounces) use Core Animation, so they run at screen refresh rate
and keep moving after jinsb is closed. Other tweaks keep running after jinsb is closed when jinsb 2.4.0 or
later is used and "Stay without jinsb" is on. Check the log for `[STAY] ... did not start there` lines.
