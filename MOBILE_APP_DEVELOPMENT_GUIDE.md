# Clipzo Mobile App - Development Guide

## Overview
This is the React Native mobile application for Clipzo, focusing on Android-first development for the Indian market. The app allows users to create professional social media graphics using templates, with support for 12+ Indian languages.

## Tech Stack
- **Framework:** React Native 0.83.0
- **Navigation:** React Navigation v6
- **State Management:** Zustand
- **API Client:** Axios
- **Storage:** AsyncStorage
- **UI Components:** Custom components + React Native Paper (optional)
- **Canvas/Editor:** React Native SVG + React Native Skia (for advanced graphics)
- **Payments:** Razorpay React Native SDK

## Project Structure
```
ClipzoMobile/
├── android/                 # Android native code
├── ios/                     # iOS native code
├── src/
│   ├── screens/            # App screens
│   │   ├── Home/
│   │   ├── Templates/
│   │   ├── Editor/
│   │   ├── Profile/
│   │   └── Auth/
│   ├── components/         # Reusable components
│   │   ├── TemplateCard.tsx
│   │   ├── CategoryFilter.tsx
│   │   ├── EditorCanvas.tsx
│   │   └── PremiumBadge.tsx
│   ├── navigation/         # Navigation configuration
│   │   ├── AppNavigator.tsx
│   │   ├── AuthNavigator.tsx
│   │   └── TabNavigator.tsx
│   ├── services/           # API services
│   │   ├── api.ts
│   │   ├── templates.ts
│   │   ├── auth.ts
│   │   └── payment.ts
│   ├── store/              # Zustand stores
│   │   ├── useAuthStore.ts
│   │   ├── useTemplateStore.ts
│   │   └── useEditorStore.ts
│   ├── utils/              # Utility functions
│   │   ├── imageUtils.ts
│   │   ├── storage.ts
│   │   └── validation.ts
│   ├── types/              # TypeScript definitions
│   │   └── index.ts
│   ├── constants/          # App constants
│   │   └── index.ts
│   └── assets/             # Images, fonts, etc.
├── App.tsx                 # Root component
└── package.json
```

## Setup Instructions

### Prerequisites
- Node.js >= 18.x
- npm or yarn
- Android Studio (for Android development)
- JDK 17
- Android SDK
- Xcode (for iOS development on Mac)

### Installation

1. **Install dependencies:**
   ```bash
   cd ClipzoMobile
   npm install
   ```

2. **Install iOS dependencies (Mac only):**
   ```bash
   cd ios
   pod install
   cd ..
   ```

3. **Configure Android:**
   - Open `android/` in Android Studio
   - Wait for Gradle sync
   - Configure SDK paths if needed

4. **Configure environment:**
   Create `.env` file in root:
   ```
   API_BASE_URL=https://clipzolanding-1022196473572.us-central1.run.app
   RAZORPAY_KEY=rzp_test_your_key_here
   ```

### Running the App

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

**Start Metro bundler separately:**
```bash
npm start
```

## Feature Implementation Status

### Phase 1: MVP (Months 1-3)
- [x] Project setup with React Native
- [x] Core types and constants
- [x] State management (Zustand)
- [ ] Navigation structure
- [ ] Authentication screens (Login/Register)
- [ ] Home screen with template categories
- [ ] Template browsing and search
- [ ] Basic template editor
- [ ] User profile management
- [ ] Payment integration (Razorpay)
- [ ] Export to PNG/JPG
- [ ] Social sharing (WhatsApp, Instagram, Facebook)

### Phase 2: India Differentiation (Months 4-6)
- [ ] Regional language support (Hindi, Tamil, Telugu, etc.)
- [ ] Indian font rendering (Devanagari, Tamil scripts)
- [ ] Festival calendar integration
- [ ] Business profile system
- [ ] Offline template caching
- [ ] 2G/3G network optimization

### Phase 3: Advanced Features (Months 7-12)
- [ ] Advanced editor (layers, filters, effects)
- [ ] AI background removal
- [ ] Smart resize (multiple dimensions)
- [ ] Template marketplace
- [ ] Collaboration features
- [ ] Content scheduler

## Key Screens

### 1. Home Screen
- Featured templates carousel
- Category filters
- Search functionality
- Quick actions (Create new, My designs)
- Premium upgrade CTA

### 2. Templates Screen
- Grid/List view toggle
- Category filtering
- Language filtering
- Premium/Free badge
- Template preview
- Quick customization

### 3. Editor Screen
- Canvas with zoom/pan
- Text editing toolbar
- Image picker
- Color picker
- Font selector
- Layer management
- Undo/Redo
- Preview mode
- Export options

### 4. Profile Screen
- User information
- Subscription status
- Business profile setup
- My designs library
- Settings
- Language preferences
- Logout

### 5. Auth Screens
- Login with email/Google/Facebook
- Registration
- Password reset
- Onboarding flow

## API Integration

### Base Configuration
```typescript
// src/services/api.ts
import axios from 'axios';
import { API_BASE_URL } from '../constants';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### Endpoints to Implement
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/templates` - Fetch templates
- `GET /api/templates/:id` - Get template details
- `POST /api/designs` - Save design
- `GET /api/designs` - Get user's designs
- `POST /api/payment/create-order` - Create Razorpay order
- `POST /api/payment/verify` - Verify payment

## Offline Support

### Template Caching Strategy
```typescript
// src/services/cache.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNFS from 'react-native-fs';

export const cacheTemplate = async (template: Template) => {
  // Store template metadata
  await AsyncStorage.setItem(
    `template_${template.id}`,
    JSON.stringify(template)
  );

  // Download and cache template thumbnail
  const downloadPath = `${RNFS.DocumentDirectoryPath}/templates/${template.id}.jpg`;
  await RNFS.downloadFile({
    fromUrl: template.thumbnail,
    toFile: downloadPath,
  }).promise;
};
```

### Network Optimization
- Implement image lazy loading
- Use lower resolution thumbnails for previews
- Compress images before upload
- Implement retry logic for failed requests
- Show cached content when offline

## Payment Integration

### Razorpay Setup
```bash
npm install react-native-razorpay
```

```typescript
// src/services/payment.ts
import RazorpayCheckout from 'react-native-razorpay';

export const initiatePayment = async (amount: number) => {
  const options = {
    description: 'Clipzo Premium Subscription',
    image: 'https://clipzo.com/logo.png',
    currency: 'INR',
    key: RAZORPAY_KEY,
    amount: amount * 100, // Amount in paise
    name: 'Clipzo',
    prefill: {
      email: user.email,
      contact: user.phone,
      name: user.name,
    },
    theme: { color: '#FF4B2B' },
  };

  try {
    const data = await RazorpayCheckout.open(options);
    // Verify payment on backend
    await verifyPayment(data);
  } catch (error) {
    console.error('Payment failed:', error);
  }
};
```

## Performance Optimization

### Image Optimization
- Use `react-native-fast-image` for better caching
- Implement progressive image loading
- Use WebP format for smaller sizes
- Lazy load images outside viewport

### Bundle Size Optimization
- Enable Hermes engine (already enabled by default)
- Use ProGuard for Android release builds
- Remove unused dependencies
- Code splitting for large features

### Memory Management
- Clear image cache periodically
- Release canvas resources when not in use
- Implement pagination for template lists
- Use `FlatList` with proper optimization

## Testing

### Unit Testing
```bash
npm install --save-dev jest @testing-library/react-native
npm test
```

### E2E Testing
```bash
npm install --save-dev detox
# Configure Detox for Android/iOS
```

## Build & Release

### Android APK (Debug)
```bash
cd android
./gradlew assembleDebug
```

### Android APK (Release)
```bash
cd android
./gradlew assembleRelease
```

### Android App Bundle (for Play Store)
```bash
cd android
./gradlew bundleRelease
```

### iOS Archive (for App Store)
```bash
cd ios
xcodebuild -workspace ClipzoMobile.xcworkspace -scheme ClipzoMobile archive
```

## Deployment

### Play Store Release Checklist
- [ ] Update version in `android/app/build.gradle`
- [ ] Generate signed APK/AAB
- [ ] Create app listing (screenshots, description)
- [ ] Set up content rating
- [ ] Configure pricing & distribution
- [ ] Submit for review

### App Store Release Checklist
- [ ] Update version in Xcode
- [ ] Create app icons (all sizes)
- [ ] Generate screenshots
- [ ] Submit for TestFlight
- [ ] Submit for App Store review

## Monitoring & Analytics

### Firebase Setup
```bash
npm install @react-native-firebase/app
npm install @react-native-firebase/analytics
npm install @react-native-firebase/crashlytics
```

### Track Key Events
- App opens
- Template views
- Template customizations
- Exports
- Shares
- Premium upgrades
- Errors/crashes

## Next Steps

1. **Week 1-2:** Complete navigation and basic screens
2. **Week 3-4:** Implement template browsing and caching
3. **Week 5-6:** Build core editor functionality
4. **Week 7-8:** Add authentication and payments
5. **Week 9-10:** Implement export and sharing
6. **Week 11-12:** Testing, optimization, and beta release

## Resources

- [React Native Docs](https://reactnative.dev/)
- [React Navigation Docs](https://reactnavigation.org/)
- [Razorpay React Native](https://razorpay.com/docs/payment-gateway/mobile-sdks/react-native/)
- [Android Publishing Guide](https://reactnative.dev/docs/signed-apk-android)
- [iOS Publishing Guide](https://reactnative.dev/docs/publishing-to-app-store)

## Support

For development questions:
- Internal Slack: #clipzo-mobile-dev
- Email: dev@clipzo.com

---

**Last Updated:** December 12, 2025
**Maintained by:** Clipzo Mobile Team
