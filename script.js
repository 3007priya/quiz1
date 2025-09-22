const questions = [
  {
    text: "Do you like me?",
    gif: "dudu-cute.gif"
  },
  {
    text: "Will you laugh at my terrible jokes forever?",
    gif: "dudu-dudu-bubu.gif"
  },
  {
    text: "Do you promise to always pretend my cooking is amazing?",
    gif: "dance.gif"
  },
  {
    text: "Will you still love me when I steal all the popcorn?",
    gif: "bubu-rolex-sir.gif"
  },
  {
    text: "Will you be my boyfriend forever?",
    gif: "cute.gif"
  }
];

let currentQuestion = 0;

const questionEl = document.getElementById("question");
const gifContainer = document.getElementById("gifContainer");
const buttonsDiv = document.getElementById("buttons");
const responseDiv = document.getElementById("response");

function showQuestion(index) {
  questionEl.innerText = questions[index].text;
  gifContainer.innerHTML = `<img src="${questions[index].gif}" alt="GIF">`;

  buttonsDiv.innerHTML = ""; // clear previous buttons

  // Yes button
  const yesBtn = document.createElement("button");
  yesBtn.id = "yesButton";
  yesBtn.innerText = "Yes";
  yesBtn.addEventListener("click", () => {
    if (currentQuestion < questions.length - 1) {
      currentQuestion++;
      showQuestion(currentQuestion);
    } else {
      // End of quiz
      questionEl.innerText = "🎉 Thank you for participating!";
      gifContainer.innerHTML = `<img src="dudu-bubu.gif" alt="Ending GIF">`;
      buttonsDiv.innerHTML = "";
    }
  });
  buttonsDiv.appendChild(yesBtn);

  // For 5th question, add No button that floats away
  if (currentQuestion === questions.length - 1) {
    const noBtn = document.createElement("button");
    noBtn.id = "noButton";
    noBtn.innerText = "No";
    noBtn.addEventListener("mouseenter", () => {
      const x = Math.random() * (window.innerWidth - 100);
      const y = Math.random() * (window.innerHeight - 100);
      noBtn.style.position = "absolute";
      noBtn.style.left = x + "px";
      noBtn.style.top = y + "px";
    });
    buttonsDiv.appendChild(noBtn);
  }
}

// Show the first question
showQuestion(currentQuestion);
