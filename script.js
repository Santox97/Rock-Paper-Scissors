
playGame();

function getComputerChoice(){
    const randomNumber = Math.floor(Math.random() * 3);
    if (randomNumber >= 0){ return "rock"; }
    else if (randomNumber >= 1){ return "paper";}
    else { return "scissors"}
}
function getHumanChoice(){
    let choise = prompt("Chose Rock 🪨, Paper 📃 or Scissors ✂️").toLowerCase();
    if (choise == "rock"){ return "rock"; }
    else if (choise == "paper"){ return "paper";}
    else { return "scissors"}
}

function playGame(){
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        
        //LOGIC rock
        if (humanChoice === "rock"){
            if (humanChoice === "rock" && computerChoice === "rock") {
                console.log(`your selection was ${humanChoice} vs ${computerChoice}`);
                console.log("Its Tie! Same choise.")
            }
            else if (humanChoice === "rock" && computerChoice === "paper") {
                console.log(`your selection was ${humanChoice} vs ${computerChoice}`);
                console.log("You lose! paper beats rock.");
                computerScore++;
            }
            else {
                console.log(`your selection was ${humanChoice} vs ${computerChoice}`);
                console.log("You win! rock beats scissors.");
                humanScore++;
            }
        }
        //LOGIC paper
        else if (humanChoice == "paper"){
            if ((humanChoice == "paper") && (computerChoice == "rock")) {
                console.log(`your selection was ${humanChoice} vs ${computerChoice}`);
                console.log("You win! paper beats rock.");
                humanScore++;
            }
            else if ((humanChoice == "paper") && (computerChoice == "scissors")) {
                console.log(`your selection was ${humanChoice} vs ${computerChoice}`);
                console.log("You lose! Scissors beats paper.");
                computerScore++;
            }
            else {
                console.log(`your selection was ${humanChoice} vs ${computerChoice}`);
                console.log("Its Tie! same choise");
            }
        }
        //LOGIC Scissors
        else {
            if (humanChoice == "scissors" && computerChoice == "paper") {
                console.log(`your selection was ${humanChoice} vs ${computerChoice}`);
                console.log("You win! scissors beats paper.");
                humanScore++;
            }
            else if (humanChoice == "scissors" && computerChoice == "rock") {
                console.log(`your selection was ${humanChoice} vs ${computerChoice}`);
                console.log("You lose! rock beats scissors.");
                computerScore++;
            }
            else {
                console.log(`your selection was ${humanChoice} vs ${computerChoice}`);
                console.log("Its Tie! same choise");
            }
        }
        
    }
    let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice();
    playRound(computerChoice, humanChoice);
    
    /*do{
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();
        playRound(computerChoice, humanChoice);
    }
    while(humanScore == 3 || computerScore == 3);
    if (humanScore == 3){
        console.log(`You won the match! ${humanScore} vs ${computerScore}`);
    }
    else{
        console.log(`You lost the match! ${computerScore} vs ${humanScore}`);
    }*/
}