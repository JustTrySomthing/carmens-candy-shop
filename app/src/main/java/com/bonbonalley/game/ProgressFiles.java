package com.bonbonalley.game;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import org.json.JSONObject;

final class ProgressFiles {
    private static final int EXPORT = 109;
    private static final int IMPORT = 110;
    private static final int MAX_BYTES = 8 * 1024 * 1024;
    private final Activity activity;
    private final WebView game;
    private boolean busy;
    private byte[] exportBytes;

    ProgressFiles(Activity activity, WebView game) {
        this.activity = activity;
        this.game = game;
    }

    @JavascriptInterface
    public void exportSave(final String backup) {
        activity.runOnUiThread(new Runnable() {
            @Override public void run() {
                if (activity.isDestroyed() || busy) return;
                if (backup == null || backup.length() > MAX_BYTES) {
                    finish("tooLarge", "");
                    return;
                }
                byte[] bytes = backup.getBytes(StandardCharsets.UTF_8);
                if (bytes.length > MAX_BYTES) {
                    finish("tooLarge", "");
                    return;
                }
                exportBytes = bytes;
                Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("application/json");
                intent.putExtra(Intent.EXTRA_TITLE, "carmens-candy-shop-progress.json");
                open(intent, EXPORT);
            }
        });
    }

    @JavascriptInterface
    public void importSave() {
        activity.runOnUiThread(new Runnable() {
            @Override public void run() {
                if (activity.isDestroyed() || busy) return;
                Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("*/*");
                open(intent, IMPORT);
            }
        });
    }

    private void open(Intent intent, int request) {
        busy = true;
        try {
            activity.startActivityForResult(intent, request);
        } catch (ActivityNotFoundException | SecurityException error) {
            finish("error", "");
        }
    }

    void onResult(final int request, int result, Intent data) {
        if (request != EXPORT && request != IMPORT) return;
        if (result != Activity.RESULT_OK || data == null || data.getData() == null) {
            finish("canceled", "");
            return;
        }
        final Uri uri = data.getData();
        final byte[] snapshot = exportBytes;
        if (!"content".equals(uri.getScheme()) || request == EXPORT && snapshot == null) {
            finish("error", "");
            return;
        }
        new Thread(new Runnable() {
            @Override public void run() {
                try {
                    if (request == EXPORT) {
                        try (OutputStream out = activity.getContentResolver().openOutputStream(uri, "wt")) {
                            if (out == null) throw new IOException("No output stream");
                            out.write(snapshot);
                        }
                        finish("exported", "");
                    } else {
                        try (InputStream in = activity.getContentResolver().openInputStream(uri);
                             ByteArrayOutputStream output = new ByteArrayOutputStream()) {
                            if (in == null) throw new IOException("No input stream");
                            byte[] chunk = new byte[8192];
                            for (int size; (size = in.read(chunk)) != -1;) {
                                if (output.size() + size > MAX_BYTES) {
                                    finish("tooLarge", "");
                                    return;
                                }
                                output.write(chunk, 0, size);
                            }
                            finish("imported", new String(output.toByteArray(), StandardCharsets.UTF_8));
                        }
                    }
                } catch (IOException | SecurityException error) {
                    finish("error", "");
                }
            }
        }, "CandyShopProgress").start();
    }

    private void finish(final String status, final String data) {
        activity.runOnUiThread(new Runnable() {
            @Override public void run() {
                busy = false;
                exportBytes = null;
                if (activity.isDestroyed()) return;
                game.evaluateJavascript("window.carmenBackupFinished && window.carmenBackupFinished(" +
                    JSONObject.quote(status) + "," + JSONObject.quote(data) + ")", null);
            }
        });
    }
}
