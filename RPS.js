//install npm install prompt   
//import the module
const prompt = require('prompt-sync')();
//
let humanScore = 0;
let computerScore = 0;
let rounds = 1;
do {
    playGame();
    rounds ++;
} while (rounds <= 5);
if (humanScore > computerScore){
    console.log(`You won ${humanScore} vs ${computerScore} best of 5 round, Congratulations!!`);
} else if(humanScore < computerScore) {console.log(`You lost ${humanScore} vs ${computerScore} best of 5 round, Better luck next time :v`);}
else{ console.log(`Its tie ${humanScore} vs ${computerScore} best of 5 rounds, Hard battle!`);}
function getComputerChoice(){
    const randomNumber = Math.floor(Math.random()*3);
    if (randomNumber >= 2){return "rock"}
    else if (randomNumber >= 1){return "paper"}
    else {return "scissors"}
}
function getHumanChoice(){
    console.log("   Rock Paper Scissors \n Type your choise number:");
    console.log("1 - Rock  2 - Paper   3 - Scissors \n");
    let choise = prompt();
    if (choise === "1"){ return "rock"; }
    else if (choise === "2"){ return "paper";}
    else { return "scissors"}
}
function playGame(){
    const computerChoice = getComputerChoice();
    const humanChoice = getHumanChoice();
    playRound(computerChoice, humanChoice);
    
    function playRound(computerChoice, humanChoice){
        if(humanChoice === "rock"){
            if (humanChoice === "rock" && computerChoice === "scissors") {
                console.log("You chose Rock and computer " + computerChoice + "! rock beats scissors, you win!");
                humanScore = humanScore + 1;
            } else if (humanChoice === "rock" && computerChoice === "paper") {
                console.log("You chose Rock and computer " + computerChoice + "! paper beats rock, you lose.");
                computerScore = computerScore +1;
            }
            else { console.log("You chose rock and computer " + computerChoice + ", its tie.") }
        } else if(humanChoice === "paper"){
            if (humanChoice === "paper" && computerChoice === "rock") {
                console.log("You chose Paper and computer " + computerChoice + "! paper beats rock, you win!");
                humanScore = humanScore + 1;
            } else if (humanChoice === "paper" && computerChoice === "scissors") {
                console.log("You chose paper and computer " + computerChoice + "! scissors beats paper, you lose.");
                computerScore = computerScore +1;
            }
            else { console.log("You chose paper and computer " + computerChoice + ", its tie.") }
        } else{
            if (humanChoice === "scissors" && computerChoice === "paper") {
                console.log("You chose scissors and computer " + computerChoice + "! scissors beats paper, you win!");
                humanScore = humanScore + 1;
            } else if (humanChoice === "scissors" && computerChoice === "rock") {
                console.log("You chose scissors and computer " + computerChoice + "! rock beats scissors, you lose.");
                computerScore = computerScore +1;
            }
            else { console.log("You chose scissors and computer " + computerChoice + ", its tie.") }
        }
    }
}