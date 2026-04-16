// sélec des élém du DOM
const selectChampion = document.querySelector(".selectChampion");
const inputChampion = document.querySelector(".inputChampion");
const btnAjouter = document.querySelector(".btnAjouter");
const btnReset = document.querySelector(".btnReset");
const message = document.querySelector(".message");
const compteur = document.querySelector(".compteur");
const listeChampions = document.querySelector(".liste-champions");

// liste de ts les champs dispos
const champions = [
    "Darius", "Garen", "Malphite", "Fiora", "Camille", "Teemo", "Nasus", "Irelia", "Riven", "Sett",
    "Vi", "Warwick", "Hecarim", "Lee Sin", "Ekko", "Amumu", "Shyvana", "Kha'Zix", "Rengar", "Nidalee",
    "Yasuo", "Lux", "Syndra", "Zed", "Ahri", "Fizz", "Orianna", "Veigar", "Viktor", "Katarina",
    "Jinx", "Caitlyn", "Ezreal", "Jhin", "Miss Fortune", "Vayne", "Ashe", "Draven", "Kai'Sa", "Xayah",
    "Thresh", "Lulu", "Blitzcrank", "Soraka", "Nautilus", "Leona", "Morgana", "Zilean", "Nami", "Pyke"
];

// je recup le roster depuis localStorage, si ya rien je pars sur un tablo vide
let roster = JSON.parse(localStorage.getItem("roster")) || [];

// je remplis le select avec ts les champs de la liste
function remplirSelect() {
    // je vide avant de reremplir sinon ca double
    selectChampion.innerHTML = '<option value="">-- Choisir dans la liste --</option>';
    
    for (let i = 0; i < champions.length; i++) {
        let option = document.createElement("option");
        option.value = champions[i];
        option.textContent = champions[i];
        selectChampion.appendChild(option);
    }
}

// je parcours les options et je désactive ceux déjà dans le roster
// comme ca l'user peut pas ajouter 2x le mm champ
function syncSelect() {
    let options = selectChampion.querySelectorAll("option");
    
    for (let i = 0; i < options.length; i++) {
        if (roster.includes(options[i].value)) {
            options[i].disabled = true; // déjà dans le roster → on désactive
        } else {
            options[i].disabled = false; // pas encore → on laisse dispo
        }
    }
}

// je push le champion dans le roster si tout est ok
function ajouterChampion(nom) {
    // je check dabord si le roster est pas déjà full à 5
    if (roster.length >= 5) {
        message.style.color = "#c47a9a";
        message.textContent = "Equipe complète !";
        return; // je sors de la fonction direct
    }
    
    // je check si le champ est pas déjà dedans
    if (roster.includes(nom)) {
        message.style.color = "#e8304e";
        message.textContent = "Ce champion est déjà dans le roster";
        return;
    }
    
    // tout est bon, je lajoute au tablo et je save en localStorage
    roster.push(nom);
    localStorage.setItem("roster", JSON.stringify(roster));
    
    // je réaffiche la liste + je resync le select
    afficherRoster();
    syncSelect();
}

// je recrée la liste à chaque fois qu'il y a un changement
function afficherRoster() {
    listeChampions.innerHTML = ""; // je vide la liste avant de la refaire
    compteur.textContent = roster.length; // je màj le compteur
    
    for (let i = 0; i < roster.length; i++) {
        let li = document.createElement("li");
        li.textContent = roster[i]; // je mets le nom du champ
        
        // je crée le btn suppr pour chaque champ
        let btnSuppr = document.createElement("button");
        btnSuppr.textContent = "Retirer";
        
        // au clic je supprime ce champ là du roster
        btnSuppr.addEventListener("click", function () {
            supprimerChampion(roster[i]);
        });
        
        li.appendChild(btnSuppr);
        listeChampions.appendChild(li);
    }
}

// je filtre le roster pour enlever le champ voulu
function supprimerChampion(nom) {
    // je garde ts sauf celui qu'on veut suppr
    roster = roster.filter(function (c) {
        return c !== nom;
    });
    
    // je resave le nouveau tablo dans localStorage
    localStorage.setItem("roster", JSON.stringify(roster));
    
    // je réaffiche + je resync pour que l'option soit dispo à nouveau
    afficherRoster();
    syncSelect();
    message.textContent = ""; // je reset le msg
}

// clic sur le btn ajouter
btnAjouter.addEventListener("click", function () {
    let valeurSelect = selectChampion.value;
    let valeurInput = inputChampion.value.trim(); // trim pour éviter les espaces
    
    // si les 2 sont vides je signal à l'user
    if (valeurSelect === "" && valeurInput === "") {
        message.style.color = "#e8304e";
        message.textContent = "Remplis au moins un des 2 champs";
        return;
    }
    
    message.textContent = ""; // je reset le msg si tout va bien
    
    // si ya qlq chose dans le select je lajoute
    if (valeurSelect !== "") {
        ajouterChampion(valeurSelect);
        selectChampion.value = ""; // je reset le select après
    }
    
    // si ya qlq chose dans l'input je lajoute aussi
    if (valeurInput !== "") {
        ajouterChampion(valeurInput);
        inputChampion.value = ""; // je vide l'input après
    }
    
    // si le roster est full après l'ajout, je le dis
    if (roster.length >= 5) {
        message.style.color = "#c47a9a";
        message.textContent = "Equipe complète, bonne chance !";
    }
});

// clic sur reset, je repart de zéro
btnReset.addEventListener("click", function () {
    roster = []; // je vide le tablo
    localStorage.removeItem("roster"); // je supprime du localStorage
    afficherRoster();
    syncSelect();
    inputChampion.value = ""; // je vide l'input
    selectChampion.value = ""; // je reset le select
    message.style.color = "#8ab8d0";
    message.textContent = "Roster réinitialisé";
});

// init au chargement de la page
remplirSelect();
afficherRoster();
syncSelect();
