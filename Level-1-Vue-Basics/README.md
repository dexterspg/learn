# Level 1: Vue Basics

## Overview

This level covers the fundamental concepts of Vue.js by comparing three approaches:
1. **Vanilla JavaScript** - How we solve problems with pure JS
2. **Vue.js** - How Vue simplifies and improves the vanilla approach
3. **Quasar** - How Quasar extends Vue with pre-built components

## Topics

### 01. Installation & Setup
Learn about different ways to set up your development environment
- **Vanilla**: Simple HTML file with script tags
- **Vue**: Vue CLI, Vite, and CDN approaches
- **Quasar**: Quasar CLI and project structure

### 02. Template Syntax
Display dynamic data in the UI
- **Vanilla**: `innerHTML`, `textContent`, template literals
- **Vue**: Mustache syntax `{{ }}`, `v-text`, `v-html`
- **Quasar**: Same as Vue + Quasar-specific helpers

### 03. Reactivity
Make data reactive and automatically update the UI
- **Vanilla**: Manual DOM manipulation on data changes
- **Vue**: `ref()`, `reactive()`, `computed()`
- **Quasar**: Vue reactivity + Quasar reactive utilities

### 04. Conditionals & Loops
Render elements conditionally and iterate over lists
- **Vanilla**: `if/else`, `forEach`, `map` with DOM manipulation
- **Vue**: `v-if`, `v-else`, `v-show`, `v-for`
- **Quasar**: Vue directives + QList, QItem components

### 05. Event Handling
Respond to user interactions
- **Vanilla**: `addEventListener`, event delegation
- **Vue**: `v-on` / `@`, event modifiers
- **Quasar**: Vue events + Quasar component events (QBtn, etc.)

### 06. Form Inputs
Handle user input and form data
- **Vanilla**: Input events, reading `value` property
- **Vue**: `v-model`, two-way data binding
- **Quasar**: `v-model` + QInput, QSelect, QCheckbox components

### 07. Class & Style Binding
Dynamically apply CSS classes and styles
- **Vanilla**: `classList` API, `style` property
- **Vue**: `:class`, `:style` dynamic binding
- **Quasar**: Vue binding + Quasar utility classes and theming

## Learning Approach

For each topic:

1. **Start with Vanilla JS**
   - Understand the problem
   - See the manual approach
   - Notice the pain points

2. **Move to Vue**
   - See how Vue solves the same problem
   - Understand what Vue abstracts away
   - Learn Vue's declarative approach

3. **Explore Quasar**
   - See Quasar's enhancements
   - Learn about pre-built components
   - Understand Quasar utilities

4. **Compare & Reflect**
   - What did you learn?
   - What are the trade-offs?
   - When would you use each approach?

## Prerequisites

- Basic HTML, CSS, JavaScript knowledge
- Understanding of DOM manipulation
- Familiarity with ES6+ syntax (arrow functions, destructuring, etc.)

## Time Estimate

Plan to spend about 2-4 hours per topic, including:
- Reading documentation
- Running examples
- Experimenting with code
- Building small practice projects

## Next Steps

After completing Level 1:
- Build a small project using concepts from this level
- Suggested projects:
  - Todo list with add/delete functionality
  - Simple counter with multiple operations
  - Interactive form with validation
  - Dynamic product list with filters

Then proceed to **Level 2: Vue Components**
