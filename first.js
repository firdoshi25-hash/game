let userscore = 0;
let computerscore = 0;

const choices = document.querySelectorAll(".choice");
const message = document.querySelector("#message");

const userscorepara = document.querySelector("#user-score");
const computerscorepara = document.querySelector("#computer-score");


const gencomputerchoice = () => {
      const options = ["rock", "paper", "scissors"];
      const randidx = Math.floor(Math.random() * 3);
      return options[randidx];
};

const Drawgame = () => {
    message.innerText = ("game was draw.,play again.");
    message.style.backgroundColor = "aqua";
};


const showWinner = (userwin, userchoice, computerchoice) => {
    if(userwin) {
        userscore++;
         userscorepara.innerText = userscore;

        message.innerText = `you win. your ${userchoice} beats ${computerchoice}`;
        message.style.backgroundColor = "green";
    } else {
        computerscore++;
        computerscorepara.innerText = computerscore;

        message.innerText = `you lose. ${computerchoice} beats your ${userchoice}`;
        message.style.backgroundColor = "red";
    }
    }


const playgame = (userchoice) => {
     console.log("userchoice=", userchoice);

     const computerchoice = gencomputerchoice();
     console.log("computerchoice=", computerchoice);

     if(userchoice === computerchoice) {
        Drawgame();
     } else {
        let userwin = true;
        if(userchoice === "rock") {
            userwin = computerchoice === "paper" ? fasle : true;
        } else if (userchoice === "paper") {
            userwin = computerchoice === "scissors" ? false : true;
        } else {
           userwin = computerchoice === "rock" ? false : true;
        }
        showWinner (userwin, userchoice, computerchoice);
        }

     }


choices.forEach(choice => {
    choice.addEventListener("click",() => {
        const userchoice= choice.getAttribute("id")
         playgame(userchoice)
 });
});