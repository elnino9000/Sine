#!/bin/bash
# derle.sh <kodi.apk> <çıktı.apk>   İmza: $IMZA_DOSYA ve $IMZA_SIFRE (depoda tutulmaz)
set -euo pipefail
KOK="$(cd "$(dirname "$0")/.." && pwd)"; I=$(mktemp -d)
BT=$(ls -d "$ANDROID_HOME"/build-tools/* | sort -V | tail -1); AJ=$(ls -d "$ANDROID_HOME"/platforms/android-3[4-6] | sort -V | tail -1)/android.jar
java -jar "$APKTOOL" d -f -o "$I/k" "$1"
python3 "$KOK/arac/yama.py" "$I/k"
mkdir -p "$I/s" "$I/d"
javac -nowarn --release 11 -classpath "$AJ" -d "$I/s" "$KOK"/java/tv/sine/*.java
"$BT/d8" --lib "$AJ" --min-api 26 --output "$I/d" $(find "$I/s" -name '*.class')
java -jar "$APKTOOL" b "$I/k" -o "$I/a.apk"
N=$(unzip -l "$I/a.apk" | grep -c ' classes[0-9]*\.dex$')
mv "$I/d/classes.dex" "$I/classes$((N+1)).dex"; (cd "$I" && zip -q a.apk "classes$((N+1)).dex")
"$BT/zipalign" -f -p 4 "$I/a.apk" "$I/b.apk"
"$BT/apksigner" sign --ks "$IMZA_DOSYA" --ks-pass env:IMZA_SIFRE --out "$2" "$I/b.apk"
"$BT/apksigner" verify "$2"; "$BT/aapt2" dump badging "$2" | grep -E "^package|application-label:|native-code"; ls -la "$2"
