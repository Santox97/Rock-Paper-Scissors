//ROCK PAPER AND SCISSORS
let humanScore = 0;
let computerScore = 0;
let scorePoint = 0;

function winnerSelect(){
    if (humanScore || computerScore == 5){
    if (computerScore == 5){
        location.reload(true);
        alert(`La maquina ha ganado ${computerScore} vs ${humanScore}.`);
    }
    else if (humanScore == 5){
        location.reload(true);
        alert(`Has ganado ${humanScore} vs ${computerScore}.`);
    }
}
}

const rBtn = document.querySelector("#rBtn");
rBtn.addEventListener('click', () => {
    const humanChoice = "rock";
    const computerChoice = getComputerChoice();
    playRound(computerChoice, humanChoice);
});
const pBtn = document.querySelector("#pBtn");
pBtn.addEventListener("click", () => {
    const humanChoice = "paper";
    const computerChoice = getComputerChoice();
    playRound(computerChoice, humanChoice);
});
const sBtn = document.querySelector("#sBtn");
sBtn.addEventListener("click", () => {
    const humanChoice = "scissors";
    const computerChoice = getComputerChoice();
    playRound(computerChoice, humanChoice);
});

function getComputerChoice(){
    const randomNumber = Math.floor(Math.random()*3);
    if (randomNumber >= 2){return "rock"}
    else if (randomNumber >= 1){return "paper"}
    else {return "scissors"}
}
function playRound(computerChoice, humanChoice){
    const score = document.querySelector("#score");
    const result = document.createElement("p");
    let humanTable = document.querySelector("#hTable");
    let humanPoints = document.querySelector("#hPoints");
    let computerTable = document.querySelector("#cTable");
    let computerPoints = document.querySelector("#cPoints");
    function playerScore(humanPoints,humanTable){
        humanPoints.textContent = humanScore;
        humanTable.appendChild(humanPoints);
    }
    function machineScore(computerPoints,computerTable){
        computerPoints.textContent = computerScore;
        computerTable.appendChild(computerPoints);
    }
    if(humanChoice === "rock"){
        if (humanChoice === "rock" && computerChoice === "scissors") {
            result.textContent = "You chose Rock and computer " + computerChoice + "! rock beats scissors, you win!";
            score.appendChild(result);
            humanScore = humanScore +1;
            playerScore(humanPoints,humanTable);
            winnerSelect();
        } else if (humanChoice === "rock" && computerChoice === "paper") {
            result.textContent = "You chose Rock and computer " + computerChoice + "! paper beats rock, you lose.";
            score.appendChild(result);
            computerScore = computerScore +1;
            machineScore(computerPoints,computerTable);
            winnerSelect();
            }
        else { result.textContent = "You chose rock and computer " + computerChoice + ", its tie."; score.appendChild(result); }
    } else if(humanChoice === "paper"){
        if (humanChoice === "paper" && computerChoice === "rock") {
            result.textContent = "You chose Paper and computer " + computerChoice + "! paper beats rock, you win!";
            score.appendChild(result);
            humanScore = humanScore + 1;
            playerScore(humanPoints,humanTable);
            winnerSelect();
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            result.textContent = "You chose paper and computer " + computerChoice + "! scissors beats paper, you lose.";
            score.appendChild(result);
            computerScore = computerScore +1;
            machineScore(computerPoints,computerTable);
            winnerSelect();
            }
        else { console.log("You chose paper and computer " + computerChoice + ", its tie.") }
    } else{
        if (humanChoice === "scissors" && computerChoice === "paper") {
            result.textContent = ("You chose scissors and computer " + computerChoice + "! scissors beats paper, you win!");
            humanScore = humanScore + 1;
            score.appendChild(result);
            playerScore(humanPoints,humanTable);
            winnerSelect();
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            result.textContent = ("You chose scissors and computer " + computerChoice + "! rock beats scissors, you lose.");
            score.appendChild(result);
            computerScore = computerScore +1;
            machineScore(computerPoints,computerTable);
            winnerSelect();
            }
        else { console.log("You chose scissors and computer " + computerChoice + ", its tie.") }
    }
}