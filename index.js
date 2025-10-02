import { stdin } from "node:process";
import chalk from "chalk";
import checkAge from "./ageCheck.js";
import {formatUser, getUserStatus} from "./userInfo.js";

console.log(chalk.red("welcome to the user info program!"));
console.log(chalk.blue("what is your name?"));

stdin.once("data", (username)=> {
    username = String(username).trim()
    console.log(chalk.green(`Welcome here dev ${username}`))

    console.log(chalk.blue("how old are you?"))

    stdin.once("data", (age) => {
        age = parseInt(String(age).trim())

        let status = checkAge(age);;
        let formatForConsole = formatUser(username, age, status);
        console.log(chalk.green(formatForConsole));

        if(status === "an adult"){
            console.log(chalk.yellow("you are eligible to vote"))
        }else {
            console.log(chalk.yellow("you are not eligible to vote"))
        }
    
    // console.log(chalk.green(`great! you are ${age} years old`))



    process.exit();
    })

})