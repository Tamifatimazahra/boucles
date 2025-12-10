const prompt = require("prompt-sync")();
let a =Number(prompt("entrer un nbr :"))
let inverse= a.toString().split("").reverse().join("")
console.log(inverse);