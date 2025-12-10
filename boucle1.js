const prompt=require("prompt-sync")();
let nbr =Number(prompt("ecrire un nbr : "));
for (let i=1 ; i <= 10 ;i++) 
    {
    console.log (` ${nbr} * ${i} = ${nbr * i} `)
}
