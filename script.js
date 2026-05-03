document.addEventListener('DOMContentLoaded', () => {
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const chatMessages = document.getElementById('chat-messages');

    // Function to add messages to the chat
    function addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message');
        msgDiv.classList.add(sender === 'user' ? 'user-msg' : 'bot-msg');
        msgDiv.textContent = text;
        chatMessages.appendChild(msgDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Simple AI simulation logic
    function getBotResponse(input) {
        const lowerInput = input.toLowerCase();
        if (lowerInput.includes('weight loss')) {
            return "For weight loss, I recommend focusing on a slight caloric deficit and increasing protein intake. Would you like a sample meal plan?";
        } else if (lowerInput.includes('weight gain')) {
            return "To gain weight healthily, focus on nutrient-dense foods and strength training. Include healthy fats like avocados and nuts in your diet.";
        } else if (lowerInput.includes('bmi')) {
            return "BMI is a useful metric but doesn't account for muscle mass. It's best used alongside body fat percentage for a complete picture.";
        } else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
            return "Hello! How can I assist your nutritional journey today?";
        } else {
            return "That's interesting! As your AI nutrition assistant, I suggest focusing on balanced meals with whole foods. What specific goals do you have?";
        }
    }

    // Handle Send Click
    sendBtn.addEventListener('click', () => {
        const text = chatInput.value.trim();
        if (text) {
            addMessage(text, 'user');
            chatInput.value = '';
            
            // Simulate bot delay
            setTimeout(() => {
                const response = getBotResponse(text);
                addMessage(response, 'bot');
            }, 800);
        }
    });

    // Handle Enter Key
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendBtn.click();
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
