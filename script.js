const btnPlanter = document.getElementById("btn-planter");
const btnArroser = document.getElementById("image-arrosoir");

const plante1 = document.getElementById("plante1");
const plante2 = document.getElementById("plante2");
const plante3 = document.getElementById("plante3");
const plante4 = document.getElementById("plante4");

const emplacement1 = document.getElementById("emplacement1");
const emplacement2 = document.getElementById("emplacement2");
const emplacement3 = document.getElementById("emplacement3");
const emplacement4 = document.getElementById("emplacement4");

btnPlanter.addEventListener("click", function () {
    if (plante1.value !== "") {
        emplacement1.innerHTML = `<img src="img/plante-stade-0.png" alt="Plante">`;
        emplacement1.dataset.etat = "stade-0";
    }

    if (plante2.value !== "") {
        emplacement2.innerHTML = `<img src="img/plante-stade-0.png" alt="Plante">`;
        emplacement2.dataset.etat = "stade-0";
    }

    if (plante3.value !== "") {
        emplacement3.innerHTML = `<img src="img/plante-stade-0.png" alt="Plante">`;
        emplacement3.dataset.etat = "stade-0";
    }

    if (plante4.value !== "") {
        emplacement4.innerHTML = `<img src="img/plante-stade-0.png" alt="Plante">`;
        emplacement4.dataset.etat = "stade-0";
    }
});

btnArroser.addEventListener("click", function () {
    console.log("Arrosoir cliqué");

    if (emplacement1.dataset.etat === "stade-0") {
        emplacement1.innerHTML = `<img src="img/plante-stade-2.png" alt="Plante arrosée">`;
        emplacement1.dataset.etat = "stade-2";
    }

    else if (emplacement2.dataset.etat === "stade-0") {
        emplacement2.innerHTML = `<img src="img/plante-stade-2.png" alt="Plante arrosée">`;
        emplacement2.dataset.etat = "stade-2";
    }

    else if (emplacement3.dataset.etat === "stade-0") {
        emplacement3.innerHTML = `<img src="img/plante-stade-2.png" alt="Plante arrosée">`;
        emplacement3.dataset.etat = "stade-2";
    }

    else if (emplacement4.dataset.etat === "stade-0") {
        emplacement4.innerHTML = `<img src="img/plante-stade-2.png" alt="Plante arrosée">`;
        emplacement4.dataset.etat = "stade-2";
    }

    else if (emplacement1.dataset.etat === "stade-2") {
        emplacement1.innerHTML = `<img src="img/plante-stade-3.png" alt="Plante épanouie">`;
        emplacement1.dataset.etat = "stade-3";
    }

    else if (emplacement2.dataset.etat === "stade-2") {
        emplacement2.innerHTML = `<img src="img/plante-stade-3.png" alt="Plante épanouie">`;
        emplacement2.dataset.etat = "stade-3";
    }

    else if (emplacement3.dataset.etat === "stade-2") {
        emplacement3.innerHTML = `<img src="img/plante-stade-3.png" alt="Plante épanouie">`;
        emplacement3.dataset.etat = "stade-3";
    }

    else if (emplacement4.dataset.etat === "stade-2") {
        emplacement4.innerHTML = `<img src="img/plante-stade-3.png" alt="Plante épanouie">`;
        emplacement4.dataset.etat = "stade-3";
    }

    else if (emplacement1.dataset.etat === "stade-3" && plante1.value === "rose") {
        emplacement1.innerHTML = `<img src="img/fleur-rose.png" alt="Plante fleurie">`;
        emplacement1.dataset.etat = "stade-4";
    }
    else if (emplacement1.dataset.etat === "stade-3" && plante1.value === "blanche") {
        emplacement1.innerHTML = `<img src="img/fleur-blanche.png" alt="Plante fleurie">`;
        emplacement1.dataset.etat = "stade-4";
    }
    else if (emplacement1.dataset.etat === "stade-3" && plante1.value === "bleu") {
        emplacement1.innerHTML = `<img src="img/fleur-bleu.png" alt="Plante fleurie">`;
        emplacement1.dataset.etat = "stade-4";
    }
    else if (emplacement1.dataset.etat === "stade-3" && plante1.value === "orange") {
        emplacement1.innerHTML = `<img src="img/fleur-orange.png" alt="Plante fleurie">`;
        emplacement1.dataset.etat = "stade-4";
    }
    else if (emplacement2.dataset.etat === "stade-3" && plante2.value === "rose") {
        emplacement2.innerHTML = `<img src="img/fleur-rose.png" alt="Plante fleurie">`;
        emplacement2.dataset.etat = "stade-4";
    }
    else if (emplacement2.dataset.etat === "stade-3" && plante2.value === "blanche") {
        emplacement2.innerHTML = `<img src="img/fleur-blanche.png" alt="Plante fleurie">`;
        emplacement2.dataset.etat = "stade-4";
    }
    else if (emplacement2.dataset.etat === "stade-3" && plante2.value === "bleu") {
        emplacement2.innerHTML = `<img src="img/fleur-bleu.png" alt="Plante fleurie">`;
        emplacement2.dataset.etat = "stade-4";
    }
    else if (emplacement2.dataset.etat === "stade-3" && plante2.value === "orange") {
        emplacement2.innerHTML = `<img src="img/fleur-orange.png" alt="Plante fleurie">`;
        emplacement2.dataset.etat = "stade-4";
    }
    else if (emplacement3.dataset.etat === "stade-3" && plante3.value === "rose") {
        emplacement3.innerHTML = `<img src="img/fleur-rose.png" alt="Plante fleurie">`;
        emplacement3.dataset.etat = "stade-4";
    }
    else if (emplacement3.dataset.etat === "stade-3" && plante3.value === "blanche") {
        emplacement3.innerHTML = `<img src="img/fleur-blanche.png" alt="Plante fleurie">`;
        emplacement3.dataset.etat = "stade-4";
    }
    else if (emplacement3.dataset.etat === "stade-3" && plante3.value === "bleu") {
        emplacement3.innerHTML = `<img src="img/fleur-bleu.png" alt="Plante fleurie">`;
        emplacement3.dataset.etat = "stade-4";
    }
    else if (emplacement3.dataset.etat === "stade-3" && plante3.value === "orange") {
        emplacement3.innerHTML = `<img src="img/fleur-orange.png" alt="Plante fleurie">`;
        emplacement3.dataset.etat = "stade-4";
    }
    else if (emplacement4.dataset.etat === "stade-3" && plante4.value === "rose") {
        emplacement4.innerHTML = `<img src="img/fleur-rose.png" alt="Plante fleurie">`;
        emplacement4.dataset.etat = "stade-4";
    }
    else if (emplacement4.dataset.etat === "stade-3" && plante4.value === "blanche") {
        emplacement4.innerHTML = `<img src="img/fleur-blanche.png" alt="Plante fleurie">`;
        emplacement4.dataset.etat = "stade-4";
    }
    else if (emplacement4.dataset.etat === "stade-3" && plante4.value === "bleu") {
        emplacement4.innerHTML = `<img src="img/fleur-bleu.png" alt="Plante fleurie">`;
        emplacement4.dataset.etat = "stade-4";
    }
    else if (emplacement4.dataset.etat === "stade-3" && plante4.value === "orange") {
        emplacement4.innerHTML = `<img src="img/fleur-orange.png" alt="Plante fleurie">`;
        emplacement4.dataset.etat = "stade-4";
    }
    


});