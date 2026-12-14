package com.cashup.mobile

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.hardware.Sensor
import android.hardware.SensorEvent
import android.hardware.SensorEventListener
import android.hardware.SensorManager
import android.os.Build
import androidx.core.content.ContextCompat
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.modules.core.DeviceEventManagerModule
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

class CashupStepCounterModule(
  private val appContext: ReactApplicationContext
) : ReactContextBaseJavaModule(appContext), SensorEventListener {
  private val sensorManager = appContext.getSystemService(Context.SENSOR_SERVICE) as SensorManager
  private val stepSensor: Sensor? = sensorManager.getDefaultSensor(Sensor.TYPE_STEP_COUNTER)
  private val preferences = appContext.getSharedPreferences("cashup_hardware_steps_v1", Context.MODE_PRIVATE)
  private var registered = false

  override fun getName(): String = "CashupStepCounter"

  @ReactMethod
  fun getTodaySteps(promise: Promise) {
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q &&
      ContextCompat.checkSelfPermission(appContext, Manifest.permission.ACTIVITY_RECOGNITION) != PackageManager.PERMISSION_GRANTED) {
      promise.reject("CASHUP_STEP_PERMISSION", "Permesso di riconoscimento attività non concesso.")
      return
    }

    val sensor = stepSensor
    if (sensor == null) {
      promise.reject("CASHUP_STEP_SENSOR_UNAVAILABLE", "Questo dispositivo non espone il sensore hardware TYPE_STEP_COUNTER.")
      return
    }

    if (!registered) {
      registered = sensorManager.registerListener(this, sensor, SensorManager.SENSOR_DELAY_NORMAL)
    }
    if (!registered) {
      promise.reject("CASHUP_STEP_SENSOR_START_FAILED", "Impossibile attivare il sensore hardware dei passi.")
      return
    }

    val today = currentLocalDay()
    val storedDay = preferences.getString("day", "")
    val total = if (storedDay == today) preferences.getLong("today_steps", 0L) else 0L
    val result = Arguments.createMap().apply {
      putDouble("steps", total.toDouble())
      putString("source", "android.TYPE_STEP_COUNTER")
      putString("sensorName", sensor.name)
      putString("sensorVendor", sensor.vendor)
      putBoolean("sensorRegistered", registered)
    }
    promise.resolve(result)
  }

  override fun onSensorChanged(event: SensorEvent?) {
    val sample = event ?: return
    if (sample.sensor.type != Sensor.TYPE_STEP_COUNTER || sample.values.isEmpty()) return

    val rawTotal = sample.values[0].toLong().coerceAtLeast(0L)
    val today = currentLocalDay()
    val previousDay = preferences.getString("day", "")
    val previousRaw = preferences.getLong("last_raw_total", -1L)
    val previousElapsed = preferences.getLong("last_elapsed_ns", -1L)
    var todayTotal = preferences.getLong("today_steps", 0L)

    if (previousDay != today) {
      // Establish a fresh local-day baseline; never import the device's lifetime/reboot total.
      todayTotal = 0L
      preferences.edit()
        .putString("day", today)
        .putLong("last_raw_total", rawTotal)
        .putLong("last_elapsed_ns", sample.timestamp)
        .putLong("today_steps", todayTotal)
        .apply()
    } else {
      if (previousRaw >= 0L) {
        if (rawTotal >= previousRaw) {
          val delta = rawTotal - previousRaw
          val elapsedSeconds = if (previousElapsed >= 0L && sample.timestamp >= previousElapsed) {
            (sample.timestamp - previousElapsed) / 1_000_000_000.0
          } else {
            0.0
          }
          // Allow a realistic walking cadence over the full sample interval; reject implausible spikes.
          val maximumPlausibleDelta = (elapsedSeconds * 4.0).toLong() + 30L
          if (delta <= maximumPlausibleDelta) todayTotal += delta
        } else {
          // A lower raw counter indicates a reboot/reset; bound the new value by time since boot.
          val secondsSinceBoot = sample.timestamp / 1_000_000_000.0
          val maximumSinceBoot = (secondsSinceBoot * 4.0).toLong() + 30L
          if (rawTotal <= maximumSinceBoot) todayTotal += rawTotal
        }
      }
      preferences.edit()
        .putLong("last_raw_total", rawTotal)
        .putLong("last_elapsed_ns", sample.timestamp)
        .putLong("today_steps", todayTotal)
        .apply()
    }

    val payload = Arguments.createMap().apply {
      putDouble("steps", todayTotal.toDouble())
      putString("source", "android.TYPE_STEP_COUNTER")
      putDouble("rawSinceActivation", rawTotal.toDouble())
      putString("sensorName", stepSensor?.name ?: "TYPE_STEP_COUNTER")
    }
    try {
      appContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
        .emit("cashupStepCounterUpdate", payload)
    } catch (_: Exception) {
      // The persisted daily total remains available on the next read.
    }
  }

  override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) = Unit

  @ReactMethod
  fun addListener(eventName: String) = Unit

  @ReactMethod
  fun removeListeners(count: Int) = Unit

  private fun currentLocalDay(): String =
    SimpleDateFormat("yyyy-MM-dd", Locale.US).format(Date())
}
