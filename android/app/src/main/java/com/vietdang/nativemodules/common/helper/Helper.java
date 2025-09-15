package com.vietdang.nativemodules.common.helper;
import android.app.ActivityManager;
import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.net.ConnectivityManager;
import android.net.NetworkInfo;
import android.net.Uri;
import android.net.wifi.WifiInfo;
import android.net.wifi.WifiManager;
import android.provider.MediaStore;
import android.text.TextUtils;
import android.util.Base64;
import com.vietdang.nativemodules.common.emulator.EmulatorManager;
import java.io.ByteArrayOutputStream;
import java.util.List;
import java.util.Locale;

public class Helper {
    public static final String PRIVATE_REFERENCE_STORAGE = "properties.ini";
    public static final String DEVICE_SECRET_NUMBER = "NEW_UIID";

    public static boolean isAppInForeground(Context context) {
        /**
         We need to check if app is in foreground otherwise the app will crash.
         http://stackoverflow.com/questions/8489993/check-android-application-is-in-foreground-or-not
         **/
        ActivityManager activityManager = (ActivityManager) context.getSystemService(Context.ACTIVITY_SERVICE);
        if (activityManager == null) {
            return false;
        }
        List<ActivityManager.RunningAppProcessInfo> appProcesses =
                activityManager.getRunningAppProcesses();
        if (appProcesses == null) {
            return false;
        }
        final String packageName = context.getPackageName();
        for (ActivityManager.RunningAppProcessInfo appProcess : appProcesses) {
            if (appProcess.importance ==
                    ActivityManager.RunningAppProcessInfo.IMPORTANCE_FOREGROUND &&
                    appProcess.processName.equals(packageName)) {
                return true;
            }
        }
        return false;
    }

    /**
     * deviceModelUnique
     * build device model unique from software, hardware, manufacturer, model
     *
     * @return String
     */
    public static String deviceUniqueModel() {
        String buildDeviceName = Devices.getDeviceName();
        String hardwareVersion = Devices.getDeviceHardwareVersion();
        String serialNumber = Devices.getSerialNumber();
        return (buildDeviceName +
                hardwareVersion +
                serialNumber).toLowerCase();
    }

    /**
     * TODO: unique imei device
     *
     * @return
     */
//    public static String getNumberSecret() {
//        String numberSecret = "";
//        try {
//            String uniqueDeviceModel = deviceUniqueModel();
//            numberSecret = UUID.nameUUIDFromBytes(uniqueDeviceModel.getBytes()).toString();
//        } catch (Exception ex) {
//            ex.printStackTrace();
//        }
//        return numberSecret.toUpperCase();
//    }

    public static String getNumberSecret(Context context) {
        String imeiNumber = "";
        SharedPreferences sharedPref = null;
        if (context != null) {
            sharedPref = context.getSharedPreferences(
                    Helper.PRIVATE_REFERENCE_STORAGE, Context.MODE_PRIVATE);
        }
        if (sharedPref != null) {
            imeiNumber = sharedPref.getString(Helper.DEVICE_SECRET_NUMBER, "");
        }

        if (imeiNumber == null || imeiNumber.equals("")) {
            imeiNumber = DevicesUtils.getNumberSecretFromFile(context);
            if (imeiNumber == null || imeiNumber.equals("") || imeiNumber.equals("unknown") || imeiNumber.startsWith("0000000")) {
                imeiNumber = java.util.UUID.randomUUID().toString();
            }
        }

        //Fix cheater
        if (imeiNumber.contains("123456") || imeiNumber.contains("ABCDEF")) {
            imeiNumber = java.util.UUID.randomUUID().toString();
        }

        //save refer
        SharedPreferences.Editor editor = sharedPref.edit();
        editor.putString(Helper.DEVICE_SECRET_NUMBER, imeiNumber);
        editor.commit();
        //save file
        DevicesUtils.setNumberSecretToFile(context, imeiNumber);
        return imeiNumber;
    }

    public static String getCurrentBSSID(Context context) {
        String ssid = null;
        ConnectivityManager cm = (ConnectivityManager) context.getSystemService(Context.CONNECTIVITY_SERVICE);
        NetworkInfo networkInfo = cm.getActiveNetworkInfo();
        if (networkInfo == null) {
            return null;
        }

        if (networkInfo.isConnected()) {
            final WifiManager wifiManager = (WifiManager) context.getSystemService(Context.WIFI_SERVICE);
            final WifiInfo connectionInfo = wifiManager.getConnectionInfo();
            if (connectionInfo != null && !TextUtils.isEmpty(connectionInfo.getBSSID())) {
                ssid = connectionInfo.getBSSID();
            }
        }

        return ssid;
    }

    public static boolean isEmulator(Context context) {
        EmulatorManager mEmulatorManager = EmulatorManager.getInstance();
        return mEmulatorManager.isEmulator(context);
    }

    static public String getFacebookPageURL(Context context, String pageId) {
        PackageManager packageManager = context.getPackageManager();
        String FACEBOOK_URL = "https://www.facebook.com/" + pageId + "/";
        try {
            int versionCode = packageManager.getPackageInfo("com.facebook.katana", 0).versionCode;
            if (versionCode >= 3002850) { //newer versions of fb app
                return "fb://facewebmodal/f?href=" + FACEBOOK_URL;
            } else { //older versions of fb app
                return "fb://page/" + pageId;
            }
        } catch (PackageManager.NameNotFoundException e) {
            return FACEBOOK_URL; //normal web url
        }
    }

    /**
     * convertBase64ToBitMap
     *
     * @param base64 imageBase64 data string
     * @return Bitmap
     */
    public static Bitmap convertBase64ToBitmap(String base64) {
        byte[] imageAsBytes = Base64.decode(base64.getBytes(), Base64.DEFAULT);
        return BitmapFactory.decodeByteArray(imageAsBytes, 0, imageAsBytes.length);
    }

    /**
     * convertBase64ToBitmapBytes
     *
     * @param base64
     * @param format
     * @return byteArray
     */
    public static byte[] convertBase64ToBitmapBytes(String base64, Bitmap.CompressFormat format) {
        // Convert base64 string to bitmap
        Bitmap parsedBitmap = convertBase64ToBitmap(base64);
        // Init output buffer
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        // Detect specify format & compress
        if (format != null) {
            parsedBitmap.compress(format, 100, baos);
        } else {
            parsedBitmap.compress(Bitmap.CompressFormat.PNG, 100, baos);
        }
        return baos.toByteArray();
    }

    /**
     * getImageUriFromBitmap
     *
     * @param inContext
     * @param inImage
     * @return Uri
     */
    public static Uri getImageUriFromBitmap(Context inContext, Bitmap inImage) {
        ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        inImage.compress(Bitmap.CompressFormat.PNG, 100, bytes);
        String path = MediaStore.Images.Media.insertImage(inContext.getContentResolver(), inImage, "Title", null);
        return Uri.parse(path);
    }

    public static String bytesToAvailableUnit(long bytes) {
        if (bytes < 1024) // B
        {
            return String.format(Locale.getDefault(), "%fB", (double) bytes);
        } else if (bytes < 1024 * 1024) // KB
        {
            return String.format(Locale.getDefault(), "%.1fKB", (double) bytes / 1024);
        } else if (bytes < 1024 * 1024 * 1024) // MB
        {
            return String.format(Locale.getDefault(), "%.2fMB", (double) bytes / (1024 * 1024));
        } else // GB
        {
            return String.format(Locale.getDefault(), "%.3fGB", (double) bytes / (1024 * 1024 * 1024));
        }
    }

    public static long bytesTokKilobytes(long bytes) {
        return bytes / 1024;
    }

    public static Bitmap resizeImage(Bitmap image, int maxWidth, int maxHeight) {
        Bitmap newImage = null;
        if (image == null) {
            return null; // Can't load the image from the given path.
        }

        if (maxHeight > 0 && maxWidth > 0) {
            float width = image.getWidth();
            float height = image.getHeight();

            float ratio = Math.min((float) maxWidth / width, (float) maxHeight / height);

            int finalWidth = (int) (width * ratio);
            int finalHeight = (int) (height * ratio);
            newImage = Bitmap.createScaledBitmap(image, finalWidth, finalHeight, true);
        }

        return newImage;
    }

}

