const quotes = [
  "Beta, teri logic se toh Wi-Fi bhi confuse ho gaya!",
  "Main toh chill hoon, tum log hi over-smart ho!",
  "Coding seekh le beta, warna Taklaya ki class lagegi!",
  "Zindagi short hai... par mere taunts long lasting hain!"
];

const quoteElement = document.getElementById("quote");

let index = 0;

function showNextQuote() {
  quoteElement.textContent = quotes[index];
  quoteElement.classList.remove("fadeIn");
  void quoteElement.offsetWidth; // re-trigger animation
  quoteElement.classList.add("fadeIn");
  index = (index + 1) % quotes.length;
}

showNextQuote();
setInterval(showNextQuote, 4000);
