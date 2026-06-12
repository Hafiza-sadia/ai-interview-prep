const { PDFParse } = require("pdf-parse");
const fs = require('fs');
async function test() {
    try {
        const parser = new PDFParse({ data: Buffer.from('%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<< /Root 1 0 R >>\n%%EOF') });
        const textData = await parser.getText();
        fs.writeFileSync('e:/front-end-corse/genai/Backend/result_check.txt', `getText result type: ${typeof textData}, keys: ${Object.keys(textData?textData:{})}`);
    } catch (e) {
        fs.writeFileSync('e:/front-end-corse/genai/Backend/result_check.txt', `Error: ${e.message}`);
    }
}
test();
