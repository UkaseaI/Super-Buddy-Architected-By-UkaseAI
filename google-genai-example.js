import { GoogleGenAI } from "@google/genai";

// Initialize the Google GenAI with your API key
const ai = new GoogleGenAI({
    apiKey: "AIzaSyDpS1jX5zN59oJV4DNr6p3PFylCrPEJWUU"
});

async function testGoogleGenAI() {
    try {
        console.log('🧪 Testing Google GenAI with gemini-2.5-flash model...\n');
        
        // Test 1: Simple content generation with thinking disabled
        console.log('Test 1: Simple Content Generation (Thinking Disabled)');
        const response1 = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "Hello! Can you tell me a short joke?",
            config: {
                thinkingConfig: {
                    thinkingBudget: 0, // Disables thinking
                },
            }
        });
        console.log('Response:', response1.text);
        console.log('✅ Simple generation test passed\n');
        
        // Test 2: More complex prompt with thinking enabled
        console.log('Test 2: Complex Prompt (Thinking Enabled)');
        const response2 = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "Write a brief diary entry about learning a new programming skill today. Make it personal and reflective.",
            config: {
                thinkingConfig: {
                    thinkingBudget: 1, // Enables thinking
                },
            }
        });
        console.log('Response:', response2.text);
        console.log('✅ Complex prompt test passed\n');
        
        // Test 3: Goal analysis with thinking
        console.log('Test 3: Goal Analysis (With Thinking)');
        const goals = [
            { title: "Learn JavaScript", description: "Master JavaScript programming", targetDate: "2024-12-31" },
            { title: "Exercise regularly", description: "Work out 3 times per week", targetDate: "2024-12-31" }
        ];
        
        const response3 = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Analyze these goals and provide specific advice: ${JSON.stringify(goals)}. Give actionable steps and motivation tips.`,
            config: {
                thinkingConfig: {
                    thinkingBudget: 1, // Enables thinking for complex analysis
                },
            }
        });
        console.log('Response:', response3.text);
        console.log('✅ Goal analysis test passed\n');
        
        // Test 4: AI explanation with thinking disabled
        console.log('Test 4: AI Explanation (Thinking Disabled)');
        const response4 = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "Explain how AI works in a few words",
            config: {
                thinkingConfig: {
                    thinkingBudget: 0, // Disables thinking for quick response
                },
            }
        });
        console.log('Response:', response4.text);
        console.log('✅ AI explanation test passed\n');
        
        console.log('🎉 All Google GenAI tests completed successfully!');
        return true;
        
    } catch (error) {
        console.error('❌ Google GenAI test failed:', error);
        return false;
    }
}

// Run the test
testGoogleGenAI()
    .then(success => {
        if (success) {
            console.log('\n🚀 Google GenAI integration is ready with gemini-2.5-flash!');
        } else {
            console.log('\n❌ Google GenAI integration failed');
        }
    })
    .catch(error => {
        console.error('\n💥 Unexpected error:', error);
    });

export { testGoogleGenAI }; 