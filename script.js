// ============================================================
// DÉCLARATION DES VARIABLES
// ============================================================
 
// --- Header & burger ---
let burger              = document.querySelector('#burger');
let burgerNav           = document.querySelector('#burgernav');
 
// --- Inputs & labels ---
// Double sélecteur pour gérer RDV.html OU creer-compte.html
let loginInput          = document.querySelector('#login') || document.querySelector('#user-login');
let labelLogin          = document.querySelector('label[for="login"]') || document.querySelector('label[for="user-login"]');
 
let passInput           = document.querySelector('#password') || document.querySelector('#pass');
let labelPass           = document.querySelector('label[for="password"]') || document.querySelector('label[for="pass"]');
 
let emailInput          = document.querySelector('#email');
let labelEmail          = document.querySelector('label[for="email"]');
 
// --- Formulaire RDV ---
let btnLoginSuivant     = document.querySelector('#btn-suivant');
let btnPassValider      = document.querySelector('#btn-valider');
let boiteLogin          = document.querySelector('#login-container');
let boitePass           = document.querySelector('#pass-container');
let loginAffiche        = document.querySelector('.loginentré');
let btnRetour           = document.querySelector('.retoursurlogin');
let btnAfficherPass     = document.querySelector('#affpass');
 
// --- Popup mot de passe oublié ---
let btnOuvrirPop        = document.querySelector('#passoublie');
let btnFermerPop        = document.querySelector('.close');
let popup               = document.querySelector('#pop');
let popupAnimation      = document.querySelector('.popup div');
let mailInputPop        = document.querySelector('#champmailpop');
let btnValiderMailPop   = document.querySelector('#btn-validermailpop');
 
// --- Création de compte ---
let formCreation        = document.querySelector('#creacompte');
let msgErreurLogin      = document.querySelector('.msg-erreur-login');
let msgErreurPass       = document.querySelector('.msg-erreur-pass');
let msgErreurEmail      = document.querySelector('.msg-erreur-email');
let generer             = document.getElementById('generer');
let pass                = document.getElementById('password');
 
// --- Utilitaires & motifs---
let regexEmail          = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let regexVide           = /^\s*$/;
let barreScroll         = document.getElementById('scroll-progress');
let bouton              = document.querySelector('#cookiesaccept button');
let fenetre             = document.querySelector('#cookiesaccept');


// ============================================================
// LABELS FLOTTANTS
// ============================================================

// --- Login ---
if (loginInput && labelLogin) {
    loginInput.addEventListener('focus', function() {
        labelLogin.classList.add('active');
    });
    loginInput.addEventListener('blur', function() {
        if (loginInput.value === "") {
            labelLogin.classList.remove('active');
        }
    });
}

// --- Mot de passe ---
if (passInput && labelPass) {
    passInput.addEventListener('focus', function() {
        labelPass.classList.add('active');
    });
    passInput.addEventListener('blur', function() {
        if (passInput.value === "") {
            labelPass.classList.remove('active');
        }
    });
}

// --- Email ---
if (emailInput && labelEmail) {
    emailInput.addEventListener('focus', function() {
        labelEmail.classList.add('active');
    });
    emailInput.addEventListener('blur', function() {
        if (emailInput.value === "") {
            labelEmail.classList.remove('active');
        }
    });
}


// ============================================================
// MENU BURGER
// ============================================================

if (burger && burgerNav) {
    burger.addEventListener('click', function() {
        burgerNav.classList.toggle('active');
        this.classList.toggle('active');
    });
}


// ============================================================
// FORMULAIRE RDV
// ============================================================
 
// --- Activation bouton Suivant (login 4 caractères minimum) ---
if (loginInput && btnLoginSuivant) {
    loginInput.addEventListener('input', function() {
        if (this.value.length >= 4) {
            btnLoginSuivant.classList.add('active');
            btnLoginSuivant.disabled = false;
        } else {
            btnLoginSuivant.classList.remove('active');
            btnLoginSuivant.disabled = true;
        }
    });
}


// --- Activation bouton Valider (mot de passe 4 caractères minimum) ---
if (passInput && btnPassValider) {
    passInput.addEventListener('input', function() {
        if (this.value.length >= 4) {
            btnPassValider.classList.add('active');
            btnPassValider.disabled = false;
        } else {
            btnPassValider.classList.remove('active');
            btnPassValider.disabled = true;
        }
    });
}


// --- Navigation entre boite login et boite mot de passe ---
if (btnLoginSuivant && boiteLogin && boitePass) {
    btnLoginSuivant.addEventListener('click', function(e) {
        if (this.classList.contains('loginsuivant')) {
            e.preventDefault();
            if (loginAffiche) {
                loginAffiche.innerHTML = '<span id="logininjecté">' + loginInput.value + '</span> <i class="fa-solid fa-check"></i>';
            }
            boiteLogin.classList.add('cacher');
            boitePass.classList.add('afficher');
        }
    });
}

// --- Retour vers la boite login ---
if (btnRetour && boiteLogin && boitePass) {
    btnRetour.addEventListener('click', function() {
        boitePass.classList.remove('afficher');
        boiteLogin.classList.remove('cacher');
    });
}


// --- Afficher / masquer le mot de passe ---
if (btnAfficherPass && passInput) {
    btnAfficherPass.addEventListener('click', function() {
        var icone = this.querySelector('i');
        if (passInput.type === "password") {
            passInput.type = "text";
            if (icone) icone.classList.replace('fa-caret-right', 'fa-caret-up');
        } else {
            passInput.type = "password";
            if (icone) icone.classList.replace('fa-caret-up', 'fa-caret-right');
        }
    });
}


// ============================================================
// POPUP MOT DE PASSE OUBLIÉ
// ============================================================
 
// --- Ouverture de la popup ---
if (btnOuvrirPop && popup) {
    btnOuvrirPop.addEventListener('click', function() {
        popup.classList.add('afficher');
        if (popupAnimation) {
            popupAnimation.classList.remove('animate__fadeOut');
            popupAnimation.classList.add('animate__fadeIn');
        }
    });
}


// --- Fermeture de la popup ---
if (btnFermerPop && popup && popupAnimation) {
    btnFermerPop.addEventListener('click', function() {
        popupAnimation.classList.remove('animate__fadeIn');
        popupAnimation.classList.add('animate__fadeOut');
        
        if (mailInputPop) mailInputPop.value = "";
        if (btnValiderMailPop) {
            btnValiderMailPop.disabled = true;
            btnValiderMailPop.classList.remove('active');
        }

        setTimeout(function() {
            popup.classList.remove('afficher');
        }, 700);
    });
}


// --- Validation de l'email dans la popup ---
if (mailInputPop && btnValiderMailPop) {
    mailInputPop.addEventListener('input', function() {

        let isValid             = regexEmail.test(this.value);

        if (isValid) {
            btnValiderMailPop.classList.add('active');
            btnValiderMailPop.disabled = false;
            this.classList.add('active');
        } else {
            btnValiderMailPop.classList.remove('active');
            btnValiderMailPop.disabled = true;
            this.classList.remove('active');
        }
    });
}


// ============================================================
// CRÉATION DE COMPTE
// ============================================================

if (formCreation) {

    // --- Validation à la soumission du formulaire ---
    formCreation.addEventListener('submit', function(e) {

        // Controle login (4 caractères minimum, pas vide)
        if (loginInput && (regexVide.test(loginInput.value) || loginInput.value.length < 4)) {
            e.preventDefault();
            loginInput.classList.add('erreur');
            labelLogin.classList.add('erreur');
            msgErreurLogin.innerText = "Le login doit contenir au moins 4 caractères.";
        }

        // Controle mot de passe (4 caractères minimum, pas vide)
        if (passInput && (regexVide.test(passInput.value) || passInput.value.length < 4)) {
            e.preventDefault();
            passInput.classList.add('erreur');
            labelPass.classList.add('erreur');
            msgErreurPass.innerText = "Le mot de passe doit contenir au moins 4 caractères.";
        }

        // Controle format email
        if (emailInput && !regexEmail.test(emailInput.value)) {
            e.preventDefault();
            emailInput.classList.add('erreur');
            labelEmail.classList.add('erreur');
            msgErreurEmail.innerText = "Veuillez renseigner une adresse e-mail valide.";
        }

    });

    // --- Effacement des erreurs dès que l'utilisateur retape ---
    if (loginInput) {
        loginInput.addEventListener('input', function() {
            loginInput.classList.remove('erreur');
            labelLogin.classList.remove('erreur');
            msgErreurLogin.innerText = "";
        });
    }

    if (passInput) {
        passInput.addEventListener('input', function() {
            passInput.classList.remove('erreur');
            labelPass.classList.remove('erreur');
            msgErreurPass.innerText = "";
        });
    }

    if (emailInput) {
        emailInput.addEventListener('input', function() {
            emailInput.classList.remove('erreur');
            labelEmail.classList.remove('erreur');
            msgErreurEmail.innerText = "";
        });
    }
}

// --- Générateur de mot de passe aléatoire (16 caractères) ---
if (generer) {
    generer.addEventListener('click', function(e) {
        e.preventDefault();
        genererPass();
    });
}

let genererPass = () => {
    let caractere = `#$%&'()*+,-./:;<=>?@[\\]^_\`{|}~abcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ`;
    const LONGUEUR = 16;
    let passAleatoire = '';
    for (let i = 0; i < LONGUEUR; i += 1) {
        let aleatoire = Math.round(Math.random() * caractere.length);
        passAleatoire += caractere.substring(aleatoire, aleatoire + 1);
    }
    pass.value = passAleatoire;
    pass.focus();
}


// ============================================================
// BARRE DE PROGRESSION DU SCROLL
// ============================================================

if (barreScroll) {
    window.addEventListener('scroll', function() {
        let calcul = scrollY / (document.body.clientHeight - document.documentElement.clientHeight);
        let calcul2 = Math.round(calcul * 100);
        barreScroll.style.height = calcul2 + '%';
    });
}


// ============================================================
// BANDEAU COOKIES
// ============================================================

if (fenetre && bouton) {
    bouton.addEventListener('click', function() {
        fenetre.classList.add('cacher');
        Cookies.set('cookieAccept', '1', { expires: 365 });
    });

    let accepter = Cookies.get('cookieAccept');
    if (accepter == 1) {
        fenetre.classList.add('cacher');
    } else {
        fenetre.classList.remove('cacher');
    }
}