function getComputerChoice() {
    let compChoice = Math.round(2 * Math.random());
    let choice = ["rock","paper","scissor"]; 
    return choice[compChoice];
}
