// ===== Mode sombre =====

// Appliqué dès le chargement de la page (évite un flash de couleur)
if (localStorage.getItem("mode") == "sombre") {
    document.documentElement.className = "sombre";
}

// Appelée au clic sur le bouton de la barre de menu
function changerMode() {
    var page = document.documentElement;
    if (page.className == "sombre") {
        page.className = "";
        localStorage.setItem("mode", "clair");
    } else {
        page.className = "sombre";
        localStorage.setItem("mode", "sombre");
    }
}