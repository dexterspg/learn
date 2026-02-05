# Template Syntax - Comparison Notes

## Side-by-Side Comparison

| Feature | Vanilla JS | Vue.js | Quasar |
|---------|-----------|--------|---------|
| **Text Display** | `element.textContent = value` | `{{ value }}` | `{{ value }}` |
| **HTML Display** | `element.innerHTML = html` | `v-html="html"` | `v-html="html"` |
| **DOM Selection** | Required (`getElementById`, etc.) | Not needed | Not needed |
| **Reactivity** | Manual | Automatic | Automatic |
| **Code Style** | Imperative | Declarative | Declarative |
| **UI Components** | Custom HTML/CSS | Custom HTML/CSS | Pre-built components |
| **Learning Curve** | Low | Medium | Medium-High |
| **Setup Complexity** | None | Medium | Medium |

## Lines of Code Comparison

### Display User Name

**Vanilla JS** (3 lines)
```javascript
const el = document.getElementById('name');
userData.name = 'Alice';
el.textContent = userData.name; // Manual update
```

**Vue** (2 lines)
```javascript
const userData = ref({ name: 'Alice' });
// Template: {{ userData.name }}
```

**Quasar** (2 lines)
```javascript
const userData = ref({ name: 'Alice' });
// Template: <div class="text-h5">{{ userData.name }}</div>
```

## Key Insights

### What Vue Solves
1. **Eliminates manual DOM selection** - No more `getElementById`
2. **Automatic updates** - Change data, UI updates automatically
3. **Declarative syntax** - Describe what you want, not how to do it
4. **Cleaner code** - Separation of concerns

### What Quasar Adds
1. **Pre-built components** - QCard, QBtn, QInput, etc.
2. **Material Design** - Professional look by default
3. **Responsive layouts** - Works on all screen sizes
4. **Rich ecosystem** - Plugins, directives, utilities
5. **Cross-platform** - Can build web, mobile, desktop from same code

## Performance Considerations

- **Vanilla JS**: Fastest runtime (no framework overhead), but most development time
- **Vue**: Small runtime overhead, much faster development
- **Quasar**: Same as Vue + component library size (still lightweight)

## Security Notes

### XSS (Cross-Site Scripting) Risk

All three approaches have the same risk when rendering HTML:

- **Vanilla**: `innerHTML` is dangerous with user input
- **Vue**: `v-html` is dangerous with user input
- **Quasar**: `v-html` is dangerous with user input

**Best Practice**:
- Use text interpolation (`{{ }}` or `textContent`) for user-generated content
- Only use HTML rendering for trusted, sanitized content
- Libraries like DOMPurify can help sanitize HTML

## When to Choose Each

### Choose Vanilla JS When:
- Building tiny scripts (< 100 lines)
- Maximum performance is critical
- No build tools allowed
- Learning fundamentals

### Choose Vue When:
- Building SPAs or interactive UIs
- Need reactivity without a full framework
- Want lightweight and flexible
- Custom design system

### Choose Quasar When:
- Building full applications
- Want Material Design
- Need components quickly
- Building for multiple platforms
- Team needs consistency

## Common Patterns

### Displaying Dynamic Data

```javascript
// Vanilla: Manual 3-step process
const user = { name: 'Alice', age: 28 };
const el = document.getElementById('user');
el.textContent = `${user.name}, ${user.age}`;

// Vue: Declarative
const user = ref({ name: 'Alice', age: 28 });
// Template: {{ user.name }}, {{ user.age }}

// Quasar: Declarative with components
const user = ref({ name: 'Alice', age: 28 });
// Template: <q-card-section>{{ user.name }}, {{ user.age }}</q-card-section>
```

## Practice Exercises

1. **Basic**: Display current time that updates every second (all three approaches)
2. **Intermediate**: Show a product list with images, names, and prices
3. **Advanced**: Build a real-time markdown preview

## Common Mistakes

### Vanilla JS
- Forgetting to update DOM after data changes
- XSS vulnerabilities from unchecked `innerHTML`
- Memory leaks from not removing event listeners

### Vue
- Using `v-html` with unsanitized user input
- Trying to manually manipulate DOM instead of using data binding
- Forgetting `.value` when accessing `ref()` in JavaScript

### Quasar
- Not using Quasar components when they exist
- Fighting against Material Design instead of embracing it
- Overriding Quasar styles instead of using theme configuration

## Next Steps

1. Run all three examples and observe the differences
2. Modify the code in each example
3. Try building the same feature in all three approaches
4. Move to **03-Reactivity** to dive deeper into how data updates work
