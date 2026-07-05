/* =========================================================================
   HOW TO EDIT THIS FILE:
   - Voice Agent: To turn the voice OFF by default, change `voiceEnabled` to false below.
   - AI Logic: This file handles sending messages to the Python backend (/chat/)
     and rendering the AI's response on the screen.
   ========================================================================= */

// ─── State ───
let voiceEnabled = true;
let availableVoices = [];

// Initialize voices
if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
        availableVoices = window.speechSynthesis.getVoices();
    };
}

const messageInput = document.getElementById('message-input');
const chatMessages = document.getElementById('chat-messages');
const typingIndicator = document.getElementById('typing-indicator');

// ─── Chat Functions ───
async function sendMessage() {
    const msg = messageInput.value.trim();
    if (!msg) return;

    appendMessage('user', msg);
    messageInput.value = '';
    messageInput.focus();

    typingIndicator.classList.remove('hidden');
    scrollToBottom();

    try {
        const response = await fetch('/chat/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: msg })
        });
        const data = await response.json();
        
        typingIndicator.classList.add('hidden');
        appendMessage('ai', data.reply);
        speakText(data.reply);
    } catch (err) {
        typingIndicator.classList.add('hidden');
        appendMessage('ai', 'Sorry, something went wrong. Please try again.');
    }
}

function sendAction(text) {
    messageInput.value = text;
    sendMessage();
}

function appendMessage(role, text) {
    const wrapper = document.createElement('div');
    wrapper.className = `message ${role}`;
    
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const aiAvatar = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="rgba(37,99,235,0.15)"/><path d="M8 14s1.5 2 4 2 4-2 4-2" stroke-linecap="round"/><circle cx="9" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1" fill="currentColor" stroke="none"/></svg>`;
    const userAvatar = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;

    // Check if the response contains appointment/schedule keywords to show action buttons just like the mockup
    let actionsHtml = '';
    if (role === 'ai' && (text.toLowerCase().includes('schedule') || text.toLowerCase().includes('appointment is'))) {
        actionsHtml = `
        <div class="msg-actions">
            <button class="msg-action-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Yes, send it</button>
            <button class="msg-action-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> Reschedule</button>
            <button class="msg-action-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg> Cancel</button>
        </div>`;
    }

    wrapper.innerHTML = `
        <div class="msg-avatar">${role === 'ai' ? aiAvatar : userAvatar}</div>
        <div class="msg-content">
            <div class="msg-bubble">${escapeHTML(text)}</div>
            ${actionsHtml}
            <span class="msg-time">${time}</span>
        </div>
    `;
    
    chatMessages.appendChild(wrapper);
    scrollToBottom();
}

function scrollToBottom() {
    requestAnimationFrame(() => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    });
}

function clearChat() {
    chatMessages.innerHTML = `
        <div class="message ai">
            <div class="msg-avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="rgba(37,99,235,0.15)"/><path d="M8 14s1.5 2 4 2 4-2 4-2" stroke-linecap="round"/><circle cx="9" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1" fill="currentColor" stroke="none"/></svg>
            </div>
            <div class="msg-content">
                <div class="msg-bubble">Hi! How can I help you today?</div>
                <span class="msg-time">Just now</span>
            </div>
        </div>
    `;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

// Keyboard
messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        sendMessage();
    }
});

// Utilities
function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// ─── Voice ───
function toggleVoice() {
    voiceEnabled = !voiceEnabled;
    const btn = document.getElementById('voice-toggle-btn');
    const icon = document.getElementById('voice-icon');
    if (voiceEnabled) {
        btn.style.color = "var(--primary)";
        icon.innerHTML = `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>`;
    } else {
        btn.style.color = "";
        icon.innerHTML = `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>`;
        window.speechSynthesis.cancel();
    }
}

function speakText(text) {
    if (!voiceEnabled || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text.replace(/[*_#]/g, ''));
    if (availableVoices.length === 0) availableVoices = window.speechSynthesis.getVoices();
    const voice = availableVoices.find(v => v.name.includes('Female') || v.name.includes('Zira') || v.name.includes('Samantha') || v.name.includes('Google UK English Female')) || availableVoices.find(v => v.lang.startsWith('en'));
    if (voice) utterance.voice = voice;
    utterance.rate = 1.0; utterance.pitch = 1.1;
    window.speechSynthesis.speak(utterance);
}