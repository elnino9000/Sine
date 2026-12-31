#!/bin/bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TEMP=$(mktemp -d)
BT=$(ls -d "$ANDROID_HOME"/build-tools/* | sort -V | tail -1)
AJ=$(ls -d "$ANDROID_HOME"/platforms/android-3[4-6] | sort -V | tail -1)/android.jar
N="${GITHUB_RUN_NUMBER:-14}"
ABI=arm64-v8a
FLAGS=()
if [[ -n "${DENEME:-}" ]]; then ABI=x86_64; FLAGS+=(--debug-mode); fi
VLC="${VLC_AAR:-$TEMP/vlc.aar}"
if [[ ! -f "$VLC" ]]; then
  curl -fLsS --retry 3 https://repo.maven.apache.org/maven2/org/videolan/android/libvlc-all/3.6.5/libvlc-all-3.6.5.aar -o "$VLC"
fi
echo "6a15a1f7acd0738a31acce0c7e5eb6f5f340b62e6b64d8f83df547da56a44b47  $VLC" | sha256sum -c -
mkdir -p "$TEMP"/{assets/sine,res/drawable-nodpi,classes,dex,lib}
cp "$ROOT"/web/* "$TEMP/assets/sine/"
if [[ -n "${DENEME:-}" ]]; then
  sed -i "/^ana();$/r $ROOT/deneme/player.js" "$TEMP/assets/sine/a.js"
fi
cp "$ROOT/arac/simge/xxxhdpi.png" "$TEMP/res/drawable-nodpi/sine.png"
unzip -q "$VLC" classes.jar "jni/$ABI/*" -d "$TEMP"
mv "$TEMP/jni/$ABI" "$TEMP/lib/"
if [[ -z "${DENEME:-}" ]]; then
  unzip -q "$VLC" "jni/armeabi-v7a/*" -d "$TEMP"
  mv "$TEMP/jni/armeabi-v7a" "$TEMP/lib/"
fi
"$BT/aapt2" compile --dir "$TEMP/res" -o "$TEMP/resources.zip"
"$BT/aapt2" link -I "$AJ" --manifest "$ROOT/arac/AndroidManifest.xml" --min-sdk-version 30 --target-sdk-version 34 --version-code "$((2103000+N))" --version-name "${SINE_VERSION:-1.0.$N}" "${FLAGS[@]}" -A "$TEMP/assets" -o "$TEMP/base.apk" "$TEMP/resources.zip"
javac -nowarn --release 11 -classpath "$AJ:$TEMP/classes.jar" -d "$TEMP/classes" "$ROOT"/java/tv/sine/*.java
"$BT/d8" --lib "$AJ" --min-api 30 --output "$TEMP/dex" "$TEMP/classes.jar" $(find "$TEMP/classes" -name '*.class')
(cd "$TEMP"; zip -qr base.apk lib; cd dex; zip -q ../base.apk classes*.dex)
"$BT/zipalign" -f 4 "$TEMP/base.apk" "$TEMP/ready.apk"
"$BT/apksigner" sign --ks "$IMZA_DOSYA" --ks-pass env:IMZA_SIFRE --out "$1" "$TEMP/ready.apk"
"$BT/apksigner" verify "$1"
"$BT/aapt2" dump badging "$1" | grep -E "^package|^native-code"
