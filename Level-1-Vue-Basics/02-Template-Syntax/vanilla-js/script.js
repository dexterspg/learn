// User data object
let userData = {
    name: 'Alice Johnson',
    age: 28,
    bio: '<strong>Full Stack Developer</strong> passionate about <em>JavaScript</em> and modern web technologies.',
    hobbies: ['coding', 'reading', 'hiking']
};

// Get DOM elements
const userNameEl = document.getElementById('userName');
const userAgeEl = document.getElementById('userAge');
const userBioEl = document.getElementById('userBio');
const greetingEl = document.getElementById('greeting');
const updateBtn = document.getElementById('updateBtn');

// Function to render/update the UI
function renderProfile() {
    // Using textContent - safe, no HTML rendering
    userNameEl.textContent = userData.name;

    // Using textContent with template literal
    userAgeEl.textContent = `Age: ${userData.age} years old`;

    // Using innerHTML - renders HTML (be careful of XSS!)
    userBioEl.innerHTML = userData.bio;

    // Using template literal for complex string
    greetingEl.textContent = `Hello! I'm ${userData.name}, and I enjoy ${userData.hobbies.join(', ')}.`;
}

// Initial render
renderProfile();

// Update button click handler
updateBtn.addEventListener('click', () => {
    // Update data
    userData.name = 'Bob Smith';
    userData.age = 35;
    userData.bio = '<strong>Senior Developer</strong> with expertise in <em>Vue.js</em> and <em>React</em>.';
    userData.hobbies = ['photography', 'traveling', 'cooking'];

    // IMPORTANT: Must manually call render to update UI
    renderProfile();

    console.log('Profile updated!');
});

/**
 * KEY OBSERVATIONS:
 *
 * 1. We must manually select each DOM element
 * 2. We must explicitly set content using textContent or innerHTML
 * 3. When data changes, we must manually call renderProfile()
 * 4. No automatic reactivity - if we forget to call render, UI won't update
 * 5. textContent is safe, innerHTML can cause XSS if used with user input
 * 6. Template literals (backticks) help with string formatting
 */
