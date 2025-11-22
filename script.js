// Données des actualités (simulées)
const actualites = [
    {
        titre: "Nouvelle campagne de nettoyage des quartiers",
        date: "15 Mars 2024",
        resume: "La mairie de Bujumbura lance une campagne de nettoyage dans tous les quartiers. Les citoyens sont invités à participer activement."
    },
    {
        titre: "Amélioration de l'éclairage public",
        date: "10 Mars 2024",
        resume: "Installation de nouveaux lampadaires dans plusieurs quartiers pour améliorer la sécurité nocturne."
    },
    {
        titre: "Réunion publique sur le budget municipal",
        date: "5 Mars 2024",
        resume: "La mairie organise une réunion publique pour présenter le budget municipal 2024 et recueillir les avis des citoyens."
    },
    {
        titre: "Nouveau système de collecte des déchets",
        date: "28 Février 2024",
        resume: "Mise en place d'un nouveau système de collecte des déchets avec des horaires fixes dans chaque quartier."
    },
    {
        titre: "Campagne de vaccination gratuite",
        date: "20 Février 2024",
        resume: "Organisation d'une campagne de vaccination gratuite dans tous les centres de santé de la ville."
    },
    {
        titre: "Réhabilitation des routes principales",
        date: "15 Février 2024",
        resume: "Début des travaux de réhabilitation des routes principales de Bujumbura pour améliorer la circulation."
    }
];

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initMenuToggle();
    initForm();
    loadActualites();
});

// Navigation fluide entre les sections
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Fermer le menu mobile si ouvert
            const navMenu = document.getElementById('navMenu');
            navMenu.classList.remove('active');
            
            const targetId = this.getAttribute('href').substring(1);
            
            // Masquer toutes les sections
            sections.forEach(section => {
                section.classList.remove('active');
            });
            
            // Afficher la section cible
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
                
                // Scroll fluide vers la section
                window.scrollTo({
                    top: 70,
                    behavior: 'smooth'
                });
            }
            
            // Mettre à jour les liens actifs
            navLinks.forEach(navLink => {
                navLink.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
}

// Toggle du menu mobile
function initMenuToggle() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Fermer le menu quand on clique sur un lien
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
}

// Chargement des actualités
function loadActualites() {
    const newsGrid = document.getElementById('newsGrid');
    
    if (!newsGrid) return;
    
    newsGrid.innerHTML = '';
    
    actualites.forEach(actualite => {
        const newsCard = document.createElement('div');
        newsCard.className = 'news-card';
        
        newsCard.innerHTML = `
            <div class="news-card-header">
                <div class="news-card-date">${actualite.date}</div>
                <h3 class="news-card-title">${actualite.titre}</h3>
            </div>
            <div class="news-card-body">
                <p class="news-card-summary">${actualite.resume}</p>
            </div>
        `;
        
        newsGrid.appendChild(newsCard);
    });
}

// Gestion du formulaire de signalement
function initForm() {
    const reportForm = document.getElementById('reportForm');
    const confirmationModal = document.getElementById('confirmationModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const closeModal = document.querySelector('.close-modal');
    
    if (reportForm) {
        reportForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validation du formulaire
            if (validateForm()) {
                // Afficher le modal de confirmation
                if (confirmationModal) {
                    confirmationModal.classList.add('active');
                }
                
                // Réinitialiser le formulaire
                reportForm.reset();
            }
        });
    }
    
    // Fermer le modal
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            confirmationModal.classList.remove('active');
        });
    }
    
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            confirmationModal.classList.remove('active');
        });
    }
    
    // Fermer le modal en cliquant en dehors
    if (confirmationModal) {
        confirmationModal.addEventListener('click', function(e) {
            if (e.target === confirmationModal) {
                confirmationModal.classList.remove('active');
            }
        });
    }
}

// Validation du formulaire
function validateForm() {
    const nom = document.getElementById('nom').value.trim();
    const quartier = document.getElementById('quartier').value;
    const type = document.getElementById('type').value;
    const description = document.getElementById('description').value.trim();
    
    // Vérifier que tous les champs sont remplis
    if (!nom) {
        showError('Veuillez remplir le champ Nom');
        document.getElementById('nom').focus();
        return false;
    }
    
    if (!quartier) {
        showError('Veuillez sélectionner un quartier');
        document.getElementById('quartier').focus();
        return false;
    }
    
    if (!type) {
        showError('Veuillez sélectionner un type d\'incident');
        document.getElementById('type').focus();
        return false;
    }
    
    if (!description) {
        showError('Veuillez remplir la description');
        document.getElementById('description').focus();
        return false;
    }
    
    // Validation de la longueur minimale de la description
    if (description.length < 10) {
        showError('La description doit contenir au moins 10 caractères');
        document.getElementById('description').focus();
        return false;
    }
    
    return true;
}

// Afficher un message d'erreur (simple alerte pour l'instant)
function showError(message) {
    alert(message);
}

// Gestion du scroll pour la navbar (optionnel - effet de transparence)
let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
        return;
    }
    
    if (currentScroll > lastScroll && currentScroll > 100) {
        // Scrolling down
        navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.15)';
    } else {
        // Scrolling up
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

