package com.bonbonalley.game;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.provider.Settings;
import org.json.JSONObject;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.HapticFeedbackConstants;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.Collections;

public final class MainActivity extends Activity {
    private static final String APP_ASSET_HOST = "appassets.androidplatform.net";
    private static final String START_PAGE = "https://" + APP_ASSET_HOST + "/index.html";
    private static final String BONUS_PAGE = "https://" + APP_ASSET_HOST + "/bonus.html";
    private static final String CATCH_PAGE = "https://" + APP_ASSET_HOST + "/candy-catch/index.html";
    private static final int BACKGROUND = Color.rgb(48, 32, 54);
    private static final int ALLOW_INSTALL = 108;
    private static final int MANAGE_INSTALL_PERMISSION = 109;
    private WebView game;
    private AppUpdates updates;
    private ProgressFiles progressFiles;
    private boolean active;
    private enum UpdatePhase { IDLE, CHECKING, DOWNLOADING, VERIFYING }
    private UpdatePhase updatePhase = UpdatePhase.IDLE;
    private String updateWarning;
    private final Runnable dailyCheck = new Runnable() {
        @Override public void run() {
            if (!active) return;
            checkUpdates(false);
            game.postDelayed(this, 30 * 60 * 1000L);
        }
    };

    @Override
    @SuppressLint("SetJavaScriptEnabled")
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        updates = new AppUpdates(this);
        updates.schedule();
        FrameLayout frame = new FrameLayout(this);
        frame.setBackgroundColor(BACKGROUND);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            frame.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
                @Override
                public WindowInsets onApplyWindowInsets(View view, WindowInsets insets) {
                    Insets safe = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                    view.setPadding(safe.left, safe.top, safe.right, safe.bottom);
                    return WindowInsets.CONSUMED;
                }
            });
        }
        game = new WebView(this);
        game.setBackgroundColor(BACKGROUND);
        game.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        game.getSettings().setJavaScriptEnabled(true);
        game.getSettings().setDomStorageEnabled(true);
        game.getSettings().setUseWideViewPort(true);
        game.getSettings().setLoadWithOverviewMode(false);
        game.getSettings().setSupportZoom(false);
        game.getSettings().setAllowFileAccess(false);
        game.getSettings().setAllowContentAccess(false);
        game.getSettings().setBlockNetworkLoads(true);
        game.addJavascriptInterface(new TouchFeedback(), "CarmenTouch");
        game.addJavascriptInterface(new UpdateControls(), "CarmenUpdates");
        progressFiles = new ProgressFiles(this, game);
        game.addJavascriptInterface(progressFiles, "CarmenBackup");
        game.setWebViewClient(new AssetClient());
        frame.addView(game, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(frame);
        game.loadUrl(START_PAGE);
    }

    @Override
    public void onBackPressed() {
        game.evaluateJavascript("Boolean(window.Bonbon && window.Bonbon.back())", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String handled) {
                if (!"true".equals(handled)) finish();
            }
        });
    }

    @Override
    protected void onPause() {
        active = false;
        game.removeCallbacks(dailyCheck);
        game.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        active = true;
        game.onResume();
        pushUpdateStatus();
        game.post(dailyCheck);
    }

    @Override
    protected void onDestroy() {
        if (game.getParent() instanceof FrameLayout) ((FrameLayout) game.getParent()).removeView(game);
        game.removeJavascriptInterface("CarmenTouch");
        game.removeJavascriptInterface("CarmenUpdates");
        game.removeJavascriptInterface("CarmenBackup");
        game.destroy();
        super.onDestroy();
    }

    private void pushUpdateStatus() {
        if (isDestroyed()) return;
        boolean available = updates.available();
        boolean ready = updates.ready();
        String status = updatePhase == UpdatePhase.CHECKING ? "Checking for updates…"
                : updatePhase == UpdatePhase.DOWNLOADING ? "Downloading the update…"
                : updatePhase == UpdatePhase.VERIFYING ? "Preparing the Android installer…"
                : updateWarning != null ? updateWarning
                : ready ? "Version " + updates.releaseName() + " is ready to install."
                : available ? "Version " + updates.releaseName() + " is available."
                : "Installed version " + updates.installedName() + ".";
        game.evaluateJavascript("window.carmenUpdateStatus && window.carmenUpdateStatus(" +
                updates.automatic() + "," + available + "," + ready + "," +
                JSONObject.quote(updatePhase.name()) + "," + JSONObject.quote(status) + "," +
                getPackageManager().canRequestPackageInstalls() + ")", null);
    }

    private void checkUpdates(boolean manual) {
        if (updatePhase != UpdatePhase.IDLE) return;
        if (manual) {
            updateWarning = null;
            updatePhase = UpdatePhase.CHECKING;
            pushUpdateStatus();
        }
        Runnable onDownload = manual ? new Runnable() {
            @Override public void run() {
                runOnUiThread(new Runnable() {
                    @Override public void run() {
                        if (isDestroyed() || updatePhase != UpdatePhase.CHECKING) return;
                        updatePhase = UpdatePhase.DOWNLOADING;
                        pushUpdateStatus();
                    }
                });
            }
        } : null;
        updates.check(manual, onDownload, new AppUpdates.Finished() {
            @Override public void done(final String error) {
                runOnUiThread(new Runnable() {
                    @Override public void run() {
                        if (isDestroyed()) return;
                        // A passive check must not clear the phase of a manual request.
                        if (!manual && updatePhase != UpdatePhase.IDLE) return;
                        if (manual) updatePhase = UpdatePhase.IDLE;
                        updateWarning = error;
                        if (manual && error == null) {
                            if (updates.ready() && active) launchInstaller();
                            else if (!updates.available()) updateWarning = "You’re up to date.";
                        }
                        pushUpdateStatus();
                    }
                });
            }
        });
    }

    private void prepareUpdate() {
        if (updatePhase != UpdatePhase.IDLE || !updates.available()) return;
        updatePhase = updates.ready() ? UpdatePhase.VERIFYING : UpdatePhase.DOWNLOADING;
        updateWarning = null;
        pushUpdateStatus();
        updates.prepareInstall(new AppUpdates.Finished() {
            @Override public void done(final String error) {
                runOnUiThread(new Runnable() {
                    @Override public void run() {
                        if (isDestroyed()) return;
                        updatePhase = UpdatePhase.IDLE;
                        updateWarning = error;
                        if (error == null && active) launchInstaller();
                        pushUpdateStatus();
                    }
                });
            }
        });
    }

    private void launchInstaller() {
        if (!updates.ready()) return;
        try {
            if (!getPackageManager().canRequestPackageInstalls()) {
                manageInstallPermission(ALLOW_INSTALL);
            } else {
                Uri uri = Uri.parse("content://" + getPackageName() + ".updates/carmens-update.apk");
                Intent install = new Intent(Intent.ACTION_VIEW);
                install.setDataAndType(uri, "application/vnd.android.package-archive");
                install.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                startActivity(install);
            }
        } catch (ActivityNotFoundException | SecurityException e) {
            updateWarning = "Android couldn’t open its installer on this device.";
        }
    }

    private void manageInstallPermission(int requestCode) {
        try {
            startActivityForResult(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                    Uri.parse("package:" + getPackageName())), requestCode);
        } catch (ActivityNotFoundException | SecurityException e) {
            updateWarning = "Android couldn’t open this app’s install permission settings.";
            pushUpdateStatus();
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == ALLOW_INSTALL) {
            if (getPackageManager().canRequestPackageInstalls()) launchInstaller();
            else updateWarning = "Allow update installs to continue. Your download is ready.";
            pushUpdateStatus();
        } else if (requestCode == MANAGE_INSTALL_PERMISSION) {
            updateWarning = null;
            pushUpdateStatus();
        } else {
            progressFiles.onResult(requestCode, resultCode, data);
        }
    }

    private final class UpdateControls {
        @JavascriptInterface public void refresh() { runOnUiThread(new Runnable() { @Override public void run() { pushUpdateStatus(); }}); }
        @JavascriptInterface public void check() { runOnUiThread(new Runnable() { @Override public void run() { checkUpdates(true); }}); }
        @JavascriptInterface public void install() { runOnUiThread(new Runnable() { @Override public void run() { prepareUpdate(); }}); }
        @JavascriptInterface public void managePermission() {
            runOnUiThread(new Runnable() {
                @Override public void run() {
                    if (active && updatePhase == UpdatePhase.IDLE) manageInstallPermission(MANAGE_INSTALL_PERMISSION);
                }
            });
        }
        @JavascriptInterface public void setAutomatic(boolean enabled) {
            runOnUiThread(new Runnable() { @Override public void run() {
                updates.setAutomatic(enabled);
                if (enabled) checkUpdates(false);
                pushUpdateStatus();
            }});
        }
    }

    private final class TouchFeedback {
        @JavascriptInterface
        public void pulse(String kind) {
            final int effect;
            if ("tap".equals(kind) || "rocket".equals(kind)) {
                effect = HapticFeedbackConstants.CLOCK_TICK;
            } else if ("match".equals(kind) || "made".equals(kind)) {
                effect = HapticFeedbackConstants.KEYBOARD_TAP;
            } else if ("combo".equals(kind)) {
                effect = HapticFeedbackConstants.CONTEXT_CLICK;
            } else if ("bomb".equals(kind)) {
                effect = HapticFeedbackConstants.LONG_PRESS;
            } else if ("rainbow".equals(kind)) {
                effect = Build.VERSION.SDK_INT >= 34 ? HapticFeedbackConstants.SEGMENT_TICK : HapticFeedbackConstants.VIRTUAL_KEY;
            } else if ("win".equals(kind)) {
                effect = Build.VERSION.SDK_INT >= 30 ? HapticFeedbackConstants.CONFIRM : HapticFeedbackConstants.LONG_PRESS;
            } else if ("reject".equals(kind)) {
                if (Build.VERSION.SDK_INT < 30) return;
                effect = HapticFeedbackConstants.REJECT;
            } else {
                return;
            }
            game.post(new Runnable() {
                @Override
                public void run() {
                    if (game.isAttachedToWindow()) game.performHapticFeedback(effect);
                }
            });
        }
    }

    private final class AssetClient extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            String target = request.getUrl().toString();
            return !START_PAGE.equals(target) && (request.isForMainFrame() ||
                    (!BONUS_PAGE.equals(target) && !CATCH_PAGE.equals(target)));
        }

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            if (!"https".equals(url.getScheme()) || !APP_ASSET_HOST.equals(url.getHost())) return notFound();
            String path = url.getPath();
            if (path == null) return notFound();
            String mime;
            String charset = null;
            switch (path) {
                case "/index.html":
                case "/candy-catch/index.html":
                case "/bonus.html": mime = "text/html"; charset = "UTF-8"; break;
                case "/style.css":
                case "/candy-catch/style.css":
                case "/bonus-intro.css":
                case "/coin-wallet.css":
                case "/bonus.css": mime = "text/css"; charset = "UTF-8"; break;
                case "/rainbow-drop-outline.svg":
                case "/atomic-jawbreaker-outline.svg": mime = "image/svg+xml"; charset = "UTF-8"; break;
                case "/candy-catch/recipes.js":
                case "/candy-catch/catch-rules.js":
                case "/candy-catch/game.js":
                case "/startup.js":
                case "/campaign.js":
                case "/campaign-expansion.js":
                case "/engine.js":
                case "/feedback.js":
                case "/progress.js":
                case "/tutorial.js":
                case "/bonus.js":
                case "/bonus-audio.js":
                case "/coin-wallet.js":
                case "/carmen-hearts.js":
                case "/carmen-motion.js":
                case "/carmen-rig.js":
                case "/game.js": mime = "text/javascript"; charset = "UTF-8"; break;
                case "/bricolage.woff2":
                case "/nunito-black.woff2":
                case "/dm-sans.woff2": mime = "font/woff2"; break;
                case "/alley.webp":
                case "/pier.webp":
                case "/square.webp":
                case "/art-berry.webp":
                case "/art-lemon.webp":
                case "/art-mint.webp":
                case "/art-violet.webp":
                case "/art-orange.webp":
                case "/art-blue.webp":
                case "/art-rainbow.webp":
                case "/art-soda-rocket.webp":
                case "/art-bonbon-bomb.webp":
                case "/art-bouncing-bonbon.webp":
                case "/art-atomic-jawbreaker.webp":
                case "/art-win-star.webp":
                case "/art-hammer.webp":
                case "/art-shuffle.webp":
                case "/art-sugar.webp":
                case "/art-candy-paint.webp":
                case "/art-extra-move.webp":
                case "/carmen-mascot.webp":
                case "/carmen-celebration.webp":
                case "/carmen-word-search.webp":
                case "/carmen-think.webp":
                case "/carmen-fist.webp":
                case "/carmen-stage.webp":
                case "/carmen-cheer.webp":
                case "/carmen-logo.webp": mime = "image/webp"; break;
                case "/shop-loop.ogg": mime = "audio/ogg"; break;
                case "/icon.png": mime = "image/png"; break;
                default:
                    if (!path.matches("/candy-catch/assets/[a-z0-9-]+\\.(webp|png|woff2)")) return notFound();
                    if (path.endsWith(".webp")) mime = "image/webp";
                    else if (path.endsWith(".png")) mime = "image/png";
                    else mime = "font/woff2";
                    break;
            }
            try {
                InputStream bytes = getAssets().open(path.substring(1));
                return new WebResourceResponse(mime, charset, bytes);
            } catch (IOException error) {
                return notFound();
            }
        }

        private WebResourceResponse notFound() {
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                    Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
        }
    }
}
