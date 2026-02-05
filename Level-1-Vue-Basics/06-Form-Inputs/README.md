# 06. Form Inputs

## Concept Overview

Handle user input from forms: text inputs, checkboxes, radio buttons, selects, textareas, etc.

## The Problem

Keep form input values in sync with JavaScript data (two-way binding).

## Three Approaches

### 1. Vanilla JavaScript

```javascript
const input = document.getElementById('name');

// Read value
console.log(input.value);

// Set value
input.value = 'Alice';

// Listen to changes
input.addEventListener('input', (e) => {
    userData.name = e.target.value;
});
```

**Challenges:**
- Manual synchronization between DOM and data
- Separate code for reading and writing
- Verbose for each input type

### 2. Vue.js - v-model

```vue
<input v-model="name">
<!-- That's it! Two-way binding -->
```

**Benefits:**
- Automatic two-way synchronization
- Works with all input types
- Clean, declarative syntax
- Modifiers for common transformations

### 3. Quasar

```vue
<q-input v-model="name" label="Name" />
```

Same v-model + beautiful pre-styled components!

## Vue v-model Syntax

### Text Input

```vue
<input v-model="text" type="text">
<p>You entered: {{ text }}</p>
```

### Textarea

```vue
<textarea v-model="message"></textarea>
```

### Checkbox (Single)

```vue
<input type="checkbox" v-model="checked">
<p>Checked: {{ checked }}</p> <!-- true/false -->
```

### Checkbox (Multiple)

```vue
<input type="checkbox" v-model="hobbies" value="coding">
<input type="checkbox" v-model="hobbies" value="reading">
<p>{{ hobbies }}</p> <!-- ['coding', 'reading'] -->
```

### Radio Buttons

```vue
<input type="radio" v-model="gender" value="male"> Male
<input type="radio" v-model="gender" value="female"> Female
<p>Selected: {{ gender }}</p>
```

### Select (Single)

```vue
<select v-model="selected">
    <option value="vue">Vue</option>
    <option value="react">React</option>
</select>
```

### Select (Multiple)

```vue
<select v-model="multiSelect" multiple>
    <option value="vue">Vue</option>
    <option value="react">React</option>
    <option value="angular">Angular</option>
</select>
<!-- multiSelect is an array -->
```

## v-model Modifiers

### .lazy
Update on 'change' instead of 'input':
```vue
<input v-model.lazy="text">
<!-- Only updates when input loses focus -->
```

### .number
Convert to number:
```vue
<input v-model.number="age" type="number">
<!-- age is a number, not a string -->
```

### .trim
Trim whitespace:
```vue
<input v-model.trim="name">
<!-- Removes leading/trailing spaces -->
```

### Combining Modifiers

```vue
<input v-model.lazy.trim="username">
```

## Comparison Table

| Input Type | Vanilla JS | Vue | Quasar |
|------------|-----------|-----|--------|
| **Text** | input.value + listener | v-model | v-model + QInput |
| **Checkbox** | checked + listener | v-model | v-model + QCheckbox |
| **Radio** | checked + listener | v-model | v-model + QRadio |
| **Select** | value + listener | v-model | v-model + QSelect |
| **Lines of Code** | ~5 per input | 1 per input | 1 per input |

## Quasar Form Components

Quasar provides rich form components with built-in features:

### QInput
```vue
<q-input
    v-model="text"
    label="Username"
    hint="Enter your username"
    :rules="[val => !!val || 'Required']"
/>
```

### QCheckbox
```vue
<q-checkbox v-model="agree" label="I agree" />
```

### QRadio
```vue
<q-radio v-model="shape" val="circle" label="Circle" />
<q-radio v-model="shape" val="square" label="Square" />
```

### QSelect
```vue
<q-select
    v-model="country"
    :options="countries"
    label="Country"
/>
```

### QToggle (Switch)
```vue
<q-toggle v-model="notifications" label="Notifications" />
```

### QSlider
```vue
<q-slider v-model="volume" :min="0" :max="100" />
```

## Form Validation Example

**Vanilla:**
```javascript
form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!email.value.includes('@')) {
        error.textContent = 'Invalid email';
        return;
    }
    // Submit
});
```

**Vue:**
```vue
<form @submit.prevent="handleSubmit">
    <input v-model="email">
    <p v-if="!isEmailValid">Invalid email</p>
    <button type="submit">Submit</button>
</form>
```

**Quasar (with built-in validation):**
```vue
<q-form @submit="onSubmit">
    <q-input
        v-model="email"
        label="Email"
        :rules="[val => !!val || 'Required', isValidEmail]"
    />
    <q-btn type="submit" label="Submit" />
</q-form>
```

## Best Practices

1. **Use v-model** instead of :value + @input
2. **Use modifiers** (.number, .trim, .lazy) when appropriate
3. **Validate on submit** not on every keystroke (UX)
4. **Provide clear error messages**
5. **Use Quasar components** for consistent UI and built-in features

## Common Patterns

### Computed Getter/Setter with v-model

```javascript
const firstName = ref('');
const lastName = ref('');

const fullName = computed({
    get() {
        return `${firstName.value} ${lastName.value}`;
    },
    set(value) {
        [firstName.value, lastName.value] = value.split(' ');
    }
});
```

```vue
<input v-model="fullName">
```

## What You'll Learn

- **vanilla-js/**: Manual input handling and synchronization
- **vue-example/**: v-model with all input types and modifiers
- **quasar-example/**: Quasar form components with validation

## Practice Exercises

1. Build a registration form with validation
2. Create a survey with different input types
3. Build a settings panel with toggles and sliders
4. Implement a multi-step form wizard

## Next Topic

**07-Class-Style-Binding** - Learn dynamic styling!
