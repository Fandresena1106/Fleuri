// ==================== toggle icon navbar ====================
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

// ==================== scroll sections active link ====================
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });

    // ==================== sticky navbar ====================
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    // ==================== remove toggle icon and navbar when click navbar link ====================
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

// ==================== close navbar when clicking on a link ====================
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    });
});

// ==================== typed js ====================
const typed = new Typed('.multiple-text', {
    strings: ['Étudiant en Génie Logiciel', 'et Base de Données', 'Passionné par la Technologie'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

// ==================== Animation pour les barres de progression ====================
document.addEventListener('DOMContentLoaded', function() {
    const progressBars = document.querySelectorAll('.bar span');
    
    // Animation des barres de progression lorsqu'elles deviennent visibles
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const span = entry.target;
                const width = getComputedStyle(span).width;
                span.style.width = '0';
                
                setTimeout(() => {
                    span.style.transition = 'width 1.5s ease-in-out';
                    span.style.width = width;
                }, 300);
                
                observer.unobserve(span);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => {
        observer.observe(bar);
    });
});

// ==================== Téléchargement du CV avec vérification ====================
document.addEventListener('DOMContentLoaded', function() {
    const downloadCVBtn = document.getElementById('downloadCVBtn');
    
    if (downloadCVBtn) {
        // Vérifier si le fichier CV existe au chargement
        checkCVExists();
        
        downloadCVBtn.addEventListener('click', function(e) {
            const cvFileName = 'CV.pdf';
            
            // Empêcher le comportement par défaut pour gérer nous-mêmes
            e.preventDefault();
            
            // Ajouter l'animation de téléchargement
            this.classList.add('downloading');
            
            // Vérifier si le fichier existe
            fetch(cvFileName)
                .then(response => {
                    if (response.ok) {
                        // Si le fichier existe, créer un lien pour le télécharger
                        const link = document.createElement('a');
                        link.href = cvFileName;
                        link.download = this.getAttribute('download') || 'CV.pdf';
                        
                        // Ajouter le lien au DOM, cliquer dessus, puis le retirer
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                        
                        // Message de succès
                        setTimeout(() => {
                            alert('✅ Téléchargement du CV démarré !\n\nSi le téléchargement ne commence pas automatiquement, vérifiez vos téléchargements ou votre blocage de popup.');
                        }, 500);
                        
                        // Envoyer un événement pour analytics (optionnel)
                        console.log('CV téléchargé avec succès');
                    } else {
                        // Fichier non trouvé
                        alert('❌ Fichier CV non trouvé !\n\nAssurez-vous que le fichier "CV.pdf" se trouve dans le même dossier que votre portfolio.');
                        console.error('Fichier CV non trouvé:', cvFileName);
                    }
                })
                .catch(error => {
                    console.error('Erreur lors de la vérification du CV:', error);
                    alert('⚠️ Erreur lors du téléchargement.\n\nVeuillez réessayer ou vérifier votre connexion internet.');
                })
                .finally(() => {
                    // Retirer l'animation après 1.5 secondes
                    setTimeout(() => {
                        downloadCVBtn.classList.remove('downloading');
                    }, 1500);
                });
        });
    }
});

// Fonction pour vérifier l'existence du fichier CV
function checkCVExists() {
    const cvFileName = 'CV.pdf';
    
    fetch(cvFileName)
        .then(response => {
            if (!response.ok) {
                console.warn('⚠️ Fichier CV non trouvé :', cvFileName);
                
                // Ajouter un message dans la console
                console.log(`
==========================================
IMPORTANT : Fichier CV manquant
==========================================
Pour résoudre ce problème :

1. Assurez-vous que votre fichier PDF s'appelle : CV.pdf
2. Si votre fichier a un autre nom, renommez-le :
   - Exemple : "CV.pdf" → "CV.pdf"
3. Placez-le dans le même dossier que index.html
4. Structure attendue :
   portfolio/
   ├── index.html
   ├── style.css
   ├── main.js
   ├── CV_Fleuri.pdf      ← VOTRE CV ICI
   └── images/
==========================================
                `);
            } else {
                console.log('✅ Fichier CV trouvé :', cvFileName);
            }
        })
        .catch(error => {
            console.error('Erreur de vérification du CV :', error);
        });
}

// ==================== Form Submission Handler ====================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.textContent = 'Envoi en cours...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            // For demo purposes - show success message
            alert('✅ Message envoyé avec succès !\n\nMerci de m\'avoir contacté. Je vous répondrai dans les plus brefs délais.');
            contactForm.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// ==================== Smooth scrolling for anchor links ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== Initialize animations on scroll ====================
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.skills-box, .portfolio-box, .experience-box, .education-box, .interest-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(element => {
        observer.observe(element);
    });
};

// Call animation function on page load
window.addEventListener('load', animateOnScroll);

// ==================== Vérification des images ====================
window.addEventListener('load', function() {
    const images = [
        'images/profile.jpg',
        'images/project1.jpg', 
        'images/project2.jpg',
        'images/project3.jpg'
    ];
    
    images.forEach(imagePath => {
        const img = new Image();
        img.onerror = function() {
            console.warn(`⚠️ Image non trouvée : ${imagePath}`);
        };
        img.src = imagePath;
    });
});