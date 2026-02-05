# 02. Template Syntax

## Concept Overview

**Template syntax** is how we display dynamic data in the user interface. Instead of hardcoding values in HTML, we want to show data that can change.

## The Problem

Imagine you want to display a user's name, age, and a greeting message. The data comes from JavaScript, and you need to show it in HTML.

## Three Approaches

### 1. Vanilla JavaScript

**Tools used:**
- `document.getElementById()` / `querySelector()`
- `.innerHTML` / `.textContent`
- Template literals for string interpolation

**Pain points:**
- Manual DOM selection
- Imperative code (you tell the browser HOW to update)
- Mixing logic with DOM manipulation
- No automatic updates when data changes

### 2. Vue.js

**Tools used:**
- Mustache syntax `{{ expression }}`
- `v-text` directive
- `v-html` directive (for HTML content)

**Benefits:**
- Declarative (you describe WHAT the UI should look like)
- Automatic reactivity
- Clean separation between template and logic
- No manual DOM manipulation

### 3. Quasar

**Tools used:**
- All Vue syntax
- Quasar components (QCard, QCardSection, etc.) for better UI
- Quasar utilities for formatting

**Benefits:**
- Same Vue syntax with reactivity
- Pre-styled components
- Responsive out of the box
- Material Design aesthetic

## Code Comparison

### Displaying Simple Text

| Aspect | Vanilla JS | Vue | Quasar |
|--------|-----------|-----|--------|
| **Setup** | DOM selection | Reactive data | Reactive data |
| **Syntax** | `element.textContent = value` | `{{ value }}` | `{{ value }}` |
| **Updates** | Manual | Automatic | Automatic |
| **Code** | Imperative | Declarative | Declarative |

### Displaying HTML Content

| Aspect | Vanilla JS | Vue | Quasar |
|--------|-----------|-----|--------|
| **Syntax** | `.innerHTML` | `v-html` | `v-html` |
| **Safety** | Manual sanitization | Manual sanitization | Manual sanitization |
| **Warning** | XSS risk | XSS risk | XSS risk |

## When to Use Each

### Vanilla JavaScript
- Learning fundamentals
- Tiny scripts with no dependencies
- Maximum performance (no framework overhead)
- Legacy codebases

### Vue.js
- Building SPAs (Single Page Applications)
- Need reactivity and automatic updates
- Want clean, maintainable code
- Project doesn't need a UI library

### Quasar
- Building full applications
- Need professional-looking UI quickly
- Want Material Design components
- Building for multiple platforms (web, mobile, desktop)

## Key Takeaways

1. **Vanilla JS requires manual DOM updates** - You're responsible for selecting elements and updating them
2. **Vue provides declarative templates** - Describe what you want, Vue handles the updates
3. **Quasar adds beautiful components** - Same Vue syntax with professional components
4. **Reactivity is the key difference** - Vue and Quasar automatically update the UI when data changes

## Practice Exercise

Build a user profile card that displays:
- User name
- User age
- User bio (with HTML formatting)
- A button that changes the user data

Try implementing this in all three approaches to really understand the differences!

## Next Topic

Proceed to **03-Reactivity** to learn how Vue makes data reactive and automatically updates the UI.
