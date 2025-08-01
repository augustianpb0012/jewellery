// Chatbot functionality for customer inquiries
class Chatbot {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.isTyping = false;
        this.userName = null;
        this.currentContext = 'general';
        
        this.initChatbot();
        this.initEventListeners();
        this.showWelcomeMessage();
    }
    
    initChatbot() {
        const chatbotHTML = `
            <div class="chatbot-container">
                <button class="chat-toggle" id="chatToggle">
                    <i class="fas fa-comments"></i>
                    <span class="notification-badge" id="notificationBadge" style="display: none;">1</span>
                </button>
                
                <div class="chat-window" id="chatWindow">
                    <div class="chat-header">
                        <div class="chat-avatar">L</div>
                        <div class="chat-info">
                            <h3>LUXE Assistant</h3>
                            <p>Fashion & Jewelry Expert</p>
                        </div>
                        <div class="chat-status">
                            <span class="status-dot"></span>
                            Online
                        </div>
                    </div>
                    
                    <div class="chat-messages" id="chatMessages">
                        <div class="welcome-message">
                            <h4>👋 Welcome to LUXE!</h4>
                            <p>I'm here to help you with your fashion and jewelry questions. How can I assist you today?</p>
                        </div>
                    </div>
                    
                    <div class="quick-replies" id="quickReplies">
                        <button class="quick-reply" data-reply="shipping">📦 Shipping Info</button>
                        <button class="quick-reply" data-reply="sizes">📏 Size Guide</button>
                        <button class="quick-reply" data-reply="returns">🔄 Returns</button>
                        <button class="quick-reply" data-reply="jewelry">💎 Jewelry Care</button>
                    </div>
                    
                    <div class="chat-input">
                        <input type="text" id="messageInput" placeholder="Type your message..." maxlength="500">
                        <button class="send-button" id="sendButton">
                            <i class="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', chatbotHTML);
    }
    
    initEventListeners() {
        const chatToggle = document.getElementById('chatToggle');
        const chatWindow = document.getElementById('chatWindow');
        const messageInput = document.getElementById('messageInput');
        const sendButton = document.getElementById('sendButton');
        const quickReplies = document.getElementById('quickReplies');
        
        // Toggle chat window
        chatToggle.addEventListener('click', () => {
            this.toggleChat();
        });
        
        // Close chat when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.chatbot-container') && this.isOpen) {
                this.closeChat();
            }
        });
        
        // Send message on Enter key
        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        // Send button click
        sendButton.addEventListener('click', () => {
            this.sendMessage();
        });
        
        // Quick replies
        quickReplies.addEventListener('click', (e) => {
            if (e.target.classList.contains('quick-reply')) {
                const replyType = e.target.getAttribute('data-reply');
                this.handleQuickReply(replyType);
            }
        });
        
        // Auto-resize input
        messageInput.addEventListener('input', () => {
            this.updateSendButton();
        });
    }
    
    showWelcomeMessage() {
        // Show notification badge after 3 seconds
        setTimeout(() => {
            const badge = document.getElementById('notificationBadge');
            if (badge && !this.isOpen) {
                badge.style.display = 'flex';
            }
        }, 3000);
    }
    
    toggleChat() {
        if (this.isOpen) {
            this.closeChat();
        } else {
            this.openChat();
        }
    }
    
    openChat() {
        const chatWindow = document.getElementById('chatWindow');
        const chatToggle = document.getElementById('chatToggle');
        const badge = document.getElementById('notificationBadge');
        
        chatWindow.classList.add('open');
        chatToggle.classList.add('active');
        this.isOpen = true;
        
        // Hide notification badge
        if (badge) {
            badge.style.display = 'none';
        }
        
        // Focus input
        setTimeout(() => {
            document.getElementById('messageInput').focus();
        }, 300);
        
        // Send welcome message if no previous messages
        if (this.messages.length === 0) {
            setTimeout(() => {
                this.addBotMessage("Hi there! 👋 I'm your LUXE shopping assistant. I can help you with:");
                setTimeout(() => {
                    this.addBotMessage("• Product information and recommendations\n• Sizing and fit guidance\n• Shipping and return policies\n• Jewelry care tips\n\nWhat would you like to know?");
                }, 1000);
            }, 500);
        }
    }
    
    closeChat() {
        const chatWindow = document.getElementById('chatWindow');
        const chatToggle = document.getElementById('chatToggle');
        
        chatWindow.classList.remove('open');
        chatToggle.classList.remove('active');
        this.isOpen = false;
    }
    
    sendMessage() {
        const messageInput = document.getElementById('messageInput');
        const message = messageInput.value.trim();
        
        if (message && !this.isTyping) {
            this.addUserMessage(message);
            messageInput.value = '';
            this.updateSendButton();
            
            // Process the message
            this.processMessage(message);
        }
    }
    
    addUserMessage(message) {
        const timestamp = this.getCurrentTime();
        const messageObj = {
            type: 'user',
            content: message,
            timestamp: timestamp
        };
        
        this.messages.push(messageObj);
        this.renderMessage(messageObj);
        this.scrollToBottom();
    }
    
    addBotMessage(message) {
        const timestamp = this.getCurrentTime();
        const messageObj = {
            type: 'bot',
            content: message,
            timestamp: timestamp
        };
        
        this.messages.push(messageObj);
        this.renderMessage(messageObj);
        this.scrollToBottom();
    }
    
    renderMessage(messageObj) {
        const chatMessages = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${messageObj.type}`;
        
        const avatar = messageObj.type === 'bot' ? 'L' : 'U';
        const avatarClass = messageObj.type === 'bot' ? 'bot' : 'user';
        
        messageDiv.innerHTML = `
            <div class="message-avatar">${avatar}</div>
            <div class="message-content">
                ${messageObj.content.replace(/\n/g, '<br>')}
                <div class="message-time">${messageObj.timestamp}</div>
            </div>
        `;
        
        chatMessages.appendChild(messageDiv);
    }
    
    processMessage(message) {
        this.showTypingIndicator();
        
        // Simulate processing time
        setTimeout(() => {
            const response = this.generateResponse(message);
            this.hideTypingIndicator();
            this.addBotMessage(response);
            
            // Update quick replies based on context
            this.updateQuickReplies();
        }, 1000 + Math.random() * 2000);
    }
    
    generateResponse(message) {
        const lowercaseMessage = message.toLowerCase();
        
        // Extract user name if provided
        if (lowercaseMessage.includes('my name is') || lowercaseMessage.includes("i'm ")) {
            const nameMatch = message.match(/(?:my name is|i'm)\s+([a-zA-Z]+)/i);
            if (nameMatch) {
                this.userName = nameMatch[1];
                return `Nice to meet you, ${this.userName}! How can I help you with your LUXE shopping experience today?`;
            }
        }
        
        // Greeting responses
        if (this.isGreeting(lowercaseMessage)) {
            const greetings = [
                "Hello! Welcome to LUXE! How can I assist you today?",
                "Hi there! I'm here to help you find the perfect fashion pieces. What are you looking for?",
                "Hey! Ready to explore our luxury collection? What catches your eye?"
            ];
            return this.getRandomResponse(greetings);
        }
        
        // Product-related queries
        if (this.isProductQuery(lowercaseMessage)) {
            return this.handleProductQuery(lowercaseMessage);
        }
        
        // Shipping queries
        if (this.isShippingQuery(lowercaseMessage)) {
            return this.handleShippingQuery(lowercaseMessage);
        }
        
        // Size queries
        if (this.isSizeQuery(lowercaseMessage)) {
            return this.handleSizeQuery(lowercaseMessage);
        }
        
        // Return queries
        if (this.isReturnQuery(lowercaseMessage)) {
            return this.handleReturnQuery(lowercaseMessage);
        }
        
        // Jewelry care
        if (this.isJewelryQuery(lowercaseMessage)) {
            return this.handleJewelryQuery(lowercaseMessage);
        }
        
        // Price queries
        if (this.isPriceQuery(lowercaseMessage)) {
            return this.handlePriceQuery(lowercaseMessage);
        }
        
        // Complaint or negative sentiment
        if (this.isComplaint(lowercaseMessage)) {
            return "I understand your concern and I want to help resolve this for you. Could you please provide more details about the issue? Our customer service team is committed to ensuring your satisfaction.";
        }
        
        // Default responses
        const defaultResponses = [
            "I'd be happy to help you with that! Could you please provide more specific details about what you're looking for?",
            "That's a great question! Let me help you find the information you need. Could you be more specific?",
            "I'm here to assist you with any questions about our products, shipping, returns, or general shopping help. What would you like to know more about?",
            "Thanks for reaching out! I can help you with product recommendations, sizing, care instructions, and more. What interests you most?"
        ];
        
        return this.getRandomResponse(defaultResponses);
    }
    
    // Query type checkers
    isGreeting(message) {
        const greetings = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'];
        return greetings.some(greeting => message.includes(greeting));
    }
    
    isProductQuery(message) {
        const productTerms = ['dress', 'jewelry', 'necklace', 'earrings', 'ring', 'bracelet', 'blouse', 'blazer', 'pants', 'skirt', 'product', 'item', 'clothing', 'fashion'];
        return productTerms.some(term => message.includes(term));
    }
    
    isShippingQuery(message) {
        const shippingTerms = ['shipping', 'delivery', 'ship', 'deliver', 'when will', 'how long', 'tracking'];
        return shippingTerms.some(term => message.includes(term));
    }
    
    isSizeQuery(message) {
        const sizeTerms = ['size', 'fit', 'fitting', 'measurements', 'xs', 'small', 'medium', 'large', 'xl'];
        return sizeTerms.some(term => message.includes(term));
    }
    
    isReturnQuery(message) {
        const returnTerms = ['return', 'refund', 'exchange', 'send back', 'not happy', 'wrong size'];
        return returnTerms.some(term => message.includes(term));
    }
    
    isJewelryQuery(message) {
        const jewelryTerms = ['jewelry care', 'clean jewelry', 'maintain', 'tarnish', 'polish', 'store jewelry'];
        return jewelryTerms.some(term => message.includes(term));
    }
    
    isPriceQuery(message) {
        const priceTerms = ['price', 'cost', 'expensive', 'cheap', 'discount', 'sale', 'offer', 'deal'];
        return priceTerms.some(term => message.includes(term));
    }
    
    isComplaint(message) {
        const complaintTerms = ['problem', 'issue', 'wrong', 'broken', 'damaged', 'unhappy', 'disappointed', 'terrible', 'awful'];
        return complaintTerms.some(term => message.includes(term));
    }
    
    // Response handlers
    handleProductQuery(message) {
        if (message.includes('dress')) {
            return "We have an amazing collection of dresses! From elegant evening dresses to casual summer styles. Check out our Women's section for options like:\n\n• Evening & cocktail dresses\n• Summer midi dresses\n• Work-appropriate styles\n\nWould you like specific recommendations based on occasion or style preference?";
        }
        
        if (message.includes('jewelry') || message.includes('necklace') || message.includes('earrings')) {
            return "Our jewelry collection features exquisite pieces! We offer:\n\n💎 Fine Jewelry:\n• Gold & silver necklaces\n• Diamond & pearl earrings\n• Statement rings\n• Elegant bracelets\n\nAll pieces come with authenticity certificates. Are you looking for something specific for a special occasion?";
        }
        
        return "We have a wide range of premium fashion and jewelry pieces. Could you tell me what specific type of item you're interested in? I can provide detailed recommendations!";
    }
    
    handleShippingQuery(message) {
        return "📦 Shipping Information:\n\n• Standard Shipping: 3-5 business days ($5.99)\n• Express Shipping: 1-2 business days ($12.99)\n• Free shipping on orders over $75!\n\nWe ship worldwide and provide tracking numbers for all orders. You'll receive an email confirmation once your order ships. Need help with a specific order?";
    }
    
    handleSizeQuery(message) {
        return "📏 Size Guide Help:\n\nFor Clothing:\n• We provide detailed size charts for each item\n• XS-XL sizing with specific measurements\n• Model information for reference\n\nFor Jewelry:\n• Ring sizing guide available\n• Adjustable pieces clearly marked\n• Necklace length descriptions\n\nNeed help with a specific item? I can guide you to the right size!";
    }
    
    handleReturnQuery(message) {
        return "🔄 Returns & Exchanges:\n\n• 30-day return policy\n• Items must be in original condition\n• Free return shipping on defective items\n• Easy online return process\n\nTo start a return:\n1. Go to your order history\n2. Select 'Return Item'\n3. Print the prepaid label\n\nNeed help with a specific return? I can assist you with the process!";
    }
    
    handleJewelryQuery(message) {
        return "💎 Jewelry Care Tips:\n\n✨ Daily Care:\n• Store in individual pouches\n• Avoid contact with perfumes/lotions\n• Clean gently with soft cloth\n\n🧼 Cleaning:\n• Use mild soap and warm water\n• Soft brush for detailed pieces\n• Professional cleaning for valuable items\n\nOur jewelry comes with detailed care instructions. Need specific advice for a particular piece?";
    }
    
    handlePriceQuery(message) {
        return "💰 Pricing & Offers:\n\n• Competitive luxury pricing\n• Regular sales and promotions\n• Student discounts available\n• Newsletter subscribers get exclusive deals\n\nCurrent offers:\n• Free shipping over $75\n• 10% off first purchase\n• Seasonal collections on sale\n\nSign up for our newsletter to never miss a deal!";
    }
    
    handleQuickReply(replyType) {
        const quickReplyInputs = {
            'shipping': 'Tell me about shipping options',
            'sizes': 'Help me with sizing',
            'returns': 'What is your return policy?',
            'jewelry': 'How do I care for my jewelry?'
        };
        
        const message = quickReplyInputs[replyType];
        if (message) {
            this.addUserMessage(message);
            this.processMessage(message);
        }
    }
    
    showTypingIndicator() {
        if (this.isTyping) return;
        
        this.isTyping = true;
        const chatMessages = document.getElementById('chatMessages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot';
        typingDiv.id = 'typingIndicator';
        
        typingDiv.innerHTML = `
            <div class="message-avatar">L</div>
            <div class="typing-indicator">
                <div class="typing-dots">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;
        
        chatMessages.appendChild(typingDiv);
        this.scrollToBottom();
    }
    
    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
        this.isTyping = false;
    }
    
    updateQuickReplies() {
        const quickReplies = document.getElementById('quickReplies');
        const messageCount = this.messages.length;
        
        if (messageCount > 4) {
            // Show different quick replies after some conversation
            quickReplies.innerHTML = `
                <button class="quick-reply" data-reply="recommendation">💡 Get Recommendations</button>
                <button class="quick-reply" data-reply="contact">📞 Contact Support</button>
                <button class="quick-reply" data-reply="feedback">💬 Leave Feedback</button>
            `;
        }
    }
    
    updateSendButton() {
        const messageInput = document.getElementById('messageInput');
        const sendButton = document.getElementById('sendButton');
        
        if (messageInput.value.trim()) {
            sendButton.style.opacity = '1';
            sendButton.disabled = false;
        } else {
            sendButton.style.opacity = '0.5';
            sendButton.disabled = true;
        }
    }
    
    scrollToBottom() {
        const chatMessages = document.getElementById('chatMessages');
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    
    getRandomResponse(responses) {
        return responses[Math.floor(Math.random() * responses.length)];
    }
}

// Advanced chatbot features
class ChatbotEnhancements {
    constructor(chatbot) {
        this.chatbot = chatbot;
        this.initEnhancements();
    }
    
    initEnhancements() {
        this.addSearchIntegration();
        this.addProductRecommendations();
        this.addLanguageSupport();
    }
    
    addSearchIntegration() {
        // Integration with existing product search
        if (window.ProductSearch) {
            this.productSearch = new window.ProductSearch();
        }
    }
    
    addProductRecommendations() {
        // Smart product recommendations based on user queries
        this.recommendations = {
            'evening': ['elegant-dress', 'diamond-earrings', 'gold-necklace'],
            'casual': ['silk-blouse', 'cotton-tshirt', 'silver-bracelet'],
            'work': ['classic-blazer', 'high-waist-pants', 'pearl-necklace'],
            'special': ['cocktail-dress', 'tennis-bracelet', 'engagement-ring']
        };
    }
    
    addLanguageSupport() {
        // Basic multilingual support
        this.translations = {
            'hello': {
                'es': 'Hola',
                'fr': 'Bonjour',
                'de': 'Hallo'
            },
            'help': {
                'es': 'Ayuda',
                'fr': 'Aide',
                'de': 'Hilfe'
            }
        };
    }
    
    getProductRecommendations(category) {
        return this.recommendations[category] || [];
    }
    
    translateMessage(message, targetLang) {
        // Simple translation logic
        let translated = message;
        Object.keys(this.translations).forEach(key => {
            if (this.translations[key][targetLang]) {
                translated = translated.replace(
                    new RegExp(key, 'gi'), 
                    this.translations[key][targetLang]
                );
            }
        });
        return translated;
    }
}

// Initialize chatbot when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Add chatbot CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'chatbot.css';
    document.head.appendChild(link);
    
    // Initialize chatbot after a short delay to ensure all resources are loaded
    setTimeout(() => {
        const chatbot = new Chatbot();
        const enhancements = new ChatbotEnhancements(chatbot);
        
        // Make chatbot globally available
        window.luxeChatbot = chatbot;
        
        console.log('LUXE Chatbot initialized successfully! 🤖');
    }, 1000);
});

// Export for potential use in other scripts
window.Chatbot = Chatbot;
window.ChatbotEnhancements = ChatbotEnhancements;