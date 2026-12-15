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

class CashupStepCounterService : Service(), SensorEventListener {
  private lateinit var sensorManager: SensorManager
  private var stepSensor: Sensor? = null
  private var registered = false
  private val preferences by lazy {
    getSharedPreferences("cashup_hardware_steps_v1", Context.MODE_PRIVATE)
  }

  override fun onCreate() {
    super.onCreate()
    sensorManager = getSystemService(Context.SENSOR_SERVICE) as SensorManager
    stepSensor = sensorManager.getDefaultSensor(Sensor.TYPE_STEP_COUNTER)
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

  private fun stopTracking() {
    if (registered) sensorManager.unregisterListener(this)
    registered = false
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
    if (sample.sensor.type != Sensor.TYPE_STEP_COUNTER || sample.values.isEmpty()) return

    val rawTotal = sample.values[0].toLong().coerceAtLeast(0L)
    val today = currentLocalDay()
    val previousDay = preferences.getString("day", "")
    val previousRaw = preferences.getLong("last_raw_total", -1L)
    val previousElapsed = preferences.getLong("last_elapsed_ns", -1L)
    var todayTotal = preferences.getLong("today_steps", 0L)

    if (previousDay != today) {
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
          val maximumPlausibleDelta = (elapsedSeconds * 4.0).toLong() + 30L
          if (delta <= maximumPlausibleDelta) todayTotal += delta
        } else {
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
  }

  override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) = Unit

  override fun onDestroy() {
    if (registered) sensorManager.unregisterListener(this)
    registered = false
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
  }
}
