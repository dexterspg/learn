const { createApp, ref, computed } = Vue;

createApp({
    setup() {
        // Reactive data using ref()
        const userData = ref({
            name: 'Alice Johnson',
            age: 28,
            bio: '<strong>Full Stack Developer</strong> passionate about <em>JavaScript</em> and modern web technologies.',
            hobbies: ['coding', 'reading', 'hiking']
        });

        // Computed property - automatically recalculates when dependencies change
        const formattedHobbies = computed(() => {
            return userData.value.hobbies.join(', ');
        });

        // Method for greeting
        function getGreeting() {
            return `Hello! I'm ${userData.value.name}, and I enjoy ${formattedHobbies.value}.`;
        }

        // Update profile method
        function updateProfile() {
            // Simply update the data - Vue automatically updates the DOM!
            userData.value = {
                name: 'Bob Smith',
                age: 35,
                bio: '<strong>Senior Developer</strong> with expertise in <em>Vue.js</em> and <em>React</em>.',
                hobbies: ['photography', 'traveling', 'cooking']
            };

            console.log('Profile updated! UI automatically refreshed.');
        }

        // Return data and methods to make them available in template
        return {
            userData,
            formattedHobbies,
            getGreeting,
            updateProfile
        };
    }
}).mount('#app');

/**
 * KEY OBSERVATIONS - Vue vs Vanilla JS:
 *
 * 1. NO DOM SELECTION - We never use getElementById or querySelector
 * 2. DECLARATIVE TEMPLATE - We describe what we want in HTML, not how to update it
 * 3. AUTOMATIC REACTIVITY - When userData changes, Vue updates the DOM automatically
 * 4. CLEANER CODE - Logic and presentation are separated
 * 5. MUSTACHE SYNTAX {{ }} - Simple, readable way to display data
 * 6. COMPUTED PROPERTIES - Cached, reactive derived values
 * 7. NO MANUAL RENDERING - No need to call a render() function
 *
 * COMPARISON:
 * - Vanilla: 3 steps (select, update data, manually update DOM)
 * - Vue: 1 step (update data, Vue handles the rest)
 *
 * TEMPLATE SYNTAX OPTIONS IN VUE:
 * - {{ expression }} - Mustache syntax, most common
 * - v-text="expression" - Alternative to mustache
 * - v-html="expression" - For HTML content (be careful!)
 */
