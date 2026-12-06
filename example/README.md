# Widgets Example

An Expo dev-client app that loads `react-native-android-widgets` from the parent folder (`file:..`). It shows a wallet balance that you change in the app, and the home-screen widget updates to match. Tapping the widget fires `onWidgetClick` back in JS.

It can't run in Expo Go because the library includes native code.

## Android

From the repository root:

```sh
npm ci --prefix example
cd example
npx expo run:android
```

Then long-press the emulator's home screen → **Widgets** → **Widgets Example**, drag the widget out, open the app and change the balance.

If native code changed and the generated project looks stale:

```sh
npx expo prebuild --platform android --clean
npx expo run:android
```

The generated `android/` and `ios/` folders are build output and are ignored by git.
