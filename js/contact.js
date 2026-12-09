// ===== Validation du formulaire de contact =====

// Remet à zéro les messages d'erreur et les couleurs des champs
function reinitialiser() {
    var ids = ["nom", "email", "sujet", "message"];
    for (var i = 0; i < ids.length; i++) {
        document.getElementById(ids[i]).className = "";
        document.getElementById("erreur-" + ids[i]).innerHTML = "";
    }
    document.getElementById("confirmation").innerHTML = "";
    document.getElementById("confirmation").className = "";
}

// Affiche une erreur sous un champ et le colore en rouge
function afficherErreur(id, texte) {
    document.getElementById(id).className = "invalide";
    document.getElementById("erreur-" + id).innerHTML = texte;
}

// Colore un champ en vert quand il est correct
function marquerValide(id) {
    document.getElementById(id).className = "valide";
}

// Compte les caractères du message pendant la saisie
function compter() {
    var texte = document.getElementById("message").value;
    document.getElementById("compteur").innerHTML = texte.length + " / 500 caractères";
}

// Fonction appelée quand on clique sur "Envoyer" (onsubmit)
function validerFormulaire() {
    reinitialiser();

    var nom = document.getElementById("nom").value;
    var email = document.getElementById("email").value;
    var sujet = document.getElementById("sujet").value;
    var message = document.getElementById("message").value;
    var valide = true;

    // Nom : au moins 3 caractères
    if (nom.length < 3) {
        afficherErreur("nom", "Veuillez saisir votre nom (3 caractères minimum).");
        valide = false;
    } else {
        marquerValide("nom");
    }

    // Email : doit contenir @ et un point après le @
    var posArobase = email.indexOf("@");
    var posPoint = email.lastIndexOf(".");
    if (posArobase < 1 || posPoint < posArobase + 2 || posPoint == email.length - 1) {
        afficherErreur("email", "Veuillez saisir une adresse email valide (exemple : nom@mail.com).");
        valide = false;
    } else {
        marquerValide("email");
    }

    // Sujet : une option doit être choisie
    if (sujet == "") {
        afficherErreur("sujet", "Veuillez choisir un sujet.");
        valide = false;
    } else {
        marquerValide("sujet");
    }

    // Message : entre 10 et 500 caractères
    if (message.length < 10) {
        afficherErreur("message", "Votre message est trop court (10 caractères minimum).");
        valide = false;
    } else if (message.length > 500) {
        afficherErreur("message", "Votre message est trop long (500 caractères maximum).");
        valide = false;
    } else {
        marquerValide("message");
    }

    // Si une erreur existe, on arrête et on n'envoie rien
    if (valide == false) {
        return false;
    }

    // Tout est correct : on prépare l'email et on ouvre la messagerie
    var corps = "Nom : " + nom + "\nEmail : " + email + "\n\n" + message;
    var lien = "mailto:aminazouaghi26@gmail.com"
        + "?subject=" + encodeURIComponent("[Portfolio] " + sujet)
        + "&body=" + encodeURIComponent(corps);

    document.getElementById("confirmation").className = "confirmation";
    document.getElementById("confirmation").innerHTML =
        "Merci " + nom + " ! Votre messagerie va s'ouvrir avec le message prêt à envoyer.";

    window.location.href = lien;

    // On empêche le rechargement de la page
    return false;
}