// Quiz Questions
const quiz = [
  { q: "What is 2 + 2?", a: "4" },
  { q: "What color is the sky?", a: "blue" },
  { q: "How many days are in a week?", a: "7" }
];

let current = 0;
const questionEl = document.getElementById("question");
const feedbackEl = document.getElementById("feedback");

// Start Quiz
function startQuiz() {
    if (!('webkitSpeechRecognition' in window)) {
        alert("Voice recognition not supported in this browser");
        return;
    }

    questionEl.textContent = quiz[current].q;
    feedbackEl.textContent = "";

    const recognition = new webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.start();

    recognition.onresult = function(event) {
        const answer = event.results[0][0].transcript.toLowerCase();
        if(answer.includes(quiz[current].a.toLowerCase())){
            feedbackEl.textContent = "✅ Correct!";
        } else {
            feedbackEl.textContent = `❌ Wrong! Answer: ${quiz[current].a}`;
        }
        current++;
        if(current < quiz.length){
            questionEl.textContent = quiz[current].q;
            startQuiz(); // automatically start next question
        } else {
            questionEl.textContent = "🎉 Quiz Finished!";
        }
    }

    recognition.onerror = function(event){
        feedbackEl.textContent = "Error recognizing voice. Try again!";
    }
}