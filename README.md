# EventHub — Mobile & Web Frontend (Expo SDK 54)

EventHub is an interactive event discovery, calendar, ticketing, and map exploration mobile & web application built with **React Native + Expo SDK 54**, supporting **Expo Go (iOS / Android)** and **Expo Web**.

## Features Implemented

- **Splash & Onboarding**: Brand splash transition and 3-step interactive onboarding carousel.
- **Authentication & Verification**: Sign In (`Remember Me`, password toggle, Google/Facebook SSO), Sign Up, 4-digit OTP Verification with live resend countdown, and Reset Password.
- **Home & 3D Slide Drawer**: Location picker (`expo-location` GPS + preset cities), category filters (`Sports`, `Music`, `Food`, `Art`), `Upcoming Events`, `Invite your friends` promo banner, `Nearby You`, floating `+` event creator FAB, and animated `Menu White` 3D slide drawer (`My Profile`, `Message`, `Calendar`, `Bookmark`, `Contact Us`, `Settings`, `Helps & FAQs`, `Sign Out`, `Upgrade Pro`).
- **Interactive Map (iOS & Web)**:
  - **iOS / Android (Expo Go)**: Native `react-native-maps` (`mutedStandard` style on iOS Apple Maps, zero API key needed) with custom category pins, GPS centering (`expo-location`), search, and synchronized snap-scrolling event preview cards.
  - **Web**: Interactive Leaflet + CartoDB Light street map synchronized bi-directionally with the event carousel and GPS locate control.
- **Search, Filter & Events**: Live keyword search, `See All Events`, interactive multi-filter bottom sheet (categories, time/date presets, city picker, dual-thumb price range slider with histogram), `UPCOMING` / `PAST EVENTS` empty & populated states, and interactive monthly `Calendar`.
- **Profiles, Notifications & Social**: User `My Profile` (Edit Profile + Interest tags), `Organizer Profile` (`Follow`, `Messages`, `ABOUT` / `EVENT` / `REVIEWS` tabs + write review), `Notifications` (Accept/Reject invites + empty state toggle), `Bookmarks`, `Invite Friend` sheet, and `Share with friends` sheet (`expo-clipboard` + native Share).

## Getting Started

```bash
# Install dependencies
npm install

# Run on Expo Go (iOS / Android)
npm start

# Run on Web
npm run web
```

## Verification

```bash
npx tsc --noEmit
npx expo install --check
npx expo-doctor
npx expo export --platform ios
npx expo export --platform web
```

> Previous v1 prototype source is preserved in `archived/`.
