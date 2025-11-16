// Menu mobile
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Fermer le menu mobile en cliquant sur un lien
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
            }
        });
    });
    
    // Simulation de recherche de véhicules
    const searchForm = document.querySelector('.search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const lieu = document.getElementById('lieu').value;
            const dateDepart = document.getElementById('date-depart').value;
            const dateRetour = document.getElementById('date-retour').value;
            
            if (!lieu || !dateDepart || !dateRetour) {
                alert('Veuillez remplir tous les champs du formulaire.');
                return;
            }
            
            // Simuler une recherche
            alert(`Recherche de véhicules à ${lieu} du ${dateDepart} au ${dateRetour}`);
            
            // Redirection vers la page des résultats (simulation)
            // window.location.href = `catalogue.html?lieu=${lieu}&depart=${dateDepart}&retour=${dateRetour}`;
        });
    }
    
    // Gestion des réservations
    const reserveButtons = document.querySelectorAll('.vehicle-info .btn');
    reserveButtons.forEach(button => {
        button.addEventListener('click', function() {
            const vehicleCard = this.closest('.vehicle-card');
            const vehicleName = vehicleCard.querySelector('h3').textContent;
            const vehiclePrice = vehicleCard.querySelector('.price').textContent;
            
            alert(`Vous avez sélectionné la ${vehicleName} à ${vehiclePrice}/jour. Vous serez redirigé vers le formulaire de réservation.`);
            
            // Redirection vers le formulaire de réservation (simulation)
            // window.location.href = `reservation.html?vehicle=${encodeURIComponent(vehicleName)}&price=${vehiclePrice}`;
        });
    });
    
    // Animation au défilement
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.vehicle-card, .service-item, .testimonial-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Initialiser les styles d'animation
    const animatedElements = document.querySelectorAll('.vehicle-card, .service-item, .testimonial-card');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Écouter l'événement de défilement
    window.addEventListener('scroll', animateOnScroll);
    
    // Déclencher une première fois au chargement
    animateOnScroll();
    
    // Gestion des dates dans le formulaire de recherche
    const today = new Date().toISOString().split('T')[0];
    const dateDepartInput = document.getElementById('date-depart');
    const dateRetourInput = document.getElementById('date-retour');
    
    if (dateDepartInput) {
        dateDepartInput.min = today;
        
        dateDepartInput.addEventListener('change', function() {
            if (dateRetourInput) {
                dateRetourInput.min = this.value;
                
                // Si la date de retour est antérieure à la nouvelle date de départ, la réinitialiser
                if (dateRetourInput.value && dateRetourInput.value < this.value) {
                    dateRetourInput.value = '';
                }
            }
        });
    }
    
    if (dateRetourInput) {
        dateRetourInput.min = today;
    }
});