

// Vérifier les éléments HTML
const graphInscriptions = document.querySelector("#graph-inscriptions");
const graphFilieres = document.querySelector("#graph-filieres");

// Graphique des inscriptions
if (graphInscriptions) {
    new Chart(graphInscriptions, {
        type: "line",

        data: {
            labels: ["Sept.", "Oct.", "Nov.", "Déc."],

            datasets: [{
                label: "Inscriptions",
                data: [32, 45, 28, 19],
                borderColor: "#2563eb",
                backgroundColor: "rgba(37, 99, 235, 0.15)",
                fill: true,
                tension: 0.4
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}

// Graphique des filières
if (graphFilieres) {
    new Chart(graphFilieres, {
        type: "doughnut",

        data: {
            labels: ["Informatique", "Gestion", "Marketing"],

            datasets: [{
                label: "Étudiants",
                data: [50, 35, 39],
                backgroundColor: [
                    "#2563eb",
                    "#16a34a",
                    "#f59e0b"
                ]
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}
