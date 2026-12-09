// ===== Quiz IT =====

// Une case par question : type, bonne réponse et texte à afficher dans la correction
var types = ["radio", "radio", "radio", "radio", "radio", "radio", "radio", "radio", "select", "select", "select", "checkbox", "checkbox", "text", "text"];
var bonnes = ["a", "b", "b", "b", "c", "c", "b", "a", "js", "80", "pile", "mysql,oracle", "java,csharp", "a", "ls"];
var affichage = ["HyperText Markup Language", "CSS", "8 bits", "Structured Query Language", "Le processeur (CPU)", "HTTPS", "Linux", "Traduire le code source en langage machine", "JavaScript", "80", "La pile", "MySQL et Oracle", "Java et C#", "la balise a (&lt;a&gt;)", "ls"];
var total = types.length;

// Retourne la réponse donnée à la question numéro i (0 = première question)
function lireReponse(i) {
    var nom = "q" + (i + 1);
    var reponse = "";

    if (types[i] == "radio") {
        var boutons = document.getElementsByName(nom);
        for (var k = 0; k < boutons.length; k++) {
            if (boutons[k].checked) {
                reponse = boutons[k].value;
            }
        }
    } else if (types[i] == "select") {
        reponse = document.getElementById(nom).value;
    } else if (types[i] == "checkbox") {
        var cases = document.getElementsByName(nom);
        for (var k = 0; k < cases.length; k++) {
            if (cases[k].checked) {
                if (reponse != "") {
                    reponse = reponse + ",";
                }
                reponse = reponse + cases[k].value;
            }
        }
    } else {
        // Réponse courte : on enlève les espaces, les < > et les majuscules
        reponse = document.getElementById(nom).value.toLowerCase();
        reponse = reponse.split("<").join("").split(">").join("").split(" ").join("");
    }
    return reponse;
}

// Met à jour la barre de progression et le compteur
function majProgression() {
    var repondues = 0;
    for (var i = 0; i < total; i++) {
        if (lireReponse(i) != "") {
            repondues++;
        }
    }
    var pourcent = (repondues * 100) / total;
    document.getElementById("barre").style.width = pourcent + "%";
    document.getElementById("compteur-fixe").innerHTML = repondues + " / " + total;
}

// Appelée au clic sur "Valider mes réponses"
function corriger() {
    // 1. Vérifier que toutes les questions ont une réponse
    var manquantes = 0;
    for (var i = 0; i < total; i++) {
        if (lireReponse(i) == "") {
            manquantes++;
        }
    }
    if (manquantes > 0) {
        alert("Il reste " + manquantes + " question(s) sans réponse.");
        return false;
    }

    // 2. Corriger chaque question
    var note = 0;
    var liste = "";
    for (var i = 0; i < total; i++) {
        var fieldset = document.getElementById("fs" + (i + 1));
        if (lireReponse(i) == bonnes[i]) {
            note++;
            fieldset.className = "question bonne";
            liste += '<li><b>Question ' + (i + 1) + ' : correct ✔</b><br>Réponse : ' + affichage[i] + '</li>';
        } else {
            fieldset.className = "question fausse";
            liste += '<li class="ko"><b>Question ' + (i + 1) + ' : incorrect ✘</b><br>Bonne réponse : ' + affichage[i] + '</li>';
        }
    }

    // 3. Choisir le message selon la note
    var titre = "";
    var texte = "";
    if (note >= 13) {
        titre = "Excellent !";
        texte = "Tu maîtrises très bien les bases de l'informatique.";
    } else if (note >= 10) {
        titre = "Très bien !";
        texte = "Tu as de solides connaissances, continue comme ça.";
    } else if (note >= 7) {
        titre = "Pas mal !";
        texte = "Tu as les bases, relis la correction pour progresser.";
    } else {
        titre = "Courage !";
        texte = "Regarde la correction et retente ta chance.";
    }

    // 4. Afficher le résultat
    var resultat = '<div class="resultat-carte">';
    resultat += '<div class="note"><strong>' + note + '</strong><p>/ ' + total + '</p></div>';
    resultat += '<h2>' + titre + '</h2><p>' + texte + '</p></div>';
    resultat += '<h2>Correction détaillée</h2>';
    resultat += '<ul class="correction">' + liste + '</ul>';
    document.getElementById("resultat").innerHTML = resultat;

    // 5. Descendre vers le résultat
    window.location.hash = "resultat";
    return false;
}

// Remet le quiz à zéro
function recommencer() {
    document.getElementById("quiz").reset();
    for (var i = 0; i < total; i++) {
        document.getElementById("fs" + (i + 1)).className = "question";
    }
    document.getElementById("resultat").innerHTML = "";
    majProgression();
    window.scrollTo(0, 0);
}