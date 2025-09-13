/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const btn = document.querySelector('.btn');
const inputBox = document.getElementById('input-box');

// all spans
const meter = document.querySelector('.meter');
const feet = document.querySelector('.feet');
const liters = document.querySelector('.liters');
const gallons = document.querySelector('.gallons');
const kilos = document.querySelector('.kilos');
const pounds = document.querySelector('.pounds');

const ansFeet = document.querySelector('.ans-feet');
const ansMeter = document.querySelector('.ans-meter');
const ansGallons = document.querySelector('.ans-gallons');
const ansLiters = document.querySelector('.ans-liters');
const ansPounds = document.querySelector('.ans-pounds');
const ansKilos = document.querySelector('.ans-kilos');

btn.addEventListener('click', () => {
  const value = parseFloat(inputBox.value);
  if (isNaN(value)) return; // stop if input is empty

  // show the input in all spots
  meter.textContent = value;
  feet.textContent = value;
  liters.textContent = value;
  gallons.textContent = value;
  kilos.textContent = value;
  pounds.textContent = value;

  // conversions
  ansFeet.textContent = (value * 3.281).toFixed(3);
  ansMeter.textContent = (value * 0.3048).toFixed(3);

  ansGallons.textContent = (value * 0.264).toFixed(3);
  ansLiters.textContent = (value / 0.264).toFixed(3);

  ansPounds.textContent = (value * 2.204).toFixed(3);
  ansKilos.textContent = (value / 2.204).toFixed(3);
});
