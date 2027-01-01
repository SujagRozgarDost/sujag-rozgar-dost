package com.sujag.rozgardost;
import android.app.*;
import android.app.job.*;
import android.content.*;
import android.os.Build;
import java.io.*;
import java.net.*;
import java.text.SimpleDateFormat;
import java.util.*;
import org.json.*;
public class DailyJobService extends JobService {
    @Override public boolean onStartJob(final JobParameters p) {
        new Thread(new Runnable(){ public void run(){
            try {
                HttpURLConnection c=(HttpURLConnection)new URL("https://sujagrozgardost.github.io/sujag-rozgar-dost/jobs.json").openConnection();
                c.setConnectTimeout(15000); c.setReadTimeout(15000);
                BufferedReader r=new BufferedReader(new InputStreamReader(c.getInputStream(),"UTF-8"));
                StringBuilder sb=new StringBuilder(); String line;
                while((line=r.readLine())!=null) sb.append(line);
                JSONArray jobs=new JSONObject(sb.toString()).optJSONArray("jobs");
                String today=new SimpleDateFormat("yyyy-MM-dd",Locale.US).format(new Date());
                int open=0; int closing=0; String recent="";
                java.util.Calendar cal=java.util.Calendar.getInstance(); cal.add(java.util.Calendar.DATE,3);
                String soon=new SimpleDateFormat("yyyy-MM-dd",Locale.US).format(cal.getTime());
                if(jobs!=null) for(int i=0;i<jobs.length();i++){
                    JSONObject j=jobs.optJSONObject(i); if(j==null) continue;
                    if(j.optString("lastDate","").compareTo(today)>=0){ open++; if(j.optString("lastDate","").compareTo(soon)<=0) closing++;
                        if(recent.length()<80) recent+=(recent.isEmpty()?"":", ")+j.optString("title",""); }
                }
                android.content.SharedPreferences sp=getSharedPreferences("srd",MODE_PRIVATE);
                String lastDay=sp.getString("lastNotifyDay","");
                int lastOpen=sp.getInt("lastOpen",-1);
                boolean first=!sp.getBoolean("welcomed",false);
                if(first || (!today.equals(lastDay) && (open!=lastOpen || closing>0))){
                    notifyUser(open,recent,closing);
                    sp.edit().putBoolean("welcomed",true).putString("lastNotifyDay",today).putInt("lastOpen",open).apply();
                }
            } catch(Exception e) {}
            jobFinished(p,false);
        }}).start();
        return true;
    }
    @Override public boolean onStopJob(JobParameters p){ return true; }
    private void notifyUser(int open,String recent,int closing){
        NotificationManager nm=(NotificationManager)getSystemService(NOTIFICATION_SERVICE);
        if(Build.VERSION.SDK_INT>=26){
            nm.createNotificationChannel(new NotificationChannel("jobs","Job alerts",NotificationManager.IMPORTANCE_DEFAULT));
        }
        Intent i=new Intent(this,MainActivity.class);
        PendingIntent pi=PendingIntent.getActivity(this,0,i,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);
        Notification.Builder b=Build.VERSION.SDK_INT>=26?new Notification.Builder(this,"jobs"):new Notification.Builder(this);
        b.setSmallIcon(getResources().getIdentifier("ic_launcher","mipmap",getPackageName()))
         .setContentTitle("Sujag Rozgar Dost — Every Job, On Time")
         .setContentText(open+" jobs are open"+(closing>0?", "+closing+" closing soon":"")+". Recent: "+recent)
         .setStyle(new Notification.BigTextStyle().bigText(open+" jobs are open"+(closing>0?", "+closing+" closing soon. Apply before the last date":"")+". Recent: "+recent))
         .setContentIntent(pi).setAutoCancel(true);
        nm.notify(1,b.build());
    }
    public static void schedule(Context ctx){
        JobScheduler js=(JobScheduler)ctx.getSystemService(JOB_SCHEDULER_SERVICE);
        JobInfo info=new JobInfo.Builder(1,new ComponentName(ctx,DailyJobService.class))
            .setPeriodic(24*60*60*1000L).setPersisted(true)
            .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).build();
        js.schedule(info);
        if(ctx.getSharedPreferences("srd",MODE_PRIVATE).getBoolean("welcomed",false)) return;
        JobInfo once=new JobInfo.Builder(2,new ComponentName(ctx,DailyJobService.class))
            .setMinimumLatency(60*1000L).setOverrideDeadline(5*60*1000L)
            .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).build();
        js.schedule(once);
    }
}
