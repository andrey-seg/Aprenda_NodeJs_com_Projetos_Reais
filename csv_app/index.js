import { writeFileSync } from "fs";

const content = "test content";

try{
    writeFileSync("./test.txt", content);
    console.log("success!");
}catch(err){
    console.error(err);
}