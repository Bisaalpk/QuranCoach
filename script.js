let surahData = {};
let currentIndex = 0;
let currentSurah = [];
let arabicDiv = document.getElementById("surah-display");
let translationDiv = document.getElementById("translation-display");

fetch("surahs.json")
  .then(response => response.json())
  .then(data => { surahData = data; });

document.getElementById("start-recitation").addEventListener("click", () => {
    const select = document.getElementById("surah-select");
    currentSurah = surahData[select.value];
    currentIndex = 0;
    displaySurah();
    startRecognition();
});

function displaySurah() {
    arabicDiv.innerHTML = "";
    translationDiv.innerHTML = "";
    currentSurah.forEach((word, idx) => {
        let span = document.createElement("span");
        span.textContent = word.arabic + " ";
        span.id = "arabic-" + idx;
        arabicDiv.appendChild(span);

        let tspan = document.createElement("div");
        tspan.textContent = word.urdu;
        tspan.id = "urdu-" + idx;
        translationDiv.appendChild(tspan);
    });
}

function startRecognition() {
    if (!('webkitSpeechRecognition' in window)) {
        alert("Speech Recognition not supported in this browser.");
        return;
    }
    let recognition = new webkitSpeechRecognition();
    recognition.lang = "ar-SA";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = function(event) {
        let transcript = event.results[event.results.length-1][0].transcript.trim();
        checkWord(transcript);
    };

    recognition.start();
}

function checkWord(spoken) {
    let expected = currentSurah[currentIndex].arabic;
    let arabicSpan = document.getElementById("arabic-" + currentIndex);
    let urduSpan = document.getElementById("urdu-" + currentIndex);

    if(spoken.includes(expected)) {
        arabicSpan.classList.add("correct");
        urduSpan.classList.add("correct");
        currentIndex++;
    } else {
        arabicSpan.classList.add("incorrect");
        urduSpan.classList.add("incorrect");
        let utter = new SpeechSynthesisUtterance(expected);
        utter.lang = "ar-SA";
        speechSynthesis.speak(utter);
    }
}
