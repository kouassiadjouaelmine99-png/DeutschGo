// =========================
// QUIZ SYSTEM
// =========================

const answerButtons = document.querySelectorAll(".answer-btn");
const quizResult = document.getElementById("quiz-result");

let progress = 0;

// =========================
// ANSWER EVENTS
// =========================

answerButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // Remove old styles
        answerButtons.forEach((btn) => {
            btn.classList.remove("correct");
            btn.classList.remove("wrong");
        });

        // Correct answer
        if (button.dataset.correct === "true") {

            button.classList.add("correct");

            quizResult.textContent =
                "✅ Bravo ! Bonne réponse.";

            quizResult.style.color = "#16a34a";

            updateProgress(35);

            unlockLesson();

        } else {

            button.classList.add("wrong");

            quizResult.textContent =
                "❌ Mauvaise réponse. Réessayez.";

            quizResult.style.color = "#dc2626";
        }

    });

});

// =========================
// PROGRESSION SYSTEM
// =========================

const progressBar =
    document.getElementById("progress-bar");

const progressText =
    document.getElementById("progress-text");

function updateProgress(value){

    progress = value;

    progressBar.style.width =
        progress + "%";

    progressText.textContent =
        progress + "% complété";
}

// =========================
// UNLOCK LESSON
// =========================

function unlockLesson(){

    const lockedButton =
        document.querySelector(".lesson-btn.locked");

    if(lockedButton){

        lockedButton.classList.remove("locked");

        lockedButton.textContent =
            "Commencer";

        lockedButton.style.background =
            "#2563eb";

        lockedButton.style.cursor =
            "pointer";
    }

}

// =========================
// START BUTTONS
// =========================

const startButtons =
    document.querySelectorAll(
        ".start-btn, .main-btn"
    );

startButtons.forEach((button) => {

    button.addEventListener("click", () => {

        window.scrollTo({
            top: 700,
            behavior: "smooth"
        });

    });

});

// =========================
// LESSON BUTTONS
// =========================

const lessonButtons =
    document.querySelectorAll(".lesson-btn");

lessonButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // Prevent locked lessons
        if(button.classList.contains("locked")){

            alert(
                "🔒 Cette leçon est verrouillée."
            );

            return;
        }

        alert(
            "📘 Leçon ouverte !"
        );

    });

});

// =========================
// WELCOME MESSAGE
// =========================

window.addEventListener("load", () => {

    setTimeout(() => {

        alert(
            "🇩🇪 Willkommen sur DeutschGo !"
        );

    }, 800);

});