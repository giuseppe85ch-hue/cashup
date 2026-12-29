package com.cashup.mobile

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.hardware.Sensor
import android.hardware.SensorEvent
import android.hardware.SensorEventListener
import android.hardware.SensorManager
import android.os.Build
import android.os.IBinder
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import kotlin.math.sqrt

class CashupStepCounterService : Service(), SensorEventListener {
  private lateinit var sensorManager: SensorManager
  private var stepSensor: Sensor? = null
  private var detectorSensor: Sensor? = null
  private var accelerometer: Sensor? = null
  private var registered = false
  private var detectorRegistered = false
  private var accelerometerRegistered = false
  private val gravity = FloatArray(3)
  private var maxLinearAcceleration = 0.0
  private var detectorEventsSinceCounter = 0L
  private val preferences by lazy {
    getSharedPreferences("cashup_hardware_steps_v1", Context.MODE_PRIVATE)
  }

  override fun onCreate() {
    super.onCreate()
    sensorManager = getSystemService(Context.SENSOR_SERVICE) as SensorManager
    stepSensor = sensorManager.getDefaultSensor(Sensor.TYPE_STEP_COUNTER)
    detectorSensor = sensorManager.getDefaultSensor(Sensor.TYPE_STEP_DETECTOR)
    accelerometer = sensorManager.getDefaultSensor(Sensor.TYPE_ACCELEROMETER)
  }

  override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
    if (intent?.action == ACTION_STOP) {
      stopTracking()
      return START_NOT_STICKY
    }

    startVisibleNotification()
    val sensor = stepSensor
    if (sensor == null) {
      preferences.edit().putBoolean("tracking_active", false).apply()
      stopForeground(STOP_FOREGROUND_REMOVE)
      stopSelf()
      return START_NOT_STICKY
    }

    if (!registered) {
      // A fresh user-initiated start establishes a new baseline; a system START_STICKY restart keeps it.
      if (intent != null && !preferences.getBoolean("tracking_active", false)) {
        preferences.edit()
          .putLong("last_raw_total", -1L)
          .putLong("last_elapsed_ns", -1L)
          .apply()
      }
      registered = sensorManager.registerListener(this, sensor, SensorManager.SENSOR_DELAY_NORMAL)
      preferences.edit().putBoolean("tracking_active", registered).apply()
    }
    if (!registered) {
      stopForeground(STOP_FOREGROUND_REMOVE)
      stopSelf()
      return START_NOT_STICKY
    }

    detectorSensor?.let {
      if (!detectorRegistered) {
        detectorRegistered = sensorManager.registerListener(this, it, SensorManager.SENSOR_DELAY_NORMAL)
      }
    }
    accelerometer?.let {
      if (!accelerometerRegistered) {
        accelerometerRegistered = sensorManager.registerListener(this, it, SensorManager.SENSOR_DELAY_GAME)
      }
    }
    preferences.edit()
      .putBoolean("step_detector_available", detectorSensor != null)
      .putBoolean("step_detector_registered", detectorRegistered)
      .putBoolean("accelerometer_available", accelerometer != null)
      .apply()
    return START_STICKY
  }

  private fun startVisibleNotification() {
    val manager = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
      manager.createNotificationChannel(
        NotificationChannel(CHANNEL_ID, "CASHUP Steps", NotificationManager.IMPORTANCE_LOW).apply {
          description = "Notifica visibile mentre CASHUP conta i passi in background."
        }
      )
    }

    val launchIntent = packageManager.getLaunchIntentForPackage(packageName)
    val contentPendingIntent = launchIntent?.let {
      PendingIntent.getActivity(
        this, 100, it.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP),
        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
      )
    }

    val stopIntent = Intent(this, CashupStepCounterService::class.java).setAction(ACTION_STOP)
    val stopPendingIntent = PendingIntent.getService(
      this, 101, stopIntent,
      PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
    )

    val builder = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
      Notification.Builder(this, CHANNEL_ID)
    } else {
      Notification.Builder(this)
    }
    val notification = builder
      .setSmallIcon(android.R.drawable.ic_menu_directions)
      .setContentTitle("CASHUP Steps attivo")
      .setContentText("Conteggio passi in background. Tocca Ferma per interrompere.")
      .setCategory(Notification.CATEGORY_SERVICE)
      .setOngoing(true)
      .setContentIntent(contentPendingIntent)
      .addAction(
        Notification.Action.Builder(
          android.graphics.drawable.Icon.createWithResource(this, android.R.drawable.ic_media_pause),
          "Ferma",
          stopPendingIntent
        ).build()
      )
      .build()

    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
      startForeground(NOTIFICATION_ID, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_HEALTH)
    } else {
      startForeground(NOTIFICATION_ID, notification)
    }
  }

  private fun unregisterSensors() {
    if (registered || detectorRegistered || accelerometerRegistered) {
      sensorManager.unregisterListener(this)
    }
    registered = false
    detectorRegistered = false
    accelerometerRegistered = false
  }

  private fun stopTracking() {
    unregisterSensors()
    preferences.edit()
      .putBoolean("tracking_active", false)
      .putLong("last_raw_total", -1L)
      .putLong("last_elapsed_ns", -1L)
      .apply()
    stopForeground(STOP_FOREGROUND_REMOVE)
    stopSelf()
  }

  override fun onSensorChanged(event: SensorEvent?) {
    val sample = event ?: return
    when (sample.sensor.type) {
      Sensor.TYPE_STEP_DETECTOR -> {
        if (sample.values.isNotEmpty() && sample.values[0] > 0f) {
          detectorEventsSinceCounter += 1L
          preferences.edit()
            .putLong("detector_events_today", preferences.getLong("detector_events_today", 0L) + 1L)
            .putLong("last_detector_event_ns", sample.timestamp)
            .putLong("detector_events_since_counter", detectorEventsSinceCounter)
            .apply()
        }
      }
      Sensor.TYPE_ACCELEROMETER -> {
        if (sample.values.size >= 3) {
          val alpha = 0.8f
          for (i in 0..2) gravity[i] = alpha * gravity[i] + (1f - alpha) * sample.values[i]
          val x = sample.values[0] - gravity[0]
          val y = sample.values[1] - gravity[1]
          val z = sample.values[2] - gravity[2]
          val linearMagnitude = sqrt((x * x + y * y + z * z).toDouble())
          if (linearMagnitude > maxLinearAcceleration) maxLinearAcceleration = linearMagnitude
          preferences.edit()
            .putLong("accelerometer_samples_today", preferences.getLong("accelerometer_samples_today", 0L) + 1L)
            .putFloat("max_linear_acceleration", maxLinearAcceleration.toFloat())
            .apply()
        }
      }
      Sensor.TYPE_STEP_COUNTER -> recordStepCounter(sample)
    }
  }

  private fun recordStepCounter(sample: SensorEvent) {
    if (sample.values.isEmpty()) return
    val rawTotal = sample.values[0].toLong().coerceAtLeast(0L)
    val today = currentLocalDay()
    val previousDay = preferences.getString("day", "")
    val previousRaw = preferences.getLong("last_raw_total", -1L)
    val previousElapsed = preferences.getLong("last_elapsed_ns", -1L)
    val detectorEvidence = detectorEventsSinceCounter
    detectorEventsSinceCounter = 0L
    var todayTotal = preferences.getLong("today_steps", 0L)

    if (previousDay != today) {
      todayTotal = 0L
      maxLinearAcceleration = 0.0
      preferences.edit()
        .putString("day", today)
        .putLong("last_raw_total", rawTotal)
        .putLong("last_elapsed_ns", sample.timestamp)
        .putLong("today_steps", todayTotal)
        .putLong("detector_events_today", 0L)
        .putLong("rejected_counter_steps_today", 0L)
        .putLong("accelerometer_samples_today", 0L)
        .putLong("last_raw_delta", 0L)
        .putLong("last_detector_delta", 0L)
        .putLong("detector_events_since_counter", 0L)
        .putFloat("last_delta_seconds", 0f)
        .putFloat("max_linear_acceleration", 0f)
        .apply()
    } else {
      var delta = 0L
      var elapsedSeconds = 0.0
      if (previousRaw >= 0L) {
        if (rawTotal >= previousRaw) {
          delta = rawTotal - previousRaw
          elapsedSeconds = if (previousElapsed >= 0L && sample.timestamp >= previousElapsed) {
            (sample.timestamp - previousElapsed) / 1_000_000_000.0
          } else 0.0
          val maximumPlausibleDelta = (elapsedSeconds * MAX_PLAUSIBLE_STEPS_PER_SECOND).toLong() + MAX_COUNTER_DELTA_GRACE
          // Fail closed: never convert raw counter deltas into trusted steps unless the
          // step detector is actually registered and corroborates this counter interval.
          val detectorCorroborates = detectorRegistered && delta <= detectorEvidence + DETECTOR_CORROBORATION_GRACE
          if (delta <= maximumPlausibleDelta && detectorCorroborates) {
            todayTotal += delta
          } else {
            preferences.edit().putLong(
              "rejected_counter_steps_today",
              preferences.getLong("rejected_counter_steps_today", 0L) + delta
            ).apply()
          }
        } else {
          val secondsSinceBoot = sample.timestamp / 1_000_000_000.0
          val maximumSinceBoot = (secondsSinceBoot * MAX_PLAUSIBLE_STEPS_PER_SECOND).toLong() + MAX_COUNTER_DELTA_GRACE
          // A counter reset/reboot is also untrusted without a registered detector.
          val detectorCorroborates = detectorRegistered && rawTotal <= detectorEvidence + DETECTOR_CORROBORATION_GRACE
          if (rawTotal <= maximumSinceBoot && detectorCorroborates) {
            delta = rawTotal
            todayTotal += rawTotal
          } else {
            preferences.edit().putLong(
              "rejected_counter_steps_today",
              preferences.getLong("rejected_counter_steps_today", 0L) + rawTotal
            ).apply()
          }
        }
      }
      preferences.edit()
        .putLong("last_raw_delta", delta)
        .putLong("last_detector_delta", detectorEvidence)
        .putLong("detector_events_since_counter", detectorEventsSinceCounter)
        .putFloat("last_delta_seconds", elapsedSeconds.toFloat())
        .putLong("last_raw_total", rawTotal)
        .putLong("last_elapsed_ns", sample.timestamp)
        .putLong("today_steps", todayTotal)
        .apply()
    }
  }

  override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) = Unit

  override fun onDestroy() {
    unregisterSensors()
    // Do not clear tracking_active here: Android may recreate a START_STICKY service.
    // Only an explicit user stop (stopTracking) or a failed sensor start clears the flag.
    super.onDestroy()
  }

  override fun onBind(intent: Intent?): IBinder? = null

  private fun currentLocalDay(): String =
    SimpleDateFormat("yyyy-MM-dd", Locale.US).format(Date())

  companion object {
    const val ACTION_STOP = "com.cashup.mobile.action.STOP_STEP_TRACKING"
    private const val CHANNEL_ID = "cashup-step-tracking"
    private const val NOTIFICATION_ID = 2417
    // Human walking cadence is normally below this ceiling; keep only a tiny batching allowance.
    // Detector corroboration is a fail-closed minimum, not proof against every arm movement.
    private const val MAX_PLAUSIBLE_STEPS_PER_SECOND = 3.2
    private const val MAX_COUNTER_DELTA_GRACE = 2L
    private const val DETECTOR_CORROBORATION_GRACE = 1L
  }
}
