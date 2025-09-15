package com.vietdang;

import android.app.Application;

import com.facebook.react.PackageList;
import com.facebook.react.ReactPackage;

import java.util.List;

public class PackageManager {
    static List<ReactPackage> platformPackages = null;

    public static List<ReactPackage> getPlatformPackage(Application application) {
        if (PackageManager.platformPackages != null) {
            return PackageManager.platformPackages;
        }

        List<ReactPackage> packages = new PackageList(application).getPackages();
        PackageManager.platformPackages = packages;

        return PackageManager.platformPackages;
    }
}