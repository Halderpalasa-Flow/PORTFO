
document.addEventListener('DOMContentLoaded', function() {
    initialiserNomAnime();
    initialiserCarrousel();
    initialiserAnimations();
    initialiserFormulaire();
    initialiserGestionErreursImages();
});


function initialiserNomAnime() {
    const nomHeader = document.getElementById('nom-header');
    if (!nomHeader) return;
    
    const nomComplet = 'Halder Palasa';
    
    
    nomHeader.innerHTML = '';
    
    
    for (let i = 0; i < nomComplet.length; i++) {
        const lettre = document.createElement('span');
        lettre.className = 'lettre';
        if (nomComplet[i] === ' ') {
            lettre.innerHTML = '&nbsp;';
        } else {
            lettre.textContent = nomComplet[i];
        }
        lettre.style.setProperty('--index', i);
        nomHeader.appendChild(lettre);
    }
    
   
    nomHeader.addEventListener('mouseenter', function() {
        const lettres = this.querySelectorAll('.lettre');
        lettres.forEach((lettre, index) => {
            lettre.style.animation = 'none';
            lettre.offsetHeight; 
            lettre.style.animation = `apparitionLettre 0.5s forwards`;
            lettre.style.animationDelay = `${index * 0.05}s`;
        });
    });
}

function initialiserCarrousel() {
    const images = document.querySelectorAll('.image-carrousel');
    if (images.length === 0) return;
    
    let currentIndex = 0;
    let interval;
    let isTransitioning = false;
    
    
    images[0].classList.add('active');
    
    
    function nextImage() {
        if (isTransitioning) return;
        
        isTransitioning = true;
        
        
        images[currentIndex].classList.remove('active');
        
        
        currentIndex = (currentIndex + 1) % images.length;
        
        
        images[currentIndex].classList.add('active');
        
       
        images[currentIndex].style.animation = 'brillance 1s ease';
        setTimeout(() => {
            images[currentIndex].style.animation = '';
        }, 1000);
        
        
        setTimeout(() => {
            isTransitioning = false;
        }, 1000);
    }
    
    
    function prevImage() {
        if (isTransitioning) return;
        
        isTransitioning = true;
        
        
        images[currentIndex].classList.remove('active');
        
        
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        
      
        images[currentIndex].classList.add('active');
        
        images[currentIndex].style.animation = 'brillance 1s ease';
        setTimeout(() => {
            images[currentIndex].style.animation = '';
        }, 1000);
        
        
        setTimeout(() => {
            isTransitioning = false;
        }, 1000);
    }
    
    
    function startCarrousel() {
        if (interval) clearInterval(interval);
        interval = setInterval(nextImage, 3000);
    }
    
    
    function stopCarrousel() {
        if (interval) {
            clearInterval(interval);
            interval = null;
        }
    }
    
    
    const conteneur = document.querySelector('.conteneur-carrousel');
    if (conteneur) {
        conteneur.addEventListener('mouseenter', stopCarrousel);
        conteneur.addEventListener('mouseleave', startCarrousel);
    }
    
    
    let touchStartX = 0;
    let touchEndX = 0;
    
    if (conteneur) {
        conteneur.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            stopCarrousel();
        }, { passive: true });
        
        conteneur.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
            startCarrousel();
        }, { passive: true });
    }
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const swipeDistance = touchEndX - touchStartX;
        
        if (Math.abs(swipeDistance) > swipeThreshold) {
            if (swipeDistance > 0) {
                prevImage(); 
            } else {
                nextImage(); 
            }
        }
    }
    
    
    startCarrousel();
}


function initialiserAnimations() {
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                
                const icones = entry.target.querySelectorAll('i');
                icones.forEach((icone, index) => {
                    icone.style.animation = `float 3s ease ${index * 0.2}s infinite`;
                });
            }
        });
    }, { 
        threshold: 0.1, 
        rootMargin: '0px 0px -50px 0px' 
    });
    
    
    document.querySelectorAll('.carte-competence, .carte-projet, .carte-contact').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        observer.observe(el);
    });
    
   
    const observerTitres = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'pulse 1s ease';
                setTimeout(() => {
                    entry.target.style.animation = '';
                }, 1000);
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.titre-section').forEach(titre => {
        observerTitres.observe(titre);
    });
    
    
    document.querySelectorAll('.tag').forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}


function initialiserFormulaire() {
    const form = document.getElementById('formContact');
    if (!form) return;
    
    
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim() === '') {
                this.style.borderColor = '#ff6b6b';
                this.style.boxShadow = '0 0 10px rgba(255, 107, 107, 0.3)';
            } else {
                this.style.borderColor = '#4ecdc4';
                this.style.boxShadow = '0 0 10px rgba(78, 205, 196, 0.3)';
            }
        });
        
        input.addEventListener('focus', function() {
            this.style.borderColor = '#ff6b6b';
            this.style.boxShadow = '0 0 15px rgba(255, 107, 107, 0.4)';
        });
        
        input.addEventListener('input', function() {
            if (this.value.trim() !== '') {
                this.style.borderColor = '#4ecdc4';
                this.style.boxShadow = '0 0 10px rgba(78, 205, 196, 0.3)';
            }
        });
    });
    
   
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        
        let isValid = true;
        inputs.forEach(input => {
            if (input.value.trim() === '') {
                isValid = false;
                input.style.borderColor = '#ff6b6b';
                input.style.boxShadow = '0 0 10px rgba(255, 107, 107, 0.5)';
                
                
                input.style.animation = 'shake 0.5s ease';
                setTimeout(() => {
                    input.style.animation = '';
                }, 500);
            }
        });
        
        if (!isValid) {
            afficherNotification('Veuillez remplir tous les champs', 'erreur');
            return;
        }
        
        
        const formData = {
            nom: document.getElementById('nom').value,
            email: document.getElementById('email').value,
            sujet: document.getElementById('sujet').value,
            message: document.getElementById('message').value,
            date: new Date().toLocaleString()
        };
        
        
        const bouton = this.querySelector('.bouton-envoyer');
        const texteOriginal = bouton.innerHTML;
        
        bouton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
        bouton.disabled = true;
        bouton.style.opacity = '0.7';
        bouton.style.cursor = 'not-allowed';
        
       
        setTimeout(() => {
            
            bouton.innerHTML = '<i class="fas fa-check"></i> Message envoyé !';
            bouton.style.background = 'linear-gradient(45deg, #4ecdc4, #45b7d1)';
            bouton.style.opacity = '1';
            
            
            console.log('Formulaire soumis:', formData);
            
           
            form.reset();
            
            
            setTimeout(() => {
                bouton.innerHTML = texteOriginal;
                bouton.style.background = '';
                bouton.style.opacity = '1';
                bouton.style.cursor = 'pointer';
                bouton.disabled = false;
                
                
                inputs.forEach(input => {
                    input.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    input.style.boxShadow = 'none';
                });
                
                
                afficherNotification('Message envoyé avec succès !', 'succes');
            }, 2000);
        }, 1500);
    });
}


function afficherNotification(message, type = 'succes') {
    
    const anciennesNotifications = document.querySelectorAll('.notification');
    anciennesNotifications.forEach(notif => notif.remove());
    
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    
    
    let icone = 'fa-check-circle';
    let couleur = '#4ecdc4';
    
    if (type === 'erreur') {
        icone = 'fa-exclamation-circle';
        couleur = '#ff6b6b';
    } else if (type === 'info') {
        icone = 'fa-info-circle';
        couleur = '#3498db';
    }
    
    notification.innerHTML = `
        <i class="fas ${icone}" style="color: ${couleur};"></i>
        <span>${message}</span>
    `;
    
   
    notification.style.borderLeft = `4px solid ${couleur}`;
    
    document.body.appendChild(notification);
    
    
    setTimeout(() => {
        notification.classList.add('notification-visible');
    }, 100);
    
   
    setTimeout(() => {
        notification.classList.remove('notification-visible');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 500);
    }, 4000);
}

function initialiserGestionErreursImages() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        
        if (img.complete && img.naturalHeight === 0) {
            gererErreurImage(img);
        }
        
       
        img.addEventListener('error', function() {
            gererErreurImage(this);
        });
        
        
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
    });
}

function gererErreurImage(img) {
    
    const couleurs = ['4a90e2', '50c878', 'e74c3c', 'f39c12', '9b59b6', '3498db'];
    const index = Math.floor(Math.random() * couleurs.length);
    const texte = img.alt || 'Photo';
    
    img.src = `https://via.placeholder.com/800x500/${couleurs[index]}/ffffff?text=${encodeURIComponent(texte)}`;
    img.style.opacity = '0.8';
    
    console.log(`Image de remplacement chargée pour: ${texte}`);
}


function gererResponsive() {
    const largeurEcran = window.innerWidth;
    const carrousel = document.querySelector('.carrousel');
    
    if (carrousel) {
        if (largeurEcran <= 768) {
            carrousel.style.height = '350px';
        } else if (largeurEcran <= 480) {
            carrousel.style.height = '250px';
        } else {
            carrousel.style.height = '600px';
        }
    }
}


window.addEventListener('load', gererResponsive);
window.addEventListener('resize', debounce(gererResponsive, 250));


function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}


function ajouterAnimationShake() {
    
    const styleExists = Array.from(document.styleSheets).some(sheet => {
        try {
            return Array.from(sheet.cssRules || []).some(rule => 
                rule.name === 'shake' || rule.cssText?.includes('shake')
            );
        } catch (e) {
            return false;
        }
    });
    
    if (!styleExists) {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
                20%, 40%, 60%, 80% { transform: translateX(5px); }
            }
        `;
        document.head.appendChild(style);
    }
}


ajouterAnimationShake();


document.querySelectorAll('a[href="#"]').forEach(lien => {
    lien.addEventListener('click', (e) => {
        e.preventDefault();
        afficherNotification('Lien en cours de configuration', 'info');
    });
});


function mettreAJourAnneeCopyright() {
    const copyright = document.querySelector('.copyright');
    if (copyright) {
        const annee = new Date().getFullYear();
        copyright.innerHTML = copyright.innerHTML.replace(/\d{4}/, annee);
    }
}

mettreAJourAnneeCopyright();


window.envoyerMessage = function(event) {

    return false;
};

