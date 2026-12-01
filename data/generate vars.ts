import fs from 'fs';

let output = '';

const label = 'unidentifiedZ3Var';
const startI = 768;
const startAddr = 0x9c00;
const endAddr = 0xb6ff;
let i = startI;
for (let addr = startAddr; addr <= endAddr; addr++) {
	output += `VAR ${label}${i} = 0 // @${addr.toString(16).toUpperCase()}\n`;
	i++;
}

fs.writeFileSync(`vars.txt`, output);
