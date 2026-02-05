# 07. Class & Style Binding

## Concept Overview

Dynamically apply CSS classes and inline styles based on your application state.

## The Problem

Change element styling based on data: active states, themes, conditional styling, etc.

## Three Approaches

### 1. Vanilla JavaScript

```javascript
// Class manipulation
element.classList.add('active');
element.classList.remove('inactive');
element.classList.toggle('hidden');

// Style manipulation
element.style.color = 'red';
element.style.fontSize = '20px';
```

**Challenges:**
- Manual DOM manipulation
- Verbose for multiple classes/styles
- Hard to maintain complex conditions

### 2. Vue.js

```vue
<!-- Dynamic classes -->
<div :class="{ active: isActive }"></div>
<div :class="[isActive ? 'active' : '']"></div>

<!-- Dynamic styles -->
<div :style="{ color: activeColor, fontSize: fontSize + 'px' }"></div>
```

**Benefits:**
- Declarative binding
- Automatic updates
- Clean syntax for complex conditions

### 3. Quasar

Same Vue syntax + Quasar utility classes:

```vue
<div class="text-primary bg-grey-2 q-pa-md">
    <!-- Quasar utility classes -->
</div>
```

## Vue Class Binding

### Object Syntax

```vue
<div :class="{ active: isActive, error: hasError }"></div>
```

Renders:
- `class="active error"` if both true
- `class="active"` if only isActive
- `class=""` if both false

### Array Syntax

```vue
<div :class="[activeClass, errorClass]"></div>
```

```javascript
const activeClass = ref('active');
const errorClass = ref('text-danger');
```

### Combining Static and Dynamic

```vue
<div class="static-class" :class="{ dynamic: isDynamic }">
    <!-- Both static and dynamic classes -->
</div>
```

### Computed Classes

```vue
<div :class="buttonClass"></div>
```

```javascript
const buttonClass = computed(() => ({
    'btn': true,
    'btn-primary': type.value === 'primary',
    'btn-large': size.value === 'large',
    'disabled': isDisabled.value
}));
```

## Vue Style Binding

### Object Syntax

```vue
<div :style="{ color: activeColor, fontSize: fontSize + 'px' }"></div>
```

### camelCase vs kebab-case

```vue
<!-- Both work -->
<div :style="{ fontSize: '20px' }"></div>
<div :style="{ 'font-size': '20px' }"></div>
```

### Array Syntax

```vue
<div :style="[baseStyles, overrideStyles]"></div>
```

### Computed Styles

```vue
<div :style="cardStyles"></div>
```

```javascript
const cardStyles = computed(() => ({
    backgroundColor: theme.value === 'dark' ? '#333' : '#fff',
    color: theme.value === 'dark' ? '#fff' : '#000',
    padding: `${spacing.value}px`
}));
```

## Quasar Utility Classes

Quasar provides hundreds of utility classes:

### Text Utilities
```vue
<div class="text-h1">Heading</div>
<div class="text-subtitle1">Subtitle</div>
<div class="text-body1">Body</div>
<div class="text-caption">Caption</div>
<div class="text-weight-bold">Bold</div>
<div class="text-italic">Italic</div>
```

### Color Utilities
```vue
<div class="text-primary">Primary color text</div>
<div class="bg-secondary">Secondary background</div>
<div class="text-red">Red text</div>
<div class="bg-blue-2">Blue background (shade 2)</div>
```

### Spacing Utilities
```vue
<div class="q-pa-md">Padding medium</div>
<div class="q-mt-lg">Margin top large</div>
<div class="q-mx-auto">Margin auto (center)</div>
```

### Flexbox Utilities
```vue
<div class="row justify-center items-center">
    <div class="col-6">Half width</div>
</div>
```

### Visibility Utilities
```vue
<div class="gt-sm">Hidden on small screens</div>
<div class="lt-md">Hidden on medium+ screens</div>
```

## Comparison Table

| Feature | Vanilla JS | Vue | Quasar |
|---------|-----------|-----|--------|
| **Add Class** | classList.add() | :class | :class + utilities |
| **Remove Class** | classList.remove() | :class | :class + utilities |
| **Toggle Class** | classList.toggle() | :class | :class + utilities |
| **Inline Styles** | style.property = | :style | :style + utilities |
| **Utility Classes** | Custom | Custom | 100s built-in |

## Common Patterns

### Toggle Active State

**Vanilla:**
```javascript
element.addEventListener('click', () => {
    element.classList.toggle('active');
});
```

**Vue:**
```vue
<div @click="isActive = !isActive" :class="{ active: isActive }">
    Click to toggle
</div>
```

### Theme Switching

**Vue:**
```vue
<div :class="themeClass">
    <button @click="toggleTheme">Toggle Theme</button>
</div>
```

```javascript
const isDark = ref(false);
const themeClass = computed(() => ({
    'theme-dark': isDark.value,
    'theme-light': !isDark.value
}));

function toggleTheme() {
    isDark.value = !isDark.value;
}
```

**Quasar (built-in):**
```javascript
import { useQuasar } from 'quasar';

const $q = useQuasar();
$q.dark.toggle(); // Built-in dark mode!
```

### Conditional Styles Based on Data

```vue
<div :style="{
    color: score > 50 ? 'green' : 'red',
    fontSize: `${score}px`,
    fontWeight: score > 75 ? 'bold' : 'normal'
}">
    Score: {{ score }}
</div>
```

## Quasar Spacing System

```
xs  - 4px
sm  - 8px
md  - 16px (default)
lg  - 24px
xl  - 48px
```

Examples:
```vue
<div class="q-pa-xs">Padding 4px</div>
<div class="q-mt-md">Margin top 16px</div>
<div class="q-px-lg q-py-md">Padding x:24px y:16px</div>
```

## Best Practices

1. **Prefer classes over inline styles** (better performance)
2. **Use computed properties** for complex class logic
3. **Use Quasar utilities** instead of custom CSS when possible
4. **Keep class logic in JavaScript** not templates
5. **Use CSS modules** or scoped styles for component-specific styling

## What You'll Learn

- **vanilla-js/**: classList API and style property manipulation
- **vue-example/**: :class and :style binding with all syntaxes
- **quasar-example/**: Quasar utility classes and theming

## Practice Exercises

1. Build a theme switcher (light/dark mode)
2. Create a progress bar with dynamic width and color
3. Build tabs with active state styling
4. Implement a rating component with star highlighting

## Level 1 Complete!

Congratulations! You've completed Level 1: Vue Basics.

Before moving to Level 2, build a small project using all these concepts:
- **Suggested**: Todo list app with filtering, dark mode, and form validation

Then proceed to **Level-2-Vue-Components** to learn about component architecture!
