const btn = document.querySelector('.talk');
const content = document.querySelector('.content');

let pendingUrl = null; // used if popup blocked

// ---------- SPEAK FUNCTION ----------
function speak(text) {
    const text_speak = new SpeechSynthesisUtterance(text);
    text_speak.rate = 1;
    text_speak.volume = 1;
    text_speak.pitch = 1;
    text_speak.lang = "en-US";
    window.speechSynthesis.speak(text_speak);
}

// ---------- WISH ME FUNCTION ----------
function wishMe() {
    const hour = new Date().getHours();
    if (hour >= 0 && hour < 12) speak("Good Morning Shubham Sir!");
    else if (hour >= 12 && hour < 17) speak("Good Afternoon Master Shubham!");
    else speak("Good Evening Shubham Sir!");
}

// ---------- INITIAL GREETING ----------
window.addEventListener('load', () => {
    speak("Initializing Shubham's Jarvis...");
    setTimeout(wishMe, 2000);
});

// ---------- SPEECH RECOGNITION ----------
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.continuous = false;
recognition.interimResults = false;
recognition.lang = 'en-US';

// ---------- WHEN SPEECH DETECTED ----------
recognition.onresult = function (event) {
    const transcript = event.results[0][0].transcript;
    content.textContent = transcript;
    takeCommand(transcript.toLowerCase());
};

// ---------- ON BUTTON CLICK ----------
btn.addEventListener('click', () => {
    content.textContent = "Listening...";
    recognition.start();
});

// ---------- MAIN LOGIC ----------
function takeCommand(message) {
    console.log("Command:", message);

    if (message.includes('hey') || message.includes('hello')) {
        speak("Hello Shubham sir, how may I help you?");
    }
    else if (message.includes('introduce yourself')) {
        speak("I am Jarvis, your personal virtual assistant, created by Shubham using web technologies.");
    }

    // ---------- SITE SHORTCUTS ----------
    else if (message.includes("open google")) {
        openSite("https://www.google.com", "Opening Google");
    }
    else if (message.includes("open youtube")) {
        openSite("https://www.youtube.com", "Opening YouTube");
    }
    else if (message.includes("open linkedin")) {
        openSite("https://www.linkedin.com", "Opening LinkedIn");
    }
    else if (message.includes("open facebook")) {
        openSite("https://www.facebook.com", "Opening Facebook");
    }

    // ---------- SEARCH HANDLERS ----------
    else if (message.includes('what is') || message.includes('who is') || message.includes('what are')) {
        const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(message)}`;
        openSite(searchUrl, `Here’s what I found on Google about ${message}`);
    }
    else if (message.includes('wikipedia')) {
        const topic = message.replace('wikipedia', '').trim();
        const wikiUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(topic)}`;
        openSite(wikiUrl, `Here’s what I found on Wikipedia about ${topic}`);
    }

    // ---------- TIME & DATE ----------
    else if (message.includes('time')) {
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        speak("The current time is " + time);
    }
    else if (message.includes('date')) {
        const date = new Date().toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
        speak("Today's date is " + date);
    }

    // ---------- FALLBACK ----------
    else {
        const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(message)}`;
        openSite(searchUrl, `I found some information about ${message} on Google`);
    }
}

// ---------- OPEN URL FUNCTION ----------
function openSite(url, message) {
    speak(message);
    const newTab = window.open(url, "_blank");

    if (!newTab || newTab.closed || typeof newTab.closed === 'undefined') {
        // Popup was blocked
        pendingUrl = url;
        speak("Your browser blocked this action. Please click the microphone button again to allow me to open it.");
        btn.onclick = () => {
            if (pendingUrl) {
                window.open(pendingUrl, "_blank");
                pendingUrl = null;
            }
            recognition.start(); // resume listening
        };
    }
}
