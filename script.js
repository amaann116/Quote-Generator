let quoteText = document.querySelector(".quote");
let authorName = document.querySelector(".author-name");
let speechBtn = document.querySelector(".speech");
let copyBtn = document.querySelector(".copy");
let quoteBtn = document.querySelector("button");
const synth = speechSynthesis;

// Fetch and display a random quote
function randomQuote() {
    quoteBtn.classList.add("loading");
    quoteBtn.innerText = "Loading...";
    fetch("https://api.quotable.io/random").then(response =>
        response.json()).then(result => {
            quoteText.innerText = result.content;
            authorName.innerText = result.author;
            quoteBtn.classList.remove("loading");
            quoteBtn.innerText = "New Quote";
        });
}

quoteBtn.addEventListener("click", randomQuote);

// Read quote aloud using speech synthesis
speechBtn.addEventListener("click", () => {
    let utterance = new SpeechSynthesisUtterance(`${quoteText.innerText} by ${authorName.innerText}`);
    synth.speak(utterance);
});

// Copy quote to clipboard
copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(quoteText.innerText);
});