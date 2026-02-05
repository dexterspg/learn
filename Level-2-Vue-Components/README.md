# Level 2: Vue Components

## Overview

Components are the building blocks of Vue applications. They allow you to break your UI into reusable, self-contained pieces.

## Prerequisites

Complete **Level 1: Vue Basics** before starting this level.

## Topics

### 01. Component Basics
Learn how to create and use components
- **Vanilla**: ES6 classes and modules
- **Vue**: Single File Components (.vue files)
- **Quasar**: Quasar component structure and conventions

### 02. Props
Pass data from parent to child components
- **Vanilla**: Function parameters and configuration objects
- **Vue**: Props with validation and types
- **Quasar**: Using props with Quasar components

### 03. Events
Child-to-parent communication
- **Vanilla**: CustomEvent and event bubbling
- **Vue**: Emitting custom events with $emit
- **Quasar**: Event patterns with Quasar components

### 04. Slots
Create flexible, reusable components
- **Vanilla**: Template strings and innerHTML
- **Vue**: Default, named, and scoped slots
- **Quasar**: Leveraging slots in Quasar components

### 05. Lifecycle Hooks
Execute code at specific component stages
- **Vanilla**: Constructor and DOMContentLoaded
- **Vue**: onMounted, onUpdated, onUnmounted, etc.
- **Quasar**: Using lifecycle hooks with Quasar

### 06. Provide / Inject
Share data across component tree without props drilling
- **Vanilla**: Global variables and closures
- **Vue**: Provide/inject API
- **Quasar**: Quasar plugin system and composables

### 07. Dynamic Components
Switch between components dynamically
- **Vanilla**: Dynamic imports and createElement
- **Vue**: `<component :is="...">` pattern
- **Quasar**: Dynamic component loading

## Key Concepts

### Component Architecture

Components solve several problems:
1. **Reusability** - Write once, use many times
2. **Maintainability** - Easier to update and debug
3. **Separation of Concerns** - Each component has its own responsibility
4. **Composition** - Build complex UIs from simple pieces

### Communication Patterns

```
Parent
  ↓ props
Child
  ↑ events
```

- **Props down** - Parent passes data to child
- **Events up** - Child notifies parent of changes
- **Provide/inject** - Share data across deep component trees

## Single File Components (SFC)

Vue's SFC format (.vue files):

```vue
<template>
    <!-- HTML template -->
    <div>{{ message }}</div>
</template>

<script setup>
import { ref } from 'vue';
const message = ref('Hello!');
</script>

<style scoped>
/* Component-specific styles */
div {
    color: blue;
}
</style>
```

## Component Registration

### Global Registration
```javascript
app.component('MyComponent', MyComponent);
// Available everywhere
```

### Local Registration
```javascript
import MyComponent from './MyComponent.vue';
// Only available in this component
```

## Best Practices

1. **One component per file**
2. **Use PascalCase** for component names
3. **Props down, events up** pattern
4. **Keep components focused** - Single responsibility
5. **Use scoped styles** to avoid CSS conflicts
6. **Validate props** with types and requirements

## What You'll Build

By the end of this level, you'll be able to:
- Create reusable components
- Build component hierarchies
- Handle parent-child communication
- Use slots for flexibility
- Understand component lifecycle
- Share data across components

## Practice Projects

1. **Reusable UI Library** - Button, Card, Modal components
2. **Blog System** - Post, Comment, Author components
3. **E-commerce Product** - ProductCard, CartItem, ProductGallery
4. **Dashboard Layout** - Header, Sidebar, Content components

## Next Steps

After Level 2, proceed to **Level 3: Vue Advanced** for advanced patterns like composables, state management, and routing.
