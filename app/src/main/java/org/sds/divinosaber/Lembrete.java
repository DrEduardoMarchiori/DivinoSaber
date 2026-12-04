package org.sds.divinosaber;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

import org.json.JSONArray;

import java.util.Calendar;

/** Lembrete diário com a palavra do dia. Reagenda sozinho todo dia e depois de reiniciar o celular. */
public class Lembrete extends BroadcastReceiver {

    static final String ACAO = "org.sds.divinosaber.LEMBRETE";
    static final String CANAL = "palavra_do_dia";
    private static final String PREFS = "lembrete";

    static void ativar(Context ctx, int hora, int minuto, String textosJson) {
        ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
                .putBoolean("ativo", true).putInt("hora", hora).putInt("minuto", minuto)
                .putString("textos", textosJson).apply();
        agendar(ctx);
    }

    static void desativar(Context ctx) {
        ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putBoolean("ativo", false).apply();
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am != null) am.cancel(intentAlarme(ctx));
    }

    private static PendingIntent intentAlarme(Context ctx) {
        Intent i = new Intent(ctx, Lembrete.class).setAction(ACAO);
        return PendingIntent.getBroadcast(ctx, 1, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    static void agendar(Context ctx) {
        SharedPreferences p = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        if (!p.getBoolean("ativo", false)) return;
        Calendar c = Calendar.getInstance();
        c.set(Calendar.HOUR_OF_DAY, p.getInt("hora", 7));
        c.set(Calendar.MINUTE, p.getInt("minuto", 30));
        c.set(Calendar.SECOND, 0);
        c.set(Calendar.MILLISECOND, 0);
        if (c.getTimeInMillis() <= System.currentTimeMillis() + 1000) c.add(Calendar.DAY_OF_YEAR, 1);
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am != null) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, c.getTimeInMillis(), intentAlarme(ctx));
    }

    @Override
    public void onReceive(Context ctx, Intent intent) {
        String a = intent.getAction();
        if (ACAO.equals(a)) {
            mostrar(ctx);
        }
        // Depois do alarme, de reiniciar o celular, de atualizar o app ou de mudar o horário: agenda o próximo
        agendar(ctx);
    }

    private void mostrar(Context ctx) {
        SharedPreferences p = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String titulo = "Palavra do dia";
        String texto = "Abra o Divino Saber e dê o passo de hoje.";
        try {
            JSONArray arr = new JSONArray(p.getString("textos", "[]"));
            int dia = Calendar.getInstance().get(Calendar.DAY_OF_YEAR);
            if (arr.length() > 0) {
                JSONArray item = arr.getJSONArray((dia - 1) % arr.length());
                titulo = item.getString(0);
                texto = item.getString(1);
            }
        } catch (Exception ignored) {
        }

        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        if (Build.VERSION.SDK_INT >= 33 && !nm.areNotificationsEnabled()) return;
        nm.createNotificationChannel(new NotificationChannel(CANAL, "Palavra do dia", NotificationManager.IMPORTANCE_DEFAULT));

        Intent abrir = new Intent(ctx, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(ctx, 2, abrir, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);

        Notification n = new Notification.Builder(ctx, CANAL)
                .setSmallIcon(R.drawable.ic_stat_sds)
                .setColor(0xFF2A3BB0)
                .setContentTitle(titulo)
                .setContentText(texto)
                .setStyle(new Notification.BigTextStyle().bigText(texto))
                .setContentIntent(pi)
                .setAutoCancel(true)
                .build();
        nm.notify(1, n);
    }
}
