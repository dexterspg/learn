# Level 4: Quasar Mastery

## Overview

Master the Quasar Framework and learn to build applications for multiple platforms (web, mobile, desktop) from a single codebase.

## Prerequisites

Complete **Levels 1, 2, and 3** before starting this level.

## Why Quasar?

Quasar is not just a UI library - it's a complete framework that allows you to:

- **Write once, deploy anywhere** - Web (SPA, SSR, PWA), Mobile (iOS, Android), Desktop (Windows, Mac, Linux)
- **Rich component library** - 100+ Material Design components
- **Built-in utilities** - Colors, dates, platform detection, and more
- **Powerful CLI** - Development server, build tools, scaffolding
- **App Extensions** - Extend functionality with community plugins

## Topics

### 01. Quasar Architecture
Understand Quasar's philosophy and structure
- Framework overview
- Project structure
- Configuration files (quasar.config.js)
- Boot files
- Environment variables

### 02. Layout System
Master Quasar's layout components
- QLayout, QHeader, QFooter
- QDrawer (sidebars)
- QPageContainer and QPage
- Layout view property
- Responsive layouts

### 03. UI Components
Deep dive into Quasar's component library
- Form components (QInput, QSelect, QCheckbox, etc.)
- Buttons and button groups
- Cards, lists, and tables
- Dialogs and modals
- Date/time pickers
- File uploaders
- And 100+ more!

### 04. Quasar Plugins
Use built-in Quasar plugins
- **Dialog** - Programmatic dialogs
- **Notify** - Toast notifications
- **Loading** - Global loading state
- **Meta** - Dynamic page meta tags
- **LocalStorage / SessionStorage** - Storage helpers
- **Cookies** - Cookie management
- **BottomSheet** - Mobile bottom sheets
- **AppFullscreen** - Fullscreen API

### 05. Quasar Directives
Enhance elements with custom directives
- **v-ripple** - Material ripple effect
- **v-touch-*** - Touch gestures (swipe, hold, pan)
- **v-intersection** - Intersection observer
- **v-scroll** - Scroll events
- **v-scroll-fire** - Trigger on scroll position
- **v-close-popup** - Close popup on click

### 06. Quasar Utils
Utility functions and helpers
- **colors** - Color manipulation
- **date** - Date formatting and manipulation
- **Platform** - Detect platform/browser
- **Screen** - Responsive breakpoints
- **Scroll** - Scroll utilities
- **dom** - DOM helpers
- **format** - Number and text formatting

### 07. Build Modes
Build for different platforms
- **SPA** (Single Page App) - Standard web app
- **PWA** (Progressive Web App) - Installable web app
- **SSR** (Server-Side Rendering) - For SEO
- **BEX** (Browser Extension) - Chrome/Firefox extensions
- **Cordova** - iOS and Android apps (legacy)
- **Capacitor** - Modern iOS and Android apps
- **Electron** - Desktop apps (Windows, Mac, Linux)

### 08. Quasar CLI
Master the command-line interface
- Project creation and scaffolding
- Dev server with hot reload
- Building for production
- Adding build modes
- Managing app extensions
- Customizing webpack/vite config

### 09. App Extensions (AE)
Extend Quasar with plugins
- Installing community extensions
- Popular extensions (QCalendar, QMarkdown, etc.)
- Creating your own extensions
- Publishing extensions

### 10. Testing
Test your Quasar applications
- Unit testing with Vitest
- Component testing
- E2E testing with Cypress
- Testing across platforms
- CI/CD integration

## Quasar Project Structure

```
my-quasar-app/
├── public/              # Static assets
├── src/
│   ├── assets/         # Dynamic assets
│   ├── boot/           # Boot files (run before app starts)
│   ├── components/     # Reusable components
│   ├── css/           # Global styles
│   ├── layouts/       # Layout components
│   ├── pages/         # Page components
│   ├── router/        # Vue Router config
│   ├── stores/        # Pinia stores
│   ├── App.vue        # Root component
│   └── index.js       # App entry point
├── src-cordova/       # Cordova-specific files
├── src-capacitor/     # Capacitor-specific files
├── src-electron/      # Electron-specific files
├── quasar.config.js   # Quasar configuration
└── package.json
```

## Key Quasar Concepts

### Boot Files

Run code before your app starts:

```javascript
// src/boot/axios.js
import axios from 'axios';

export default ({ app }) => {
    app.config.globalProperties.$axios = axios;
};
```

```javascript
// quasar.config.js
boot: ['axios']
```

### Quasar Plugins

Use plugins in components:

```vue
<script setup>
import { useQuasar } from 'quasar';

const $q = useQuasar();

function showNotification() {
    $q.notify({
        message: 'Hello!',
        color: 'primary',
        icon: 'check'
    });
}
</script>
```

### Platform Detection

Write platform-specific code:

```javascript
import { Platform } from 'quasar';

if (Platform.is.mobile) {
    // Mobile-specific code
}

if (Platform.is.electron) {
    // Electron-specific code
}
```

### Responsive Design

Use Screen plugin for responsive layouts:

```vue
<script setup>
import { useQuasar } from 'quasar';

const $q = useQuasar();

// $q.screen.lt.sm  - smaller than small
// $q.screen.gt.md  - greater than medium
</script>

<template>
    <div v-if="$q.screen.gt.sm">
        Desktop layout
    </div>
    <div v-else>
        Mobile layout
    </div>
</template>
```

## Build Modes Comparison

| Mode | Platform | Use Case | Build Command |
|------|----------|----------|---------------|
| **SPA** | Web | Standard web app | `quasar build` |
| **PWA** | Web | Installable web app | `quasar build -m pwa` |
| **SSR** | Web | SEO-critical sites | `quasar build -m ssr` |
| **Capacitor** | Mobile | iOS/Android app | `quasar build -m capacitor` |
| **Electron** | Desktop | Desktop app | `quasar build -m electron` |
| **BEX** | Browser | Browser extension | `quasar build -m bex` |

## Quasar vs Vue Component Libraries

| Feature | Quasar | Vuetify | Element Plus |
|---------|--------|---------|--------------|
| **Build Modes** | 7 platforms | Web only | Web only |
| **Components** | 100+ | 80+ | 70+ |
| **Design** | Material | Material | Custom |
| **CLI** | Powerful | Basic | None |
| **Bundle Size** | Tree-shakeable | Larger | Medium |

## Best Practices

1. **Use Quasar components** instead of custom HTML
2. **Leverage boot files** for global configurations
3. **Use Quasar plugins** instead of custom implementations
4. **Follow Material Design** guidelines
5. **Use Quasar utilities** instead of external libraries
6. **Configure quasar.config.js** properly for optimal builds
7. **Test on target platforms** early and often

## What You'll Build

By the end of this level, you'll be able to:
- Build responsive web applications
- Create Progressive Web Apps (PWA)
- Build mobile apps for iOS and Android
- Create desktop applications
- Use advanced Quasar features
- Optimize and deploy to multiple platforms

## Practice Projects

### Level 4 Projects

1. **Multi-Platform Todo App**
   - Build: SPA → PWA → Mobile → Desktop
   - Features: Offline support, push notifications

2. **E-commerce Admin Dashboard**
   - Complex layouts with QDrawer
   - Data tables, charts, forms
   - Multiple routes and state management

3. **Social Media App**
   - Mobile-first design
   - Camera integration (Capacitor)
   - Push notifications
   - Real-time updates

4. **Desktop Productivity App**
   - Electron build
   - System tray integration
   - Local file access
   - Auto-updater

## Advanced Topics

### Performance Optimization
- Code splitting
- Lazy loading routes
- Virtual scrolling with QVirtualScroll
- Image optimization

### Security
- Authentication patterns
- Route guards
- Secure storage
- API security

### Deployment
- SPA: Netlify, Vercel, Firebase
- PWA: Google Play, App Store (via TWA)
- Mobile: App Store, Google Play
- Desktop: Auto-updater, installers

## Resources

### Official
- [Quasar Documentation](https://quasar.dev/)
- [Quasar Discord](https://chat.quasar.dev/)
- [Quasar Forum](https://forum.quasar.dev/)
- [Quasar GitHub](https://github.com/quasarframework/quasar)

### Community
- Quasar Awesome (curated resources)
- Community app extensions
- Example projects and templates

## Certification Path

After mastering Level 4:
1. Build a portfolio project using Quasar
2. Deploy to multiple platforms
3. Contribute to open source Quasar projects
4. Create and publish your own app extension

## Final Project

**Build a complete multi-platform application:**

1. Choose a project idea (task manager, social app, productivity tool)
2. Plan features and architecture
3. Build with Quasar (SPA first)
4. Add PWA features (offline, notifications)
5. Build for mobile (Capacitor)
6. Build for desktop (Electron)
7. Publish and deploy

Congratulations! You've completed the full Vue.js to Quasar learning path! 🎉
