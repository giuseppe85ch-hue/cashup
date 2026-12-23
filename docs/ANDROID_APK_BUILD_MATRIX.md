# CASHUP Android APK architecture builds

The workflow `.github/workflows/android-apk-matrix.yml` builds release APKs independently for the Android CPU ABIs supported by the current React Native/Expo toolchain:

- `arm64-v8a` — modern 64-bit ARM phones and tablets.
- `armeabi-v7a` — compatible 32-bit ARM devices, where the installed native dependencies still support it.
- `x86_64` — 64-bit x86 Android environments and emulators.

Each successful matrix job uploads a separate APK artifact and SHA-256 checksum. Start or inspect builds in GitHub Actions under **CASHUP Android APK architecture builds**. The workflow is triggered by relevant pushes to feature branches or manually.

Important release limits:
- An APK is only available after its corresponding CI job succeeds; adding this workflow does not itself produce APK binaries.
- ABI compatibility depends on every native dependency shipping that ABI. A failed ABI job must be treated as unsupported until the dependency/build issue is resolved.
- These builds are not device certification. Install, launch, permissions, health/step counter, battery/background behavior, upgrade and uninstall tests are still required on physical devices.
- Android APKs do not cover iOS, iPadOS, Huawei/HarmonyOS or desktop. iOS requires an Apple signing/provisioning setup and a separate IPA/App Store workflow. Huawei/HarmonyOS requires a separate compatibility and distribution assessment.
- No production deployment, store submission, paid build service or signing secret has been configured by this change.
