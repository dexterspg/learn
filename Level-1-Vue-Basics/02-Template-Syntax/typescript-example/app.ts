// TypeScript interfaces define the shape of our data
interface UserData {
    name: string;
    age: number;
    bio: string;
    hobbies: string[];
    role: UserRole;
}

// Enum for user roles - TypeScript feature
enum UserRole {
    Developer = 'Developer',
    Designer = 'Designer',
    Manager = 'Manager'
}

// Type for notification options
interface NotifyOptions {
    message: string;
    color: 'positive' | 'negative' | 'warning' | 'info' | 'purple';
    icon: string;
    position: 'top' | 'bottom' | 'left' | 'right' | 'center';
}

// Declare global Quasar and Vue types for UMD usage
declare const Vue: any;
declare const Quasar: any;

const { ref, computed } = Vue;

// Create the Vue app with TypeScript
const app = Vue.createApp({
    setup() {
        // Typed reactive reference
        const userData = ref<UserData>({
            name: 'Alice Johnson',
            age: 28,
            bio: '<strong>Full Stack Developer</strong> passionate about <em>TypeScript</em> and type-safe code.',
            hobbies: ['coding', 'reading', 'hiking'],
            role: UserRole.Developer
        });

        // Computed property with return type annotation
        const formattedHobbies = computed((): string => {
            return userData.value.hobbies.join(', ');
        });

        // Computed property returning a number
        const hobbyCount = computed((): number => {
            return userData.value.hobbies.length;
        });

        // Function with typed return value
        function getGreeting(): string {
            return `Hello! I'm ${userData.value.name}, a ${userData.value.role}, and I enjoy ${formattedHobbies.value}.`;
        }

        // Function with typed parameter
        function addHobby(hobby: string): void {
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
        function showNotification(options: NotifyOptions): void {
            Quasar.Notify.create(options);
        }

        // Update profile with full type checking
        function updateProfile(): void {
            const newData: UserData = {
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

/**
 * KEY TYPESCRIPT CONCEPTS DEMONSTRATED:
 *
 * 1. INTERFACES
 *    - UserData interface defines the shape of user object
 *    - NotifyOptions interface for function parameters
 *    - Catches errors if you try to add wrong properties
 *
 * 2. ENUMS
 *    - UserRole enum for predefined role values
 *    - Prevents typos (can't use 'Developr' by mistake)
 *
 * 3. TYPE ANNOTATIONS
 *    - ref<UserData>() - typed reactive reference
 *    - function getGreeting(): string - return type
 *    - function addHobby(hobby: string): void - parameter + return type
 *
 * 4. UNION TYPES
 *    - color: 'positive' | 'negative' | ... - only these values allowed
 *
 * 5. GENERIC TYPES
 *    - ref<UserData> - Vue's ref with TypeScript generic
 *    - computed((): string => ...) - computed with type
 *
 * BENEFITS:
 * - IDE shows errors before running code
 * - Autocomplete knows all available properties
 * - Refactoring is safer (rename propagates everywhere)
 * - Self-documenting code (interfaces describe data)
 *
 * TO COMPILE:
 * Run: npx tsc app.ts
 * Or with config: npx tsc
 *
 * This generates app.js which the browser loads.
 */
