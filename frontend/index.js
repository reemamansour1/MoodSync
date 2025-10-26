// Get the name from URL parameter
function getName() {
    const params = new URLSearchParams(window.location.search);
    const name = params.get('name');
    return name ? name.charAt(0).toUpperCase() + name.slice(1) : 'Friend';
}

// Initialize the page with the correct name
function initializePage() {
    const name = getName();
    const welcomeMessage = document.getElementById('welcomeMessage');
    welcomeMessage.textContent = `Welcome, ${name}! 👋`;
}

// Handle mood selection
function selectMood(mood) {
    const name = getName();
    alert(`${name}, you selected: ${mood} mood! 🎉`);
    // You can replace this with redirecting to the next page or saving the mood
}

// Go back to index page
function goBack() {
    window.location.href = 'index.html';
}

// Initialize when page loads
window.addEventListener('DOMContentLoaded', initializePage);















// Now you can call the OpenAI functions
async function handleMoodSubmit() {
    const mood = getMoodFromForm();
    const response = await getMoodInsight('Reema', mood);
    displayResponse(response);
}