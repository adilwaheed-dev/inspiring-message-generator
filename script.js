function getRandomIndex(length) {
    return Math.floor(Math.random() * length);
}

const {readFileSync} = require('node:fs');

const data = JSON.parse(readFileSync('./data/quotes.json', 'utf8'));


const openingStatement = [
    'Here\'s a reminder for you... ',
    'Listen, brother... ',
    'Always remember...',
    'A lesson for you, brother...',
    'Before you give up...'
];


const actionable = [
    'Build a routine and stick to it.',
    'Spend at least 30 minutes learning something new today.',
    'Break your biggest goal into smaller tasks.',
    'Stop waiting for the perfect moment, start now.',
    'Compete with yesterday\'s version of yourself.',
    'Even when progress feels slow, keep showing up.',
    'Stop wasting time on things that don\'t move you forward.',
    'Do one thing today that takes you outside your comfort zone.',
    'Take care of your body as seriously as your ambitions.',
    'Before sleeping, identify one thing you could have done better today.'
];


function output() {
    const quoteRand = getRandomIndex(data.length); // for 1655 quotes
    const openingRand = getRandomIndex(openingStatement.length);
    const actionableRand = getRandomIndex(actionable.length);
    
    return `\n-----------------------------------------------------------------
    \n${openingStatement[openingRand]}
    \n==================================================================\n
    \n\"${data[quoteRand].text}\"\n\n---- ${data[quoteRand].author}
    \n==================================================================\n\nSo,\n
    ${actionable[actionableRand]}
    \n------------------------------------------------------------------`;
}

console.log(output());



// console.log(Array.isArray(data));