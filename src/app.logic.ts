
import fs from 'fs';
import { yarg } from './config/plugins/yargs.plugin';

console.log(yarg);


const { b:base, l:limit, s:showTable } = yarg;

let outputMessage = '';

const headerMessage = `
======================================
            Tabla del ${ base }       
======================================\n
`;


for( let i = 1 ; i <= limit ; i++ ){
    outputMessage += ` ${base} x ${ i } = ${ i * base}`  + '\n';
}

outputMessage = headerMessage + outputMessage;
if(yarg.s){
console.log(outputMessage);
}


const outputPath = `outputs`;

fs.mkdirSync(outputPath, { recursive: true});
fs.writeFileSync(`outputs/table-${ base }.txt`, outputMessage);
