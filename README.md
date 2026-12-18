# EarnBuzz BD

A fresh Cordova starter app for the EarnBuzz BD concept.

## Important
This is a UI prototype only. It does **not** show real ads, award cash-equivalent points, authenticate users, or process withdrawals. Do not promise users earnings until an ad provider has explicitly approved cash rewards and the backend/payment flow is implemented.

## Build
Install Node.js and Cordova, then run:

```bash
npm install -g cordova
cordova platform add android
cordova build android
```

The debug APK is usually generated under `platforms/android/app/build/outputs/apk/debug/`.

## Next production requirements
1. Select an ad network that explicitly permits cash rewards in rewarded ads, and obtain publisher approval.
2. Integrate its official Android SDK; never fake an ad-completion callback.
3. Add Firebase Authentication and Firestore security rules or a trusted backend.
4. Validate rewards server-side using the ad network's verification callbacks.
5. Add admin authentication, anti-fraud controls, withdrawal review, and compliant bKash/Nagad disbursement.
6. Publish a privacy policy, terms, and clear reward/withdrawal conditions.
