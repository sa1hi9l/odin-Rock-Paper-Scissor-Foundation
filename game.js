function getComputerChoice() {
    let compChoice = Math.round(2 * Math.random());
    let choice = ["rock","paper","scissor"]; 
    return choice[compChoice];
}
function getHumanChoice(){
    let humanChoice = prompt("Enter your Choice: Rock,Paper,Scissor");
    humanChoice = humanChoice.toLowerCase();
    return humanChoice;
 }

 let humanScore = compScore = 0;

 let humanChoice = getHumanChoice();
 let compChoice = getComputerChoice();

 function playRound(humanChoice, computerChoice) {
    if((humanChoice == "rock" && compChoice == "rock") || (humanChoice == "paper" && compChoice == "paper") || (humanChoice == "scissor" && compChoice == "scissor")) { 
        console.log(`Your Choice: ${humanChoice}`);
        console.log(`Computer Choice: ${computerChoice}`);
        console.log("It's A Tie!");
        console.log(`Your Score: ${humanScore} \t Computer Score: ${compScore}`);
    }
    else if((humanChoice == "rock" && compChoice == "scissor") || (humanChoice == "paper" && compChoice == "rock") || (humanChoice == "scissor" && compChoice == "paper")) { 
        humanScore++;
        console.log(`Your Choice: ${humanChoice}`);
        console.log(`Computer Choice: ${computerChoice}`);
        console.log("You Win!");
        console.log(`Your Score: ${humanScore} \t Computer Score: ${compScore}`);
    }
    else {
        compScore++;
        console.log(`Your Choice: ${humanChoice}`);
        console.log(`Computer Choice: ${computerChoice}`);
        console.log("Computer Wins!");
        console.log(`Your Score: ${humanScore} \t Computer Score: ${compScore}`);
    }
 }

 playRound(humanChoice, compChoice);
