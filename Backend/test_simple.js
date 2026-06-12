console.log('START');
try {
    const pdf = require('pdf-parse');
    console.log('Type of pdf:', typeof pdf);
} catch (e) {
    console.log('Error importing pdf-parse:', e.message);
}
console.log('END');
