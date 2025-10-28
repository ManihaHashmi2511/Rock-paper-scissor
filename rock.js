let userScore = 0;
let compScore = 0;

const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#your-score");

const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    let options = ["rock", "paper", "scissor"];
    const randomIdx = Math.floor(Math.random() *3);
       return options[randomIdx];
}

let drawGame = () => {
    console.log("Your game is draw.");
    msg.innerText = "Game is draw😕 Play Again";
    msg.style.backgroundColor = "rgb(1, 1, 51)";
}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        console.log("You Win 🎉❤");
        msg.innerText = `You Win 🎉 Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }
    else{
        compScore++;
        compScorePara.innerText = compScore;
        console.log("You Lose ☹");
        msg.innerText =`You Lose ☹ ${compChoice} beats Your ${userChoice}`  ;
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) => {
       console.log("user Choice",userChoice);
       const compChoice = genCompChoice(); 

       if(userChoice === compChoice) {
            drawGame();
       }
        else{
                let userWin = true;
                if (userChoice === "rock") {
                    // scissor ,paper
                    userWin = compChoice === "paper" ? false : true;
                }
                else if (userChoice === "paper"){
                    // scissor , rock
                    userWin = compChoice === "scissor" ? false :true;
                }
                else{
                    // rock ,paper
                    userWin = compChoice === "rock" ? false :true;
                }
                showWinner(userWin, userChoice, compChoice);
       }
        
}

const choices = document.querySelectorAll(".choice");
choices.forEach((choice) => {
    choice.addEventListener("click", () =>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})