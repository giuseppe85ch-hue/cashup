import React, { useCallback, useRef, useState } from "react";
import { ActivityIndicator, NativeModules, PermissionsAndroid, Platform, Pressable, StatusBar, StyleSheet, Text, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { WebView } from "react-native-webview";
import * as HealthKit from "@appeeky/expo-healthkit";
const { isTrustedHttpsUrl } = require("./security/trusted-origin.cjs");

const CASHUP_URL = process.env.EXPO_PUBLIC_CASHUP_URL || "https://cashup-859.pages.dev/";
const TRUSTED_ORIGIN = CASHUP_URL.match(/^https:\/\/[^/]+/)?.[0] || "https://cashup-859.pages.dev";
const REMINDER_IDS_KEY = "cashup.daily.reminder.ids.v1";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false
  })
});
const HEALTH_BRIDGE = `
(function () {
  if (window.__CASHUP_HEALTH_BRIDGE__) return true;
  window.__CASHUP_HEALTH_BRIDGE__ = true;
  var pending = Object.create(null);
  var sequence = 0;
  window.CASHUP_NATIVE_HEALTH = {
    request: function (type) {
      return new Promise(function (resolve, reject) {
        var requestId = "cashup-steps-" + (++sequence) + "-" + Date.now();
        var timeout = setTimeout(function () {
          delete pending[requestId];
          reject(new Error("La lettura dei passi è scaduta. Riprova."));
        }, 25000);
        pending[requestId] = { resolve: resolve, reject: reject, timeout: timeout };
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: type,
          requestId: requestId
        }));
      });
    },
    getTodaySteps: function () {
      return this.request("CASHUP_GET_TODAY_STEPS").then(function (result) {
        return Number(result.steps) || 0;
      });
    },
    getTodayStepSources: function () {
      return this.request("CASHUP_GET_STEP_SOURCES").then(function (result) {
        return {
          sources: Array.isArray(result.sources) ? result.sources : [],
          diagnostics: result.diagnostics && typeof result.diagnostics === "object" ? result.diagnostics : null
        };
      });
    },
    stopTracking: function () {
      return this.request("CASHUP_STOP_NATIVE_STEPS");
    }
  };
  window.addEventListener("cashup:native-steps-result", function (event) {
    var result = event.detail || {};
    var item = pending[result.requestId];
    if (!item) return;
    clearTimeout(item.timeout);
    delete pending[result.requestId];
    if (result.error) item.reject(new Error(result.error));
    else item.resolve(result);
  });
  return true;
})();
true;
`;


const NOTIFICATIONS_BRIDGE = `
(function () {
  if (window.__CASHUP_NOTIFICATIONS_BRIDGE__) return true;
  window.__CASHUP_NOTIFICATIONS_BRIDGE__ = true;
  var pending = Object.create(null);
  var sequence = 0;
  function request(type, extra) {
    return new Promise(function(resolve, reject) {
      var requestId = "cashup-notify-" + (++sequence) + "-" + Date.now();
      var timeout = setTimeout(function(){ delete pending[requestId]; reject(new Error("La richiesta notifiche è scaduta.")); }, 20000);
      pending[requestId] = {resolve:resolve,reject:reject,timeout:timeout};
      window.ReactNativeWebView.postMessage(JSON.stringify(Object.assign({type:type,requestId:requestId},extra||{})));
    });
  }
  window.CASHUP_NATIVE_NOTIFICATIONS = {
    scheduleDailyReminders: function(times) { return request("CASHUP_SCHEDULE_REMINDERS",{times:times}); },
    cancelDailyReminders: function() { return request("CASHUP_CANCEL_REMINDERS",{}); }
  };
  window.addEventListener("cashup:native-notification-result",function(event){
    var result=event.detail||{}, item=pending[result.requestId];
    if(!item)return;
    clearTimeout(item.timeout); delete pending[result.requestId];
    if(result.error)item.reject(new Error(result.error)); else item.resolve(result);
  });
  return true;
})();
true;
`;

export default function App() {
  const webView = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const sendNotificationResult = useCallback((requestId, result) => {
    const payload = JSON.stringify({ requestId, ...result }).replace(/</g, "\\u003c");
    webView.current?.injectJavaScript(
      "window.dispatchEvent(new CustomEvent('cashup:native-notification-result',{detail:" + payload + "})); true;"
    );
  }, []);

  const scheduleDailyReminders = useCallback(async (requestId, times) => {
    try {
      if (!Array.isArray(times) || times.length < 1 || times.length > 3) {
        throw new Error("Scegli da 1 a 3 promemoria al giorno.");
      }
      const normalized = [...new Set(times)].filter((value) => /^([01]\d|2[0-3]):[0-5]\d$/.test(value));
      if (normalized.length !== times.length) throw new Error("Orario dei promemoria non valido.");
      if (Platform.OS === "android") {
        await Notifications.setNotificationChannelAsync("daily-reminders", {
          name: "Promemoria CASHUP",
          importance: Notifications.AndroidImportance.DEFAULT,
          vibrationPattern: [0, 180],
          lightColor: "#42e890"
        });
      }
      const permission = await Notifications.requestPermissionsAsync();
      if (!permission.granted) throw new Error("Permesso notifiche non concesso. Puoi abilitarlo dalle impostazioni del telefono.");
      const previous = JSON.parse((await AsyncStorage.getItem(REMINDER_IDS_KEY)) || "[]");
      await Promise.all(previous.map((id) => Notifications.cancelScheduledNotificationAsync(id).catch(() => {})));
      const ids = [];
      for (const value of normalized) {
        const [hour, minute] = value.split(":").map(Number);
        const id = await Notifications.scheduleNotificationAsync({
          content: {
            title: "CASHUP ti aspetta ✨",
            body: "Ci sono attività e missioni da scoprire oggi. Apri CASHUP quando ti fa comodo.",
            sound: false,
            data: { screen: "home", kind: "daily_reminder" }
          },
          trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour, minute, channelId: "daily-reminders" }
        });
        ids.push(id);
      }
      await AsyncStorage.setItem(REMINDER_IDS_KEY, JSON.stringify(ids));
      sendNotificationResult(requestId, { ok: true, count: ids.length });
    } catch (err) {
      sendNotificationResult(requestId, { error: err?.message || "Impossibile programmare i promemoria." });
    }
  }, [sendNotificationResult]);

  const cancelDailyReminders = useCallback(async (requestId) => {
    try {
      const previous = JSON.parse((await AsyncStorage.getItem(REMINDER_IDS_KEY)) || "[]");
      await Promise.all(previous.map((id) => Notifications.cancelScheduledNotificationAsync(id).catch(() => {})));
      await AsyncStorage.removeItem(REMINDER_IDS_KEY);
      sendNotificationResult(requestId, { ok: true });
    } catch (err) {
      sendNotificationResult(requestId, { error: err?.message || "Impossibile disattivare i promemoria." });
    }
  }, [sendNotificationResult]);

  const sendResult = useCallback((requestId, result) => {
    const payload = JSON.stringify({ requestId, ...result });
    const safePayload = payload.replace(/</g, "\\u003c");
    webView.current?.injectJavaScript(
      "window.dispatchEvent(new CustomEvent('cashup:native-steps-result',{detail:" +
      safePayload + "})); true;"
    );
  }, []);

  const readTodaySteps = useCallback(async (requestId) => {
    try {
      if (Platform.OS === "android") {
        if (Number(Platform.Version) >= 29) {
          const permission = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACTIVITY_RECOGNITION,
            {
              title: "Permesso contapassi CASHUP",
              message: "CASHUP usa il sensore dei passi del telefono per leggere il conteggio giornaliero.",
              buttonPositive: "Consenti",
              buttonNegative: "Non consentire"
            }
          );
          if (permission !== PermissionsAndroid.RESULTS.GRANTED) {
            throw new Error("Per usare il contapassi hardware devi consentire il riconoscimento dell'attività fisica.");
          }
        }
        if (Number(Platform.Version) >= 33) {
          const notificationPermission = await PermissionsAndroid.request(
            "android.permission.POST_NOTIFICATIONS",
            {
              title: "Notifica contapassi CASHUP",
              message: "Per continuare a contare i passi in background, Android deve mostrare una notifica persistente. Puoi fermare il conteggio dalla notifica o da CASHUP.",
              buttonPositive: "Consenti",
              buttonNegative: "Non consentire"
            }
          );
          if (notificationPermission !== PermissionsAndroid.RESULTS.GRANTED) {
            throw new Error("Per il conteggio in background devi consentire la notifica persistente di CASHUP.");
          }
        }
        const counter = NativeModules.CashupStepCounter;
        if (!counter || typeof counter.getTodaySteps !== "function") {
          throw new Error("Il modulo del contapassi hardware non è presente in questa versione dell'app. Aggiorna CASHUP.");
        }
        const hardwareResult = await counter.getTodaySteps();
        sendResult(requestId, {
          steps: Math.max(0, Math.floor(Number(hardwareResult?.steps) || 0)),
          source: hardwareResult?.source || "android.TYPE_STEP_COUNTER",
          sensorName: hardwareResult?.sensorName || "TYPE_STEP_COUNTER"
        });
        return;
      }

      if (!HealthKit.isAvailable()) {
        throw new Error(
          Platform.OS === "android"
            ? "Google Health Connect non è disponibile su questo dispositivo. Aggiornalo o installalo dalle impostazioni Android."
            : "Apple Salute non è disponibile su questo dispositivo."
        );
      }

      await HealthKit.requestAuthorization({
        toRead: [HealthKit.QuantityType.stepCount],
        toShare: []
      });

      const now = new Date();
      const start = new Date(now);
      start.setHours(0, 0, 0, 0);

      const result = await HealthKit.queryStatistics({
        type: HealthKit.QuantityType.stepCount,
        unit: HealthKit.Unit.count,
        from: start,
        to: now,
        options: HealthKit.StatisticsOption.cumulativeSum
      });

      sendResult(requestId, { steps: Math.max(0, Math.floor(result?.sum || 0)) });
    } catch (err) {
      sendResult(requestId, { error: err?.message || "Impossibile leggere i passi dal servizio Salute." });
    }
  }, [sendResult]);

  const stopStepTracking = useCallback(async (requestId) => {
    try {
      if (Platform.OS !== "android") {
        throw new Error("Su iPhone CASHUP usa Apple Salute e non avvia un servizio contapassi persistente.");
      }
      const counter = NativeModules.CashupStepCounter;
      if (!counter || typeof counter.stopTracking !== "function") {
        throw new Error("Il controllo del contapassi non è disponibile in questa versione.");
      }
      await counter.stopTracking();
      sendResult(requestId, { stopped: true });
    } catch (err) {
      sendResult(requestId, { error: err?.message || "Impossibile fermare il contapassi in background." });
    }
  }, [sendResult]);

  const readTodayStepSources = useCallback(async (requestId) => {
    try {
      if (Platform.OS === "android") {
        const counter = NativeModules.CashupStepCounter;
        if (!counter || typeof counter.getTodaySteps !== "function") {
          throw new Error("Il modulo del contapassi hardware non è disponibile in questa versione.");
        }
        const result = await counter.getTodaySteps();
        const steps = Math.max(0, Math.floor(Number(result?.steps) || 0));
        sendResult(requestId, {
          sources: [{
            sourceId: result?.source || "android.TYPE_STEP_COUNTER",
            sourceName: result?.sensorName || "Sensore passi Android",
            vendor: result?.sensorVendor || "Android",
            samples: 0,
            steps
          }],
          diagnostics: {
            trackingActive: Boolean(result?.trackingActive),
            stepDetectorAvailable: Boolean(result?.stepDetectorAvailable),
            accelerometerAvailable: Boolean(result?.accelerometerAvailable),
            detectorEventsToday: Number(result?.detectorEventsToday) || 0,
            accelerometerSamplesToday: Number(result?.accelerometerSamplesToday) || 0,
            lastRawCounterDelta: Number(result?.lastRawCounterDelta) || 0,
            lastCounterIntervalSeconds: Number(result?.lastCounterIntervalSeconds) || 0,
            maxLinearAcceleration: Number(result?.maxLinearAcceleration) || 0
          },
          sampleCount: 0
        });
        return;
      }

      if (!HealthKit.isAvailable()) throw new Error("Apple Salute non è disponibile.");
      await HealthKit.requestAuthorization({
        toRead: [HealthKit.QuantityType.stepCount],
        toShare: []
      });
      const now = new Date();
      const start = new Date(now);
      start.setHours(0, 0, 0, 0);
      const samples = await HealthKit.queryQuantitySamples({
        type: HealthKit.QuantityType.stepCount,
        unit: HealthKit.Unit.count,
        from: start,
        to: now,
        ascending: true
      });
      const grouped = new Map();
      for (const sample of samples || []) {
        const sourceId = sample.sourceId || "origine-sconosciuta";
        const sourceName = sample.sourceName || sourceId;
        const current = grouped.get(sourceId) || { sourceId, sourceName, samples: 0, steps: 0 };
        current.samples += 1;
        current.steps += Math.max(0, Number(sample.value) || 0);
        grouped.set(sourceId, current);
      }
      const sources = [...grouped.values()].sort((a, b) => b.steps - a.steps);
      sendResult(requestId, { sources, sampleCount: (samples || []).length });
    } catch (err) {
      sendResult(requestId, { error: err?.message || "Impossibile analizzare le origini dei passi." });
    }
  }, [sendResult]);

  const onMessage = useCallback((event) => {
    if (!isTrustedHttpsUrl(event.nativeEvent?.url, TRUSTED_ORIGIN)) return;
    try {
      const message = JSON.parse(event.nativeEvent.data || "{}");
      if (message.type === "CASHUP_SCHEDULE_REMINDERS" && typeof message.requestId === "string") {
        scheduleDailyReminders(message.requestId, message.times);
      } else if (message.type === "CASHUP_CANCEL_REMINDERS" && typeof message.requestId === "string") {
        cancelDailyReminders(message.requestId);
      } else if (message.type === "CASHUP_GET_TODAY_STEPS" && typeof message.requestId === "string") {
        readTodaySteps(message.requestId);
      } else if (message.type === "CASHUP_GET_STEP_SOURCES" && typeof message.requestId === "string") {
        readTodayStepSources(message.requestId);
      } else if (message.type === "CASHUP_STOP_NATIVE_STEPS" && typeof message.requestId === "string") {
        stopStepTracking(message.requestId);
      }
    } catch (_) {
      // Ignore malformed messages from the embedded page.
    }
  }, [isTrustedHttpsUrl, readTodaySteps, readTodayStepSources, stopStepTracking, scheduleDailyReminders, cancelDailyReminders]);

  const allowNavigation = useCallback((request) => {
    return isTrustedHttpsUrl(request.url, TRUSTED_ORIGIN);
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#08110c" />
      {loading && (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#42e890" />
          <Text style={styles.loadingText}>CASHUP si sta avviando…</Text>
        </View>
      )}
      {!!error && (
        <View style={styles.errorOverlay} accessibilityRole="alert">
          <Text style={styles.errorTitle}>CASHUP non è raggiungibile</Text>
          <Text style={styles.errorMessage}>{error}</Text>
          <Pressable accessibilityRole="button" onPress={() => { setError(""); setLoading(true); webView.current?.reload(); }} style={styles.retryButton}>
            <Text style={styles.retryButtonText}>Riprova</Text>
          </Pressable>
        </View>
      )}
      <WebView
        ref={webView}
        source={{ uri: CASHUP_URL }}
        originWhitelist={[TRUSTED_ORIGIN]}
        onShouldStartLoadWithRequest={allowNavigation}
        onMessage={onMessage}
        injectedJavaScript={HEALTH_BRIDGE + NOTIFICATIONS_BRIDGE}
        javaScriptEnabled
        domStorageEnabled
        sharedCookiesEnabled
        thirdPartyCookiesEnabled
        setSupportMultipleWindows={false}
        onLoad={() => setError("")}
        onLoadEnd={() => setLoading(false)}
        onError={() => { setLoading(false); setError("Connessione a CASHUP non disponibile. Controlla Internet e riprova."); }}
        onHttpError={(event) => {
          if (event.nativeEvent.statusCode >= 500) setError("Il servizio CASHUP è momentaneamente non disponibile.");
        }}
        style={styles.web}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#08110c", paddingTop: Platform.OS === "android" ? StatusBar.currentHeight || 0 : 0 },
  web: { flex: 1, backgroundColor: "#08110c" },
  loading: { position: "absolute", zIndex: 2, top: "45%", alignSelf: "center", alignItems: "center" },
  loadingText: { color: "#e9fff0", marginTop: 12 },
  errorOverlay: { position: "absolute", zIndex: 5, left: 20, right: 20, top: "34%", padding: 22, borderRadius: 18, borderWidth: 1, borderColor: "#8a4242", backgroundColor: "#241515", alignItems: "center", elevation: 8 },
  errorTitle: { color: "#fff0f0", fontSize: 18, fontWeight: "700", textAlign: "center" },
  errorMessage: { color: "#ffd6d6", marginTop: 10, textAlign: "center", lineHeight: 21 },
  retryButton: { marginTop: 18, borderRadius: 11, paddingVertical: 12, paddingHorizontal: 24, backgroundColor: "#42e890" },
  retryButtonText: { color: "#062012", fontWeight: "700" }
});
