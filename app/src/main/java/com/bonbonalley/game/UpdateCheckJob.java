package com.bonbonalley.game;

import android.app.job.JobParameters;
import android.app.job.JobService;

public final class UpdateCheckJob extends JobService {
    @Override
    public boolean onStartJob(JobParameters params) {
        AppUpdates updates = new AppUpdates(this);
        if (!updates.automatic()) return false;
        updates.check(false, null, new AppUpdates.Finished() {
            @Override public void done(String error) { jobFinished(params, false); }
        });
        return true;
    }

    @Override
    public boolean onStopJob(JobParameters params) { return false; }
}
