const { createApp, ref, computed } = Vue;
const { Quasar, QLayout, QPageContainer, QPage, QCard, QCardSection, QCardActions, QSeparator, QBtn, QList, QItem, QItemSection, QItemLabel } = Quasar;

const app = createApp({
    setup() {
        // Same reactive data as Vue example
        const userData = ref({
            name: 'Alice Johnson',
            age: 28,
            bio: '<strong>Full Stack Developer</strong> passionate about <em>JavaScript</em> and modern web technologies.',
            hobbies: ['coding', 'reading', 'hiking']
        });

        // Same computed property
        const formattedHobbies = computed(() => {
            return userData.value.hobbies.join(', ');
        });

        // Same method
        function getGreeting() {
            return `Hello! I'm ${userData.value.name}, and I enjoy ${formattedHobbies.value}.`;
        }

        // Update profile method
        function updateProfile() {
            userData.value = {
                name: 'Bob Smith',
                age: 35,
                bio: '<strong>Senior Developer</strong> with expertise in <em>Vue.js</em> and <em>Quasar</em>.',
                hobbies: ['photography', 'traveling', 'cooking']
            };

            // Quasar notification plugin (bonus!)
            Quasar.Notify.create({
                message: 'Profile updated successfully!',
                color: 'primary',
                icon: 'check_circle',
                position: 'top'
            });
        }

        return {
            userData,
            formattedHobbies,
            getGreeting,
            updateProfile
        };
    }
});

// Use Quasar plugin
app.use(Quasar, {
    plugins: {
        Notify: Quasar.Notify
    }
});

app.mount('#q-app');

/**
 * KEY OBSERVATIONS - Quasar vs Vue vs Vanilla:
 *
 * SAME AS VUE:
 * - Template syntax {{ }} works identically
 * - v-html directive is the same
 * - Reactivity works the same way
 * - Same ref(), computed(), methods pattern
 *
 * QUASAR ADDITIONS:
 * - QCard, QBtn, QList - Pre-built, beautiful components
 * - Material Design aesthetic automatically
 * - Responsive layout components (QLayout, QPage)
 * - Built-in plugins (Notify, Dialog, Loading, etc.)
 * - Utility classes (text-h4, text-primary, q-mb-md, etc.)
 * - Icons built-in (Material Icons)
 *
 * BENEFITS:
 * - Professional UI without custom CSS
 * - Consistent design system
 * - Accessibility built-in
 * - Mobile-friendly out of the box
 * - Rich component library
 *
 * COMPARISON:
 * - Vanilla: Manual DOM + Manual styling = Most work
 * - Vue: Automatic DOM updates + Custom styling = Less work
 * - Quasar: Automatic DOM updates + Beautiful components = Least work for full apps
 *
 * WHEN TO USE QUASAR:
 * - Building full applications (not just simple sites)
 * - Need professional look quickly
 * - Want Material Design
 * - Building for multiple platforms (web, mobile, desktop)
 */
