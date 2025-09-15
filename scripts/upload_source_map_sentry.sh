#!/bin/bash
RELEASE_NAME_PREFIX=$(cat ./android/app/build.gradle | grep -o "applicationId \".*" | cut -d " " -f 2 | sed -e "s/\"//g")
RELEASE_NAME=$(cat ./android/app/build.gradle | grep -o "versionName \".*" | cut -d " " -f 2 | sed -e "s/\"//g")
STRING_SCRIPT=$(grep "versionCode" ./android/app/build.gradle | awk '{print $2}')
IFS=' ' read -ra strarr <<< "$STRING_SCRIPT"
DISTRIBUTION_NAME="${strarr[0]}"

echo "applicationId  ${RELEASE_NAME_PREFIX}"
echo "android versionName ${RELEASE_NAME}"
echo "android versionCode ${DISTRIBUTION_NAME}"
echo "files sentry ${RELEASE_NAME_PREFIX}@${RELEASE_NAME}+${DISTRIBUTION_NAME}"

node_modules/.bin/react-native bundle \
    --dev false \
    --platform android \
    --entry-file index.js \
    --reset-cache \
    --bundle-output index.bundle \
    --sourcemap-output index.bundle-plain.map

node_modules/hermes-engine/osx-bin/hermesc -O -emit-binary -out android-release.bundle.hbc index.bundle -output-source-map

node node_modules/react-native/scripts/compose-source-maps.js index.bundle-plain.map android-release.bundle.hbc.map -o index.bundle.map

node_modules/@sentry/cli/bin/sentry-cli releases \
    files "${RELEASE_NAME_PREFIX}@${RELEASE_NAME}+${DISTRIBUTION_NAME}" \
    upload-sourcemaps \
    --dist ${DISTRIBUTION_NAME} \
    --strip-prefix /path/to/project/root \
    index.bundle index.bundle.map

rm android-release.bundle.hbc android-release.bundle.hbc.map index.bundle index.bundle-plain.map index.bundle.map

node_modules/.bin/react-native bundle \
    --dev false \
    --platform ios \
    --entry-file index.js \
    --reset-cache \
    --bundle-output index.bundle \
    --sourcemap-output index.bundle.map --minify false

node_modules/@sentry/cli/bin/sentry-cli releases \
    files "com.vietdang.mobileapp@${RELEASE_NAME}+${DISTRIBUTION_NAME}" \
    upload-sourcemaps \
    --dist ${DISTRIBUTION_NAME} \
    --strip-prefix /path/to/project/root \
    index.bundle index.bundle.map

rm index.bundle index.bundle.map