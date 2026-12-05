package org.sds.divinosaber;

import android.Manifest;
import android.app.Activity;
import android.app.NotificationManager;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.content.SharedPreferences;

import org.json.JSONArray;
import org.json.JSONObject;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;

import androidx.webkit.WebViewAssetLoader;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/**
 * Casca nativa do app Divino Saber.
 * O conteúdo (HTML, Bíblia, fontes) vive em assets/www e é servido por um domínio
 * local seguro, para que os dados do usuário persistam entre aberturas.
 * A ponte "SDSNative" oferece ao app: compartilhar, ouvir (voz), tamanho da letra,
 * tema e lembrete diário.
 */
public class MainActivity extends Activity {

    private static final String HOST = "appassets.androidplatform.net";
    private static final String START_URL = "https://" + HOST + "/assets/www/index.html";
    private static final int REQ_NOTIF = 42;

    private FrameLayout root;
    private WebView webView;
    private WebViewAssetLoader assetLoader;
    private TextToSpeech tts;
    private boolean ttsPronto = false;
    private String temaApp = "auto";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        root = new FrameLayout(this);
        setContentView(root);
        applyInsets(root);
        criarWebView(savedInstanceState);
        aplicarTema();

        tts = new TextToSpeech(this, status -> {
            if (status == TextToSpeech.SUCCESS) {
                int r = tts.setLanguage(new Locale("pt", "BR"));
                ttsPronto = r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
                aplicarVoz();
                tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override public void onStart(String id) { }
                    @Override public void onDone(String id) { if (id.startsWith("fim")) avisarFimFala(); }
                    @Override public void onError(String id) { avisarFimFala(); }
                });
            }
        });

        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::handleBack);
        }
    }

    private void criarWebView(Bundle state) {
        webView = new WebView(this);
        root.addView(webView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));

        assetLoader = new WebViewAssetLoader.Builder()
                .setDomain(HOST)
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return assetLoader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (HOST.equals(uri.getHost())) return false;
                // tel:, mailto: e sites externos abrem fora do app
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, uri));
                } catch (ActivityNotFoundException ignored) {
                }
                return true;
            }

            /** Se o motor do WebView cair, recria a tela em vez de fechar o app. */
            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                root.removeView(webView);
                webView.destroy();
                criarWebView(null);
                aplicarTema();
                return true;
            }
        });

        webView.addJavascriptInterface(new Ponte(), "SDSNative");

        if (state != null) {
            webView.restoreState(state);
        } else {
            webView.loadUrl(START_URL);
        }
    }

    /** Funções que o app em HTML pode chamar. Todas rodam na thread da tela. */
    public class Ponte {
        @JavascriptInterface
        public void share(String text) {
            if (text == null || text.isEmpty()) return;
            runOnUiThread(() -> {
                Intent send = new Intent(Intent.ACTION_SEND);
                send.setType("text/plain");
                send.putExtra(Intent.EXTRA_TEXT, text);
                try {
                    startActivity(Intent.createChooser(send, "Compartilhar"));
                } catch (ActivityNotFoundException ignored) {
                }
            });
        }

        @JavascriptInterface
        public void speak(String text) {
            runOnUiThread(() -> falar(text));
        }

        @JavascriptInterface
        public void stopSpeak() {
            runOnUiThread(() -> { if (tts != null) tts.stop(); });
        }

        /** Vozes em português instaladas no aparelho: [{id, pais, rede}] */
        @JavascriptInterface
        public String listVoices() {
            JSONArray out = new JSONArray();
            if (tts == null || !ttsPronto) return out.toString();
            try {
                java.util.Set<Voice> vozes = tts.getVoices();
                if (vozes == null) return out.toString();
                for (Voice v : vozes) {
                    Locale l = v.getLocale();
                    if (l == null || !"pt".equals(l.getLanguage())) continue;
                    if (v.getFeatures() != null
                            && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                    JSONObject o = new JSONObject();
                    o.put("id", v.getName());
                    o.put("pais", "PT".equalsIgnoreCase(l.getCountry()) ? "PT" : "BR");
                    o.put("rede", v.isNetworkConnectionRequired());
                    out.put(o);
                }
            } catch (Exception ignored) {
            }
            return out.toString();
        }

        @JavascriptInterface
        public void setVoice(String id, float velocidade, float tom) {
            getSharedPreferences("voz", MODE_PRIVATE).edit()
                    .putString("id", id == null ? "" : id)
                    .putFloat("vel", velocidade).putFloat("tom", tom).apply();
            runOnUiThread(MainActivity.this::aplicarVoz);
        }

        @JavascriptInterface
        public void openTtsSettings() {
            runOnUiThread(() -> {
                try {
                    startActivity(new Intent("com.android.settings.TTS_SETTINGS"));
                } catch (ActivityNotFoundException e) {
                    try {
                        startActivity(new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA));
                    } catch (ActivityNotFoundException ignored) {
                    }
                }
            });
        }

        @JavascriptInterface
        public void setTextZoom(int percent) {
            int p = Math.max(80, Math.min(150, percent));
            runOnUiThread(() -> { if (webView != null) webView.getSettings().setTextZoom(p); });
        }

        @JavascriptInterface
        public void setTheme(String tema) {
            runOnUiThread(() -> { temaApp = tema == null ? "auto" : tema; aplicarTema(); });
        }

        @JavascriptInterface
        public boolean notifAllowed() {
            if (Build.VERSION.SDK_INT < 33) {
                NotificationManager nm = getSystemService(NotificationManager.class);
                return nm == null || nm.areNotificationsEnabled();
            }
            return checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
        }

        @JavascriptInterface
        public void requestNotif() {
            runOnUiThread(() -> {
                if (Build.VERSION.SDK_INT >= 33) {
                    requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, REQ_NOTIF);
                } else {
                    // Antes do Android 13 não há pedido: leva para as configurações de notificação do app
                    try {
                        startActivity(new Intent(android.provider.Settings.ACTION_APP_NOTIFICATION_SETTINGS)
                                .putExtra(android.provider.Settings.EXTRA_APP_PACKAGE, getPackageName()));
                    } catch (ActivityNotFoundException ignored) {
                    }
                    js("window.onNotifPerm&&onNotifPerm(false)");
                }
            });
        }

        @JavascriptInterface
        public void setReminder(int hora, int minuto, String textosJson) {
            Lembrete.ativar(getApplicationContext(), hora, minuto, textosJson);
        }

        @JavascriptInterface
        public void cancelReminder() {
            Lembrete.desativar(getApplicationContext());
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_NOTIF) {
            boolean ok = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            js("window.onNotifPerm&&onNotifPerm(" + ok + ")");
        }
    }

    private void js(String code) {
        runOnUiThread(() -> { if (webView != null) webView.evaluateJavascript(code, null); });
    }

    /** Aplica a voz, a velocidade e o tom escolhidos em Ajustes. */
    private void aplicarVoz() {
        if (tts == null || !ttsPronto) return;
        SharedPreferences p = getSharedPreferences("voz", MODE_PRIVATE);
        String id = p.getString("id", "");
        try {
            if (id != null && !id.isEmpty() && tts.getVoices() != null) {
                for (Voice v : tts.getVoices()) {
                    if (id.equals(v.getName())) { tts.setVoice(v); break; }
                }
            } else {
                tts.setLanguage(new Locale("pt", "BR"));
            }
        } catch (Exception ignored) {
        }
        tts.setSpeechRate(Math.max(0.5f, Math.min(2f, p.getFloat("vel", 1f))) * 0.95f);
        tts.setPitch(Math.max(0.5f, Math.min(2f, p.getFloat("tom", 1f))));
    }

    private void avisarFimFala() {
        js("window.onTtsDone&&onTtsDone()");
    }

    /** Lê o texto em voz alta, dividindo textos longos em partes que o Android aceita. */
    private void falar(String text) {
        if (tts == null || !ttsPronto || text == null) {
            avisarFimFala();
            return;
        }
        tts.stop();
        int max = Math.min(3500, TextToSpeech.getMaxSpeechInputLength() - 100);
        List<String> partes = new ArrayList<>();
        StringBuilder atual = new StringBuilder();
        for (String frase : text.split("(?<=[.!?;:])\\s+")) {
            if (atual.length() + frase.length() + 1 > max && atual.length() > 0) {
                partes.add(atual.toString());
                atual.setLength(0);
            }
            if (frase.length() > max) {
                for (int i = 0; i < frase.length(); i += max)
                    partes.add(frase.substring(i, Math.min(frase.length(), i + max)));
            } else {
                if (atual.length() > 0) atual.append(' ');
                atual.append(frase);
            }
        }
        if (atual.length() > 0) partes.add(atual.toString());
        for (int i = 0; i < partes.size(); i++) {
            String id = (i == partes.size() - 1 ? "fim" : "parte") + i;
            tts.speak(partes.get(i), i == 0 ? TextToSpeech.QUEUE_FLUSH : TextToSpeech.QUEUE_ADD, null, id);
        }
        if (partes.isEmpty()) avisarFimFala();
    }

    /** Mantém o conteúdo fora das barras do sistema (edge-to-edge do Android 15+). */
    @SuppressWarnings("deprecation")
    private void applyInsets(View v0) {
        v0.setOnApplyWindowInsetsListener((v, insets) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                Insets b = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.ime());
                v.setPadding(b.left, b.top, b.right, b.bottom);
            } else {
                v.setPadding(insets.getSystemWindowInsetLeft(), insets.getSystemWindowInsetTop(),
                        insets.getSystemWindowInsetRight(), insets.getSystemWindowInsetBottom());
            }
            return insets;
        });
    }

    private boolean noturno() {
        if ("dark".equals(temaApp)) return true;
        if ("light".equals(temaApp)) return false;
        return (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK)
                == Configuration.UI_MODE_NIGHT_YES;
    }

    /** Cores de fundo e das barras do sistema de acordo com o tema escolhido no app. */
    @SuppressWarnings("deprecation")
    private void aplicarTema() {
        boolean night = noturno();
        int bg = night ? 0xFF0C0E1A : 0xFFFBFBFD;
        root.setBackgroundColor(bg);
        if (webView != null) webView.setBackgroundColor(bg);
        getWindow().setStatusBarColor(Color.TRANSPARENT);
        getWindow().setNavigationBarColor(Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                int light = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                        | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                c.setSystemBarsAppearance(night ? 0 : light, light);
            }
        } else {
            int flags = View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION;
            if (!night) flags |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            getWindow().getDecorView().setSystemUiVisibility(flags);
        }
    }

    private void handleBack() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            finish();
        }
    }

    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        handleBack();
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (tts != null) tts.stop();
        avisarFimFala();
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (webView != null) webView.saveState(outState);
    }

    @Override
    protected void onDestroy() {
        if (tts != null) {
            tts.shutdown();
            tts = null;
        }
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
