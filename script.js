// =========================
// Scoreboard Variables
// =========================
let team1Score = 0;
let team2Score = 0;

function updateMainScoreboard() {
    document.getElementById('team1-score').textContent = team1Score;
    document.getElementById('team2-score').textContent = team2Score;
}

updateMainScoreboard();

// Hit button (adds 1 run to team 1)
document.getElementById('hit-button').addEventListener('click', () => {
    team1Score += 1;
    updateMainScoreboard();
});


// =========================
// Bat & Bowl Logic
// =========================
const batButton = document.getElementById('bat-button');
const bowlButton = document.getElementById('bowl-button');

const batsmanScoreElement = document.getElementById('batsman-score');
const bowlerScoreElement = document.getElementById('bowler-score');

let batsmanScore = 0;
let bowlerScore = 0;

function handleBatClick() {
    const runs = Math.floor(Math.random() * 6) + 1;
    batsmanScore += runs;
    batsmanScoreElement.textContent = "Batsman: " + batsmanScore;
}

function handleBowlClick() {
    const runs = Math.floor(Math.random() * 6) + 1;
    bowlerScore += runs;
    bowlerScoreElement.textContent = "Bowler: " + bowlerScore;
}

batButton.addEventListener('click', handleBatClick);
bowlButton.addEventListener('click', handleBowlClick);


// =========================
// Runs / Wickets / Overs System
// =========================
let runs = 0;
let wickets = 0;
let overs = 0;

const maxOvers = 5;
const maxWickets = 10;

function updateScoreboard() {
    document.getElementById("runs").textContent = runs;
    document.getElementById("wickets").textContent = wickets;
    document.getElementById("overs").textContent = overs;
}

function addRun(run) {
    runs += run;
    updateScoreboard();
}

function addWicket() {
    if (wickets < maxWickets) {
        wickets++;
    } else {
        alert("All Out!");
    }
    updateScoreboard();
}

function addOver() {
    if (overs < maxOvers) {
        overs++;
    } else {
        alert("Innings Over!");
    }
    updateScoreboard();
}