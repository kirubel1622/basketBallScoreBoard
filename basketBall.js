let num = document.getElementById("home-score-value");
function addHomeScore1() {
    num.value = parseInt(num.value) + 1;
}

let num2 = document.getElementById("away-score-value");
function addAwayScore1() {
    num2.value = parseInt(num2.value) + 1;
}

function addHomeScore2() {
    num.value = parseInt(num.value) + 2;
}

function addAwayScore2() {
    num2.value = parseInt(num2.value) + 2;
}

function addHomeScore3() {
    num.value = parseInt(num.value) + 3;
}

function addAwayScore3() {
    num2.value = parseInt(num2.value) + 3;
}

// Old functions removed
// function addHomeScore(points) {
//     let num = document.getElementById("home-score");
//     num.textContent = parseInt(num.textContent) + points;
// }

// function addAwayScore(points) {
//     let num2 = document.getElementById("away-score");
//     num2.textContent = parseInt(num2.textContent) + points;
// }

function resetScores() {
    num.value = 0;
    num2.value = 0;
}