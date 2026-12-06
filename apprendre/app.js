// ===== Application d'apprentissage du turc =====

// --- Données : on aplatit le vocabulaire en une liste avec un identifiant unique ---
const MOTS = [];
for (const [theme, liste] of Object.entries(VOCABULAIRE)) {
    liste.forEach(m => MOTS.push({ ...m, theme, id: theme + "|" + m.tr }));
}

// --- Progression sauvegardée dans le navigateur (localStorage) ---
// niveau : 0 à 5 (système de boîtes de Leitner simplifié)
const CLE = "turc-progression-v1";
let prog = JSON.parse(localStorage.getItem(CLE) || "null") || { xp: 0, serie: 0, niveaux: {} };
const sauver = () => { localStorage.setItem(CLE, JSON.stringify(prog)); majStats(); };
const niveau = m => prog.niveaux[m.id] || 0;

function resultat(mot, bon) {
    const n = niveau(mot);
    prog.niveaux[mot.id] = bon ? Math.min(5, n + 1) : Math.max(0, n - 1);
    if (bon) { prog.xp += 10; prog.serie += 1; } else { prog.serie = 0; }
    sauver();
}

function majStats() {
    document.getElementById("stat-xp").textContent = prog.xp;
    document.getElementById("stat-serie").textContent = prog.serie;
    document.getElementById("stat-maitrise").textContent = MOTS.filter(m => niveau(m) >= 4).length;
    document.getElementById("stat-total").textContent = MOTS.length;
}

// --- Outils ---
const melanger = t => { const a = [...t]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const $ = id => document.getElementById(id);

// Normalisation pour comparer les réponses : minuscules, sans accents, sans ponctuation.
function normaliser(s, souple) {
    s = s.toLocaleLowerCase("tr").trim();
    if (souple) {
        s = s.replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ş/g, "s").replace(/ç/g, "c").replace(/ö/g, "o").replace(/ü/g, "u");
    }
    return s.normalize("NFD").replace(/[̀-ͯ]/g, "")
            .replace(/\(.*?\)/g, "").replace(/[!?.,…'’\-]/g, " ").replace(/\s+/g, " ").trim();
}

// Prononciation via la synthèse vocale du navigateur (voix turque si disponible)
function parler(texte) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texte.replace("…", ""));
    u.lang = "tr-TR";
    u.rate = 0.85;
    const voix = speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith("tr"));
    if (voix) u.voice = voix;
    speechSynthesis.speak(u);
}

// Choisit un mot en favorisant ceux qui sont le moins bien connus
function choisirMot(liste, eviter) {
    const candidats = liste.length > 1 ? liste.filter(m => m !== eviter) : liste;
    const poids = candidats.map(m => 6 - niveau(m));
    let r = Math.random() * poids.reduce((a, b) => a + b, 0);
    for (let i = 0; i < candidats.length; i++) { r -= poids[i]; if (r <= 0) return candidats[i]; }
    return candidats[0];
}

// --- Thèmes ---
let themeActif = "Tous";
const motsDuTheme = () => themeActif === "Tous" ? MOTS : MOTS.filter(m => m.theme === themeActif);

function afficherThemes() {
    const zone = $("themes");
    zone.innerHTML = "";
    ["Tous", ...Object.keys(VOCABULAIRE)].forEach(t => {
        const b = document.createElement("button");
        b.textContent = t;
        if (t === themeActif) b.classList.add("actif");
        b.onclick = () => { themeActif = t; afficherThemes(); relancerMode(); };
        zone.appendChild(b);
    });
}

// --- Onglets / modes ---
let modeActif = "cartes";
document.querySelectorAll(".onglets button").forEach(b => {
    b.onclick = () => {
        document.querySelectorAll(".onglets button").forEach(x => x.classList.remove("actif"));
        b.classList.add("actif");
        modeActif = b.dataset.mode;
        document.querySelectorAll(".mode").forEach(s => s.classList.add("cache"));
        $("mode-" + modeActif).classList.remove("cache");
        $("themes").classList.toggle("cache", modeActif === "alphabet" || modeActif === "videos");
        if (typeof arreterScene === "function") arreterScene();
        relancerMode();
    };
});

function relancerMode() {
    ({ cartes: nouvelleCarte, quiz: nouvelleQuestion, ecrire: nouvelleEcriture,
       liste: afficherListe, alphabet: afficherAlphabet, videos: afficherScenes })[modeActif]();
}

// ===== MODE CARTES =====
let carteMot = null, carteVues = 0;
function nouvelleCarte() {
    carteMot = choisirMot(motsDuTheme(), carteMot);
    // On remet la carte côté turc instantanément (sans animation) pour que
    // le dos ne montre jamais la traduction de la carte précédente.
    const carte = $("carte");
    carte.classList.add("instant");
    carte.classList.remove("retournee");
    $("carte-fr").textContent = carteMot.fr[0];
    void carte.offsetWidth; // force le navigateur à appliquer le changement
    carte.classList.remove("instant");
    $("carte-tr").textContent = carteMot.tr;
    $("carte-pron").textContent = "[" + carteMot.pron + "]";
    $("carte-compteur").textContent = `Cartes vues : ${carteVues} · Thème : ${carteMot.theme}`;
}
const retourner = () => $("carte").classList.toggle("retournee");
$("carte").onclick = retourner;
$("carte-ecouter").onclick = () => parler(carteMot.tr);
$("carte-connu").onclick = () => { resultat(carteMot, true); carteVues++; nouvelleCarte(); };
$("carte-revoir").onclick = () => { resultat(carteMot, false); carteVues++; nouvelleCarte(); };
document.addEventListener("keydown", e => {
    if (modeActif === "cartes" && e.code === "Space" && document.activeElement.tagName !== "INPUT") {
        e.preventDefault(); retourner();
    }
});

// ===== MODE QUIZ (QCM) =====
let quizMot = null;
const sens = nom => document.querySelector(`input[name="${nom}"]:checked`).value;

function nouvelleQuestion() {
    const liste = motsDuTheme();
    quizMot = choisirMot(liste, quizMot);
    const trVersFr = sens("sens-quiz") === "tr-fr";
    $("quiz-consigne").textContent = trVersFr ? "Que signifie…" : "Comment dit-on en turc…";
    $("quiz-question").textContent = trVersFr ? quizMot.tr : quizMot.fr[0];
    $("quiz-ecouter").classList.toggle("cache", !trVersFr);
    $("quiz-retour").textContent = ""; $("quiz-retour").className = "retour-msg";
    $("quiz-suivant").classList.add("cache");

    // 3 mauvaises réponses, prises de préférence dans le même thème
    let pool = MOTS.filter(m => m.theme === quizMot.theme && m !== quizMot);
    if (pool.length < 3) pool = MOTS.filter(m => m !== quizMot);
    const options = melanger([quizMot, ...melanger(pool).slice(0, 3)]);

    const zone = $("quiz-choix");
    zone.innerHTML = "";
    options.forEach(opt => {
        const b = document.createElement("button");
        b.textContent = trVersFr ? opt.fr[0] : opt.tr;
        b.onclick = () => repondreQuiz(b, opt === quizMot);
        b.dataset.bon = opt === quizMot;
        zone.appendChild(b);
    });
    if (trVersFr) parler(quizMot.tr);
}

function repondreQuiz(bouton, bon) {
    document.querySelectorAll("#quiz-choix button").forEach(b => {
        b.disabled = true;
        if (b.dataset.bon === "true") b.classList.add("bon");
    });
    if (!bon) bouton.classList.add("faux");
    resultat(quizMot, bon);
    const r = $("quiz-retour");
    r.className = "retour-msg " + (bon ? "ok" : "ko");
    r.textContent = bon ? "Aferin! (Bravo !) 🎉" : `Raté : ${quizMot.tr} = ${quizMot.fr[0]}`;
    if (!bon) parler(quizMot.tr);
    $("quiz-suivant").classList.remove("cache");
    $("quiz-suivant").focus();
}
$("quiz-suivant").onclick = nouvelleQuestion;
$("quiz-ecouter").onclick = () => parler(quizMot.tr);
document.querySelectorAll('input[name="sens-quiz"]').forEach(r => r.onchange = nouvelleQuestion);

// ===== MODE ECRIRE =====
let ecrireMot = null, ecrireFini = false;

function nouvelleEcriture() {
    ecrireMot = choisirMot(motsDuTheme(), ecrireMot);
    ecrireFini = false;
    const trVersFr = sens("sens-ecrire") === "tr-fr";
    $("ecrire-consigne").textContent = trVersFr ? "Traduisez en français" : "Traduisez en turc";
    $("ecrire-question").textContent = trVersFr ? ecrireMot.tr : ecrireMot.fr[0];
    $("ecrire-ecouter").classList.toggle("cache", !trVersFr);
    $("clavier").classList.toggle("cache", trVersFr);
    $("ecrire-reponse").value = "";
    $("ecrire-reponse").disabled = false;
    $("ecrire-retour").textContent = ""; $("ecrire-retour").className = "retour-msg";
    $("ecrire-suivant").classList.add("cache");
    $("ecrire-reponse").focus();
}

$("ecrire-form").onsubmit = e => {
    e.preventDefault();
    if (ecrireFini) return nouvelleEcriture();
    const saisie = $("ecrire-reponse").value;
    if (!saisie.trim()) return;
    const trVersFr = sens("sens-ecrire") === "tr-fr";
    const attendues = trVersFr ? ecrireMot.fr : [ecrireMot.tr];
    const r = $("ecrire-retour");

    const exact = attendues.some(a => normaliser(a) === normaliser(saisie));
    // En turc, on accepte une réponse sans les lettres spéciales, mais on le signale
    const presque = !exact && !trVersFr && attendues.some(a => normaliser(a, true) === normaliser(saisie, true));

    if (exact) {
        r.className = "retour-msg ok"; r.textContent = "Doğru! (Correct !) 🎉";
    } else if (presque) {
        r.className = "retour-msg ok"; r.textContent = `Presque ! Attention aux lettres spéciales : ${ecrireMot.tr}`;
    } else {
        r.className = "retour-msg ko"; r.textContent = `Réponse attendue : ${trVersFr ? ecrireMot.fr.join(" / ") : ecrireMot.tr}`;
    }
    resultat(ecrireMot, exact || presque);
    parler(ecrireMot.tr);
    ecrireFini = true;
    $("ecrire-reponse").disabled = true;
    $("ecrire-suivant").classList.remove("cache");
    $("ecrire-suivant").focus();
};
$("ecrire-suivant").onclick = nouvelleEcriture;
$("ecrire-ecouter").onclick = () => parler(ecrireMot.tr);
document.querySelectorAll('input[name="sens-ecrire"]').forEach(r => r.onchange = nouvelleEcriture);

// Clavier des lettres turques
["ç", "ğ", "ı", "İ", "ö", "ş", "ü"].forEach(l => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = l;
    b.onclick = () => {
        const champ = $("ecrire-reponse");
        const p = champ.selectionStart ?? champ.value.length;
        champ.value = champ.value.slice(0, p) + l + champ.value.slice(champ.selectionEnd ?? p);
        champ.focus(); champ.setSelectionRange(p + 1, p + 1);
    };
    $("clavier").appendChild(b);
});

// ===== MODE LEXIQUE =====
function afficherListe() {
    const q = normaliser($("recherche").value, true);
    const corps = $("liste-corps");
    corps.innerHTML = "";
    motsDuTheme()
        .filter(m => !q || normaliser(m.tr, true).includes(q) || m.fr.some(f => normaliser(f, true).includes(q)))
        .forEach(m => {
            const tr = document.createElement("tr");
            const n = niveau(m);
            tr.innerHTML = `<td><b></b></td><td class="pron-cell"></td><td></td>
                <td class="niveau" title="Niveau ${n}/5">${"★".repeat(n)}${"☆".repeat(5 - n)}</td>
                <td><button class="icone" title="Écouter">🔊</button></td>`;
            tr.children[0].firstChild.textContent = m.tr;
            tr.children[1].textContent = m.pron;
            tr.children[2].textContent = m.fr.join(", ");
            tr.querySelector("button").onclick = () => parler(m.tr);
            corps.appendChild(tr);
        });
}
$("recherche").oninput = afficherListe;

// ===== MODE ALPHABET =====
function afficherAlphabet() {
    const zone = $("alphabet");
    if (zone.childElementCount) return;
    ALPHABET.forEach(([lettre, son, explication]) => {
        const d = document.createElement("div");
        d.className = "lettre";
        d.innerHTML = `<b></b><div></div><span></span>`;
        d.children[0].textContent = lettre.toLocaleUpperCase("tr") + " " + lettre;
        d.children[1].textContent = "« " + son + " »";
        d.children[2].textContent = explication;
        d.onclick = () => parler(lettre);
        zone.appendChild(d);
    });
}

// ===== Réinitialisation =====
$("reinitialiser").onclick = () => {
    if (confirm("Effacer toute votre progression ?")) {
        prog = { xp: 0, serie: 0, niveaux: {} };
        sauver(); relancerMode();
    }
};

// ===== Démarrage =====
if ("speechSynthesis" in window) speechSynthesis.getVoices(); // précharge les voix
afficherThemes();
majStats();
nouvelleCarte();

// ===== Application installable (PWA) =====
if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js");
}

// Android / Chrome : bouton « Installer l'application »
let invitation = null;
window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    invitation = e;
    $("installer").classList.remove("cache");
});
$("installer").onclick = async () => {
    if (!invitation) return;
    invitation.prompt();
    await invitation.userChoice;
    invitation = null;
    $("installer").classList.add("cache");
};
window.addEventListener("appinstalled", () => $("installer").classList.add("cache"));

// iPhone / iPad : explication pour l'ajout à l'écran d'accueil
const estIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
const estInstallee = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
if (estIOS && !estInstallee && !localStorage.getItem("aide-ios-vue")) {
    $("aide-ios").classList.remove("cache");
}
$("fermer-ios").onclick = () => {
    $("aide-ios").classList.add("cache");
    localStorage.setItem("aide-ios-vue", "1");
};

// Balayer la carte vers la droite = « Je savais », vers la gauche = « À revoir »
let departX = null;
$("carte").addEventListener("touchstart", e => { departX = e.touches[0].clientX; }, { passive: true });
$("carte").addEventListener("touchend", e => {
    if (departX === null) return;
    const dx = e.changedTouches[0].clientX - departX;
    departX = null;
    if (Math.abs(dx) > 70) {
        e.preventDefault(); // évite que le toucher retourne aussi la carte
        (dx > 0 ? $("carte-connu") : $("carte-revoir")).click();
    }
});
