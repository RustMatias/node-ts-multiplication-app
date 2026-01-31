
import fs from 'fs'; 
import { yarg } from "./config/plugins/args.plugin";
const {b:base, l:limit, s:show } = yarg //simplemente renombramos las variables

const table = (b:number, l:number, s:boolean):string => {



        const header = `
==========================================
                ${b} TABLE
==========================================`;
    

        let output = header;

        for (let i = 1; i <= l; i++) {
            output += `\n ${b} x ${i} = ${b * i}`;
        }


       
        const outputPath = `outputs`

        //creacion del directorio
        fs.mkdirSync(outputPath, {recursive:true})
        //escribo el nuevo archivo
        fs.writeFileSync(`${outputPath}/${b}-table.txt`, output);

        //si llama S (show) entonces se imprime
        if(s){
                console.log(output);
        }

        console.log('file created');
        return output;

    
}

(async() =>{
       await main();
})()
async function main() {
        table(base, limit, show);
}


