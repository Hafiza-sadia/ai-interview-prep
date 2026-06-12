const fs = require('fs');
try {
    const aiModule = require('@google/genai');
    fs.writeFileSync('e:/front-end-corse/genai/Backend/debug_ai_export.txt', `Exports: ${Object.keys(aiModule).join(', ')}`);
} catch (e) {
    fs.writeFileSync('e:/front-end-corse/genai/Backend/debug_ai_export.txt', `Error: ${e.message}`);
}
