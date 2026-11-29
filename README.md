# Secure QR
Last Dependencies update:  04.2026
Last Edit: 11.2025 <br>
Language: Typescript React Capacitor with Vite<br>
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=ChristianScheub_Typescript_Capacitor_SecureQR&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=ChristianScheub_Typescript_Capacitor_SecureQR)
[![Security Rating](https://sonarcloud.io/api/project_badges/measure?project=ChristianScheub_Typescript_Capacitor_SecureQR&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=ChristianScheub_Typescript_Capacitor_SecureQR) 
[![Vulnerabilities](https://sonarcloud.io/api/project_badges/measure?project=ChristianScheub_Typescript_Capacitor_SecureQR&metric=vulnerabilities)](https://sonarcloud.io/summary/new_code?id=ChristianScheub_Typescript_Capacitor_SecureQR)
[![Maintainability Rating](https://sonarcloud.io/api/project_badges/measure?project=ChristianScheub_Typescript_Capacitor_SecureQR&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=ChristianScheub_Typescript_Capacitor_SecureQR)

[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=ChristianScheub_Typescript_Capacitor_SecureQR&metric=coverage)](https://sonarcloud.io/summary/new_code?id=ChristianScheub_Typescript_Capacitor_SecureQR)
[![Lines of Code](https://sonarcloud.io/api/project_badges/measure?project=ChristianScheub_Typescript_Capacitor_SecureQR&metric=ncloc)](https://sonarcloud.io/summary/new_code?id=ChristianScheub_Typescript_Capacitor_SecureQR)
[![Bugs](https://sonarcloud.io/api/project_badges/measure?project=ChristianScheub_Typescript_Capacitor_SecureQR&metric=bugs)](https://sonarcloud.io/summary/new_code?id=ChristianScheub_Typescript_Capacitor_SecureQR)
[![Code Smells](https://sonarcloud.io/api/project_badges/measure?project=ChristianScheub_Typescript_Capacitor_SecureQR&metric=code_smells)](https://sonarcloud.io/summary/new_code?id=ChristianScheub_Typescript_Capacitor_SecureQR) 
[![Duplicated Lines (%)](https://sonarcloud.io/api/project_badges/measure?project=ChristianScheub_Typescript_Capacitor_SecureQR&metric=duplicated_lines_density)](https://sonarcloud.io/summary/new_code?id=ChristianScheub_Typescript_Capacitor_SecureQR)

Secure QR is a practical application for encrypting texts such as passwords and generating a QR code. This can then be decrypted again using the app.

Google Play Store: https://play.google.com/store/apps/details?id=de.scheub.secureqr&pli=1

Apple App Store: https://apps.apple.com/de/app/secure-qr/id6739471935

Galaxy App Store: https://apps.samsung.com/appquery/appDetail.as?appId=de.scheub.secureqr

Deutsche Kurzbeschreibung: Secure QR ist eine praktische Anwendung um Texte wie Passwörter zu verschlüsseln und einen QR Code zu generieren. Dieser lässt sich anschließend mit der App wieder entschlüsseln.

## App Screenshots

 <img src="images/appStore/AdvertismentScreen.png" alt="Start Screen" height="300">

| Start Screen                                                            | Generated QR Code                                                                        | QR Scanner                                                                     | QR Scan Result                                                         |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| <img src="images/screens/screen1.PNG" alt="Start Screen" height="300"> | <img src="images/screens/screen2.PNG" alt="Generated QR Code" height="300"> | <img src="images/screens/screen3.PNG" alt="QR Scanner" height="300"> | <img src="images/screens/screen4.PNG" alt="QR Scan Result" height="300"> |

## Architecture

The components used are divided into four categories:

- `UI-Elements`
- `View-Componets`
- `Container-Componets`
- `ServiceLayer`

Note: Some of the modules are used from other Web Apps from me like the UsedLibs Modul or the Impressum/Imprint Modules.
As a result of the use from the modules there is also one configuration file:

- `app_texts`: Contains texts such as the description, imprint text, data protection text etc.

In addition, the separation is not 100% sharp, partly because of these modules, but also because the final architecture only turned out that way during development. (Such as the QR Scanner)

`UI-Elements`
At the topmost level, UI-Elements are the fundamental building blocks of our interface. These are the atomic components that include buttons, input fields, and other basic interactive elements. They are styled and abstracted to be reusable across the application.
Examples of this are the drop down menu, input fields, the cards, qr code scanner, etc.

`View-Components`
View-Components are composed of UI-Elements and form parts of the application's screens. They are responsible for presenting data and handling user interactions. These components are often reusable within different parts of the application and can communicate with Container-Components for dynamic data fetching.

`Container-Components`
Container-Components serve as the data-fetching and state management layer in our architecture. They connect View-Components to the Service Layer, managing the application state and providing data to the components as necessary. They may also handle complex user interactions, form submissions, and communicate with services to send or receive data.

`Service Layer`
The Service Layer is the foundation of our application's client-side architecture. 
There is a separate encapsulated service which is responsible for the logging while the development or the encryption service which uses crpyto js. The generic helper methods / hooks also belong there, such as the methods for an transparent status bar or the hook that allows you to swipe through the app.
 <img src="images/SecureQR_Architecture.png" alt="Architecture Overview">
 <i>To simplify the display, the App/Routes is hidden. That is why there is no arrow to the NavBar or the Status Bar method, for example.</i>

## Testing

The Jest testing framework is used for testing in combination with React Testing Library.
All tests are written in TypeScript and follow best practices for unit and integration testing.

### Test Coverage

The application maintains comprehensive test coverage across all critical components:

- **Overall Coverage: 93.67% statements, 93.26% lines**
- Core Services: 100% coverage
- Containers: 100% coverage
- Routing: 100% coverage
- Legal Components: 100% coverage

#### Coverage by Category:

| Category | Statements | Branches | Functions | Lines |
|----------|-----------|----------|-----------|-------|
| **Overall** | 93.67% | 84.12% | 90.32% | 93.26% |
| App & Routes | 100% | 75% | 100% | 100% |
| Containers | 100% | 100% | 100% | 100% |
| Encryption Service | 100% | 100% | 100% | 100% |
| File Handlers | 100% | 100% | 100% | 100% |
| Helper Utilities | 75.75% | 84% | 64.7% | 73.33% |
| Logger Service | 78.26% | 73.68% | 100% | 77.27% |

### Test Organization

Tests are organized alongside their source files with the `.test.ts` or `.test.tsx` extension:

- **App Tests** (`src/App.test.tsx`): Application initialization and routing
- **Container Tests** (`src/Container/*.test.tsx`): Component behavior and state management
- **Service Tests** (`src/Services/**/*.test.ts`): Business logic and utilities
  - Encryption service with all 4 encryption methods (AES256, TripleDES, Blowfish, Rabbit)
  - File handling and download functionality
  - Logger utility with different log levels
  - Device detection and status bar utilities
  - Navigation and swipe gesture handling
- **Routes Tests** (`src/routes.test.tsx`): Route configuration and navigation

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

The coverage report is generated in the `coverage/` directory and includes:
- HTML report: `coverage/lcov-report/index.html`
- JSON summary: `coverage/coverage-summary.json`
- LCOV format: `coverage/lcov.info`

### Test Configuration

Tests are configured via `jest.config.cjs` with:
- TypeScript support via ts-jest
- jsdom environment for DOM testing
- React Testing Library integration
- Mocking of Capacitor plugins (Filesystem, Share, StatusBar, AdMob)
- Coverage thresholds set to 60% (easily exceeded by actual coverage)

### Continuous Integration & Code Quality

#### SonarCloud Integration

The project uses SonarCloud for automated code quality analysis and test coverage tracking. The integration is configured via:

- **Configuration File**: `sonar-project.properties` - Defines SonarCloud settings including coverage paths and exclusions
- **GitHub Action**: `.github/workflows/sonarcloud.yml` - Automatically runs tests and uploads coverage on every push and pull request
- **Coverage Upload**: Jest generates LCOV coverage reports that are automatically uploaded to SonarCloud

**Badges and Metrics:**
- Quality Gate Status
- Security Rating
- Code Coverage
- Duplicated Lines Density
- Bugs, Code Smells, and Vulnerabilities

The SonarCloud dashboard provides detailed insights into code quality metrics, security vulnerabilities, and test coverage trends over time.

**View the full analysis:** [SonarCloud Dashboard](https://sonarcloud.io/summary/new_code?id=ChristianScheub_Typescript_Capacitor_SecureQR)

## Releases

Versions have a single source of truth: the `version` field in `package.json`.
`scripts/ciVersion.js` derives everything else in CI:

| Output | Example | Used for |
|--------|---------|----------|
| `VERSION_NAME` | `1.2.2` | Android `versionName`, iOS `MARKETING_VERSION` |
| `VERSION_CODE` | `10202` | Android `versionCode` (`MAJOR*10000 + MINOR*100 + PATCH`) |
| `IOS_BUILD_NUMBER` | `10202.42` | iOS `CURRENT_PROJECT_VERSION` (version code + workflow run number) |

### Release steps

```bash
npm version 1.2.3 --no-git-tag-version   # bumps package.json + package-lock.json
# commit, open a PR, merge it into main
```

On every push to `main`, `.github/workflows/release-on-merge.yml` checks whether a tag `v<version>` exists. If it does not, the workflow creates the tag and the GitHub release and then starts:

- `release-AND-gitHub.yml`: signed APK + AAB attached to the GitHub release
- `release-AND-playStore.yml`: AAB uploaded to the Google Play internal track
- `release-iOS-appStore.yml`: IPA uploaded to TestFlight and attached to the GitHub release

A merge without a version bump does not release anything. Pushing a tag `v<version>` manually still starts the three release workflows directly; the tag must match `package.json`. The version fallbacks in `android/app/build.gradle` and the Xcode project only apply to local builds.

`scripts/ciDecodeSecret.js` decodes the base64 signing secrets for iOS. It tolerates common copy-and-paste defects (the zsh `%` end-of-line marker, quotes, line breaks, URL-safe base64) and logs only metadata. Expected secret format: `base64 -i <file> | tr -d "\n"`.

## Available Scripts

In the project directory, you can run:

### `npm run dev`
Runs the app in the development mode.
Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

### `npx license-checker --json --production --out src/legal/usedLibs/licenses.json`
Runs automatically as part of `npm run build` and regenerates the license list shown in the app (production dependencies only). The CLI comes from `@lizenz/checker`, the maintained successor of `license-checker` (same CLI and JSON format).


## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from 'eslint-plugin-react'

export default tseslint.config({
  // Set the react version
  settings: { react: { version: '18.3' } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs['jsx-runtime'].rules,
  },
})
```
# Used NPM Modules
According to the command npm list You can see the deeper NPM modules used and which of these are used in the licenses.json.

<br />├── @capacitor-community/admob@8.0.0
<br />├── @capacitor/android@8.3.1
<br />├── @capacitor/cli@8.3.1
<br />├── @capacitor/core@8.3.1
<br />├── @capacitor/filesystem@8.1.2
<br />├── @capacitor/ios@8.3.1
<br />├── @capacitor/share@8.0.1
<br />├── @capacitor/status-bar@8.0.2
<br />├── @emotion/react@11.14.0
<br />├── @emotion/styled@11.14.1
<br />├── @eslint/js@9.39.4
<br />├── @mui/icons-material@7.3.10
<br />├── @mui/material@7.3.10
<br />├── @testing-library/jest-dom@6.9.1
<br />├── @testing-library/react@16.3.2
<br />├── @testing-library/user-event@14.6.1
<br />├── @types/crypto-js@4.2.2
<br />├── @types/jest@29.5.14
<br />├── @types/qrcode@1.5.6
<br />├── @types/react-dom@19.2.3
<br />├── @types/react@19.2.14
<br />├── @vitejs/plugin-react@6.0.1
<br />├── bootstrap@5.3.8
<br />├── crypto-js@4.2.0
<br />├── eslint-plugin-react-hooks@7.1.1
<br />├── eslint-plugin-react-refresh@0.5.2
<br />├── eslint@9.39.4
<br />├── globals@17.5.0
<br />├── i18next-browser-languagedetector@8.2.1
<br />├── i18next@25.10.10
<br />├── identity-obj-proxy@3.0.0
<br />├── jest-environment-jsdom@30.3.0
<br />├── jest@29.7.0
<br />├── qr-scanner@1.4.2
<br />├── qrcode@1.5.4
<br />├── react-bootstrap@2.10.10
<br />├── react-dom@19.2.5
<br />├── react-i18next@16.6.6
<br />├── react-icons@5.6.0
<br />├── react-router-dom@7.14.1
<br />├── react-swipeable@7.0.2
<br />├── react@19.2.5
<br />├── ts-jest@29.4.9
<br />├── typescript-eslint@8.58.2
<br />├── typescript@5.9.3
<br />└── vite@8.0.8