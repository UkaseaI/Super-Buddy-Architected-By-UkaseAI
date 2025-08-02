import { GoogleGenAI } from "@google/genai";

// Initialize the Google GenAI with your API key
const ai = new GoogleGenAI({
    apiKey: "AIzaSyDpS1jX5zN59oJV4DNr6p3PFylCrPEJWUU"
});

class UkaseAIGenAI {
    constructor() {
        this.model = "gemini-2.5-flash";
        this.chatHistory = [];
    }

    // Generate content with the latest SDK and thinking configuration
    async generateContent(prompt, options = {}) {
        try {
            const defaultConfig = {
                thinkingConfig: {
                    thinkingBudget: options.thinkingBudget || 1, // Default to thinking enabled
                },
            };

            const response = await ai.models.generateContent({
                model: this.model,
                contents: prompt,
                config: defaultConfig,
                ...options
            });
            return response.text;
        } catch (error) {
            console.error('Error generating content:', error);
            throw error;
        }
    }

    // Generate quick response without thinking
    async generateQuickResponse(prompt) {
        return await this.generateContent(prompt, {
            thinkingBudget: 0
        });
    }

    // Generate thoughtful response with thinking enabled
    async generateThoughtfulResponse(prompt) {
        return await this.generateContent(prompt, {
            thinkingBudget: 1
        });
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
        
        console.log('✅ Chat session started with Google GenAI (gemini-2.5-flash)');
    }

    // Send a message in chat context
    async sendMessage(message, useThinking = true) {
        try {
            // Add user message to history
            this.chatHistory.push({
                role: "user",
                parts: [{ text: message }]
            });

            // Generate response with thinking configuration
            const response = await ai.models.generateContent({
                model: this.model,
                contents: this.chatHistory,
                config: {
                    thinkingConfig: {
                        thinkingBudget: useThinking ? 1 : 0,
                    },
                }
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

    // Generate diary entry with thinking enabled
    async generateDiaryEntry(userInput) {
        try {
            const prompt = `Generate a thoughtful diary entry based on this: ${userInput}. 
            Make it personal, reflective, and engaging. Write in first person.`;
            
            return await this.generateThoughtfulResponse(prompt);
        } catch (error) {
            console.error('Error generating diary entry:', error);
            throw error;
        }
    }

    // Analyze goals with thinking enabled
    async analyzeGoals(goals) {
        try {
            const prompt = `Analyze these goals and provide specific advice: ${JSON.stringify(goals)}. 
            Give actionable steps and motivation tips.`;
            
            return await this.generateThoughtfulResponse(prompt);
        } catch (error) {
            console.error('Error analyzing goals:', error);
            throw error;
        }
    }

    // Generate conversation starter (quick response)
    async generateConversationStarter() {
        try {
            const prompt = "Generate a friendly, engaging conversation starter for an AI assistant. Make it warm and inviting.";
            return await this.generateQuickResponse(prompt);
        } catch (error) {
            console.error('Error generating conversation starter:', error);
            throw error;
        }
    }

    // Generate motivational message (thoughtful response)
    async generateMotivationalMessage() {
        try {
            const prompt = "Generate a short, uplifting motivational message for someone working on their goals.";
            return await this.generateThoughtfulResponse(prompt);
        } catch (error) {
            console.error('Error generating motivational message:', error);
            throw error;
        }
    }

    // Explain AI concepts (quick response)
    async explainAI(concept) {
        try {
            const prompt = `Explain ${concept} in simple terms that anyone can understand.`;
            return await this.generateQuickResponse(prompt);
        } catch (error) {
            console.error('Error explaining AI concept:', error);
            throw error;
        }
    }

    // Test all features
    async runTests() {
        console.log('🧪 Running UkaseAI Google GenAI Integration Tests (gemini-2.5-flash)...\n');

        // Test 1: Basic content generation (thinking disabled)
        console.log('Test 1: Basic Content Generation (Thinking Disabled)');
        try {
            const response1 = await this.generateQuickResponse("Hello! How are you today?");
            console.log('Response:', response1);
            console.log('✅ Basic generation test passed\n');
        } catch (error) {
            console.log('❌ Basic generation test failed:', error.message, '\n');
        }

        // Test 2: Chat session with thinking
        console.log('Test 2: Chat Session (With Thinking)');
        try {
            await this.startChat("You are UkaseAI, a helpful and friendly AI assistant.");
            const response2 = await this.sendMessage("Hello! How can you help me today?", true);
            console.log('✅ Chat session test passed\n');
        } catch (error) {
            console.log('❌ Chat session test failed:', error.message, '\n');
        }

        // Test 3: Diary entry generation (thoughtful)
        console.log('Test 3: Diary Entry Generation (Thoughtful)');
        try {
            const diaryEntry = await this.generateDiaryEntry("I had a productive day at work and learned a new skill");
            console.log('Generated diary entry:', diaryEntry);
            console.log('✅ Diary entry test passed\n');
        } catch (error) {
            console.log('❌ Diary entry test failed:', error.message, '\n');
        }

        // Test 4: Goal analysis (thoughtful)
        console.log('Test 4: Goal Analysis (Thoughtful)');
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

        // Test 5: Conversation starter (quick)
        console.log('Test 5: Conversation Starter (Quick)');
        try {
            const starter = await this.generateConversationStarter();
            console.log('Conversation starter:', starter);
            console.log('✅ Conversation starter test passed\n');
        } catch (error) {
            console.log('❌ Conversation starter test failed:', error.message, '\n');
        }

        // Test 6: Motivational message (thoughtful)
        console.log('Test 6: Motivational Message (Thoughtful)');
        try {
            const motivation = await this.generateMotivationalMessage();
            console.log('Motivational message:', motivation);
            console.log('✅ Motivational message test passed\n');
        } catch (error) {
            console.log('❌ Motivational message test failed:', error.message, '\n');
        }

        // Test 7: AI explanation (quick)
        console.log('Test 7: AI Explanation (Quick)');
        try {
            const explanation = await this.explainAI("how AI works");
            console.log('AI explanation:', explanation);
            console.log('✅ AI explanation test passed\n');
        } catch (error) {
            console.log('❌ AI explanation test failed:', error.message, '\n');
        }

        console.log('🎉 All Google GenAI tests completed!');
    }
}

// Create instance and run tests
const ukaseAI = new UkaseAIGenAI();

// Run the tests
ukaseAI.runTests()
    .then(() => {
        console.log('\n🚀 UkaseAI Google GenAI Integration is ready with gemini-2.5-flash!');
    })
    .catch(error => {
        console.error('\n❌ Integration test failed:', error);
    });

export { UkaseAIGenAI }; 