const ai = require('@google/genai');
const fs = require('fs');
fs.writeFileSync('e:/front-end-corse/genai/Backend/ai_check.txt', `AI type: ${typeof ai}, keys: ${Object.keys(ai)}`);
if (typeof ai === 'function') {
    try {
        const instance = new ai({ apiKey: 'test' });
        fs.appendFileSync('e:/front-end-corse/genai/Backend/ai_check.txt', `\nInstance keys: ${Object.keys(instance)}`);
        fs.appendFileSync('e:/front-end-corse/genai/Backend/ai_check.txt', `\nInstance prototype keys: ${Object.getOwnPropertyNames(Object.getPrototypeOf(instance))}`);
    } catch (e) {
        fs.appendFileSync('e:/front-end-corse/genai/Backend/ai_check.txt', `\nInstantiation error: ${e.message}`);
    }
}
