console.log("hello world");
let homeScoreEl = document.getElementById("home-counter");
let guestScoreEl = document.getElementById("guest-counter");
let hScore = 0;
let gScore = 0;
homeScoreEl.innerText = hScore;
guestScoreEl.innerText = gScore;
function updateHomeScore() {
  homeScoreEl.innerHTML = hScore;
}
function hCount1() {
  hScore += 1;
  updateHomeScore();
}

function hCount2() {
  hScore += 2;
  updateHomeScore();
}
function hCount3() {
  hScore += 3;
  updateHomeScore();
}
function updateGuestScore() {
  guestScoreEl.innerHTML = gScore;
}
function gCount1() {
  gScore += 1;
  updateGuestScore();
}

function gCount2() {
  gScore += 2;
  updateGuestScore();
}
function gCount3() {
  gScore += 3;
  updateGuestScore();
}
