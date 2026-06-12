require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GENAI_API_KEY });

async function checkModels() {
    console.log("Testing available models...");
    const modelsToTest = [
        "gemini-1.5-flash",
        "gemini-1.5-pro",
        "gemini-1.0-pro",
        "gemini-pro",
        "pro",
        "flash"
    ];

    for (const model of modelsToTest) {
        try {
            console.log(`Trying ${model}...`);
            const response = await ai.models.generateContent({
                model: model,
                contents: [{ role: 'user', parts: [{ text: "Respond with 'OK'" }] }]
            });
            console.log(`✅ SUCCESS: ${model} works!`);
            return;
        } catch (error) {
            console.log(`❌ FAILED: ${model} -> ${error.message}`);
        }
    }
}

checkModels();
