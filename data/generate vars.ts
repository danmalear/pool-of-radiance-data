const label = 'unidentifiedZ1Var';
const startI = 730;
const startAddr = 0x6e83;
const endAddr = 0x6eff;
let i = startI;
for (let addr = startAddr; addr <= endAddr; addr++) {
	console.log(`VAR ${label}${i} = 0 // @${addr.toString(16).toUpperCase()}`);
	i++;
}
