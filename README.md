# Didi Tweaks

200 SpringBoard tweaks recreated as JavaScript tweaks for [jinsb](https://github.com/34306/jinsb). Aiming for more than a thousand tweaks in the future until Dopamine 4.

Groups: 50 classic recreations + 20 fun, 40 Mandatory, 60 more Fun, and 30 Device Optimization tweaks.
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
| AppLibraryHide | Hides the App Library. |
| Badgeomizer | Changes the size of notification badges. |
| Boxy | Changes the space between home screen icons. |
| ClearFolder | Removes the folder background and blur. |
| ColorBadges | Colors notification badges with a color that matches the app. |
| FolderEnhancer | Sets your own rows and columns in folders. |
| HideBadges | Hides all notification badges. |
| HideHomeBar | Hides the home indicator bar. |
| HideSearchPill | Hides the search pill at the bottom of the home screen. |
| Iconoclasm | Sets your own rows and columns for the home screen icon grid. |
| Iconomatic | Adds a shadow around home screen icons. |
| IconRenamer | Gives app icons your own names. |
| Infinidock | Puts more icons in the dock and pages the dock when it is full. |
| NoDock | Hides the dock on the home screen. |
| NoIconLabels | Hides the names under the home screen icons. |
| NoIconParallax | Stops the parallax motion effect on home screen icons. |
| NoIconWiggle | Stops the icon edit (jiggle) mode. |
| NoSpotlight | Turns off Spotlight on the home screen. |
| ShrinkIcons | Makes home screen icons smaller. |
| SpringtomizeLite | A small home screen suite: hide icon labels and badges, hide the search pill, stop parallax, shrink and dim icons. |

### Status Bar

| Tweak | What it does |
| --- | --- |
| BatteryColor | Colors the battery icon by its level and when it charges. |
| BatteryPercent | Shows the battery percentage in the status bar. |
| CleanStatusBar | Hides chosen items in the status bar. |
| HideBattery | Hides the battery icon in the status bar. |
| HideCarrier | Hides the carrier name in the status bar. |
| HideTime | Hides the clock in the status bar. |
| StatusBarColor | Tints the status bar text and icons with one color. |
| StatusBarLock | Shows a lock symbol in the status bar when the device is locked. |
| StatusTimeFormat | Uses your own format for the status bar clock. |
| Zeppelin | Replaces the carrier name in the status bar with your own text. |

### Lock Screen

| Tweak | What it does |
| --- | --- |
| BlackLockWallpaper | Turns the lock screen wallpaper black, like an OLED lock screen. |
| ClearLockBlur | Removes or fades the blur behind the lock screen. |
| HideLockClock | Hides the clock on the lock screen. |
| HideLockDate | Hides the date on the lock screen. |
| NoLockCamera | Hides the camera and flashlight buttons on the lock screen. |
| SimplePasscodeButtons | Hides the letters under the numbers on the passcode keypad. |
| SleekCode | Clears the passcode background and blur. |

### App Switcher

| Tweak | What it does |
| --- | --- |
| ClearSwitcherBackground | Removes or fades the background behind the app switcher. |
| GridSwitcher | Shows app switcher cards in a grid. |
| NoSwitcherLabels | Hides app names under the cards in the app switcher. |

### Control Center

| Tweak | What it does |
| --- | --- |
| CClean | Clears or fades the Control Center background. |

### System

| Tweak | What it does |
| --- | --- |
| ColorBanners | Colors notification banners with a color that matches the app. |
| FastAnimations | Speeds up SpringBoard animations. |
| NoBlur | Removes blur effects from SpringBoard views. |
| NoLowBatteryAlert | Turns off low battery alerts. |
| NoPasscodeDots | Hides the passcode entry dots on the lock screen. |
| NoPowerDown | Hides the slide to power off control on the lock screen. |
| NoWallpaperZoom | Stops the wallpaper zoom and parallax when apps open. |
| ReduceMotion | Stops parallax and motion effects across SpringBoard. |
| TinyBar | Makes notification banners smaller. |

### Mandatory

| Tweak | What it does |
| --- | --- |
| AlkalineLite | Shows a battery bar and percent in the status bar. |
| BarrelLite | Adds a 3D cube or flip effect when you change home screen pages. |
| BoldTime | Makes the status bar clock bold. |
| CCCleanDots | Hides the page dots in the Control Center. |
| CCHideLabels | Hides the text labels in the Control Center. |
| ClearNCBackground | Removes or fades the Notification Center background. |
| ClockSeconds | Shows seconds in the status bar clock. |
| ColorLockClock | Colors the time and date on the lock screen. |
| ColorTime | Colors the status bar clock text. |
| Dim | Adds a dark layer over the screen to dim it more than normal. |
| DockShadow | Adds a soft shadow behind the dock. |
| FluxLite | Adds a warm orange tint to the screen. Good at night. |
| GrowIcons | Makes home screen icons a little bigger. |
| HideAirplaneIcon | Hides the airplane mode symbol in the status bar. |
| HideAlarmIcon | Hides the alarm clock symbol in the status bar. |
| HideBluetoothIcon | Hides the Bluetooth symbol in the status bar. |
| HideLocationIcon | Hides the location arrow in the status bar. |
| HideLockStatusBar | Hides the status bar only on the lock screen. |
| HideRotationLockIcon | Hides the orientation lock symbol in the status bar. |
| HideSignalBars | Hides the cell signal bars in the status bar. |
| HideVPNIcon | Hides the VPN symbol in the status bar. |
| HideWiFiIcon | Hides the Wi-Fi symbol in the status bar. |
| InsomniaLite | Keeps the screen awake. You can limit it to charging only. |
| LockBattery | Shows the battery percent on the lock screen. |
| NoBanners | Hides notification banners while they come in. |
| NoDockDots | Hides the page dots in the dock. |
| NoFolderDots | Hides the page dots in folders. |
| NoLockDots | Hides page dots on the lock screen. |
| NoLockMedia | Hides the media player on the lock screen. |
| NoLockNotifications | Hides notifications on the lock screen. They come back when you unlock. |
| NoSiriSuggestions | Hides Siri app suggestions on the lock screen and home screen. |
| NoStatusBar | Hides the whole status bar. |
| NoSwitcherDots | Hides the page dots in the app switcher. |
| NotificationPrivacy | Hides notification text on the lock screen for privacy. |
| NoTodayView | Hides the Today View and its widgets. |
| NoVolumeHUD | Hides the normal volume pop-up. You can use Sonus Lite for a small pill. |
| RotationInhibitor | Locks the screen to portrait orientation. |
| StatusBarDate | Shows the date with the clock in the status bar. |
| SwitcherCorners | Rounds the corners of app switcher cards. |
| SwitcherShadow | Adds a soft shadow behind app switcher cards. |

### Device Optimization

| Tweak | What it does |
| --- | --- |
| BlackWallpaper | Turns the wallpaper black to save battery on OLED screens. |
| CacheClear | Clears app and web caches on a timer. |
| ChargeLimit | Shows a reminder to unplug the charger at a set battery level. |
| FullChargeAlert | Shows a note when the battery is full so you can unplug it. |
| InstantAnimations | Makes most SpringBoard animations instant. |
| LowBrightness | Caps the screen brightness to save battery. |
| LowPowerAlways | Keeps Low Power Mode on. |
| LowPowerAuto | Turns on Low Power Mode when the battery gets low. |
| LowPowerOnLock | Turns on Low Power Mode while the screen is locked. |
| LowStorageAlert | Shows a note when free storage gets low. |
| MemoryClean | Sends a memory warning and clears URL caches every 2 minutes. |
| NightDim | Adds a dark layer at night to lower brightness and save battery. |
| NoAlertAnimations | Makes alert dialogs appear without animation. |
| NoBannerAnimations | Makes notification banners appear without animation. |
| NoChargingAnimation | Hides the charging bolt animation in the status bar battery. |
| NoCorners | Turns off layer corner rounding to cut drawing work. |
| NoFolderAnimations | Makes folder open and close animations instant. |
| NoHaptics | Turns off haptic feedback to save a little battery. |
| NoIconAnimations | Makes home screen icon animations instant. |
| NoLockAnimations | Makes lock screen animations instant. |
| NoParticles | Stops new particle effects to save graphics work. |
| NoPasscodeAnimations | Makes passcode screen animations instant. |
| NoScrollBounce | Stops scroll views from bouncing at the ends. |
| NoScrollIndicators | Hides scroll bars in scroll views. |
| NoShadows | Turns off layer shadows to cut drawing work. |
| NoStatusBarAnimations | Makes status bar changes instant. |
| NoSwitcherAnimations | Makes app switcher animations instant. |
| NoSwitcherSnapshots | Hides app preview pictures in the app switcher. |
| NoTextShadows | Removes text shadows from labels. |
| NoWidgets | Hides home screen and lock screen widgets to save memory and battery. |

### Fun

| Tweak | What it does |
| --- | --- |
| BalloonRise | Lets balloons float up the screen. |
| BannerBounce | Makes notification banners pop and bounce when they appear. |
| BatteryDance | Makes the status bar battery icon wiggle. |
| BatteryEmoji | Shows a face for your battery level in the status bar. |
| BirdFly | Lets birds fly across the sky of the screen. |
| BouncingBadge | Makes notification badges gently pulse. |
| BreathingClock | Makes the lock screen clock gently breathe in and out. |
| BubbleRise | Lets bubbles float up the screen. |
| ButterflyFly | Lets butterflies flutter across the screen. |
| CatWalk | Lets a cat walk along the top of the dock. |
| CCBounce | Makes Control Center bounce in when you open it. |
| CCTint | Tints the Control Center controls with a color you pick. |
| ChargingBolt | Shows a pulsing bolt in the status bar while the device charges. |
| ChargingSparkle | Shows little sparkles around the battery icon while charging. |
| ClockBounce | Makes the status bar clock bounce a little when the time changes. |
| ClockSparkle | Adds a twinkling sparkle on the status bar clock. |
| CloudDrift | Lets soft clouds drift slowly across the top of the screen. |
| ColorDock | Tints the dock glass with a color you pick. |
| ColorFolders | Tints folder backgrounds with a color you pick. |
| ConfettiTap | Shoots a small burst of confetti when you tap the screen. |
| CoverFlow | Tilts the app switcher cards like a cover flow. |
| CursorTrail | Leaves a small dot trail while you touch the screen. |
| DiscoLights | Adds soft colored lights that pulse at the edges of the screen. |
| DockBounce | Makes icons in the dock bounce when you tap them. |
| DockWave | Makes dock icons bob in a wave. |
| EmojiClock | Shows the status bar time with emoji clock faces. |
| EmojiRain | Lets emoji fall from the top of the screen. |
| Fireworks | Shows small fireworks in the sky of the screen. |
| FishSwim | Lets little fish swim across the screen. |
| FolderSparkle | Adds twinkling sparkles inside open folders. |
| GhostFloat | Lets a friendly ghost float across the screen. |
| GraviboardLite | Shake the device to drop the icons with gravity, then put them back. |
| HapticIcons | Gives a small haptic tap when you press an app icon. |
| HeartFloat | Lets hearts float up the screen. |
| HeartTap | Pops little hearts where you tap the screen. |
| IconBounce | Makes app icons bounce when you tap them. |
| IconJiggle | Makes an app icon jiggle when you tap it. |
| IconTwinkle | Makes app icons shine softly with a slow twinkle. |
| IconWave | Makes home screen icons move in a gentle wave. |
| JellyDock | Makes the dock gently squish like jelly. |
| LeafFall | Lets autumn leaves fall over the screen. |
| LockConfetti | Shoots confetti when you unlock the screen. |
| LockEmoji | Shows a bouncing emoji on the lock screen. |
| LockGlyphLite | Shows a glowing ring at the bottom of the lock screen. |
| LockNote | Shows your own line of text on the lock screen. |
| MatrixRain | Lets green code characters rain down the screen. |
| NeonDock | Adds a glowing neon border around the dock. |
| NeonEdge | Adds a pulsing neon glow around the screen edges. |
| NyanCat | Moves a small Nyan Cat (or your own text) across the top of the screen. |
| PasscodeBounce | Makes passcode keypad buttons bounce when you press them. |
| PasscodeEmoji | Shows a bouncing emoji at the top of the passcode screen. |
| PetalFall | Lets soft pink petals fall over the screen. |
| RainbowBorder | Adds a glowing rainbow border around the screen. |
| RainbowDock | Paints the dock with slowly changing rainbow colors. |
| RainbowFolders | Paints folder backgrounds with slowly changing rainbow colors. |
| RainbowStatus | Adds a thin rainbow bar at the bottom of the status bar. |
| RocketFly | Lets a rocket fly up across the screen. |
| ScreenFlash | Flashes the screen softly when you tap an app icon. |
| ScreenGlow | Adds a soft glow that slowly fades in and out over the screen. |
| ShakeBounce | Shake the device to make all app icons bounce. |
| ShakeConfetti | Shake the device to shoot confetti on the screen. |
| ShakeRainbow | Shake the device to flash the screen with rainbow colors. |
| ShootingStars | Shows shooting stars across the screen now and then. |
| SnowFall | Lets snow fall over the home screen. |
| SonusLite | Replaces the volume HUD with a small compact pill. |
| SpinIcons | Shake the device to spin all home screen icons. |
| SpinnerStatus | Spins a small star next to the status bar clock. |
| StarOrbit | Lets stars orbit on the lock screen. |
| StarTwinkle | Puts twinkling stars over the screen. |
| Tamagotchi | Adds a small pet emoji that hops on the home screen. |
| TapSpin | Spin an app icon when you tap it. |
| TouchBubble | Shows a soft bubble that floats up where you tap. |
| TouchEmoji | Pops a random emoji where you tap the screen. |
| TouchRipple | Shows a ring that grows where you tap the screen. |
| TouchSparkle | Shows sparkles where you tap the screen. |
| TouchVisualizer | Shows a circle where you touch the screen. |
| UFOFly | Lets a UFO fly across the screen. |
| WiFiPulse | Makes the Wi-Fi icon pulse in the status bar. |
| WobbleIcons | Makes home screen icons wobble gently all the time. |
| ZzzSleep | Floats little Zzz on the lock screen. Cute while charging or resting. |

## Notes

These are recreations written for the jinsb JavaScript runtime. iOS class names can change between iOS
versions. If a class or method is not there, the script logs a line in jinsb's log and keeps going where it can.

Moving tweaks (SnowFall, NyanCat, pulses and bounces) use Core Animation, so they run at screen refresh rate
and keep moving after jinsb is closed. Other tweaks keep running after jinsb is closed when jinsb 2.4.0 or
later is used and "Stay without jinsb" is on. Check the log for `[STAY] ... did not start there` lines.
