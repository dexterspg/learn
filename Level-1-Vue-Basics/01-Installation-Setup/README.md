# 01. Installation & Setup

## Concept Overview

Before writing code, you need to set up your development environment. Different approaches have different setup requirements.

## Three Approaches

### 1. Vanilla JavaScript - No Setup Required

**What you need:**
- A text editor
- A web browser
- An HTML file with `<script>` tag

**Setup time:** < 1 minute

```html
<!DOCTYPE html>
<html>
<head><title>My App</title></head>
<body>
    <div id="app"></div>
    <script src="app.js"></script>
</body>
</html>
```

**Pros:**
- Zero configuration
- No build tools needed
- Works anywhere

**Cons:**
- No module system (before ES6 modules)
- No JSX or template compilation
- Manual file management

### 2. Vue.js - Multiple Options

**Option A: CDN (Quick Start)**
```html
<script src="https://unpkg.com/vue@3"></script>
```
- Best for: Learning, prototypes, small projects
- Setup time: < 1 minute

**Option B: Vite (Recommended)**
```bash
npm create vue@latest
```
- Best for: Production apps
- Setup time: 2-3 minutes
- Features: Hot reload, build optimization, TypeScript support

**Option C: Vue CLI (Legacy)**
```bash
npm install -g @vue/cli
vue create my-project
```
- Best for: Enterprise projects with specific needs
- Setup time: 5-10 minutes

### 3. Quasar - Full Framework Setup

**Quasar CLI (Recommended)**
```bash
npm i -g @quasar/cli
npm init quasar
```

**What you get:**
- Full Vue 3 setup
- Quasar component library
- Build modes for SPA, PWA, SSR, Mobile, Desktop
- Development server with hot reload
- ESLint, Router, State management options

**Setup time:** 3-5 minutes

## Comparison Table

| Aspect | Vanilla JS | Vue (CDN) | Vue (Vite) | Quasar CLI |
|--------|-----------|-----------|-----------|------------|
| **Node.js Required** | No | No | Yes | Yes |
| **Build Step** | No | No | Yes | Yes |
| **Hot Reload** | No | No | Yes | Yes |
| **Component System** | Manual | Yes | Yes | Yes |
| **UI Library** | None | None | None | Included |
| **Best For** | Tiny scripts | Prototypes | Production Vue | Full apps |

## File Structure Comparison

### Vanilla JS
```
my-app/
├── index.html
├── style.css
└── app.js
```

### Vue (Vite)
```
my-vue-app/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
└── vite.config.js
```

### Quasar CLI
```
my-quasar-app/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   ├── boot/
│   ├── router/
│   ├── stores/
│   ├── App.vue
│   └── index.js
├── quasar.config.js
└── package.json
```

## Recommended Learning Path

1. **Start with CDN** (Vanilla & Vue) - Understand the basics without build complexity
2. **Move to Vite** - When ready for real projects
3. **Try Quasar CLI** - When building full applications

## What You'll Learn

In the example folders, you'll find:

- **vanilla-js/**: Simple HTML file setup, no dependencies
- **vue-example/**: Vue CDN setup for quick start
- **quasar-example/**: Quasar CDN setup to see the framework

## Next Topic

Once you understand the setup options, proceed to **02-Template-Syntax** to start writing code!
