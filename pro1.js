document.body.style.backgroundColor = "white";
document.body.style.backgroundColor = "white";

function truerep() {

    let score = 0;

    let questions = document.querySelectorAll(".qst");

    questions.forEach(function(question){

        let correct = question.getAttribute("data-correct");
        let checked = question.querySelector("input[type='radio']:checked");

        if(checked && checked.value === correct){
            score++;
        }

    });

    let resultat = document.getElementById("resultat");
    let percentage = (score / questions.length) * 100;

    let message = "";

    if (percentage >= 80) {
        message = "🎉 Excellent !";
        resultat.style.background = "linear-gradient(135deg,#16a34a,#22c55e)";
    }
    else if (percentage >= 50) {
        message = "👏 Bon travail ! Continuez.";
        resultat.style.background = "linear-gradient(135deg,#f59e0b,#facc15)";
    }
    else {
        message = "🚀 Ce n'est qu'une étape. Chaque nouveau QCM est une chance de progresser.";
        resultat.style.background = "linear-gradient(135deg,#dc2626,#ef4444)";
    }

    resultat.innerHTML = `
        <h2>${message}</h2>
        <p>Votre score est : <strong>${score}/${questions.length}</strong></p>
    `;

    resultat.style.opacity = "1";
    resultat.style.transform = "scale(1)";
}