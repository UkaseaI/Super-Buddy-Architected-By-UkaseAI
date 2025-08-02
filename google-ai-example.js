const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize the Google Generative AI with your API key
const genAI = new GoogleGenerativeAI('AIzaSyDpS1jX5zN59oJV4DNr6p3PFylCrPEJWUU');

async function testGoogleAI() {
    try {
        // For text-only input
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

        const prompt = "Hello! Can you tell me a short joke?";
        
        console.log('Sending prompt to Google AI:', prompt);
        
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        console.log('Google AI Response:', text);
        
        return text;
    } catch (error) {
        console.error('Error calling Google AI:', error);
        throw error;
    }
}

// Test the function
testGoogleAI()
    .then(result => {
        console.log('✅ Google AI test completed successfully!');
    })
    .catch(error => {
        console.error('❌ Google AI test failed:', error.message);
    });

module.exports = { testGoogleAI }; 