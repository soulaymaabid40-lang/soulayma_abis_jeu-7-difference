const imageB = document.getElementById("imageB");
const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");
const message = document.getElementById("message");
const restartButton = document.getElementById("restart");

// Variables du jeu
let score = 0;
let seconds = 0;
let timerInterval = null;
let started = false;
let finished = false;

// Les 7 zones des différences (en pourcentage)
const differences = [
     { x: 43, y: 12 },
    { x: 71, y: 14 },
    { x: 85, y: 23 },
    { x: 93, y: 40 },
    { x: 84, y: 78 },
    { x: 12, y: 86 },
    { x: 69, y: 60 }
];

let found = [];

// Démarrer le chronomètre
function startTimer() {
    if (started) return;

    started = true;

    timerInterval = setInterval(function() {
        seconds++;

        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;

        timerElement.textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(secs).padStart(2, "0");

    }, 1000);
}

// Détecter les clics sur la deuxième image
imageB.addEventListener("click", function(event) {

    if (finished) return;

    startTimer();

    const rect = imageB.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    let index = differences.findIndex(function(diff, i) {

        const distance = Math.sqrt(
            (x - diff.x) ** 2 +
            (y - diff.y) ** 2
        );

        return distance < 7 && !found.includes(i);
    });

    if (index !== -1) {

        found.push(index);
        score++;

        scoreElement.textContent = score;

        message.textContent = "Bravo ! Différence trouvée ! 🎉";

        if (score === 7) {

            finished = true;
            clearInterval(timerInterval);

            message.textContent =
                "Félicitations ! Tu as trouvé les 7 différences ! 🏆";
        }

    } else {

        message.textContent = "Essaie encore ! 😊";
    }
});

// Recommencer le jeu
restartButton.addEventListener("click", function() {

    clearInterval(timerInterval);

    score = 0;
    seconds = 0;
    found = [];
    started = false;
    finished = false;

    scoreElement.textContent = "0";
    timerElement.textContent = "00:00";

    message.textContent =
        "Cliquez sur les différences dans la deuxième image !";
});
