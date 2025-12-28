function getComputerChoice() {
    let compChoice = Math.round(2 * Math.random());
    let choice = ["rock","paper","scissor"]; 
    return choice[compChoice];
}

function playRound(humanChoice, compChoice) {
    if((humanChoice == "rock" && compChoice == "rock") || 
       (humanChoice == "paper" && compChoice == "paper") || 
       (humanChoice == "scissor" && compChoice == "scissor")) 
    { 
        para1.textContent = (`Your Choice: ${humanChoice}`);
        para2.textContent = (`Computer Choice: ${compChoice}`);
        para3.textContent = ("It's A Tie!");
        para4.textContent = (`Your Score: ${humanScore} \t Computer Score: ${compScore}`);
    }
    else if((humanChoice == "rock" && compChoice == "scissor") || 
            (humanChoice == "paper" && compChoice == "rock") || 
            (humanChoice == "scissor" && compChoice == "paper")) 
    { 
        humanScore++;
        para1.textContent = (`Your Choice: ${humanChoice}`);
        para2.textContent = (`Computer Choice: ${compChoice}`);
        para3.textContent = ("You Win!");
        para4.textContent = (`Your Score: ${humanScore} \t Computer Score: ${compScore}`);
    }
    else 
    {
        compScore++;
        para1.textContent = (`Your Choice: ${humanChoice}`);
        para2.textContent = (`Computer Choice: ${compChoice}`);
        para3.textContent = ("Computer Wins!");
        para4.textContent = (`Your Score: ${humanScore} \t Computer Score: ${compScore}`);
    }
}


let humanScore = 0;
let compScore = 0;

let result = document.querySelector(".results");
let buttons = document.querySelector(".buttons");
let con = document.querySelector(".container");

let para1 = document.createElement("p");
let para2 = document.createElement("p");
let para3 = document.createElement("p");
let para4 = document.createElement("p");

let respara1 = document.createElement("p");
let respara2 = document.createElement("p"); 

let humanChoice = "";
buttons.addEventListener("click",(e)=> {
    let clicked = e.target;
    humanChoice = clicked.value;
    let compChoice = getComputerChoice();
    playRound(humanChoice,compChoice);

    result.appendChild(para1);
    result.appendChild(para2);
    result.appendChild(para3);
    result.appendChild(para4);

    if(compScore == 5 || humanScore == 5){
        con.removeChild(buttons);
        const playAgain = document.createElement("button");
        playAgain.textContent = "Play Again";
        con.appendChild(playAgain);
        playAgain.addEventListener("click", () =>{
            window.location.reload();
        });

        if(compScore > humanScore) {
            respara1.textContent = (`\n Final Scores: You- ${humanScore}\tComputer- ${compScore}`);
            respara2.textContent = ("Oops! Computer Wins The Game.");
        }
        else if(humanScore > compScore) {
            respara1.textContent = (`\n Final Scores: You- ${humanScore}\tComputer- ${compScore}`);
            respara2.textContent = ("Congrats! You Win The Game.");
        }
        else {
            respara1.textContent = (`\n Final Scores: You- ${humanScore}\tComputer- ${compScore}`);
            respara2.textContent = ("This Game is a Tie!");
        }
        result.appendChild(respara1);
        result.appendChild(respara2);
    }

});
    







