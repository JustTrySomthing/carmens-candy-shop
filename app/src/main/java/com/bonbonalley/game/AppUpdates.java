package com.bonbonalley.game;

import android.app.job.JobInfo;
import android.app.job.JobScheduler;
import android.content.ComponentName;
import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.os.Build;
import android.util.Log;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Arrays;
import java.util.HashSet;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import javax.net.ssl.HttpsURLConnection;
import org.json.JSONObject;

final class AppUpdates {
    static final String REPOSITORY = "https://github.com/JustTrySomthing/carmens-candy-shop";
    static final long DAY = 24L * 60 * 60 * 1000;
    private static final int JOB_ID = 214;
    private static final int APK_LIMIT = 25 * 1024 * 1024;
    private static final ExecutorService WORK = Executors.newSingleThreadExecutor();
    private final Context app;
    private final SharedPreferences prefs;

    AppUpdates(Context context) {
        app = context.getApplicationContext();
        prefs = app.getSharedPreferences("app_updates", Context.MODE_PRIVATE);
    }

    boolean automatic() { return prefs.getBoolean("automatic", true); }

    void setAutomatic(boolean enabled) {
        prefs.edit().putBoolean("automatic", enabled).apply();
        schedule();
    }

    void schedule() {
        JobScheduler jobs = app.getSystemService(JobScheduler.class);
        if (jobs == null) return;
        try {
            if (!automatic()) {
                jobs.cancel(JOB_ID);
            } else if (jobs.getPendingJob(JOB_ID) == null) {
                int result = jobs.schedule(new JobInfo.Builder(JOB_ID, new ComponentName(app, UpdateCheckJob.class))
                        .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
                        .setPeriodic(DAY)
                        .setPersisted(true)
                        .build());
                if (result != JobScheduler.RESULT_SUCCESS) {
                    Log.w("CandyShopUpdates", "Android did not schedule the daily update check");
                }
            }
        } catch (SecurityException | IllegalArgumentException | IllegalStateException error) {
            Log.w("CandyShopUpdates", "Daily update scheduling is unavailable", error);
        }
    }

    String installedName() {
        try { return installed(0).versionName; }
        catch (PackageManager.NameNotFoundException e) { return ""; }
    }

    boolean available() {
        try { return prefs.getLong("release_code", 0) > code(installed(0)); }
        catch (PackageManager.NameNotFoundException e) { return false; }
    }

    String releaseName() { return prefs.getString("release_name", ""); }
    boolean ready() {
        return available() && prefs.getLong("ready_code", 0) == prefs.getLong("release_code", 0) && packageFile(app).isFile();
    }

    static File packageFile(Context context) { return new File(context.getCacheDir(), "carmens-update.apk"); }

    interface Finished { void done(String error); }

    void check(boolean manual, Runnable onDownload, Finished finished) {
        WORK.execute(new Runnable() {
            @Override public void run() {
            String error = null;
            try {
                long elapsed = System.currentTimeMillis() - prefs.getLong("checked_at", 0);
                if (manual || (automatic() && (elapsed < 0 || elapsed >= DAY))) {
                    fetchRelease();
                    prefs.edit().putLong("checked_at", System.currentTimeMillis()).apply();
                    if (available()) {
                        if (manual) ensureStaged(onDownload);
                        else if (automatic() && !ready()) download();
                    }
                }
            } catch (Exception e) {
                error = available() ? "Update available. Use the install button to try again."
                        : "Couldn’t check for updates. Try again when you’re online.";
            }
            finished.done(error);
            }
        });
    }

    void prepareInstall(Finished finished) {
        WORK.execute(new Runnable() {
            @Override public void run() {
            String error = null;
            try {
                ensureStaged(null);
            } catch (Exception e) {
                prefs.edit().remove("ready_code").apply();
                error = "The update couldn’t be verified or downloaded. Check for updates and try again.";
            }
            finished.done(error);
            }
        });
    }

    private void ensureStaged(Runnable onDownload) throws Exception {
        if (ready()) {
            try {
                File apk = packageFile(app);
                verifyDigest(apk, prefs.getString("sha256", ""));
                verify(apk, prefs.getLong("release_code", 0));
                return;
            } catch (Exception invalid) {
                prefs.edit().remove("ready_code").apply();
            }
        }
        if (onDownload != null) onDownload.run();
        download();
    }

    private void fetchRelease() throws Exception {
        String json;
        HttpsURLConnection connection = open(REPOSITORY + "/releases/latest/download/update.json");
        try (InputStream input = connection.getInputStream(); ByteArrayOutputStream output = new ByteArrayOutputStream()) {
            copy(input, output, 8192);
            json = new String(output.toByteArray(), StandardCharsets.UTF_8);
        } finally {
            connection.disconnect();
        }

        JSONObject release = new JSONObject(json);
        long version = release.getLong("versionCode");
        String name = release.getString("versionName");
        String digest = release.getString("sha256");
        if (!name.matches("[0-9]+(\\.[0-9]+){1,3}") || !digest.matches("[a-f0-9]{64}") || version <= 0) {
            throw new IOException("Invalid release metadata");
        }
        if (version <= code(installed(0))) {
            prefs.edit().remove("release_code").remove("release_name").remove("sha256").remove("ready_code").apply();
            packageFile(app).delete();
        } else {
            prefs.edit().putLong("release_code", version).putString("release_name", name).putString("sha256", digest).apply();
        }
    }

    private void download() throws Exception {
        if (!available()) throw new IOException("No newer release");
        long version = prefs.getLong("release_code", 0);
        String name = releaseName();
        String digest = prefs.getString("sha256", "");
        File pending = File.createTempFile("carmens-update-", ".apk", app.getCacheDir());
        try {
            HttpsURLConnection connection = open(REPOSITORY + "/releases/download/v" + name + "/carmens-candy-shop.apk");
            try (InputStream input = connection.getInputStream(); FileOutputStream output = new FileOutputStream(pending)) {
                copy(input, output, APK_LIMIT);
            } finally {
                connection.disconnect();
            }
            verifyDigest(pending, digest);
            verify(pending, version);
            if (!pending.renameTo(packageFile(app))) throw new IOException("Cannot stage APK");
            prefs.edit().putLong("ready_code", version).apply();
        } finally {
            pending.delete();
        }
    }

    private static void verifyDigest(File apk, String expected) throws Exception {
        MessageDigest sha = MessageDigest.getInstance("SHA-256");
        try (InputStream input = new java.io.FileInputStream(apk)) {
            byte[] block = new byte[8192];
            for (int n; (n = input.read(block)) != -1;) sha.update(block, 0, n);
        }
        StringBuilder hex = new StringBuilder();
        for (byte value : sha.digest()) hex.append(String.format(java.util.Locale.ROOT, "%02x", value & 255));
        if (!expected.contentEquals(hex)) throw new IOException("Unexpected checksum");
    }

    @SuppressWarnings("deprecation")
    private void verify(File apk, long version) throws Exception {
        int flags = Build.VERSION.SDK_INT >= 28 ? PackageManager.GET_SIGNING_CERTIFICATES : PackageManager.GET_SIGNATURES;
        PackageInfo candidate = app.getPackageManager().getPackageArchiveInfo(apk.getAbsolutePath(), flags);
        PackageInfo installed = installed(flags);
        if (candidate == null || !app.getPackageName().equals(candidate.packageName) ||
                code(candidate) != version || code(candidate) <= code(installed) ||
                !new HashSet<>(Arrays.asList(signers(candidate))).equals(new HashSet<>(Arrays.asList(signers(installed)))) ||
                signers(candidate).length == 0) {
            throw new IOException("APK identity does not match");
        }
    }

    private PackageInfo installed(int flags) throws PackageManager.NameNotFoundException {
        return app.getPackageManager().getPackageInfo(app.getPackageName(), flags);
    }

    @SuppressWarnings("deprecation")
    private static long code(PackageInfo info) {
        return Build.VERSION.SDK_INT >= 28 ? info.getLongVersionCode() : info.versionCode;
    }

    @SuppressWarnings("deprecation")
    private static Signature[] signers(PackageInfo info) {
        Signature[] signatures = Build.VERSION.SDK_INT >= 28
                ? (info.signingInfo == null ? null : info.signingInfo.getApkContentsSigners())
                : info.signatures;
        return signatures == null ? new Signature[0] : signatures;
    }

    private static void copy(InputStream input, java.io.OutputStream output, int limit) throws IOException {
        byte[] buffer = new byte[8192];
        int total = 0;
        for (int n; (n = input.read(buffer)) != -1;) {
            total += n;
            if (total > limit) throw new IOException("Release file too large");
            output.write(buffer, 0, n);
        }
    }

    private static HttpsURLConnection open(String address) throws IOException {
        URL url = new URL(address);
        for (int hop = 0; hop < 5; hop++) {
            String host = url.getHost();
            if (!"https".equals(url.getProtocol()) || url.getUserInfo() != null ||
                    !(host.equals("github.com") || host.equals("release-assets.githubusercontent.com") ||
                      host.equals("objects.githubusercontent.com") || host.equals("github-releases.githubusercontent.com"))) {
                throw new IOException("Unexpected release host");
            }
            HttpsURLConnection connection = (HttpsURLConnection) url.openConnection();
            connection.setInstanceFollowRedirects(false);
            connection.setConnectTimeout(10000);
            connection.setReadTimeout(15000);
            connection.setRequestProperty("User-Agent", "Carmens-Candy-Shop");
            int status = connection.getResponseCode();
            if (status == 200) return connection;
            String location = connection.getHeaderField("Location");
            connection.disconnect();
            if (location == null || status < 300 || status >= 400) throw new IOException("Release request failed");
            url = new URL(url, location);
        }
        throw new IOException("Too many redirects");
    }
}
