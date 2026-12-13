

function verifier(champ, message) {
    document.querySelector(`#err-${champ.id}`).textContent = message;

    champ.setAttribute(
        "aria-invalid",
        message ? "true" : "false"
    );

    return message === "";
}


// Formulaire de connexion
const connexion = document.querySelector("#connexion");

if (connexion) {
    connexion.addEventListener("submit", function(e) {
        e.preventDefault();

        const email = document.querySelector("#email");
        const password = document.querySelector("#password");

        let valide = true;

        valide = verifier(
            email,
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
                ? ""
                : "Adresse e-mail invalide"
        ) && valide;

        valide = verifier(
            password,
            password.value.trim() !== ""
                ? ""
                : "Le mot de passe est obligatoire"
        ) && valide;

        if (valide) {
            window.location.href = "dashboard.html";
        }
    });
}


// Formulaire d'inscription
const inscription = document.querySelector("#inscription");

if (inscription) {
    inscription.addEventListener("submit", function(e) {
        e.preventDefault();

        const nom = document.querySelector("#nom");
        const email = document.querySelector("#email");
        const password = document.querySelector("#password");
        const confirmation = document.querySelector("#confirmation");

        let valide = true;

        valide = verifier(
            nom,
            nom.value.trim().length >= 2
                ? ""
                : "Le nom doit contenir au moins 2 caractères"
        ) && valide;

        valide = verifier(
            email,
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
                ? ""
                : "Adresse e-mail invalide"
        ) && valide;

        valide = verifier(
            password,
            password.value.length >= 8 &&
            /\d/.test(password.value)
                ? ""
                : "8 caractères minimum, dont un chiffre"
        ) && valide;

        valide = verifier(
            confirmation,
            confirmation.value === password.value &&
            confirmation.value !== ""
                ? ""
                : "Les mots de passe ne correspondent pas"
        ) && valide;

        if (valide) {
            window.location.href = "dashboard.html";
        }
    });
}
