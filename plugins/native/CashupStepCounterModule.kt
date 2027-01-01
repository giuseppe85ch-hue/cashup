package com.cashup.mobile

import android.Manifest
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.hardware.Sensor
import android.hardware.SensorManager
import android.os.Build
import androidx.core.content.ContextCompat
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class CashupStepCounterModule(
  private val appContext: ReactApplicationContext
) : ReactContextBaseJavaModule(appContext) {
  private val sensorManager = appContext.getSystemService(Context.SENSOR_SERVICE) as SensorManager
  private val stepSensor: Sensor? = sensorManager.getDefaultSensor(Sensor.TYPE_STEP_COUNTER)
  private val detectorSensor: Sensor? = sensorManager.getDefaultSensor(Sensor.TYPE_STEP_DETECTOR)
  private val accelerometer: Sensor? = sensorManager.getDefaultSensor(Sensor.TYPE_ACCELEROMETER)
  private val preferences = appContext.getSharedPreferences("cashup_hardware_steps_v1", Context.MODE_PRIVATE)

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

    try {
      val serviceIntent = Intent(appContext, CashupStepCounterService::class.java)
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
        ContextCompat.startForegroundService(appContext, serviceIntent)
      } else {
        appContext.startService(serviceIntent)
      }
    } catch (error: Exception) {
      promise.reject("CASHUP_STEP_SERVICE_START_FAILED", "Non riesco ad avviare il contapassi in background. Controlla i permessi e riprova.", error)
      return
    }

    val today = currentLocalDay()
    val storedDay = preferences.getString("day", "")
    val result = Arguments.createMap().apply {
      putDouble("steps", (if (storedDay == today) preferences.getLong("today_steps", 0L) else 0L).toDouble())
      putString("source", "android.TYPE_STEP_COUNTER")
      putString("sensorName", sensor.name)
      putString("sensorVendor", sensor.vendor)
      putBoolean("backgroundTrackingRequested", true)
      putBoolean("trackingActive", preferences.getBoolean("tracking_active", false))
      putBoolean("stepDetectorAvailable", detectorSensor != null)
      putBoolean("stepDetectorRegistered", preferences.getBoolean("step_detector_registered", false))
      putBoolean("accelerometerAvailable", accelerometer != null)
      putDouble("detectorEventsSinceCounter", preferences.getLong("detector_events_since_counter", 0L).toDouble())
      putDouble("detectorEventsToday", preferences.getLong("detector_events_today", 0L).toDouble())
      putDouble("accelerometerSamplesToday", preferences.getLong("accelerometer_samples_today", 0L).toDouble())
      putDouble("lastRawCounterDelta", preferences.getLong("last_raw_delta", 0L).toDouble())
      putDouble("lastDetectorDelta", preferences.getLong("last_detector_delta", 0L).toDouble())
      putDouble("rejectedCounterStepsToday", preferences.getLong("rejected_counter_steps_today", 0L).toDouble())
      putDouble("lastCounterIntervalSeconds", preferences.getFloat("last_delta_seconds", 0f).toDouble())
      putDouble("maxLinearAcceleration", preferences.getFloat("max_linear_acceleration", 0f).toDouble())
    }
    promise.resolve(result)
  }

  @ReactMethod
  fun stopTracking(promise: Promise) {
    val stopped = appContext.stopService(Intent(appContext, CashupStepCounterService::class.java))
    preferences.edit()
      .putBoolean("tracking_active", false)
      .putLong("last_raw_total", -1L)
      .putLong("last_elapsed_ns", -1L)
      .apply()
    promise.resolve(stopped)
  }

  private fun currentLocalDay(): String =
    java.text.SimpleDateFormat("yyyy-MM-dd", java.util.Locale.US).format(java.util.Date())
}
