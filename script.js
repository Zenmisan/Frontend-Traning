/*
  ========================================
  CHAT APPLICATION - JAVASCRIPT FILE
  ========================================
  This file makes the chat interactive.
  JavaScript adds functionality and behavior to the page.
  
  HOW IT WORKS:
  1. Get references to HTML elements
  2. Listen for the user sending a message
  3. Display the user's message
  4. Show a typing indicator (animated dots)
  5. Pick a random bot reply and display it
  
  EDITING TIPS:
  - Add more bot responses to the botReplies array
  - Change the delay time (1500 = 1.5 seconds)
  - Customize message styling by changing CSS class names
  ======================================== 
*/

// ========== STEP 1: SELECT HTML ELEMENTS ==========
// These variables store references to elements in the HTML
// We use these to manipulate the HTML from JavaScript

// Get the form element (the input box and send button)
const chatForm = document.getElementById('chat-form');

// Get the input field where users type messages
const messageInput = document.getElementById('message-input');

// Get the chat history area where messages are displayed
const chatHistory = document.getElementById('chat-history');

// ========== STEP 2: BOT RESPONSE LIST ==========
// This array contains possible responses the bot can give
// The bot randomly picks one from this list
// ADD MORE RESPONSES HERE! Just add strings to this array separated by commas
const botReplies = [
    "I'm here to help!",
    "That sounds great!",
    "Could you clarify that for me?",
    "Processing your request...",
    "Interesting point! 💡"
    // TIP: Add your own responses like: "How can I assist you?"
];

// ========== STEP 3: LISTEN FOR FORM SUBMISSION ==========
// This runs when the user clicks "Send" or presses Enter
chatForm.addEventListener('submit', function(event) {
    // event.preventDefault() stops the page from refreshing when form submits
    event.preventDefault();

    // Get the text from the input box and remove extra spaces
    const text = messageInput.value.trim();
    
    // If the input is empty, do nothing and exit
    if (text === "") return;

    // Display the user's message on the screen (right-aligned, blue)
    createBubble(text, 'user-message');
    
    // Clear the input box so it's ready for the next message
    messageInput.value = "";

    // Show the typing indicator (animated dots) to show the bot is "thinking"
    showTyping();

    // Wait 1.5 seconds before showing the bot's reply
    // This makes it feel more natural (like the bot is actually thinking)
    // CHANGE THIS NUMBER: 1500 = 1.5 seconds, 2000 = 2 seconds, 500 = 0.5 seconds
    setTimeout(() => {
        // Remove the typing indicator
        removeTyping();
        
        // Pick a random response from the botReplies array
        // Math.random() gives a number between 0 and 1
        // Math.floor() rounds it down to a whole number
        // This whole line picks a random index from the array
        const randomText = botReplies[Math.floor(Math.random() * botReplies.length)];
        
        // Display the bot's message on the screen (left-aligned, gray)
        createBubble(randomText, 'bot-message');
    }, 1500); // Change 1500 to adjust the delay
});

// ========== STEP 4: CREATE MESSAGE BUBBLES ==========
// This function creates a message bubble (the styled box that contains the message)
function createBubble(text, className) {
    // Create a new div element to hold the message
    const bubble = document.createElement('div');
    
    // Add CSS classes to style it (either 'user-message' or 'bot-message')
    // user-message = blue bubble on the right
    // bot-message = gray bubble on the left
    bubble.classList.add('message', className);

    // Create a span to hold the actual message text
    const messageText = document.createElement('span');
    messageText.textContent = text; // Set the text content
    
    // Create a span to show the time the message was sent
    const time = document.createElement('span');
    time.classList.add('timestamp'); // CSS class for styling the time
    
    // Get the current time and format it
    const now = new Date(); // Gets current date and time
    // toLocaleTimeString converts it to a readable format like "2:30 PM"
    time.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Add the message text and time to the bubble
    bubble.appendChild(messageText);
    bubble.appendChild(time);
    
    // Add the complete bubble to the chat history (so it shows on the page)
    chatHistory.appendChild(bubble);

    // Auto-scroll to the bottom so the newest message is visible
    // scrollHeight = total height of content
    // scrollTop = how far down we've scrolled
    // Setting them equal automatically scrolls to the bottom
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

// ========== STEP 5: TYPING INDICATOR ANIMATION ==========
// This function shows the "bot is typing..." animation (animated dots)
function showTyping() {
    // Create a new div element for the typing indicator
    const typingDiv = document.createElement('div');
    
    // Give it an ID so we can find and remove it later
    typingDiv.id = 'typing-indicator';
    
    // Add CSS classes to style it like a bot message
    typingDiv.classList.add('message', 'bot-message');
    
    // Add three animated dots: • • •
    // The CSS in style.css makes these dots blink
    typingDiv.innerHTML = '<span>•</span><span>•</span><span>•</span>';
    
    // Add the typing indicator to the chat history
    chatHistory.appendChild(typingDiv);
    
    // Auto-scroll to the bottom to show the typing indicator
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

// ========== STEP 6: REMOVE TYPING INDICATOR ==========
// This function removes the typing indicator when the bot response arrives
function removeTyping() {
    // Find the typing indicator element by its ID
    const typingDiv = document.getElementById('typing-indicator');
    
    // Check if it exists (if (typingDiv) is true only if it found it)
    if (typingDiv) {
        // Remove it from the page
        typingDiv.remove();
    }
}