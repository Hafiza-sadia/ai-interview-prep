const { PDFParse } = require("pdf-parse");
const fs = require('fs');
try {
    const parser = new PDFParse({ data: Buffer.from('') });
    const keys = Object.keys(parser);
    const prototypeKeys = Object.getOwnPropertyNames(Object.getPrototypeOf(parser));
    fs.writeFileSync('e:/front-end-corse/genai/Backend/instance_check.txt', `Instance keys: ${keys}\nPrototype keys: ${prototypeKeys}`);
} catch (e) {
    fs.writeFileSync('e:/front-end-corse/genai/Backend/instance_check.txt', `Error: ${e.message}`);
}
