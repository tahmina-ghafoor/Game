let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnE=true; //playerO,playerX

const winPatterens= [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetGame = () => {
    turnE = true
    enableBoxes();
    msgContainer.classList.add("hide");
};


boxes.forEach((box) => {
    box.addEventListener("click",() => {
        box.innerText="E";
        if (turnE) {
            box.innerText="E";
            turnE=false;
        } else {
            box.innerText="T";
            turnE=true;
        }
        box.disabled=true;

        checkWinner();
    });
});

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled= true;
    }
};

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled= false;
        box.innerText="";
    }
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations👏🎉, Winner is ${winner}!🏆`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}
const checkWinner = () => {
    for(let patteren of winPatterens) {
        let pos1Val = boxes[patteren[0]].innerText;
        let pos2Val = boxes[patteren[1]].innerText;
        let pos3Val = boxes[patteren[2]].innerText;

        if (pos1Val !="" && pos2Val!="" && pos3Val !="") {
            if (pos1Val===pos2Val && pos2Val===pos3Val) {
                showWinner(pos1Val);
            }
        }
    }
};

newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);




