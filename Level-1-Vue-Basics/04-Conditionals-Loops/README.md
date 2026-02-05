# 04. Conditionals & Loops

## Concept Overview

Display elements conditionally based on data, and render lists by iterating over arrays.

## The Problem

- Show/hide elements based on conditions
- Render a list of items from an array
- Display different content based on state

## Three Approaches

### 1. Vanilla JavaScript

**Conditionals:**
```javascript
if (isLoggedIn) {
    element.style.display = 'block';
} else {
    element.style.display = 'none';
}
```

**Loops:**
```javascript
users.forEach(user => {
    const div = document.createElement('div');
    div.textContent = user.name;
    container.appendChild(div);
});
```

**Challenges:**
- Manual DOM manipulation for every change
- Must clear and rebuild lists
- Verbose and error-prone

### 2. Vue.js

**Conditionals:**
```vue
<div v-if="isLoggedIn">Welcome back!</div>
<div v-else>Please log in</div>
<div v-show="isVisible">Toggle me</div>
```

**Loops:**
```vue
<div v-for="user in users" :key="user.id">
    {{ user.name }}
</div>
```

**Benefits:**
- Declarative syntax
- Automatic DOM updates
- Efficient re-rendering (only changes what's needed)

### 3. Quasar

Same Vue directives + pre-built components:

```vue
<q-list>
    <q-item v-for="user in users" :key="user.id">
        <q-item-section>
            <q-item-label>{{ user.name }}</q-item-label>
        </q-item-section>
    </q-item>
</q-list>
```

## Vue Directives

### v-if / v-else-if / v-else
- Conditionally renders elements
- **Adds/removes from DOM** completely
- Use when element rarely toggles

```vue
<div v-if="type === 'A'">A</div>
<div v-else-if="type === 'B'">B</div>
<div v-else>Not A or B</div>
```

### v-show
- Conditionally displays elements
- **Always in DOM**, just toggles `display: none`
- Use when element frequently toggles

```vue
<div v-show="isVisible">Toggle me</div>
```

### v-for
- Renders list of items
- Always use `:key` for performance

```vue
<li v-for="(item, index) in items" :key="item.id">
    {{ index }}: {{ item.text }}
</li>
```

## Comparison Table

| Feature | Vanilla JS | Vue | Quasar |
|---------|-----------|-----|--------|
| **Conditional Render** | if statements + DOM | v-if, v-else, v-show | Same + components |
| **List Rendering** | forEach + createElement | v-for | v-for + QList |
| **Key Tracking** | Manual | :key attribute | :key attribute |
| **Update Efficiency** | Full rebuild | Minimal updates | Minimal updates |

## Best Practices

### Always use :key in v-for
```vue
<!-- Bad -->
<div v-for="item in items">{{ item }}</div>

<!-- Good -->
<div v-for="item in items" :key="item.id">{{ item }}</div>
```

### v-if vs v-show
```vue
<!-- Rarely changes - use v-if -->
<AdminPanel v-if="isAdmin" />

<!-- Frequently toggles - use v-show -->
<Modal v-show="isModalOpen" />
```

### Avoid v-if with v-for
```vue
<!-- Bad -->
<li v-for="user in users" v-if="user.active">

<!-- Good -->
<li v-for="user in activeUsers">
```

## What You'll Learn

- **vanilla-js/**: Manual list management and conditional rendering
- **vue-example/**: v-if, v-show, v-for directives
- **quasar-example/**: Quasar list components (QList, QItem)

## Practice Exercises

1. Todo list with add/remove functionality
2. User list with filter by status
3. Product gallery with category filtering
4. Tabbed interface with conditional panels

## Next Topic

**05-Event-Handling** - Learn how to respond to user interactions!
