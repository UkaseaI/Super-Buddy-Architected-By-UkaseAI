const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize the Google Generative AI with your API key
const genAI = new GoogleGenerativeAI('AIzaSyDpS1jX5zN59oJV4DNr6p3PFylCrPEJWUU');

class UkaseAIIntegration {
    constructor() {
        this.model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        this.chat = null;
    }

    // Start a new chat session
    startChat() {
        this.chat = this.model.startChat({
            history: [
                {
                    role: "user",
                    parts: [{ text: "You are UkaseAI, a helpful and friendly AI assistant. You help users with various tasks including goal setting, diary entries, and general conversation. Be supportive and encouraging." }]
                },
                {
                    role: "model",
                    parts: [{ text: "Hello! I'm UkaseAI, your friendly AI assistant. I'm here to help you with goal setting, diary entries, and any other tasks you might need assistance with. How can I help you today?" }]
                }
            ],
            generationConfig: {
                maxOutputTokens: 1000,
                temperature: 0.7,
            },
        });
        console.log('✅ Chat session started');
    }

    // Send a message to the AI
    async sendMessage(message) {
        try {
            if (!this.chat) {
                this.startChat();
            }

            console.log('Sending message:', message);
            
            const result = await this.chat.sendMessage(message);
            const response = await result.response;
            const text = response.text();
            
            console.log('AI Response:', text);
            return text;
        } catch (error) {
            console.error('Error sending message:', error);
            throw error;
        }
    }

    // Generate content for specific features
    async generateDiaryEntry(prompt) {
        try {
            const enhancedPrompt = `Generate a thoughtful diary entry based on this: ${prompt}. Make it personal and reflective.`;
            const result = await this.model.generateContent(enhancedPrompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            console.error('Error generating diary entry:', error);
            throw error;
        }
    }

    async generateGoalAnalysis(goals) {
        try {
            const prompt = `Analyze these goals and provide helpful insights: ${JSON.stringify(goals)}. Give specific advice for achieving them.`;
            const result = await this.model.generateContent(prompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            console.error('Error analyzing goals:', error);
            throw error;
        }
    }

    // Test different features
    async runTests() {
        console.log('🧪 Running UkaseAI Integration Tests...\n');

        // Test 1: Basic conversation
        console.log('Test 1: Basic Conversation');
        try {
            const response1 = await this.sendMessage("Hello! How are you today?");
            console.log('✅ Basic conversation test passed\n');
        } catch (error) {
            console.log('❌ Basic conversation test failed:', error.message, '\n');
        }

        // Test 2: Diary entry generation
        console.log('Test 2: Diary Entry Generation');
        try {
            const diaryEntry = await this.generateDiaryEntry("I had a productive day at work and learned a new skill");
            console.log('Generated diary entry:', diaryEntry);
            console.log('✅ Diary entry test passed\n');
        } catch (error) {
            console.log('❌ Diary entry test failed:', error.message, '\n');
        }

        // Test 3: Goal analysis
        console.log('Test 3: Goal Analysis');
        try {
            const goals = [
                { title: "Learn JavaScript", description: "Master JavaScript programming", targetDate: "2024-12-31" },
                { title: "Exercise regularly", description: "Work out 3 times per week", targetDate: "2024-12-31" }
            ];
            const analysis = await this.generateGoalAnalysis(goals);
            console.log('Goal analysis:', analysis);
            console.log('✅ Goal analysis test passed\n');
        } catch (error) {
            console.log('❌ Goal analysis test failed:', error.message, '\n');
        }

        console.log('🎉 All tests completed!');
    }
}

// Create instance and run tests
const ukaseAI = new UkaseAIIntegration();

// Run the tests
ukaseAI.runTests()
    .then(() => {
        console.log('\n🚀 UkaseAI Integration is ready!');
    })
    .catch(error => {
        console.error('\n❌ Integration test failed:', error);
    });

module.exports = { UkaseAIIntegration }; 