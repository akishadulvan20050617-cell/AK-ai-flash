// ********* වැදගත්! *********
const GEMINI_API_KEY = "AIzaSyDza4d8bJgK3vn3GAOoG0PJA4I6ltU8WjE"; 
const TEXT_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + GEMINI_API_KEY;
const IMAGE_API_URL = "YOUR_IMAGE_GENERATION_API_URL"; 
// *************************

const userInput = document.getElementById('user-input');
const sendButton = document.getElementById('send-button');
const chatMessages = document.getElementById('chat-messages');
const imageGenerateBtn = document.getElementById('image-generate-btn');
const chatModeBtn = document.getElementById('chat-mode-btn');
const appContainer = document.getElementById('app-container');
const loginModal = document.getElementById('login-modal');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const logoutBtn = document.getElementById('logout-btn');
const menuToggle = document.getElementById('menu-toggle');
const sidebar = document.getElementById('sidebar');

let currentMode = 'chat'; 
let isLoggedIn = false;

// =================== පිවිසුම් සහ Log Out කාර්යයන් (පෙර කේතයට සමානයි) ===================

function showApp() {
    loginModal.style.display = 'none';
    appContainer.classList.remove('hidden');
    appContainer.classList.add('animate-fade-in'); 
    isLoggedIn = true;
    setMode('chat'); 
    
    // UI එකේ පෙනුමට ගැලපෙන ආරම්භක පණිවිඩය
    const initialMessage = `
        In rare cases, the site might be picking up your web browser's default language.
        <ol>
            <li>Go to your browser's (e.g., Chrome) <strong>Settings</strong>.</li>
            <li>Find the "Languages" section.</li>
            <li>Ensure your preferred language (e.g., English) is at the top of the list or set as the default language for display.</li>
            <li><strong>Refresh</strong> the page.</li>
        </ol>
        <p class="note"><strong>Note:</strong> For input, if you want to type in English, you must also ensure your operating system's keyboard layout is set to English.</p>
    `;

    // පැරණි පණිවිඩ ඉවත් කර නව පණිවිඩය පෙන්වන්න
    chatMessages.innerHTML = ''; 
    appendMessage(initialMessage, false); 
}

function showLogin() {
    loginModal.style.display = 'flex';
    appContainer.classList.add('hidden');
    isLoggedIn = false;
    loginError.textContent = '';
}

// Google Sign-In සාර්ථක වූ විට මෙම ශ්‍රිතය කැඳවනු ලැබේ.
window.handleCredentialResponse = (response) => {
    console.log("Encoded JWT ID token: " + response.credential);
    localStorage.setItem('akFlashAuth', 'google'); 
    showApp();
};

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email === "ak@flash.com" && password === "1234") { 
        localStorage.setItem('akFlashAuth', 'email'); 
        showApp();
    } else {
        loginError.textContent = "Invalid email or password. Use 'ak@flash.com' and '1234' for testing.";
    }
});

logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('akFlashAuth');
    showLogin();
});

document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('akFlashAuth')) {
        showApp();
    } else {
        showLogin();
    }
});
// =====================================================================


// =================== UI සහ සජීවිකරණ කළමනාකරණය ===================

// පැති තීරුව Toggle කිරීම
menuToggle.addEventListener('click', () => {
    // සරල UI එකේ, අපි මෙය නව චැට් බොත්තම ලෙස තබමු
    // ඔබට සැබෑ පැති තීරුවක් අවශ්‍ය නම්, මෙහිදී CSS width වෙනස් කළ හැක
    alert("New Chat/Menu functionality goes here.");
});

// පණිවිඩ බුබුලක් නිර්මාණය කිරීම
function appendMessage(text, isUser) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message-bubble');
    messageElement.classList.add(isUser ? 'user-bubble' : 'ai-bubble');
    messageElement.classList.add('animate-slide-up'); 
    
    // ... (Markdown හැසිරවීම) ...
    let formattedText = text;
    formattedText = formattedText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'); 
    formattedText = formattedText.replace(/\*(.*?)\*/g, '<em>$1</em>'); 

    messageElement.innerHTML = formattedText;
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ... (send and generateText/generateImage functions are the same as before) ...

// දර්ශකය පෙන්වීම
function showTypingIndicator() {
    const indicatorContainer = document.createElement('div');
    indicatorContainer.id = 'typing-indicator';
    indicatorContainer.classList.add('ai-bubble');
    indicatorContainer.innerHTML = '<span class="typing-indicator"></span><span class="typing-indicator"></span><span class="typing-indicator"></span>';
    chatMessages.appendChild(indicatorContainer);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// දර්ශකය ඉවත් කිරීම
function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) {
        indicator.remove();
    }
}
// ... (අනෙකුත් ශ්‍රිතයන් - sendMessage, generateText, generateImage, setMode - පෙර කේතයට සමානයි) ...

// Note: Ensure you include the full functions for sendMessage, generateText, generateImage, and setMode from the previous response, as they are not fully copied here to save space.