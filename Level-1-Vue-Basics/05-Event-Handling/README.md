# 05. Event Handling

## Concept Overview

Respond to user interactions: clicks, key presses, form submissions, mouse movements, etc.

## The Problem

How do you execute code when users interact with your UI?

## Three Approaches

### 1. Vanilla JavaScript

```javascript
const button = document.getElementById('myBtn');
button.addEventListener('click', () => {
    console.log('Clicked!');
});
```

**Challenges:**
- Must select elements first
- Manual event listener management
- Must remember to remove listeners (memory leaks)
- Boilerplate code

### 2. Vue.js

```vue
<button @click="handleClick">Click Me</button>

<!-- Or verbose syntax -->
<button v-on:click="handleClick">Click Me</button>
```

**Benefits:**
- Declarative event binding
- Automatic cleanup
- Event modifiers for common patterns
- Inline expressions supported

### 3. Quasar

```vue
<q-btn @click="handleClick" label="Click Me" color="primary" />
```

Same Vue event handling + beautiful components!

## Vue Event Syntax

### Basic Events

```vue
<!-- Click -->
<button @click="handleClick">Click</button>

<!-- Double click -->
<div @dblclick="handleDoubleClick">Double click me</div>

<!-- Mouse enter/leave -->
<div @mouseenter="onEnter" @mouseleave="onLeave">Hover</div>

<!-- Key press -->
<input @keyup="onKeyUp" @keydown="onKeyDown">

<!-- Submit -->
<form @submit="onSubmit">...</form>
```

### Event Modifiers

Modifiers are shortcuts for common patterns:

```vue
<!-- Prevent default -->
<form @submit.prevent="onSubmit">

<!-- Stop propagation -->
<div @click.stop="handleClick">

<!-- Chain modifiers -->
<form @submit.prevent.stop="onSubmit">

<!-- Key modifiers -->
<input @keyup.enter="submitForm">
<input @keyup.esc="cancel">

<!-- Mouse button modifiers -->
<div @click.right="rightClick">
<div @click.middle="middleClick">

<!-- Once (trigger only once) -->
<button @click.once="handleOnce">
```

### Passing Arguments

```vue
<!-- No arguments -->
<button @click="handleClick">Click</button>

<!-- With arguments -->
<button @click="handleClick(42, 'hello')">Click</button>

<!-- Access event object -->
<button @click="handleClick($event)">Click</button>

<!-- Both arguments and event -->
<button @click="handleClick(42, $event)">Click</button>
```

### Inline Handlers

```vue
<!-- Simple inline expressions -->
<button @click="count++">Increment</button>

<!-- Multiple statements -->
<button @click="count++; log('clicked')">Click</button>
```

## Common Event Patterns

### Form Submission

**Vanilla:**
```javascript
form.addEventListener('submit', (e) => {
    e.preventDefault();
    // handle submission
});
```

**Vue:**
```vue
<form @submit.prevent="handleSubmit">
    <button type="submit">Submit</button>
</form>
```

### Keyboard Events

**Vanilla:**
```javascript
input.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        submit();
    }
});
```

**Vue:**
```vue
<input @keyup.enter="submit">
```

### Debouncing

**Vanilla:**
```javascript
let timeout;
input.addEventListener('input', (e) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
        search(e.target.value);
    }, 300);
});
```

**Vue (with composable):**
```vue
<input @input="debouncedSearch">
```

## Comparison Table

| Feature | Vanilla JS | Vue | Quasar |
|---------|-----------|-----|--------|
| **Syntax** | addEventListener | @click | @click |
| **Cleanup** | Manual | Automatic | Automatic |
| **Modifiers** | Manual (e.preventDefault) | Built-in (.prevent) | Built-in (.prevent) |
| **Inline Expressions** | Not recommended | Supported | Supported |
| **Component Events** | Custom events | Native support | Native + component events |

## Event Modifiers Quick Reference

```vue
<!-- Event modifiers -->
@click.stop          <!-- stopPropagation() -->
@click.prevent       <!-- preventDefault() -->
@click.capture       <!-- Capture phase -->
@click.self          <!-- Only if event.target is element itself -->
@click.once          <!-- Trigger only once -->
@click.passive       <!-- Improves scroll performance -->

<!-- Key modifiers -->
@keyup.enter
@keyup.tab
@keyup.delete
@keyup.esc
@keyup.space
@keyup.up
@keyup.down
@keyup.left
@keyup.right

<!-- System modifier keys -->
@click.ctrl
@click.alt
@click.shift
@click.meta

<!-- Mouse button modifiers -->
@click.left
@click.right
@click.middle
```

## Best Practices

1. **Use event modifiers** instead of manual event.preventDefault()
2. **Use methods** for complex logic, not inline expressions
3. **Name handlers clearly** (handleClick, onSubmit, etc.)
4. **Don't forget .prevent** on form submissions
5. **Use .once** for one-time events

## What You'll Learn

- **vanilla-js/**: addEventListener and event delegation
- **vue-example/**: @ syntax, modifiers, and inline handlers
- **quasar-example/**: Quasar component events (QBtn, QInput, etc.)

## Practice Exercises

1. Build a calculator with button click events
2. Create a form with validation on submit
3. Implement keyboard navigation (arrow keys)
4. Build a draggable element with mouse events

## Next Topic

**06-Form-Inputs** - Learn two-way data binding with v-model!
