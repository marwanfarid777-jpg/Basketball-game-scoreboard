let homenumberEl = document.getElementById("homenumber");
let homenumber = 0;
function addone() {
  homenumber += 1;
  console.log(homenumber);
  homenumberEl.textContent = homenumber;
}
function addtow() {
  homenumber += 2;
  console.log(homenumber);
  homenumberEl.textContent = homenumber;
}
function addthree() {
  homenumber += 3;
  console.log(homenumber);
  homenumberEl.textContent = homenumber;
}
let guestNumberEl = document.getElementById("guestNumber");
let guestNumber = 0;

function one() {
  guestNumber += 1;
  console.log(guestNumber);
  guestNumberEl.textContent = guestNumber;
}
function tow() {
  guestNumber += 2;
  console.log(guestNumber);
  enemynumnerEl.textContent = guestNumber;
}
function three() {
  guestNumber += 3;
  console.log(guestNumber);
  guestNumberEl.textContent = guestNumber;
}
