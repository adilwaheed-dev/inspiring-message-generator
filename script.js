const {readFileSync} = require('node:fs');

const data = JSON.parse(readFileSync('./data/quotes.json', 'utf8'));

let randomIndex = Math.floor(Math.random() * data.length);

console.log(randomIndex);

console.log(data[randomIndex].text);

console.log(data.length);
console.log(Array.isArray(data));
console.log(data[randomIndex].author);