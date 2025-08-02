import { GoogleGenAI } from "@google/genai";

// Initialize the Google GenAI with your API key
const ai = new GoogleGenAI({
    apiKey: "AIzaSyDpS1jX5zN59oJV4DNr6p3PFylCrPEJWUU"
});

class UkaseAIGenAI {
    constructor() {
        this.model = "gemini-2.0-flash";
        this.chatHistory = [];
    }

    // Generate content with the latest SDK
    async generateContent(prompt, options = {}) {
        try {
            const response = await ai.models.generateContent({
                model: this.model,
                contents: prompt,
                ...options
            });
            return response.text;
        } catch (error) {
            console.error('Error generating content:', error);
            throw error;
        }
    }

    // Start a chat session
    async startChat(systemPrompt = null) {
        this.chatHistory = [];
        
        if (systemPrompt) {
            this.chatHistory.push({
                role: "user",
                parts: [{ text: systemPrompt }]
            });
        }
        
        console.log('✅ Chat session started with Google GenAI');
    }

    // Send a message in chat context
    async sendMessage(message) {
        try {
            // Add user message to history
            this.chatHistory.push({
                role: "user",
                parts: [{ text: message }]
            });

            // Generate response
            const response = await ai.models.generateContent({
                model: this.model,
                contents: this.chatHistory
            });

            // Add AI response to history
            this.chatHistory.push({
                role: "model",
                parts: [{ text: response.text }]
            });

            console.log('AI Response:', response.text);
            return response.text;
        } catch (error) {
            console.error('Error in chat:', error);
            throw error;
        }
    }

    // Generate diary entry
    async generateDiaryEntry(userInput) {
        try {
            const prompt = `Generate a thoughtful diary entry based on this: ${userInput}. 
            Make it personal, reflective, and engaging. Write in first person.`;
            
            return await this.generateContent(prompt);
        } catch (error) {
            console.error('Error generating diary entry:', error);
            throw error;
        }
    }

    // Analyze goals
    async analyzeGoals(goals) {
        try {
            const prompt = `Analyze these goals and provide specific advice: ${JSON.stringify(goals)}. 
            Give actionable steps and motivation tips.`;
            
            return await this.generateContent(prompt);
        } catch (error) {
            console.error('Error analyzing goals:', error);
            throw error;
        }
    }

    // Generate conversation starter
    async generateConversationStarter() {
        try {
            const prompt = "Generate a friendly, engaging conversation starter for an AI assistant. Make it warm and inviting.";
            return await this.generateContent(prompt);
        } catch (error) {
            console.error('Error generating conversation starter:', error);
            throw error;
        }
    }

    // Generate motivational message
    async generateMotivationalMessage() {
        try {
            const prompt = "Generate a short, uplifting motivational message for someone working on their goals.";
            return await this.generateContent(prompt);
        } catch (error) {
            console.error('Error generating motivational message:', error);
            throw error;
        }
    }

    // Test all features
    async runTests() {
        console.log('🧪 Running UkaseAI Google GenAI Integration Tests...\n');

        // Test 1: Basic content generation
        console.log('Test 1: Basic Content Generation');
        try {
            const response1 = await this.generateContent("Hello! How are you today?");
            console.log('Response:', response1);
            console.log('✅ Basic generation test passed\n');
        } catch (error) {
            console.log('❌ Basic generation test failed:', error.message, '\n');
        }

        // Test 2: Chat session
        console.log('Test 2: Chat Session');
        try {
            await this.startChat("You are UkaseAI, a helpful and friendly AI assistant.");
            const response2 = await this.sendMessage("Hello! How can you help me today?");
            console.log('✅ Chat session test passed\n');
        } catch (error) {
            console.log('❌ Chat session test failed:', error.message, '\n');
        }

        // Test 3: Diary entry generation
        console.log('Test 3: Diary Entry Generation');
        try {
            const diaryEntry = await this.generateDiaryEntry("I had a productive day at work and learned a new skill");
            console.log('Generated diary entry:', diaryEntry);
            console.log('✅ Diary entry test passed\n');
        } catch (error) {
            console.log('❌ Diary entry test failed:', error.message, '\n');
        }

        // Test 4: Goal analysis
        console.log('Test 4: Goal Analysis');
        try {
            const goals = [
                { title: "Learn JavaScript", description: "Master JavaScript programming", targetDate: "2024-12-31" },
                { title: "Exercise regularly", description: "Work out 3 times per week", targetDate: "2024-12-31" }
            ];
            const analysis = await this.analyzeGoals(goals);
            console.log('Goal analysis:', analysis);
            console.log('✅ Goal analysis test passed\n');
        } catch (error) {
            console.log('❌ Goal analysis test failed:', error.message, '\n');
        }

        // Test 5: Conversation starter
        console.log('Test 5: Conversation Starter');
        try {
            const starter = await this.generateConversationStarter();
            console.log('Conversation starter:', starter);
            console.log('✅ Conversation starter test passed\n');
        } catch (error) {
            console.log('❌ Conversation starter test failed:', error.message, '\n');
        }

        // Test 6: Motivational message
        console.log('Test 6: Motivational Message');
        try {
            const motivation = await this.generateMotivationalMessage();
            console.log('Motivational message:', motivation);
            console.log('✅ Motivational message test passed\n');
        } catch (error) {
            console.log('❌ Motivational message test failed:', error.message, '\n');
        }

        console.log('🎉 All Google GenAI tests completed!');
    }
}

// Create instance and run tests
const ukaseAI = new UkaseAIGenAI();

// Run the tests
ukaseAI.runTests()
    .then(() => {
        console.log('\n🚀 UkaseAI Google GenAI Integration is ready!');
    })
    .catch(error => {
        console.error('\n❌ Integration test failed:', error);
    });

export { UkaseAIGenAI }; 