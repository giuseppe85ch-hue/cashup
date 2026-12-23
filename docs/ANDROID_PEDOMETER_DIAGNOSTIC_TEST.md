# CASHUP Android pedometer diagnostic test

## Purpose
Validate whether the Android hardware pedometer exposed by Expo Sensors is available and whether it reports events during arm-only movement versus walking while CASHUP is foregrounded.

## Procedure on the target phone
1. Install only the APK produced by the dedicated diagnostic workflow; do not uninstall the existing production app.
2. Open CASHUP and allow the Android physical-activity permission if prompted.
3. Keep the phone in the same position and orientation for both tests.
4. Start **Test braccio · 20 s** and move only the arm/hand while seated or lying down. Record the displayed delta.
5. Wait 10 seconds without moving.
6. Start **Test camminata · 20 s** and walk naturally with the phone carried in the same way. Record the displayed delta.
7. Repeat each test once to check consistency.

## Interpretation
- No sensor / permission error: the hardware test cannot proceed; investigate device capability and Android permission settings.
- Arm test reports steps: the sensor output is not suitable as a sole reward signal on this device.
- Arm test is zero and walking test reports steps: encouraging diagnostic evidence only; it is not proof of accurate all-day tracking.
- Both tests are zero: check sensor availability, permission, and phone carrying position.

## Safety and limitations
This diagnostic panel is foreground-only and does not replace Health Connect. It does not update daily totals, cloud records, points, wallet balances, or rewards. Expo Pedometer updates are not delivered while the app is in the background. A production counter still needs a separately designed and validated background/history strategy, source reconciliation, and robust day-boundary/reboot handling. No step-based reward should be enabled based on this short test alone.
