# 03. Reactivity

## Concept Overview

**Reactivity** means automatically updating the UI when data changes. This is one of the most important concepts in modern frameworks.

## The Problem

When data changes, how do you keep the UI in sync?

```javascript
let count = 0;
// How do we update the UI when count changes?
count = 5; // UI should update automatically
```

## Three Approaches

### 1. Vanilla JavaScript - Manual Updates

**Pattern:**
```javascript
let count = 0;

function updateUI() {
    document.getElementById('count').textContent = count;
}

function increment() {
    count++;
    updateUI(); // Must manually call!
}
```

**Challenges:**
- Must remember to update UI after every data change
- Easy to forget, leading to bugs
- Becomes complex with multiple pieces of state
- No automatic dependency tracking

### 2. Vue.js - Automatic Reactivity

**Pattern:**
```javascript
import { ref, reactive, computed } from 'vue';

const count = ref(0); // Reactive!

function increment() {
    count.value++; // UI updates automatically
}
```

**Vue Reactivity APIs:**
- `ref()` - For primitive values (numbers, strings, booleans)
- `reactive()` - For objects and arrays
- `computed()` - For derived state that updates automatically

**Benefits:**
- Automatic UI updates
- Dependency tracking
- Only re-renders what changed
- Computed values are cached

### 3. Quasar - Same Reactivity + Utilities

Quasar uses Vue's reactivity system plus adds:
- Pre-built reactive components
- Reactive utilities (Dark mode, Screen info, Platform detection)
- Quasar plugins with reactive state (Loading, Notify)

## Key Concepts

### ref() - For Primitives

```javascript
const count = ref(0);
console.log(count.value); // 0 in JS
// {{ count }} in template (no .value needed)
```

### reactive() - For Objects

```javascript
const user = reactive({
    name: 'Alice',
    age: 28
});
console.log(user.name); // No .value needed!
```

### computed() - For Derived State

```javascript
const count = ref(10);
const doubled = computed(() => count.value * 2);
// doubled auto-updates when count changes
```

## Comparison Table

| Feature | Vanilla JS | Vue | Quasar |
|---------|-----------|-----|--------|
| **Auto UI Update** | No | Yes | Yes |
| **Dependency Tracking** | Manual | Automatic | Automatic |
| **Derived State** | Manual calculation | computed() | computed() |
| **Code Complexity** | High | Low | Low |
| **Performance** | Optimized manually | Optimized automatically | Optimized automatically |

## Common Patterns

### Counter Example

**Vanilla (Manual):**
```javascript
let count = 0;
document.getElementById('count').textContent = count;
// Every time count changes, must update DOM manually
```

**Vue (Reactive):**
```javascript
const count = ref(0);
// Template: {{ count }}
// That's it! Updates automatically
```

### Computed Values

**Vanilla (Manual):**
```javascript
let price = 100;
let quantity = 2;
let total;

function updateTotal() {
    total = price * quantity;
    document.getElementById('total').textContent = total;
}
```

**Vue (Automatic):**
```javascript
const price = ref(100);
const quantity = ref(2);
const total = computed(() => price.value * quantity.value);
// Template: {{ total }}
```

## When to Use Each

### ref() vs reactive()

**Use ref() for:**
- Primitives (numbers, strings, booleans)
- Single values
- When you might reassign the entire value

**Use reactive() for:**
- Objects with multiple properties
- Arrays
- When you'll modify properties, not replace the whole object

## What You'll Learn

In the examples you'll see:

- **vanilla-js/**: Observer pattern, manual dependency tracking
- **vue-example/**: ref(), reactive(), computed() in action
- **quasar-example/**: Quasar reactive utilities and components

## Practice Exercises

1. Build a shopping cart that auto-calculates total
2. Create a form where multiple fields affect a computed result
3. Build a search filter that reactively filters a list

## Next Topic

Proceed to **04-Conditionals-Loops** to learn how to conditionally render elements and loop over data!
