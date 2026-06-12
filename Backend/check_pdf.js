const pdfParse = require("pdf-parse");
const fs = require('fs');
const out = `pdfParse type: ${typeof pdfParse}, keys: ${Object.keys(pdfParse)}`;
fs.writeFileSync('e:/front-end-corse/genai/Backend/type_check.txt', out);
