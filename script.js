
const startLesson = document.getElementById("startLesson");
const confusedButton = document.getElementById("confusedButton");
const nextButton = document.getElementById("nextButton");

const explanationText = document.getElementById("explanationText");
const feedback = document.getElementById("feedback");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

let explanationNumber = 0;
let completed = false;

// Start lesson
startLesson.addEventListener("click", function() {
  document.getElementById("classroom").scrollIntoView({
    behavior: "smooth"
  });
});

// Give a different explanation
confusedButton.addEventListener("click", function() {

  explanationNumber++;

  if (explanationNumber === 1) {
    explanationText.textContent =
      "Think of algebra like a mystery game! The letter x is hiding a number. Your job is to discover what that number is.";
  }

  else if (explanationNumber === 2) {
    explanationText.textContent =
      "Imagine you have a box containing an unknown number of sweets. Someone adds 3 more sweets, and now you have 8. Algebra helps us find how many sweets were inside the box at first.";
  }

  else {
    explanationText.textContent =
      "Let's break it down. x + 3 = 8 means an unknown number plus 3 gives 8. We can find the unknown number by subtracting 3 from 8. That gives us 5!";
  }

});

// Show another example
nextButton.addEventListener("click", function() {

  explanationText.textContent =
    "Let's try another example! If y + 2 = 7, we subtract 2 from both sides. So y = 7 - 2. Therefore, y = 5. We found the missing number!";

});

// Check answers
const answerButtons = document.querySelectorAll(".answer");

answerButtons.forEach(function(button) {

  button.addEventListener("click", function() {

    const answer = button.dataset.answer;

    if (answer === "5") {

      feedback.textContent =
        "🎉 Correct! x = 5. You subtract 3 from both sides to find x.";

      feedback.style.color = "#269b68";

      completed = true;

      progressBar.style.width = "100%";
      progressText.textContent = "100% completed! Well done!";

      answerButtons.forEach(function(item) {
        item.disabled = true;
      });

    }

    else {

      feedback.textContent =
        "Not quite! Think about this: what is 8 minus 3? Try again.";

      feedback.style.color = "#c17b23";

    }

  });

});

// Reset practice question
document.getElementById("tryAgain").addEventListener("click", function() {

  answerButtons.forEach(function(button) {
    button.disabled = false;
  });

  feedback.textContent = "Choose your answer above.";
  feedback.style.color = "#20352b";

  if (!completed) {
    progressBar.style.width = "0%";
    progressText.textContent = "0% completed";
  }

});
