# MakeCode Arcade on Android

Build a standalone game on x86-64 Linux. The compiler uses the same pinned
[Crisp Arcade](https://github.com/CrispStrobe/crisp-arcade) package and SDK
as the [web exporter](ARCADE-WEB.md). The Android app uses native code
and runs offline. No WebView or editor is required.

## Try Star Ferry

Use Node 22.12 or newer, a JDK (17 or 21), zip and Android command-line
tools. Set `ANDROID_HOME` to your SDK. If you have set `ANDROID_NDK_HOME`,
point it at the specified version. Run from the repository root.

```sh
npm ci --ignore-scripts
# Skip this setup when the editor already has its integrated Arcade SDK.
node_modules/.bin/crisp-arcade setup
sdkmanager 'platforms;android-36' 'build-tools;35.0.0' 'ndk;26.3.11579264' platform-tools
mkdir -p out
node scripts/probes/arcade-android/build.mjs scripts/probes/arcade-web/demo/pxt.json out/Star-Ferry.apk org.crisp.arcade.starferry
adb install out/Star-Ferry.apk
```

Open Star Ferry and steer with the direction pad. Hold A to boost.
The game also accepts the D-pad, arrow keys and Z/X. Home pauses the
game. Restart replaces the game process and retains saved settings.

Supply a trusted project manifest, TypeScript file or MakeCode Python file
and a new output path. Use a unique application ID per game. Without one,
the build derives it from the project title. As with the web exporter,
extensions outside the bundled set need their verified local cache.

## Packaging and limits

The APK targets API 36 with a minimum of Android 10 (API 29). It includes
ARM64 and x86-64 libraries, a launcher Activity and a private isolated
service. The service runs the compiled game and supplies 160 × 120 pixels
and 44.1 kHz mono PCM. The Activity handles display, touch, AudioTrack and
app-private settings. The exporter checks the signature and 16 KB alignment.
Review game redistribution rights separately. Package notices are in
`assets/NOTICES.txt`.

Each build creates and discards a temporary development key. A second
build cannot update a previous installation signed with another key.
Uninstalling the old build deletes local saves. Use a test device or
disposable emulator. Release signing and store distribution are outside
this command.

The supplier's [Android workflow](https://github.com/CrispStrobe/crisp-arcade/actions/workflows/android.yml)
builds a storage fixture and Star Ferry, then exercises the installed
games on an API 35 x86-64 emulator. A successful build alone establishes
no device behavior. Physical ARM hardware, speakers and latency need
separate testing.
