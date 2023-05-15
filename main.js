const inputEl = document.getElementById("number-input");
const btnEl = document.getElementById("convert-btn");
const lengthEl = document.getElementById("length");
const volumeEl = document.getElementById("volume");
const massEl = document.getElementById("mass");

btnEl.addEventListener("click", metricConversion);

function metricConversion() {
  let num = inputEl.value;
  if (num.length > 0) {
    num = parseInt(num);

    const meter = toMeter(num).toFixed(3);
    const feet = toFeet(num).toFixed(3);
    const litter = toLitter(num).toFixed(3);
    const gallon = toGallon(num).toFixed(3);
    const kilo = toKillogram(num).toFixed(3);
    const pound = toPound(num).toFixed(3);

    lengthEl.innerText = `${num} meters = ${feet} feet | ${num} feet = ${meter} meters`;
    volumeEl.innerText = `${num} litters = ${gallon} gallon | ${num} gallon = ${litter} litters`;
    massEl.innerText = `${num} kilos = ${pound} pound | ${num} pound = ${kilo} kilos`;
  }
}

function toMeter(num) {
  return num * 0.3048;
}

function toFeet(num) {
  return num * 3.281;
}

function toLitter(num) {
  return num * 3.78541178;
}

function toGallon(num) {
  return num * 0.264;
}
function toKillogram(num) {
  return num * 0.45359237;
}
function toPound(num) {
  return num * 2.204;
}
