const { withAndroidManifest, withMainApplication, withDangerousMod } = require("@expo/config-plugins");
const fs = require("fs");
const path = require("path");

function withCashupStepCounter(config) {
  const packageName = (config.android && config.android.package) || "com.cashup.mobile";
  const packagePath = packageName.replace(/\./g, "/");
  const packageClass = packageName + ".CashupStepCounterPackage";

  config = withAndroidManifest(config, (mod) => {
    const permissions = mod.modResults.manifest["uses-permission"] || [];
    const permissionName = "android.permission.ACTIVITY_RECOGNITION";
    if (!permissions.some((item) => item.$ && item.$["android:name"] === permissionName)) {
      permissions.push({ $: { "android:name": permissionName } });
    }
    mod.modResults.manifest["uses-permission"] = permissions;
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
      return mod;
    }
  ]);

  return config;
}

module.exports = withCashupStepCounter;
