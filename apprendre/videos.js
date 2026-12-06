// ===== MODE VIDÉOS : scènes animées + vidéos YouTube =====

// ---------- Scènes animées ----------
let scene = null, ligne = 0, enLecture = false, jeton = 0, minuteur = null;

function afficherScenes() {
    const zone = $("scenes-liste");
    if (zone.childElementCount) return;
    DIALOGUES.forEach((d, i) => {
        const b = document.createElement("button");
        b.className = "scene-carte";
        b.style.background = `linear-gradient(135deg, ${d.fond[0]}, ${d.fond[1]})`;
        b.innerHTML = `<span class="scene-icone"></span><b></b><i></i><small></small>`;
        b.children[0].textContent = d.decor;
        b.children[1].textContent = d.titre;
        b.children[2].textContent = d.tr;
        b.children[3].textContent = d.lignes.length + " répliques";
        b.onclick = () => ouvrirScene(i);
        zone.appendChild(b);
    });
}

function ouvrirScene(i) {
    scene = DIALOGUES[i];
    ligne = 0;
    $("scenes-zone").classList.add("cache");
    $("lecteur").classList.remove("cache");
    $("lecteur-titre").textContent = `${scene.decor} ${scene.titre} · ${scene.tr}`;
    $("scene").style.background = `linear-gradient(160deg, ${scene.fond[0]}, ${scene.fond[1]})`;
    $("scene-decor").textContent = scene.decor;
    scene.persos.forEach((p, k) => {
        $("perso-" + k).querySelector(".emoji").textContent = p.emoji;
        $("perso-" + k).querySelector(".nom").textContent = p.nom;
    });
    afficherLigne();
    $("lecteur").scrollIntoView({ behavior: "smooth", block: "start" });
}

function afficherLigne() {
    const fin = ligne >= scene.lignes.length;
    $("barre").style.width = (Math.min(ligne, scene.lignes.length) / scene.lignes.length * 100) + "%";
    document.querySelectorAll(".perso").forEach(p => p.classList.remove("parle"));
    if (fin) {
        $("st-tr").textContent = "";
        $("st-fr").textContent = "🎉 Fin de la scène ! Touchez ▶ pour la revoir.";
        return;
    }
    const [qui, tr, fr] = scene.lignes[ligne];
    $("perso-" + qui).classList.add("parle");
    $("st-tr").textContent = tr;
    $("st-fr").textContent = fr;
    $("st-tr").classList.toggle("cache", !$("opt-st-tr").checked);
    $("st-fr").classList.toggle("cache", !$("opt-st-fr").checked);
}

function majBoutonLecture() {
    $("ctl-lecture").textContent = enLecture ? "⏸" : "▶";
    $("ecran-pause").classList.toggle("cache", enLecture);
}

// Lit la réplique courante, puis passe à la suivante automatiquement
function jouerLigne() {
    afficherLigne();
    if (ligne >= scene.lignes.length) { enLecture = false; majBoutonLecture(); return; }
    const monJeton = ++jeton;
    const [qui, tr] = scene.lignes[ligne];
    const vitesse = parseFloat($("opt-vitesse").value);
    const suivante = () => {
        if (monJeton !== jeton || !enLecture) return;
        clearTimeout(minuteur);
        minuteur = setTimeout(() => {
            if (monJeton !== jeton || !enLecture) return;
            ligne++;
            jouerLigne();
        }, 900);
    };
    // Sécurité : si la voix ne se déclenche pas, on avance quand même
    minuteur = setTimeout(suivante, (1500 + tr.length * 90) / vitesse);
    dire(tr, vitesse, scene.persos[qui].voix, suivante);
}

function dire(texte, vitesse, hauteur, fini) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texte);
    u.lang = "tr-TR";
    u.rate = vitesse;
    u.pitch = hauteur || 1;
    const voix = speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith("tr"));
    if (voix) u.voice = voix;
    if (fini) u.onend = fini;
    speechSynthesis.speak(u);
}

function lecture() {
    if (ligne >= scene.lignes.length) ligne = 0;
    enLecture = true; majBoutonLecture(); jouerLigne();
}
function pause() {
    enLecture = false; jeton++; clearTimeout(minuteur);
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    majBoutonLecture();
}
function arreterScene() { if (scene) pause(); }
function allerA(n) {
    const enCours = enLecture;
    pause();
    ligne = Math.max(0, Math.min(scene.lignes.length - 1, n));
    if (enCours) lecture(); else { afficherLigne(); dire(scene.lignes[ligne][1], parseFloat($("opt-vitesse").value), scene.persos[scene.lignes[ligne][0]].voix); }
}

$("ctl-lecture").onclick = () => enLecture ? pause() : lecture();
$("scene").onclick = () => enLecture ? pause() : lecture();
$("ctl-prec").onclick = () => allerA(ligne - 1);
$("ctl-suiv").onclick = () => allerA(ligne + 1);
$("ctl-repeter").onclick = () => allerA(Math.min(ligne, scene.lignes.length - 1));
$("opt-st-fr").onchange = $("opt-st-tr").onchange = () => { if (ligne < scene.lignes.length) afficherLigne(); };
$("lecteur-retour").onclick = () => {
    pause();
    $("lecteur").classList.add("cache");
    $("scenes-zone").classList.remove("cache");
};

// ---------- Vidéos YouTube de l'utilisateur ----------
const CLE_YT = "turc-videos-v1";
let mesVideos = JSON.parse(localStorage.getItem(CLE_YT) || "[]");

// Extrait l'identifiant de 11 caractères d'un lien YouTube (watch, youtu.be, shorts, embed)
function idYouTube(lien) {
    try {
        const u = new URL(lien.trim());
        let id = null;
        if (u.hostname.endsWith("youtu.be")) id = u.pathname.slice(1);
        else if (u.hostname.endsWith("youtube.com")) {
            id = u.searchParams.get("v") || (u.pathname.match(/\/(shorts|embed|live)\/([^/?]+)/) || [])[2];
        }
        return id && /^[\w-]{11}$/.test(id) ? id : null;
    } catch { return null; }
}

function afficherMesVideos() {
    const zone = $("yt-liste");
    zone.innerHTML = "";
    if (!mesVideos.length) {
        zone.innerHTML = `<p class="aide">Aucune vidéo pour l'instant.</p>`;
        return;
    }
    mesVideos.forEach(id => {
        const bloc = document.createElement("div");
        bloc.className = "yt-bloc";
        const cadre = document.createElement("iframe");
        // cc_load_policy=1 : sous-titres affichés · cc_lang_pref=fr : français si disponible
        cadre.src = `https://www.youtube-nocookie.com/embed/${id}?cc_load_policy=1&cc_lang_pref=fr&hl=fr&rel=0&playsinline=1`;
        cadre.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen";
        cadre.allowFullscreen = true;
        cadre.loading = "lazy";
        cadre.title = "Vidéo YouTube";
        const suppr = document.createElement("button");
        suppr.className = "lien";
        suppr.textContent = "Retirer cette vidéo";
        suppr.onclick = () => {
            mesVideos = mesVideos.filter(v => v !== id);
            localStorage.setItem(CLE_YT, JSON.stringify(mesVideos));
            afficherMesVideos();
        };
        bloc.append(cadre, suppr);
        zone.appendChild(bloc);
    });
}

$("yt-form").onsubmit = e => {
    e.preventDefault();
    const id = idYouTube($("yt-url").value);
    if (!id) { $("yt-erreur").textContent = "Ce lien ne ressemble pas à une vidéo YouTube."; return; }
    $("yt-erreur").textContent = "";
    if (!mesVideos.includes(id)) mesVideos.unshift(id);
    localStorage.setItem(CLE_YT, JSON.stringify(mesVideos));
    $("yt-url").value = "";
    afficherMesVideos();
};
afficherMesVideos();
