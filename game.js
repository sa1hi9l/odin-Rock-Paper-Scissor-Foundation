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

function playRound(humanChoice, compChoice) {
    if((humanChoice == "rock" && compChoice == "rock") || (humanChoice == "paper" && compChoice == "paper") || (humanChoice == "scissor" && compChoice == "scissor")) { 
        console.log(`Your Choice: ${humanChoice}`);
        console.log(`Computer Choice: ${compChoice}`);
        console.log("It's A Tie!");
        console.log(`Your Score: ${humanScore} \t Computer Score: ${compScore}`);
    }
    else if((humanChoice == "rock" && compChoice == "scissor") || (humanChoice == "paper" && compChoice == "rock") || (humanChoice == "scissor" && compChoice == "paper")) { 
        humanScore++;
        console.log(`Your Choice: ${humanChoice}`);
        console.log(`Computer Choice: ${compChoice}`);
        console.log("You Win!");
        console.log(`Your Score: ${humanScore} \t Computer Score: ${compScore}`);
    }
    else {
        compScore++;
        console.log(`Your Choice: ${humanChoice}`);
        console.log(`Computer Choice: ${compChoice}`);
        console.log("Computer Wins!");
        console.log(`Your Score: ${humanScore} \t Computer Score: ${compScore}`);
    }
}
function playGame() {
    for(let i = 0; i < 5; i++) {
        let humanChoice = getHumanChoice();
        let compChoice = getComputerChoice();
        playRound(humanChoice,compChoice);
    }
}

let humanScore = compScore = 0;
playGame();
    if(compScore > humanScore) {
        console.log(`\n Final Scores: You- ${humanScore}\tComputer- ${compScore}`);
        console.log("Oops! Computer Wins The Game.");
    }
    else if(humanScore > compScore) {
        console.log(`\n Final Scores: You- ${humanScore}\tComputer- ${compScore}`);
        console.log("Congrats! You Win The Game.");
    }
    else {
        console.log(`\n Final Scores: You- ${humanScore}\tComputer- ${compScore}`);
        console.log("This Game is a Tie!");
    }

