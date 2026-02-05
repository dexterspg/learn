# Level 3: Vue Advanced

## Overview

Master advanced Vue patterns, state management, routing, and build production-ready applications.

## Prerequisites

Complete **Level 1** and **Level 2** before starting this level.

## Topics

### 01. Composables
Reusable composition logic
- **Vanilla**: Utility functions and the hooks pattern
- **Vue**: Composition API and custom composables
- **Quasar**: Quasar composables (useQuasar, useMeta, etc.)

### 02. State Management
Manage application-wide state
- **Vanilla**: Observer pattern and PubSub
- **Vue**: Pinia stores (Vuex is now legacy)
- **Quasar**: Integrating Pinia with Quasar

### 03. Vue Router
Build Single Page Applications with routing
- **Vanilla**: History API and hash-based routing
- **Vue**: Vue Router with navigation guards
- **Quasar**: Quasar's router integration and features

### 04. Transitions & Animations
Add smooth animations and transitions
- **Vanilla**: CSS transitions and Web Animations API
- **Vue**: `<Transition>` and `<TransitionGroup>` components
- **Quasar**: Quasar transitions and animation utilities

### 05. Teleport
Render components outside the parent DOM hierarchy
- **Vanilla**: appendChild to different DOM locations
- **Vue**: `<Teleport>` component
- **Quasar**: Dialogs, modals, and notifications with teleport

### 06. Suspense
Handle async components with loading states
- **Vanilla**: Promise handling and loading indicators
- **Vue**: `<Suspense>` component with async setup
- **Quasar**: Lazy loading with QSpinner and skeletons

### 07. Custom Directives
Create reusable DOM manipulation directives
- **Vanilla**: Data attributes and MutationObserver
- **Vue**: Custom directive lifecycle hooks
- **Quasar**: Leveraging Quasar's built-in directives

### 08. Plugins
Extend Vue with global functionality
- **Vanilla**: Extending prototypes and global functions
- **Vue**: Vue plugin system with app.use()
- **Quasar**: Quasar plugins and boot files

## Key Concepts

### Composition API

The Composition API is the modern way to write Vue components:

```javascript
import { ref, computed, onMounted } from 'vue';

export default {
    setup() {
        const count = ref(0);
        const doubled = computed(() => count.value * 2);

        onMounted(() => {
            console.log('Component mounted');
        });

        return { count, doubled };
    }
};
```

Or with `<script setup>` (recommended):

```vue
<script setup>
import { ref, computed, onMounted } from 'vue';

const count = ref(0);
const doubled = computed(() => count.value * 2);

onMounted(() => {
    console.log('Component mounted');
});
</script>
```

### Composables Pattern

Extract and reuse stateful logic:

```javascript
// useCounter.js
export function useCounter() {
    const count = ref(0);
    const increment = () => count.value++;
    const decrement = () => count.value--;

    return { count, increment, decrement };
}
```

```vue
<script setup>
import { useCounter } from './useCounter';
const { count, increment } = useCounter();
</script>
```

### State Management with Pinia

```javascript
// stores/counter.js
import { defineStore } from 'pinia';

export const useCounterStore = defineStore('counter', {
    state: () => ({
        count: 0
    }),
    actions: {
        increment() {
            this.count++;
        }
    }
});
```

### Routing

```javascript
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: Home },
        { path: '/about', component: About }
    ]
});
```

## Architecture Patterns

### Small App
```
src/
├── components/
├── App.vue
└── main.js
```

### Medium App
```
src/
├── components/
├── composables/
├── views/
├── router/
├── stores/
├── App.vue
└── main.js
```

### Large App (Quasar)
```
src/
├── components/
├── composables/
├── layouts/
├── pages/
├── boot/
├── router/
├── stores/
├── assets/
├── css/
└── App.vue
```

## Best Practices

1. **Use Composition API** for new projects
2. **Create composables** for reusable logic
3. **Use Pinia** for state management (not Vuex)
4. **Implement route guards** for authentication
5. **Lazy load routes** for better performance
6. **Use TypeScript** for large projects (optional but recommended)

## What You'll Build

By the end of this level, you'll be able to:
- Build complete SPAs with routing
- Manage complex application state
- Create reusable composables
- Implement animations and transitions
- Handle async operations elegantly
- Extend Vue with plugins and directives

## Practice Projects

1. **Task Manager** - Full CRUD with Pinia, routing, and animations
2. **Blog Platform** - Multiple routes, state management, auth guards
3. **Dashboard** - Real-time data, charts, complex state
4. **E-commerce Store** - Product catalog, cart, checkout flow

## Testing

Learn to test your Vue applications:
- **Unit tests** with Vitest
- **Component tests** with Vue Test Utils
- **E2E tests** with Cypress or Playwright

## Performance Optimization

- Code splitting and lazy loading
- Virtual scrolling for large lists
- Memoization with computed
- Async components with Suspense

## Next Steps

After Level 3, proceed to **Level 4: Quasar Mastery** to learn the full power of the Quasar framework, including building for multiple platforms!
