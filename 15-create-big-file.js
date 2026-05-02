const { writeFileSync } = require('fs');

let data = '';
for (let i = 0; i < 100000; i++) {
    data += `Hello world ${i}\n`;
}

writeFileSync('./content/big.txt', data);