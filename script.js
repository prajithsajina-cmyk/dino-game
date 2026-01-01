const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");

const jumpSound = new Audio("jump.mp3");
const loseSound = new Audio("lose.mp3");

document.addEventListener("keydown", jump);

function jump() {
    if (!dino.classList.contains("jump")) {
        dino.classList.add("jump");
        jumpSound.play();

        setTimeout(() => {
            dino.classList.remove("jump");
        }, 500);
    }
}

setInterval(() => {
    let dinoBottom = parseInt(getComputedStyle(dino).getPropertyValue("bottom"));
    let cactusRight = parseInt(getComputedStyle(cactus).getPropertyValue("right"));

    if (cactusRight > 540 && cactusRight < 580 && dinoBottom < 40) {
        loseSound.play();
        alert("Game Over!");
        location.reload();
    }
}, 10);
