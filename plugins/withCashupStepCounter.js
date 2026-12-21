const { withAndroidManifest, withMainApplication, withDangerousMod } = require("@expo/config-plugins");
const fs = require("fs");
const path = require("path");

function withCashupStepCounter(config) {
  const packageName = (config.android && config.android.package) || "com.cashup.mobile";
  const packagePath = packageName.replace(/\./g, "/");
  const packageClass = packageName + ".CashupStepCounterPackage";

  config = withAndroidManifest(config, (mod) => {
    const permissions = mod.modResults.manifest["uses-permission"] || [];
    const permissionNames = [
      "android.permission.ACTIVITY_RECOGNITION",
      "android.permission.FOREGROUND_SERVICE",
      "android.permission.FOREGROUND_SERVICE_HEALTH",
      "android.permission.POST_NOTIFICATIONS"
    ];
    for (const permissionName of permissionNames) {
      if (!permissions.some((item) => item.$ && item.$["android:name"] === permissionName)) {
        permissions.push({ $: { "android:name": permissionName } });
      }
    }
    mod.modResults.manifest["uses-permission"] = permissions;

    const application = mod.modResults.manifest.application && mod.modResults.manifest.application[0];
    if (!application) throw new Error("CASHUP Step Counter: Android application manifest entry not found.");
    application.service = application.service || [];
    const serviceName = packageName + ".CashupStepCounterService";
    if (!application.service.some((item) => item.$ && item.$["android:name"] === serviceName)) {
      application.service.push({
        $: {
          "android:name": serviceName,
          "android:exported": "false",
          "android:foregroundServiceType": "health"
        }
      });
    }
    return mod;
  });

  config = withMainApplication(config, (mod) => {
    let source = mod.modResults.contents;
    const importLine = "import " + packageClass;
    if (!source.includes(importLine)) {
      source = source.replace(/^(package\s+[\w.]+\s*\n)/m, "$1\n" + importLine + "\n");
    }
    if (!source.includes("add(CashupStepCounterPackage())")) {
      const pattern = /(PackageList\(this\)\.packages\.apply\s*\{)/;
      if (!pattern.test(source)) {
        throw new Error("CASHUP Step Counter: unable to locate PackageList(this).packages.apply in MainApplication.");
      }
      source = source.replace(pattern, "$1\n              add(CashupStepCounterPackage())");
    }
    mod.modResults.contents = source;
    return mod;
  });

  config = withDangerousMod(config, [
    "android",
    async (mod) => {
      const root = mod.modRequest.platformProjectRoot;
      const sourceDir = path.join(mod.modRequest.projectRoot, "plugins", "native");
      const destination = path.join(root, "app", "src", "main", "java", packagePath);
      fs.mkdirSync(destination, { recursive: true });
      fs.copyFileSync(path.join(sourceDir, "CashupStepCounterModule.kt"), path.join(destination, "CashupStepCounterModule.kt"));
      fs.copyFileSync(path.join(sourceDir, "CashupStepCounterPackage.kt"), path.join(destination, "CashupStepCounterPackage.kt"));
      fs.copyFileSync(path.join(sourceDir, "CashupStepCounterService.kt"), path.join(destination, "CashupStepCounterService.kt"));
      return mod;
    }
  ]);

  return config;
}

module.exports = withCashupStepCounter;
