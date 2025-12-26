# Krishi Mobile (React Native)

This folder contains the React Native app for Krishi. It is a single codebase
that builds Android and iOS apps from the same source.

## Setup

Install dependencies:

```sh
cd mobile
npm install
```

## Run (Android)

```sh
npm start
```

In a second terminal:

```sh
npm run android
```

## Run (iOS - macOS only)

```sh
bundle install
bundle exec pod install
npm run ios
```

## API Base URL

The API base URL is set in `mobile/src/config/api.ts`.

- Android emulator uses `http://10.0.2.2:5000/api`.
- iOS simulator uses `http://localhost:5000/api`.
- Physical devices must use your machine IP, for example:
  `http://192.168.1.20:5000/api`.

## Folder Structure

```
mobile/
  src/
    components/
    config/
    navigation/
    screens/
    services/
```
