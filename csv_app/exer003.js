import { appendFileSync } from "fs";
import { createInterface } from "readline";

const readline = createInterface({
    input: process.stdin,
    output: process.stdin
});

const readlineAsync = (message) => new Promise((resolve) => readline.question(message, resolve));

class Person{
    constructor(name = "", number = "", email = ""){
        this.name = name;
        this.number = number;
        this.email = email;
    }

    saveToCSV(){
        const content = `${this.name}-${this.number}-${this.email}`;

        try{
            appendFileSync("./contacts.csv", content);
            console.log(`${this.name} saved!`);
        }catch(error){
            console.error(error);
        }
    }
}

const startApp = async() => {
    let shouldContinue = true;
    while(shouldContinue){
        const name = await readlineAsync("Contact Name: ");
        const number = await readlineAsync("Contact Number: ");
        const email = await readlineAsync("Contact email: ");

        const person = new Person(name, number, email);
        person.saveToCSV();

        const response = await readlineAsync("Continue? [y to continue]: ");
        shouldContinue = response.toLowerCase() === "y";
    }
    readline.close();
};

startApp();