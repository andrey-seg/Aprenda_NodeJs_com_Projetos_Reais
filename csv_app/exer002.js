import { resolve } from "dns";
import { createInterface } from "readline";
import { promisify } from "util";

const readline = createInterface({
    input: process.stdin,
    output: process.stdout
});

const readlineAsync = promisify(readline.question).bind(readline);
(async () => {

    try{
        const name = await readlineAsync('Whats is your name? ');
        console.log(`Hello, ${name}!`);
    }catch(err){
        console.error(`Error:`, err.message);
    }finally{
        readline.close();
    }
})();