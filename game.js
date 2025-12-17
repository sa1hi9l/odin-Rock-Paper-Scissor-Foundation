function getComputerChoice() {
    let compChoice = Math.round(2 * Math.random());
    let choice = ["rock","paper","scissor"]; 
    return choice[compChoice];
}
function getHumanChoice(){
    let humanChoice = prompt("Enter your Choice: Rock,Paper,Scissor");
    humanChoice = humanChoice.toLowerCase();
    console.log(humanChoice);
 }
