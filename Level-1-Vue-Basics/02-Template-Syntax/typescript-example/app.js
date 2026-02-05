// Enum for user roles - TypeScript feature
var UserRole;
(function (UserRole) {
    UserRole["Developer"] = "Developer";
    UserRole["Designer"] = "Designer";
    UserRole["Manager"] = "Manager";
})(UserRole || (UserRole = {}));

const { ref, computed } = Vue;

// Create the Vue app with TypeScript
const app = Vue.createApp({
    setup() {
        // Typed reactive reference
        const userData = ref({
            name: 'Alice Johnson',
            age: 28,
            bio: '<strong>Full Stack Developer</strong> passionate about <em>TypeScript</em> and type-safe code.',
            hobbies: ['coding', 'reading', 'hiking'],
            role: UserRole.Developer
        });

        // Computed property with return type annotation
        const formattedHobbies = computed(() => {
            return userData.value.hobbies.join(', ');
        });

        // Computed property returning a number
        const hobbyCount = computed(() => {
            return userData.value.hobbies.length;
        });

        // Function with typed return value
        function getGreeting() {
            return `Hello! I'm ${userData.value.name}, a ${userData.value.role}, and I enjoy ${formattedHobbies.value}.`;
        }

        // Function with typed parameter
        function addHobby(hobby) {
            if (!userData.value.hobbies.includes(hobby)) {
                userData.value.hobbies.push(hobby);
                showNotification({
                    message: `Added "${hobby}" to hobbies!`,
                    color: 'purple',
                    icon: 'add_circle',
                    position: 'top'
                });
            }
        }

        // Function using interface for options
        function showNotification(options) {
            Quasar.Notify.create(options);
        }

        // Update profile with full type checking
        function updateProfile() {
            const newData = {
                name: 'Bob Smith',
                age: 35,
                bio: '<strong>Senior Developer</strong> with expertise in <em>Vue.js</em>, <em>Quasar</em>, and <em>TypeScript</em>.',
                hobbies: ['photography', 'traveling', 'cooking'],
                role: UserRole.Developer
            };
            userData.value = newData;
            showNotification({
                message: 'Profile updated successfully!',
                color: 'positive',
                icon: 'check_circle',
                position: 'top'
            });
        }

        return {
            userData,
            formattedHobbies,
            hobbyCount,
            getGreeting,
            addHobby,
            updateProfile
        };
    }
});

app.use(Quasar, {
    config: {
        notify: {}
    }
});

app.mount('#q-app');
