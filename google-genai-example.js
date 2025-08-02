import { GoogleGenAI } from "@google/genai";

// Initialize the Google GenAI with your API key
const ai = new GoogleGenAI({
    apiKey: "AIzaSyDpS1jX5zN59oJV4DNr6p3PFylCrPEJWUU"
});

async function testGoogleGenAI() {
    try {
        console.log('🧪 Testing Google GenAI with latest SDK...\n');
        
        // Test 1: Simple content generation
        console.log('Test 1: Simple Content Generation');
        const response1 = await ai.models.generateContent({
            model: "gemini-2.0-flash",
            contents: "Hello! Can you tell me a short joke?"
        });
        console.log('Response:', response1.text);
        console.log('✅ Simple generation test passed\n');
        
        // Test 2: More complex prompt
        console.log('Test 2: Complex Prompt');
        const response2 = await ai.models.generateContent({
            model: "gemini-2.0-flash",
            contents: "Write a brief diary entry about learning a new programming skill today. Make it personal and reflective."
        });
        console.log('Response:', response2.text);
        console.log('✅ Complex prompt test passed\n');
        
        // Test 3: Goal analysis
        console.log('Test 3: Goal Analysis');
        const goals = [
            { title: "Learn JavaScript", description: "Master JavaScript programming", targetDate: "2024-12-31" },
            { title: "Exercise regularly", description: "Work out 3 times per week", targetDate: "2024-12-31" }
        ];
        
        const response3 = await ai.models.generateContent({
            model: "gemini-2.0-flash",
            contents: `Analyze these goals and provide specific advice: ${JSON.stringify(goals)}. Give actionable steps and motivation tips.`
        });
        console.log('Response:', response3.text);
        console.log('✅ Goal analysis test passed\n');
        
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
            console.log('\n🚀 Google GenAI integration is ready!');
        } else {
            console.log('\n❌ Google GenAI integration failed');
        }
    })
    .catch(error => {
        console.error('\n💥 Unexpected error:', error);
    });

export { testGoogleGenAI }; 