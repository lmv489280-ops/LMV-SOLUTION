"use strict";
const { useCallback, useEffect, useState } = React;
const heroUrl = window.__LMV_IMG.heroUrl;
const topHeroUrl = window.__LMV_IMG.topHeroUrl;
const topButtonsUrl = window.__LMV_IMG.topButtonsUrl;
const logoUrl = window.__LMV_IMG.logoUrl;
const service1Url = window.__LMV_IMG.service1Url;
const service2Url = window.__LMV_IMG.service2Url;
const service3Url = window.__LMV_IMG.service3Url;
const service4Url = window.__LMV_IMG.service4Url;
const service5Url = window.__LMV_IMG.service5Url;
const service6Url = window.__LMV_IMG.service6Url;
function LeafSprig({ className = "" }) {
    return (React.createElement("svg", { "aria-hidden": "true", focusable: "false", viewBox: "0 0 96 28", fill: "none", className: className },
        React.createElement("path", { d: "M3 25 C 30 23 58 17 93 3", stroke: "#5f8f4d", strokeWidth: "1.4", strokeLinecap: "round" }),
        React.createElement("path", { d: "M26 23 C 22 12 30 6 42 8 C 41 18 34 23 26 23 Z", fill: "#4f7d3d" }),
        React.createElement("path", { d: "M50 18 C 47 8 56 2 67 4 C 66 13 58 18 50 18 Z", fill: "#6da252" }),
        React.createElement("path", { d: "M71 11 C 71 4 78 1 85 3 C 84 9 78 12 71 11 Z", fill: "#8cbf6e" })));
}
function LeafMark({ className = "" }) {
    return (React.createElement("svg", { "aria-hidden": "true", focusable: "false", viewBox: "0 0 24 24", fill: "none", className: className },
        React.createElement("path", { d: "M5 19 C 5 10 10 5 19 5 C 19 14 14 19 5 19 Z", fill: "#6da252" }),
        React.createElement("path", { d: "M6 18 C 9 13 12 10 18 6", stroke: "#3e6b31", strokeWidth: "1.3", strokeLinecap: "round" })));
}

// ---------- Verdure décorative ----------
function Foliage({ className = "", leaves = 9 }) {
    // Branche feuillue partant du coin haut-gauche (se retourne avec les classes scale/rotate)
    const greens = ["#2f5a25", "#3e6b31", "#4f7d3d", "#6da252", "#8cbf6e"];
    const P0 = [0, 0], P1 = [75, 8], P2 = [135, 98];
    const at = (t) => [
        (1 - t) * (1 - t) * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0],
        (1 - t) * (1 - t) * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1],
    ];
    const ang = (t) => Math.atan2(2 * (1 - t) * (P1[1] - P0[1]) + 2 * t * (P2[1] - P1[1]), 2 * (1 - t) * (P1[0] - P0[0]) + 2 * t * (P2[0] - P1[0])) * 180 / Math.PI;
    const leaf = "M0 0 C 5 -9 17 -9 25 0 C 17 9 5 9 0 0 Z";
    const items = [];
    for (let i = 1; i <= leaves; i++) {
        const t = i / (leaves + 1), [x, y] = at(t), a = ang(t), sc = (1.5 - t * 0.6).toFixed(2);
        [-1, 1].forEach((side, k) => {
            const c = greens[(i * 2 + k) % greens.length];
            items.push(React.createElement("g", { key: i + "-" + side, transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a + side * (48 + (i % 3) * 8)).toFixed(1)}) scale(${sc})` },
                React.createElement("path", { d: leaf, fill: c }),
                React.createElement("path", { d: "M1 0 L20 0", stroke: "#1f3d18", strokeWidth: "0.9", strokeLinecap: "round", opacity: "0.45" })));
        });
    }
    const [tx, ty] = at(1);
    items.push(React.createElement("g", { key: "tip", transform: `translate(${tx} ${ty}) rotate(${ang(1).toFixed(1)}) scale(1.1)` },
        React.createElement("path", { d: leaf, fill: "#8cbf6e" })));
    return (React.createElement("svg", { "aria-hidden": "true", focusable: "false", viewBox: "0 0 175 150", fill: "none", className: className, style: { overflow: "visible" } },
        React.createElement("path", { d: `M${P0[0]} ${P0[1]} Q${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}`, stroke: "#3e6b31", strokeWidth: "2.2", strokeLinecap: "round" }),
        items));
}
function LeafDivider({ className = "" }) {
    return (React.createElement("div", { "aria-hidden": "true", className: "flex items-center gap-3 " + className },
        React.createElement("span", { className: "h-px flex-1 bg-gradient-to-r from-transparent to-[#4f7d3d]/70" }),
        React.createElement(LeafMark, { className: "h-4 w-4 -scale-x-100 opacity-80" }),
        React.createElement(LeafMark, { className: "h-6 w-6" }),
        React.createElement(LeafMark, { className: "h-4 w-4 opacity-80" }),
        React.createElement("span", { className: "h-px flex-1 bg-gradient-to-l from-transparent to-[#4f7d3d]/70" })));
}
function VineMarquee({ className = "" }) {
    // Bande de feuillage qui défile en continu (deux copies identiques pour une boucle sans coupure)
    const set = (k) => React.createElement("div", { key: k, className: "flex shrink-0 items-center gap-7 pr-7" },
        React.createElement(LeafSprig, { className: "h-7 w-24" }),
        React.createElement(LeafMark, { className: "h-4 w-4 opacity-80" }),
        React.createElement(LeafMark, { className: "h-6 w-6 -scale-x-100" }),
        React.createElement(LeafSprig, { className: "h-6 w-20 -scale-x-100 opacity-90" }),
        React.createElement(LeafMark, { className: "h-5 w-5 rotate-45 opacity-90" }),
        React.createElement(LeafSprig, { className: "h-8 w-28" }),
        React.createElement(LeafMark, { className: "h-4 w-4 -rotate-12 opacity-80" }),
        React.createElement(LeafMark, { className: "h-6 w-6 rotate-[30deg]" }));
    return (React.createElement("div", { "aria-hidden": "true", className: "lmv-vine-mask pointer-events-none overflow-hidden " + className },
        React.createElement("div", { className: "lmv-vine-track" }, set("a"), set("b"))));
}
const services = [
    { id: "nettoyage-exterieur", name: "NETTOYAGE EXTÉRIEUR", price: "À PARTIR DE 70€", image: service1Url, alt: "Nettoyage extérieur" },
    { id: "evacuation-broyage", name: "ÉVACUATION AVEC BROYAGE", price: "À PARTIR DE 90€ INTERVENTION", image: service2Url, alt: "Évacuation avec broyage" },
    { id: "elagage-abattage", name: "ÉLAGAGE & ABATTAGE", price: "SUR DEVIS", image: service3Url, alt: "Élagage et abattage" },
    { id: "terrassement", name: "TERRASSEMENT", price: "SUR DEVIS", image: service4Url, alt: "Terrassement" },
    { id: "tonte-pelouse", name: "TONTE DE PELOUSE", price: "À PARTIR DE 30€ INTERVENTION", image: service5Url, alt: "Tonte de pelouse" },
    { id: "taille-haies", name: "TAILLE DE HAIES", price: "À PARTIR DE 8,75€ MÈTRE LINÉAIRE", image: service6Url, alt: "Taille de haies" },
];
// Panier enregistré dans le navigateur du visiteur (fonctionne sans serveur, ex. GitHub Pages)
const CART_KEY = "lmv-solutions-cart";
let memoryCart = [];
function readCart() {
    try {
        const raw = window.localStorage.getItem(CART_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    }
    catch {
        return memoryCart;
    }
}
function writeCart(records) {
    memoryCart = records;
    try {
        window.localStorage.setItem(CART_KEY, JSON.stringify(records));
    }
    catch {
        /* stockage indisponible : le panier reste en mémoire */
    }
}
async function callApi(action, args) {
    const records = readCart();
    switch (action) {
        case "records.list":
            return { records };
        case "records.create": {
            const id = `item-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
            writeCart([...records, { id, value: args.value }]);
            return { id };
        }
        case "records.replace":
            writeCart(records.map((r) => (r.id === args.id ? { id: r.id, value: args.value } : r)));
            return { id: args.id };
        case "records.delete":
            writeCart(records.filter((r) => r.id !== args.id));
            return { id: args.id };
        default:
            throw new Error("Action inconnue.");
    }
}
// ---------- Assistant LMV : moteur de conversation local (sans serveur) ----------
const norm = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’'`]/g, " ").replace(/[^a-z0-9,.€@ ]/g, " ").replace(/\s+/g, " ").trim();
const euro = (n) => n.toLocaleString("fr-FR", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + " €";
const BOT_QUICK = ["Vos tarifs", "Demander un devis", "Zone d’intervention", "Contacter LMV"];
const SERVICE_KB = {
    nettoyage: { label: "Nettoyage extérieur", kw: ["nettoy", "mousse", "karcher", "haute pression", "facade", "terrasse", "allee", "dallage", "salissure"], text: "Nettoyage extérieur, à partir de 70 € : allées, cours et terrasses, façades, murs et escaliers, mobilier extérieur, avec élimination de la mousse et des salissures." },
    broyage: { label: "Évacuation avec broyage", kw: ["broy", "evacuation", "dechet", "debris", "branche", "benne", "vegetaux"], text: "Évacuation avec broyage, à partir de 90 € par intervention : broyage sur place, évacuation et valorisation des déchets verts." },
    elagage: { label: "Élagage & abattage", kw: ["elag", "abattage", "abattre", "arbre", "souche", "coupe", "tronc"], text: "Élagage et abattage, sur devis : travaux sécurisés, évacuation des déchets incluse. Le prix dépend de la hauteur, de l’essence et de l’accès." },
    terrassement: { label: "Terrassement", kw: ["terrass", "pelleteuse", "nivel", "tranchee", "remblai", "deblai", "mini pelle"], text: "Terrassement, sur devis : tous types de travaux, selon le terrain et l’accès." },
    tonte: { label: "Tonte de pelouse", kw: ["tonte", "tondre", "pelouse", "gazon pelouse", "debroussaill", "herbe"], text: "Tonte de pelouse, à partir de 30 € par intervention : tonte soignée, débroussaillage et évacuation des déchets incluse." },
    haies: { label: "Taille de haies", kw: ["haie", "thuya", "laurier", "cypres", "taille de haie", "tailler"], text: "Taille de haies, à partir de 8,75 € le mètre linéaire : taille soignée et évacuation des déchets incluse." },
};
const INTENTS = [
    { id: "merci", kw: ["merci", "parfait", "super", "top ", "genial", "nickel"], w: 2 },
    { id: "bye", kw: ["au revoir", "bonne journee", "bonne soiree", "a bientot", "salut a"], w: 3 },
    { id: "hello", kw: ["bonjour", "bonsoir", "salut", "hello", "coucou", "hey"], w: 2 },
    { id: "devis", kw: ["devis", "estimation", "estimer", "chiffrage", "projet", "faire intervenir", "intervention chez moi", "rendez vous", "rdv", "visite"], w: 3 },
    { id: "prix", kw: ["prix", "tarif", "combien", "cout", "coute", "budget", "euro", "€"], w: 3 },
    { id: "zone", kw: ["zone", "region", "ile de france", "paris", "val d oise", "deplace", "intervenez", "secteur", "departement", "habitez", "region parisienne"], w: 2 },
    { id: "contact", kw: ["contact", "telephone", "tel ", "appel", "numero", "joindre", "mail", "email", "whatsapp", "parler", "humain", "conseiller"], w: 3 },
    { id: "horaires", kw: ["horaire", "ouvert", "disponib", "quand", "samedi", "dimanche", "week end"], w: 2 },
    { id: "delai", kw: ["delai", "urgent", "urgence", "rapide", "rapidement", "combien de temps", "sous combien"], w: 3 },
    { id: "assurance", kw: ["assur", "securit", "garantie", "decennale", "responsabilite", "siret", "entreprise", "pro "], w: 3 },
    { id: "durable", kw: ["nature", "ecolog", "durable", "environnement", "bio", "produit"], w: 2 },
    { id: "creation", kw: ["creation", "creer", "amenag", "plantation", "massif", "paysag", "conception", "jardin neuf"], w: 2 },
    { id: "entretien", kw: ["entretien", "abonnement", "regulier", "contrat", "saison"], w: 2 },
    { id: "panier", kw: ["panier", "commande", "commander"], w: 3 },
    { id: "services", kw: ["service", "prestation", "que faites", "proposez", "propose", "faites vous", "quoi faire"], w: 3 },
    { id: "photos", kw: ["photo", "video", "realisation", "chantier", "avant apres", "exemple"], w: 2 },
];
const A = {
    devis: { label: "Ouvrir le devis détaillé", go: "devis" },
    services: { label: "Voir nos services", go: "services" },
    chantiers: { label: "Voir nos chantiers", go: "chantiers" },
    contact: { label: "Page Contact", go: "contact" },
    wa: { label: "Écrire sur WhatsApp", href: () => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}` },
    tel: { label: "Appeler " + "06 68 60 75 86", href: () => "tel:+" + WHATSAPP_NUMBER },
};
function startFlow() {
    return { flow: { step: "presta", data: {} }, text: "Avec plaisir, je prépare votre devis en 5 questions rapides. Quelle prestation souhaitez-vous ? (vous pouvez en citer plusieurs)", quick: ["Taille de haies", "Élagage & abattage", "Tonte de pelouse", "Nettoyage extérieur", "Terrassement", "Évacuation avec broyage", "Annuler"] };
}
function findServices(n) {
    return Object.entries(SERVICE_KB).filter(([, v]) => v.kw.some((k) => n.includes(k))).map(([id]) => id);
}
function estimateHedge(n) {
    const m = n.match(/(\d+(?:[.,]\d+)?)\s*(?:m\b|metres?|ml\b|m lineaires?|mètres?)/);
    if (m && /haie|thuya|laurier|cypres|tailler|taille/.test(n)) {
        const len = parseFloat(m[1].replace(",", "."));
        return `Pour environ ${len} m de haie, comptez à partir de ${euro(len * 8.75)} (8,75 € le mètre linéaire, évacuation incluse). Le prix final dépend de la hauteur et de l’accès : le devis est gratuit.`;
    }
    return null;
}
function respond(input, flow, fails) {
    const n = norm(input);
    const base = { flow, fails: 0 };
    // --- parcours devis guidé ---
    if (flow) {
        if (/^(annuler|stop|laisser|non merci|quitter|tant pis)/.test(n)) return { ...base, flow: null, text: "C’est noté, j’annule la demande. Je reste disponible pour toute autre question.", quick: BOT_QUICK };
        const d = { ...flow.data };
        if (flow.step === "presta") {
            const ids = findServices(n);
            if (!ids.length && !/creation|autre|jardin/.test(n)) return { ...base, text: "Je n’ai pas reconnu la prestation. Choisissez-en une ci-dessous ou décrivez-la (ex. « tailler une haie »).", quick: ["Taille de haies", "Élagage & abattage", "Tonte de pelouse", "Nettoyage extérieur", "Terrassement", "Évacuation avec broyage", "Annuler"] };
            d.prestations = ids.length ? ids.map((i) => SERVICE_KB[i].label) : ["Création de jardin"];
            return { ...base, flow: { step: "ville", data: d }, text: `Très bien : ${d.prestations.join(", ")}. Dans quelle commune se trouve le chantier ?`, quick: ["Annuler"] };
        }
        if (flow.step === "ville") {
            if (n.length < 2) return { ...base, text: "Pouvez-vous m’indiquer la commune du chantier ?" };
            d.ville = input.trim();
            return { ...base, flow: { step: "taille", data: d }, text: "Quelle est la taille approximative du chantier ? (surface en m², mètres de haie, nombre d’arbres…)", quick: ["Je ne sais pas", "Annuler"] };
        }
        if (flow.step === "taille") {
            d.taille = input.trim();
            return { ...base, flow: { step: "nom", data: d }, text: "Merci. Quel est votre nom ?", quick: ["Annuler"] };
        }
        if (flow.step === "nom") {
            if (n.length < 2) return { ...base, text: "Quel est votre nom ?" };
            d.nom = input.trim();
            return { ...base, flow: { step: "tel", data: d }, text: `Enchanté ${d.nom.split(" ")[0]}. Quel est votre numéro de téléphone pour vous rappeler ?`, quick: ["Annuler"] };
        }
        if (flow.step === "tel") {
            if (input.replace(/\D/g, "").length < 9) return { ...base, text: "Ce numéro semble incomplet. Pouvez-vous le saisir à nouveau (ex. 06 12 34 56 78) ?" };
            d.tel = input.trim();
            const msg = ["*Demande de devis – via l’assistant du site*", "", "*Prestations :* " + d.prestations.join(", "), "*Commune :* " + d.ville, "*Chantier :* " + d.taille, "*Nom :* " + d.nom, "*Téléphone :* " + d.tel].join("\n");
            return { ...base, flow: null, text: "Parfait, votre demande est prête ! Appuyez sur le bouton ci-dessous : WhatsApp s’ouvre avec le récapitulatif, il ne reste qu’à l’envoyer. Vous aurez une réponse avec une estimation rapidement.", actions: [{ label: "Envoyer ma demande sur WhatsApp", href: () => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, primary: true }, A.devis], quick: ["Autre question"] };
        }
    }
    // --- estimation chiffrée ---
    const est = estimateHedge(n);
    if (est) return { ...base, text: est, actions: [A.devis], quick: ["Demander un devis", "Vos tarifs"] };
    // --- score d'intention ---
    let best = null, bestScore = 0;
    for (const it of INTENTS) {
        const sc = it.kw.reduce((a, k) => a + (n.includes(k) ? it.w : 0), 0);
        if (sc > bestScore) { best = it; bestScore = sc; }
    }
    const svc = findServices(n);
    if (svc.length && (!best || !["devis", "prix"].includes(best.id) || svc.length)) {
        if (best && best.id === "devis") return { ...startFlow(), fails: 0 };
        const parts = svc.map((i) => SERVICE_KB[i].text);
        return { ...base, text: parts.join("\n\n"), actions: [{ label: "Devis pour " + SERVICE_KB[svc[0]].label.toLowerCase(), quote: SERVICE_KB[svc[0]].label }, A.services], quick: ["Demander un devis", "Vos tarifs", "Zone d’intervention"] };
    }
    switch (best && best.id) {
        case "hello": return { ...base, text: "Bonjour ! Je suis l’assistant de LMV Solutions. Je peux vous renseigner sur nos services, nos tarifs, notre zone d’intervention, ou préparer votre devis. Que souhaitez-vous ?", quick: BOT_QUICK };
        case "merci": return { ...base, text: "Avec plaisir ! Autre chose que je puisse faire pour vous ?", quick: BOT_QUICK };
        case "bye": return { ...base, text: "Merci de votre visite et à bientôt chez LMV Solutions !", quick: ["Demander un devis"] };
        case "devis": return { ...startFlow(), fails: 0 };
        case "prix": return { ...base, text: "Nos tarifs :\n• Nettoyage extérieur : à partir de 70 €\n• Évacuation avec broyage : à partir de 90 € l’intervention\n• Tonte de pelouse : à partir de 30 € l’intervention\n• Taille de haies : à partir de 8,75 € le mètre linéaire\n• Élagage & abattage et terrassement : sur devis\n\nDites-moi par exemple « taille de 20 m de haie » et je vous donne une estimation.", actions: [A.devis], quick: ["Demander un devis", "Taille de 20 m de haie"] };
        case "zone": return { ...base, text: "Nous intervenons dans toute la région parisienne et toute l’Île-de-France.", actions: [A.devis], quick: ["Demander un devis", "Contacter LMV"] };
        case "contact": return { ...base, text: "Vous pouvez nous joindre au 06 68 60 75 86 (appel ou WhatsApp) ou par e-mail : lmv.solution95@gmail.com.", actions: [A.wa, A.tel, A.contact], quick: ["Demander un devis"] };
        case "horaires": return { ...base, text: "Je n’ai pas d’horaires précis à vous communiquer ici. Le plus simple : nous écrire sur WhatsApp ou appeler le 06 68 60 75 86, nous vous répondrons dès que possible.", actions: [A.wa, A.tel] };
        case "delai": return { ...base, text: "Nous répondons rapidement aux demandes de devis. Pour une urgence (arbre dangereux, chute de branches…), appelez-nous directement : le délai dépend du chantier et de notre planning.", actions: [A.tel, A.wa], quick: ["Demander un devis"] };
        case "assurance": return { ...base, text: "Nos interventions sont sécurisées et assurées. Nous sommes une entreprise déclarée : SIRET 131 434 169 00010.", actions: [A.contact], quick: ["Demander un devis", "Vos tarifs"] };
        case "durable": return { ...base, text: "Nous privilégions des solutions respectueuses de la nature, par exemple le broyage et la valorisation des déchets verts.", quick: BOT_QUICK };
        case "creation": return { ...base, text: "Pour la création ou l’aménagement d’un jardin (plantations, massifs, espaces extérieurs), chaque projet est étudié sur mesure : le plus simple est de nous décrire votre terrain pour obtenir un devis gratuit.", actions: [{ label: "Devis création de jardin", quote: "Création de jardin" }], quick: ["Demander un devis", "Voir les chantiers"] };
        case "entretien": return { ...base, text: "Pour l’entretien régulier : tonte de pelouse (à partir de 30 €), taille de haies (à partir de 8,75 € le mètre linéaire), nettoyage extérieur et évacuation des déchets verts. Décrivez-moi votre jardin pour un devis adapté.", actions: [A.services, A.devis], quick: ["Demander un devis"] };
        case "services": return { ...base, text: "Nos services : nettoyage extérieur, évacuation avec broyage, élagage & abattage, terrassement, tonte de pelouse et taille de haies. Sur quoi puis-je vous renseigner ?", actions: [A.services], quick: ["Vos tarifs", "Demander un devis"] };
        case "panier": return { ...base, text: "Vous pouvez ajouter des services à votre panier depuis la page Nos services. Le panier regroupe vos choix pour préparer votre demande.", actions: [A.services], quick: ["Demander un devis"] };
        case "photos": return { ...base, text: "Retrouvez nos interventions en vidéo sur la page Nos chantiers.", actions: [A.chantiers], quick: ["Demander un devis"] };
    }
    const f = fails + 1;
    return { ...base, fails: f, text: f >= 2 ? "Je ne suis pas sûr de bien comprendre. Pour une réponse précise, notre équipe vous répond directement par WhatsApp ou téléphone." : "Je n’ai pas bien compris. Vous pouvez reformuler, ou choisir un sujet ci-dessous.", actions: f >= 2 ? [A.wa, A.tel] : undefined, quick: BOT_QUICK };
}
function loadChat() {
    try { const raw = window.sessionStorage.getItem("lmv-chat"); const v = raw ? JSON.parse(raw) : null; if (v && Array.isArray(v.messages)) return v; } catch { /* stockage indisponible */ }
    return null;
}
const CHAT_WELCOME = { role: "bot", text: "Bonjour ! Je suis l’assistant LMV Solutions. Je réponds à vos questions (services, tarifs, zone d’intervention) et je prépare votre devis en quelques questions.", quick: BOT_QUICK };
// Vidéos de chantier : modifiez ici l’ordre, les titres et les descriptions (id = code après /shorts/ dans l’URL YouTube).
const chantierVideos = [
    { id: "ZwgBj8vx7Wk", city: "Drancy", title: "Démontage d’un arbre", text: "Notre élagueur intervient en hauteur pour couper les branches une à une. Il poursuit le démontage par sections avant la chute de la dernière partie du tronc.", points: ["Élagage en hauteur", "Démontage par sections", "Abattage du tronc"] },
    { id: "IkoXCEOiOmM", city: "La Celle-Saint-Cloud", title: "Plantations en façade", text: "Nous avons garni les jardinières sous les fenêtres et installé des plantes en pot de part et d’autre de l’entrée. Le feuillage encadre la porte sans gêner le passage.", points: ["Jardinières de fenêtre", "Plantes en pot", "Entrée végétalisée"] },
    { id: "6EU5COxU6Fg", city: "Franconville", title: "Allée et taille de haies", text: "Nous avons dégagé l’allée pavée et réparti des copeaux de bois de chaque côté. La vidéo montre aussi comment nous taillons le dessus et les côtés des haies pour obtenir des lignes régulières.", points: ["Allée dégagée", "Paillage en copeaux de bois", "Taille de haies"] },
    { id: "qe_6DGjSSrs", city: "Beauvais", title: "Réouverture d’un passage", text: "Au-delà des marches, la végétation masquait le passage entre les arbres. Nous avons dégagé le sol et les abords pour rouvrir l’accès au fond du jardin.", points: ["Végétation dense", "Abords dégagés", "Passage rouvert"] },
    { id: "VqMR53SPiG0", city: "Auneuil", title: "Débroussaillage d’un terrain", text: "Les herbes hautes recouvraient une partie du jardin et bordaient l’escalier. Après le débroussaillage, on distingue à nouveau les dalles du chemin et les limites du terrain.", points: ["Coupe des herbes hautes", "Pied de l’escalier dégagé", "Chemin accessible"] },
];
function ChantierVideo({ id, index, title }) {
    const [playing, setPlaying] = useState(false);
    return (React.createElement("div", { className: "relative aspect-[9/16] w-[44%] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0b] shadow-[0_10px_30px_rgba(0,0,0,0.45)]" }, playing ? (React.createElement("iframe", { src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&modestbranding=1`, title: `LMV Solutions : ${title}`, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowFullScreen: true, className: "absolute inset-0 h-full w-full border-0" })) : (React.createElement("button", { type: "button", onClick: () => setPlaying(true), "aria-label": `Lire la vidéo : ${title}`, className: "group absolute inset-0 h-full w-full cursor-pointer border-0 bg-black p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c9a86a]" },
        React.createElement("img", { src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, alt: "", loading: "lazy", className: "h-full w-full object-cover opacity-90 transition group-hover:opacity-100" }),
        React.createElement("span", { "aria-hidden": "true", className: "absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" }),
        React.createElement("span", { "aria-hidden": "true", className: "absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#c9a86a] shadow-[0_2px_14px_rgba(0,0,0,0.55)] transition group-active:scale-95" },
            React.createElement("svg", { viewBox: "0 0 24 24", className: "ml-0.5 h-5 w-5", fill: "#000" },
                React.createElement("path", { d: "M8 5.5v13l11-6.5z" })))))));
}
// Numéro WhatsApp au format international, sans + ni espaces (ex. 33612345678)
const WHATSAPP_NUMBER = "33668607586";
const WHATSAPP_MESSAGE = "Bonjour LMV Solutions, je souhaite un devis pour mon jardin.";
function WhatsAppGrass() {
    // Gazon synthétique « Eco Park 45 mm » : fibres vertes bicolores + feutre beige frisé.
    // Générateur pseudo-aléatoire déterministe (rendu identique à chaque affichage).
    let seed = 45;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const greens = ["#2f6b1c", "#3d8a26", "#4c9c2f", "#5fb23a", "#76c24a", "#8fd25e"];
    const thatch = ["#b7a24a", "#c9b865", "#a38f3c"];
    const R = 25, C = 32;
    // Franges de fibres qui dépassent du bord du cercle
    const fringe = Array.from({ length: 120 }, (_, i) => {
        const ang = (i / 120) * Math.PI * 2 + rnd() * 0.08;
        const r0 = R - 2, len = 3 + rnd() * 2.8, bend = (rnd() - 0.5) * 0.35;
        const x0 = C + Math.cos(ang) * r0, y0 = C + Math.sin(ang) * r0;
        const x1 = C + Math.cos(ang + bend) * (r0 + len), y1 = C + Math.sin(ang + bend) * (r0 + len);
        const mx = (x0 + x1) / 2 + (rnd() - 0.5) * 1.6, my = (y0 + y1) / 2 + (rnd() - 0.5) * 1.6;
        return { d: `M${x0.toFixed(1)} ${y0.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`, c: greens[Math.floor(rnd() * greens.length)] };
    });
    // Feutre beige : petites boucles frisées entre les brins
    const curls = Array.from({ length: 26 }, () => {
        const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * (R - 3);
        const x = C + Math.cos(a) * r, y = C + Math.sin(a) * r, k = 1.2 + rnd() * 1.4;
        return { d: `M${x.toFixed(1)} ${y.toFixed(1)} q${k} ${-k} ${2 * k} 0 t${-k} ${k}`, c: thatch[Math.floor(rnd() * thatch.length)] };
    });
    // Brins denses sur toute la surface (traits fins, tous inclinés)
    const fibres = Array.from({ length: 420 }, () => {
        const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * (R - 0.5);
        const x = C + Math.cos(a) * r, y = C + Math.sin(a) * r;
        const h = 2.6 + rnd() * 3.2, lean = (rnd() - 0.5) * 3.2;
        return { d: `M${x.toFixed(1)} ${y.toFixed(1)} q${(lean * 0.3).toFixed(1)} ${(-h * 0.5).toFixed(1)} ${lean.toFixed(1)} ${(-h).toFixed(1)}`, c: greens[Math.floor(rnd() * greens.length)], w: (0.5 + rnd() * 0.5).toFixed(2) };
    });
    return (React.createElement("a", { href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`, target: "_blank", rel: "noopener noreferrer", "aria-label": "Nous écrire sur WhatsApp", className: "fixed z-40 block h-[72px] w-[72px] transition duration-150 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a86a] active:scale-95", style: { left: "calc(12.5% - 36px)", bottom: "calc(76px + 18px + env(safe-area-inset-bottom, 0px))" } },
        React.createElement("svg", { viewBox: "0 0 64 64", className: "h-full w-full overflow-visible drop-shadow-[0_6px_14px_rgba(0,0,0,0.65)]", "aria-hidden": "true" },
            React.createElement("defs", null,
                React.createElement("radialGradient", { id: "lmv-turf", cx: "40%", cy: "32%", r: "75%" },
                    React.createElement("stop", { offset: "0%", stopColor: "#5aa636" }),
                    React.createElement("stop", { offset: "60%", stopColor: "#2f6f1d" }),
                    React.createElement("stop", { offset: "100%", stopColor: "#16410c" })),
                React.createElement("clipPath", { id: "lmv-turf-clip" },
                    React.createElement("circle", { cx: C, cy: C, r: R }))),
            // Franges de fibres autour du disque
            React.createElement("g", { fill: "none", strokeWidth: "0.75", strokeLinecap: "round" },
                fringe.map((f, i) => React.createElement("path", { key: "f" + i, d: f.d, stroke: f.c }))),
            // Fond du gazon
            React.createElement("circle", { cx: C, cy: C, r: R, fill: "url(#lmv-turf)" }),
            // Fibres, feutre frisé
            React.createElement("g", { clipPath: "url(#lmv-turf-clip)", fill: "none", strokeLinecap: "round" },
                curls.map((c, i) => React.createElement("path", { key: "c" + i, d: c.d, stroke: c.c, strokeWidth: "0.6", opacity: "0.6" })),
                fibres.map((f, i) => React.createElement("path", { key: "b" + i, d: f.d, stroke: f.c, strokeWidth: f.w }))),
            // Relief : lumière en haut à gauche, ombre en bas à droite
            React.createElement("circle", { cx: C, cy: C, r: R, fill: "none", stroke: "rgba(0,0,0,0.3)", strokeWidth: "1.2" }),
            React.createElement("circle", { cx: C, cy: C, r: R - 7, fill: "rgba(10,40,5,0.35)" }),
            // Icône WhatsApp blanche
            React.createElement("g", { transform: "translate(32 32)" },
                React.createElement("path", { d: "M0 -11.5 A11.5 11.5 0 1 1 -6.3 9.5 L-11.5 11.5 L-9.6 6.5 A11.5 11.5 0 0 1 0 -11.5 Z", fill: "none", stroke: "#fff", strokeWidth: "2.4", strokeLinejoin: "round", strokeLinecap: "round" }),
                React.createElement("path", { d: "M-5 -5.5 C-4.3 -6.2 -3.2 -6 -2.8 -5.2 L-1.9 -3.2 C-1.7 -2.6 -1.9 -2.1 -2.4 -1.7 C-2.8 -1.4 -2.8 -0.9 -2.5 -0.4 C-1.5 1.2 -0.3 2.5 1.3 3.5 C1.7 3.8 2.2 3.7 2.5 3.3 C2.9 2.8 3.4 2.5 4 2.8 L6 3.7 C6.8 4 7 5 6.3 5.7 C5.2 6.9 3.5 7.2 1.9 6.5 C-1.7 4.9 -4.7 1.8 -6.4 -1.8 C-7.1 -3.3 -6.7 -4.5 -5 -5.5 Z", fill: "#fff" })))));
}

// ---------- Pages (navigation par #ancre : fonctionne sans serveur, bouton « retour » inclus) ----------
const ROUTES = { "": "Accueil", services: "Nos services", chantiers: "Nos chantiers", devis: "Demande de devis", contact: "Contact" };
function readRoute() {
    const r = (window.location.hash || "").replace(/^#\/?/, "").split("?")[0];
    return Object.prototype.hasOwnProperty.call(ROUTES, r) ? r : "";
}
// Renseignez ici vos coordonnées : une ligne vide n'est pas affichée sur la page Contact.
const CONTACT_INFO = {
    phone: "+" + WHATSAPP_NUMBER,
    email: "lmv.solution95@gmail.com",
    zone: "Toute la région parisienne et toute l’Île-de-France",
    horaires: "",
    siret: "131 434 169 00010",
};
function formatPhone(p) {
    const d = p.replace(/\D/g, "");
    return d.startsWith("33") && d.length === 11 ? "0" + d.slice(2).replace(/(\d)(?=(\d{2})+$)/g, "$1 ") : p;
}
const SERVICE_PHOTOS = {"nettoyage-exterieur": "assets/img/photo-nettoyage-exterieur.jpg", "tonte-pelouse": "assets/img/photo-tonte-pelouse.jpg", "evacuation-broyage": "assets/img/photo-evacuation-broyage.jpg", "terrassement": "assets/img/photo-terrassement.jpg", "elagage-abattage": "assets/img/photo-elagage-abattage.jpg", "taille-haies": "assets/img/photo-taille-haies.jpg"};
const SERVICE_PHOTO_ALT = { "nettoyage-exterieur": "Nettoyage haute pression d’une allée et d’une terrasse en pierre", "evacuation-broyage": "Broyeur de végétaux et sac de copeaux", "elagage-abattage": "Élagueur sécurisé sur une échelle dans un arbre", "terrassement": "Préparation et nivellement d’un terrain avec mini-pelle", "tonte-pelouse": "Pelouse tondue en bandes dans un jardin à la française", "taille-haies": "Taille d’une haie de buis au sécateur" };
const servicePhoto = (id, cls) => React.createElement("img", { src: SERVICE_PHOTOS[id], alt: SERVICE_PHOTO_ALT[id], loading: "lazy", decoding: "async", draggable: false, className: cls });
// ---------- Logos or de la barre du bas (style des boutons du haut) ----------
const GOLD_BADGES = {"contact": "<defs>\n<linearGradient id=\"gb-contact-rim\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f3e2b0\"/><stop offset=\"0.5\" stop-color=\"#b8955a\"/><stop offset=\"1\" stop-color=\"#7d6230\"/></linearGradient>\n<linearGradient id=\"gb-contact-face\" x1=\"0.15\" y1=\"0\" x2=\"0.85\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e3cb90\"/><stop offset=\"0.5\" stop-color=\"#cfae6e\"/><stop offset=\"1\" stop-color=\"#b3905a\"/></linearGradient>\n<radialGradient id=\"gb-contact-sheen\" cx=\"0.32\" cy=\"0.22\" r=\"0.75\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0.38\"/><stop offset=\"0.55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<pattern id=\"gb-contact-brush\" width=\"100\" height=\"2.600\" patternUnits=\"userSpaceOnUse\"><rect width=\"100\" height=\"0.900\" fill=\"#fff\" opacity=\"0.07\"/><rect y=\"1.300\" width=\"100\" height=\"0.700\" fill=\"#000\" opacity=\"0.045\"/></pattern>\n</defs>\n<circle cx=\"50\" cy=\"50\" r=\"48.500\" fill=\"url(#gb-contact-rim)\"/>\n<circle cx=\"50\" cy=\"50\" r=\"45.500\" fill=\"url(#gb-contact-face)\"/>\n<circle cx=\"50\" cy=\"50\" r=\"45.500\" fill=\"url(#gb-contact-brush)\"/>\n<circle cx=\"50\" cy=\"50\" r=\"45.500\" fill=\"url(#gb-contact-sheen)\"/>\n<circle cx=\"50\" cy=\"50\" r=\"45.500\" fill=\"none\" stroke=\"#fff3cf\" stroke-opacity=\"0.35\" stroke-width=\"0.8\"/>\n<g><path d=\"M33 27 C28 27 25 30 25.5 35 C27.5 56 44 72.5 65 74.5 C70 75 73 72 73 67 L73 63.5 C73 61.5 71.8 60 70 59.4 L62.5 57 C60.8 56.5 59 57 57.8 58.3 L54.3 62 C47 58.6 41.4 53 38 45.7 L41.7 42.2 C43 41 43.500 39.200 43 37.500 L40.600 30 C40 28.200 38.500 27 36.500 27 Z\" fill=\"none\" stroke=\"#2b1a0b\" stroke-width=\"5.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g>", "panier": "<defs>\n<linearGradient id=\"gb-panier-rim\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f3e2b0\"/><stop offset=\"0.5\" stop-color=\"#b8955a\"/><stop offset=\"1\" stop-color=\"#7d6230\"/></linearGradient>\n<linearGradient id=\"gb-panier-face\" x1=\"0.15\" y1=\"0\" x2=\"0.85\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e3cb90\"/><stop offset=\"0.5\" stop-color=\"#cfae6e\"/><stop offset=\"1\" stop-color=\"#b3905a\"/></linearGradient>\n<radialGradient id=\"gb-panier-sheen\" cx=\"0.32\" cy=\"0.22\" r=\"0.75\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0.38\"/><stop offset=\"0.55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<pattern id=\"gb-panier-brush\" width=\"100\" height=\"2.600\" patternUnits=\"userSpaceOnUse\"><rect width=\"100\" height=\"0.900\" fill=\"#fff\" opacity=\"0.07\"/><rect y=\"1.300\" width=\"100\" height=\"0.700\" fill=\"#000\" opacity=\"0.045\"/></pattern>\n</defs>\n<circle cx=\"50\" cy=\"50\" r=\"48.500\" fill=\"url(#gb-panier-rim)\"/>\n<circle cx=\"50\" cy=\"50\" r=\"45.500\" fill=\"url(#gb-panier-face)\"/>\n<circle cx=\"50\" cy=\"50\" r=\"45.500\" fill=\"url(#gb-panier-brush)\"/>\n<circle cx=\"50\" cy=\"50\" r=\"45.500\" fill=\"url(#gb-panier-sheen)\"/>\n<circle cx=\"50\" cy=\"50\" r=\"45.500\" fill=\"none\" stroke=\"#fff3cf\" stroke-opacity=\"0.35\" stroke-width=\"0.8\"/>\n<g><path d=\"M22 31 H34 L41 62 H67 L73 40 H36.500\" fill=\"none\" stroke=\"#2b1a0b\" stroke-width=\"5.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"45\" cy=\"72.500\" r=\"4.400\" fill=\"#2b1a0b\"/><circle cx=\"64\" cy=\"72.500\" r=\"4.400\" fill=\"#2b1a0b\"/></g>", "chatbot": "<defs>\n<linearGradient id=\"gb-chatbot-rim\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f3e2b0\"/><stop offset=\"0.5\" stop-color=\"#b8955a\"/><stop offset=\"1\" stop-color=\"#7d6230\"/></linearGradient>\n<linearGradient id=\"gb-chatbot-face\" x1=\"0.15\" y1=\"0\" x2=\"0.85\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e3cb90\"/><stop offset=\"0.5\" stop-color=\"#cfae6e\"/><stop offset=\"1\" stop-color=\"#b3905a\"/></linearGradient>\n<radialGradient id=\"gb-chatbot-sheen\" cx=\"0.32\" cy=\"0.22\" r=\"0.75\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0.38\"/><stop offset=\"0.55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<pattern id=\"gb-chatbot-brush\" width=\"100\" height=\"2.600\" patternUnits=\"userSpaceOnUse\"><rect width=\"100\" height=\"0.900\" fill=\"#fff\" opacity=\"0.07\"/><rect y=\"1.300\" width=\"100\" height=\"0.700\" fill=\"#000\" opacity=\"0.045\"/></pattern>\n</defs>\n<circle cx=\"50\" cy=\"50\" r=\"48.500\" fill=\"url(#gb-chatbot-rim)\"/>\n<circle cx=\"50\" cy=\"50\" r=\"45.500\" fill=\"url(#gb-chatbot-face)\"/>\n<circle cx=\"50\" cy=\"50\" r=\"45.500\" fill=\"url(#gb-chatbot-brush)\"/>\n<circle cx=\"50\" cy=\"50\" r=\"45.500\" fill=\"url(#gb-chatbot-sheen)\"/>\n<circle cx=\"50\" cy=\"50\" r=\"45.500\" fill=\"none\" stroke=\"#fff3cf\" stroke-opacity=\"0.35\" stroke-width=\"0.8\"/>\n<g><path d=\"M30 36 H70 A8 8 0 0 1 78 44 V62 A8 8 0 0 1 70 70 H54 L42 81 V70 H30 A8 8 0 0 1 22 62 V44 A8 8 0 0 1 30 36 Z\" fill=\"none\" stroke=\"#2b1a0b\" stroke-width=\"5.4\" stroke-linejoin=\"round\"/><path d=\"M50 36 V27\" stroke=\"#2b1a0b\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"23.500\" r=\"4\" fill=\"#2b1a0b\"/><circle cx=\"39.500\" cy=\"52\" r=\"4.200\" fill=\"#2b1a0b\"/><circle cx=\"60.500\" cy=\"52\" r=\"4.200\" fill=\"#2b1a0b\"/><path d=\"M41.500 61 Q50 67 58.500 61\" fill=\"none\" stroke=\"#2b1a0b\" stroke-width=\"4.400\" stroke-linecap=\"round\"/></g>"};
function GoldBadge({ kind, className = "" }) {
    return React.createElement("svg", { "aria-hidden": "true", focusable: "false", viewBox: "0 0 100 100", className: className, style: { filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.55))" }, dangerouslySetInnerHTML: { __html: GOLD_BADGES[kind] } });
}
const NAV_LABEL = "text-[9px] font-bold tracking-[0.16em] text-white";
const SERVICE_DETAILS = {
    "nettoyage-exterieur": { label: "Nettoyage extérieur", points: ["Allées, cours et terrasses", "Façades, murs et escaliers", "Mobilier extérieur", "Élimination de la mousse et des salissures"] },
    "evacuation-broyage": { label: "Évacuation avec broyage", points: ["Broyage sur place", "Évacuation des déchets verts", "Valorisation des végétaux"] },
    "elagage-abattage": { label: "Élagage & abattage", points: ["Travaux sécurisés", "Évacuation des déchets incluse", "Devis personnalisé selon l’arbre et l’accès"] },
    "terrassement": { label: "Terrassement", points: ["Tous types de travaux de terrassement", "Devis personnalisé selon le terrain"] },
    "tonte-pelouse": { label: "Tonte de pelouse", points: ["Tonte soignée", "Débroussaillage", "Évacuation des déchets incluse"] },
    "taille-haies": { label: "Taille de haies", points: ["Taille soignée", "Évacuation des déchets incluse", "Tarif au mètre linéaire"] },
};
function PageHeading({ title, text }) {
    return React.createElement("div", { className: "flex flex-col gap-1" },
        React.createElement("h2", { className: "text-[clamp(22px,3vh,28px)] font-semibold leading-none tracking-[-0.01em] text-[#c9a86a]" }, title),
        text && React.createElement("p", { className: "text-sm leading-snug text-white/80" }, text));
}
function ServicesPage({ qtyFor, addToCart, addingId, addError, onQuote }) {
    return (React.createElement("section", { id: "services-list", "aria-label": "Nos services", className: "mx-auto flex w-full max-w-[560px] flex-col gap-4 bg-transparent px-5 pb-2 sm:px-6" },
        addError && React.createElement("p", { role: "alert", className: "rounded-xl border border-red-400/40 bg-red-950/50 px-4 py-3 text-sm text-red-100" }, addError),
        services.map((service) => {
            const d = SERVICE_DETAILS[service.id];
            const qty = qtyFor(service.id);
            return React.createElement("article", { key: service.id, className: "overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0b] shadow-[0_10px_30px_rgba(0,0,0,0.45)]" },
                React.createElement("img", { src: service.image, alt: service.alt, className: "block h-auto w-full object-contain" }),
                React.createElement("div", { className: "flex flex-col gap-3 p-4" },
                    React.createElement("div", null,
                        React.createElement("h3", { className: "text-base font-bold tracking-[0.01em] text-[#f5e3ae]" }, service.name),
                        React.createElement("p", { className: "mt-1 text-sm font-semibold tracking-[0.04em] text-white" }, service.price)),
                    React.createElement("ul", { className: "flex flex-col gap-1.5 text-sm text-white/80" }, d.points.map((p) => React.createElement("li", { key: p, className: "flex gap-2" }, React.createElement(LeafMark, { className: "mt-0.5 h-4 w-4 shrink-0" }), p))),
                    React.createElement("div", { className: "flex flex-col gap-2 min-[400px]:flex-row" },
                        React.createElement("button", { type: "button", onClick: () => onQuote(d.label), className: "flex-1 rounded-full bg-[#c9a86a] py-2.5 text-sm font-semibold text-black transition hover:opacity-90 active:scale-[0.98]" }, "Demander un devis"),
                        React.createElement("button", { type: "button", onClick: () => addToCart(service), disabled: addingId === service.id, className: "flex-1 rounded-full border border-[#c9a86a] py-2.5 text-sm text-white transition hover:bg-[#c9a86a]/15 active:scale-[0.98] disabled:opacity-60" }, qty > 0 ? `Ajouter au panier (${qty})` : "Ajouter au panier"))),
                servicePhoto(service.id, "block aspect-[16/10] w-full object-cover"));
        })));
}
function ChantiersPage() {
    return (React.createElement("section", { id: "chantiers", "aria-labelledby": "chantiers-title", className: "mx-auto flex w-full max-w-[560px] flex-col gap-3 bg-transparent px-5 pb-4 sm:px-6" },
        React.createElement("div", { className: "flex flex-col gap-1" },
            React.createElement("h2", { id: "chantiers-title", className: "text-[clamp(22px,3vh,28px)] font-semibold leading-none tracking-[-0.01em] text-[#c9a86a]" }, "Nos chantiers"),
            React.createElement("p", { className: "text-sm leading-snug text-white/80" }, "Nos interventions en vidéo, avec le détail du service réalisé.")),
        chantierVideos.map((v, index) => React.createElement("article", { key: v.id, className: "flex items-stretch gap-3" },
            React.createElement(ChantierVideo, { id: v.id, index: index, title: v.title }),
            React.createElement("div", { className: "flex min-w-0 flex-1 flex-col justify-center gap-2" },
                React.createElement("h3", { className: "text-base font-semibold leading-tight text-[#c9a86a]" }, v.title),
                React.createElement("div", { className: "flex items-center gap-1 text-[13px] font-medium leading-tight text-white/90" }, React.createElement("svg", { width: 14, height: 14, viewBox: "0 0 24 24", fill: "none", stroke: "#c9a86a", strokeWidth: 2, "aria-hidden": true, className: "shrink-0" }, React.createElement("path", { d: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" }), React.createElement("circle", { cx: 12, cy: 10, r: 3 })), v.city),
                React.createElement("p", { className: "text-[13px] leading-snug text-white/80" }, v.text),
                React.createElement("ul", { className: "flex flex-col gap-1 text-[12px] leading-snug text-white/70" }, v.points.map((p) => React.createElement("li", { key: p, className: "flex gap-1.5" },
                    React.createElement("span", { "aria-hidden": "true", className: "text-[#c9a86a]" }, "•"), p)))))),
        React.createElement("button", { type: "button", onClick: () => { window.location.hash = "/devis"; }, className: "mt-2 w-full rounded-full bg-[#c9a86a] py-3 text-base font-semibold text-black transition hover:opacity-90 active:scale-[0.98]" }, "Un projet similaire ? Demander un devis")));
}
function ContactPage({ onQuote, onChat }) {
    const [name, setName] = useState("");
    const [msg, setMsg] = useState("");
    const [err, setErr] = useState("");
    const wa = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    const send = (e) => {
        e.preventDefault();
        if (!msg.trim()) { setErr("Écrivez votre message."); return; }
        setErr("");
        window.open(wa((name.trim() ? "Bonjour, je suis " + name.trim() + ".\n" : "Bonjour LMV Solutions,\n") + msg.trim()), "_blank", "noopener,noreferrer");
    };
    const rows = [
        CONTACT_INFO.phone && ["Téléphone", formatPhone(CONTACT_INFO.phone), "tel:" + CONTACT_INFO.phone.replace(/[^\d+]/g, "")],
        CONTACT_INFO.email && ["E-mail", CONTACT_INFO.email, "mailto:" + CONTACT_INFO.email],
        CONTACT_INFO.zone && ["Zone d’intervention", CONTACT_INFO.zone],
        CONTACT_INFO.horaires && ["Horaires", CONTACT_INFO.horaires],
        CONTACT_INFO.siret && ["SIRET", CONTACT_INFO.siret],
    ].filter(Boolean);
    const btn = "flex-1 rounded-full py-2.5 text-center text-sm transition active:scale-[0.98]";
    return (React.createElement("section", { id: "contact", "aria-labelledby": "contact-title", className: "mx-auto flex w-full max-w-[560px] flex-col gap-4 bg-transparent px-5 pb-2 sm:px-6" },
        React.createElement("div", { className: "flex flex-col gap-1" },
            React.createElement("h2", { id: "contact-title", className: "text-[clamp(22px,3vh,28px)] font-semibold leading-none tracking-[-0.01em] text-[#c9a86a]" }, "Contact"),
            React.createElement("p", { className: "text-sm leading-snug text-white/80" }, "LMV Solutions • Création • Entretien • Élagage")),
        React.createElement("div", { className: "flex flex-col gap-2 min-[400px]:flex-row" },
            React.createElement("a", { href: wa(WHATSAPP_MESSAGE), target: "_blank", rel: "noopener noreferrer", className: btn + " bg-[#c9a86a] font-semibold text-black hover:opacity-90" }, "WhatsApp"),
            CONTACT_INFO.phone && React.createElement("a", { href: "tel:" + CONTACT_INFO.phone.replace(/[^\d+]/g, ""), className: btn + " border border-[#c9a86a] text-white hover:bg-[#c9a86a]/15" }, "Appeler")),
        rows.length > 0 && React.createElement("dl", { className: "divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0b0b0b] px-4" },
            rows.map(([k, v, href]) => React.createElement("div", { key: k, className: "py-3" },
                React.createElement("dt", { className: "text-xs font-semibold uppercase tracking-[0.12em] text-[#c9a86a]" }, k),
                React.createElement("dd", { className: "mt-0.5 text-base text-white [overflow-wrap:anywhere]" }, href ? React.createElement("a", { href: href, className: "underline-offset-2 hover:underline" }, v) : v)))),
        React.createElement("form", { onSubmit: send, noValidate: true, className: "flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0b0b0b] p-4" },
            React.createElement("h3", { className: "text-base font-bold text-[#f5e3ae]" }, "Un message rapide"),
            React.createElement("div", null,
                React.createElement("label", { htmlFor: "contact-name", className: "mb-1.5 block text-sm font-semibold text-[#f5e3ae]" }, "Votre nom"),
                React.createElement("input", { id: "contact-name", value: name, onChange: (e) => setName(e.target.value), autoComplete: "name", className: "w-full rounded-xl border border-white/20 bg-black px-3.5 py-3 text-base text-white focus:border-[#c9a86a] focus:outline-none" })),
            React.createElement("div", null,
                React.createElement("label", { htmlFor: "contact-msg", className: "mb-1.5 block text-sm font-semibold text-[#f5e3ae]" }, "Message"),
                React.createElement("textarea", { id: "contact-msg", rows: 4, value: msg, onChange: (e) => { setMsg(e.target.value); setErr(""); }, "aria-invalid": err ? "true" : undefined, className: `w-full resize-y rounded-xl border bg-black px-3.5 py-3 text-base text-white focus:border-[#c9a86a] focus:outline-none ${err ? "border-red-400" : "border-white/20"}` }),
                err && React.createElement("p", { role: "alert", className: "mt-1 text-xs text-red-300" }, err)),
            React.createElement("button", { type: "submit", className: "w-full rounded-full bg-[#c9a86a] py-3 text-base font-semibold text-black transition hover:opacity-90 active:scale-[0.98]" }, "Envoyer sur WhatsApp")),
        React.createElement("div", { className: "flex flex-col gap-2 min-[400px]:flex-row" },
            React.createElement("button", { type: "button", onClick: () => onQuote(), className: btn + " border border-[#c9a86a] text-white hover:bg-[#c9a86a]/15" }, "Demander un devis"),
            React.createElement("button", { type: "button", onClick: onChat, className: btn + " border border-white/25 text-white hover:bg-white/10" }, "Discuter avec le chat"))));
}
const VALEURS = [["Sécurité", "Interventions sécurisées et assurées."], ["Durabilité", "Des solutions respectueuses de la nature."], ["Proximité", "Écoute, conseils et accompagnement."]];
function ValuesSection() {
    return React.createElement("section", { "aria-labelledby": "valeurs-title", className: "mx-auto flex w-full max-w-[560px] flex-col gap-3 bg-transparent px-5 pb-2 pt-4 sm:px-6" },
        React.createElement(LeafDivider, { className: "mb-1" }),
        React.createElement("div", { className: "flex flex-col gap-1" },
            React.createElement("h2", { id: "valeurs-title", className: "text-[clamp(22px,3vh,28px)] font-semibold leading-tight tracking-[-0.01em] text-[#c9a86a]" }, "La passion du vert, le souci du détail"),
            React.createElement("p", { className: "text-sm leading-snug text-white/80" }, "Intervention dans toute la région parisienne et toute l’Île-de-France.")),
        React.createElement("ul", { className: "flex flex-col gap-2.5" }, VALEURS.map(([t, d]) => React.createElement("li", { key: t, className: "flex items-start gap-3 rounded-2xl border border-[#4f7d3d]/40 bg-gradient-to-br from-[#10200c]/70 to-[#0b0b0b] px-4 py-3" },
            React.createElement(LeafMark, { className: "mt-1 h-5 w-5 shrink-0" }),
            React.createElement("span", null, React.createElement("span", { className: "block text-sm font-bold tracking-[0.12em] text-[#f5e3ae]" }, t.toUpperCase()), React.createElement("span", { className: "block text-sm text-white/80" }, d))))));
}
function SiteFooter() {
    return React.createElement("footer", { className: "mx-auto w-full max-w-[560px] bg-transparent px-5 pb-2 pt-4 text-center text-xs leading-relaxed text-white/55 sm:px-6" },
        React.createElement(LeafDivider, { className: "mb-3" }),
        React.createElement("p", null, "LMV Solutions • SIRET " + CONTACT_INFO.siret),
        React.createElement("p", null, React.createElement("a", { href: "mailto:" + CONTACT_INFO.email, className: "underline-offset-2 hover:underline" }, CONTACT_INFO.email)));
}
function HomeShortcuts({ go }) {
    const item = (r, t, d) => React.createElement("button", { key: r, type: "button", onClick: () => go(r), className: "flex w-full items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0b0b0b] px-4 py-3.5 text-left transition hover:border-[#c9a86a]/60 active:scale-[0.99]" },
        React.createElement("span", null, React.createElement("span", { className: "block text-base font-bold text-[#f5e3ae]" }, t), React.createElement("span", { className: "block text-sm text-white/70" }, d)),
        React.createElement("span", { "aria-hidden": "true", className: "text-xl text-[#c9a86a]" }, "›"));
    return React.createElement("section", { "aria-label": "Pour aller plus loin", className: "mx-auto flex w-full max-w-[560px] flex-col gap-3 bg-transparent px-5 pb-4 pt-4 sm:px-6" },
        item("chantiers", "Nos chantiers", "Nos interventions en vidéo"),
        item("contact", "Contact", "WhatsApp, téléphone, message rapide"));
}

const DEVIS_PRESTATIONS = ["Nettoyage extérieur", "Évacuation avec broyage", "Élagage & abattage", "Terrassement", "Tonte de pelouse", "Taille de haies", "Création de jardin", "Autre"];
const DEVIS_EMPTY = { prestations: [], nom: "", tel: "", email: "", ville: "", bien: "Maison", surface: "", haies: "", arbres: "", hauteur: "", dechets: "Oui", acces: "Facile", delai: "Sous 1 mois", contact: "WhatsApp", details: "", rgpd: false };
const cartLabels = (cart) => (cart || []).map((i) => i.value && SERVICE_DETAILS[i.value.serviceId] ? SERVICE_DETAILS[i.value.serviceId].label : null).filter(Boolean);
function DevisForm({ initial, cart }) {
    const cartKey = cartLabels(cart).join("|");
    const [f, setF] = useState(() => ({ ...DEVIS_EMPTY, prestations: [...new Set([...(initial ? [initial] : []), ...cartLabels(cart)])] }));
    // Tout service ajouté au panier est automatiquement coché dans le devis
    useEffect(() => {
        const add = cartLabels(cart);
        if (add.length) setF((p) => ({ ...p, prestations: [...new Set([...p.prestations, ...add])] }));
    }, [cartKey]);
    const qtyOfLabel = (label) => (cart || []).filter((i) => i.value && SERVICE_DETAILS[i.value.serviceId] && SERVICE_DETAILS[i.value.serviceId].label === label).reduce((a, i) => a + (i.value.qty || 0), 0);
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState(false);
    const set = (key, value) => { setF((p) => ({ ...p, [key]: value })); setErrors((p) => ({ ...p, [key]: undefined })); };
    const toggle = (name) => set("prestations", f.prestations.includes(name) ? f.prestations.filter((x) => x !== name) : [...f.prestations, name]);
    const has = (n) => f.prestations.includes(n);
    const inputCls = (key) => `w-full rounded-xl border bg-black px-3.5 py-3 text-base text-white placeholder:text-white/35 focus:border-[#c9a86a] focus:outline-none ${errors[key] ? "border-red-400" : "border-white/20"}`;
    const labelCls = "mb-1.5 block text-sm font-semibold text-[#f5e3ae]";
    const field = (key, label, props = {}, hint) => React.createElement("div", null,
        React.createElement("label", { htmlFor: "devis-" + key, className: labelCls }, label),
        React.createElement("input", { id: "devis-" + key, value: f[key], onChange: (e) => set(key, e.target.value), className: inputCls(key), "aria-invalid": errors[key] ? "true" : undefined, "aria-describedby": errors[key] ? "devis-" + key + "-err" : undefined, ...props }),
        hint && React.createElement("p", { className: "mt-1 text-xs text-white/55" }, hint),
        errors[key] && React.createElement("p", { id: "devis-" + key + "-err", role: "alert", className: "mt-1 text-xs text-red-300" }, errors[key]));
    const choice = (key, label, options) => React.createElement("fieldset", null,
        React.createElement("legend", { className: labelCls }, label),
        React.createElement("div", { className: "flex flex-wrap gap-2" }, options.map((o) => React.createElement("label", { key: o, className: `cursor-pointer rounded-full border px-3.5 py-2 text-sm transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#c9a86a] ${f[key] === o ? "border-[#c9a86a] bg-[#c9a86a] font-semibold text-black" : "border-white/20 text-white/85 hover:border-white/50"}` },
            React.createElement("input", { type: "radio", name: "devis-" + key, value: o, checked: f[key] === o, onChange: () => set(key, o), className: "sr-only" }), o))));
    const buildMessage = () => {
        const l = ["*Demande de devis – LMV Solutions*", "", "*Prestations :* " + f.prestations.map((p) => (qtyOfLabel(p) > 1 ? `${p} (x${qtyOfLabel(p)})` : p)).join(", "),
            "*Bien :* " + f.bien + (f.surface ? "\n*Superficie :* ≈ " + f.surface + " m²" : "")];
        if (has("Taille de haies") && f.haies) l.push("*Haies :* ≈ " + f.haies + " m linéaires");
        if ((has("Élagage & abattage")) && (f.arbres || f.hauteur)) l.push("*Arbres :* " + (f.arbres || "?") + " à traiter, hauteur ≈ " + (f.hauteur || "?") + " m");
        l.push("*Évacuation des déchets :* " + f.dechets, "*Accès au chantier :* " + f.acces, "*Délai souhaité :* " + f.delai, "*Commune :* " + f.ville);
        if (f.details.trim()) l.push("", "*Précisions :* " + f.details.trim());
        l.push("", "*Nom :* " + f.nom, "*Téléphone :* " + f.tel);
        if (f.email) l.push("*E-mail :* " + f.email);
        l.push("*Contact préféré :* " + f.contact);
        return l.join("\n");
    };
    const plain = () => buildMessage().replace(/\*/g, "");
    const sendVia = (channel) => {
        const msg = buildMessage();
        if (channel === "mail") window.location.href = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent("Demande de devis – " + f.nom)}&body=${encodeURIComponent(plain())}`;
        else if (channel === "tel") window.location.href = "tel:+" + WHATSAPP_NUMBER;
        else window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    };
    const [copied, setCopied] = useState(false);
    const copy = () => { try { navigator.clipboard.writeText(plain()).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }); } catch { /* ignore */ } };
    const submit = (e, channel) => {
        if (e && e.preventDefault) e.preventDefault();
        channel = typeof channel === "string" ? channel : "wa";
        const er = {};
        if (!f.prestations.length) er.prestations = "Choisissez au moins une prestation.";
        if (!f.nom.trim()) er.nom = "Indiquez votre nom.";
        if (f.tel.replace(/\D/g, "").length < 9) er.tel = "Numéro de téléphone invalide.";
        if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) er.email = "Adresse e-mail invalide.";
        if (!f.ville.trim()) er.ville = "Indiquez la commune du chantier.";
        if (!f.rgpd) er.rgpd = "Votre accord est nécessaire pour traiter la demande.";
        setErrors(er);
        if (Object.keys(er).length) { const first = document.querySelector("#devis-form [aria-invalid='true'], #devis-prestations-err"); if (first && first.scrollIntoView) first.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
        sendVia(channel);
        setSent(true);
    };
    return (React.createElement("section", { id: "devis", "aria-labelledby": "devis-title", className: "mx-auto flex w-full max-w-[560px] flex-col gap-3 bg-transparent px-5 pb-2 pt-6 sm:px-6" },
        React.createElement("div", { className: "flex flex-col gap-1" },
            React.createElement("h2", { id: "devis-title", className: "text-[clamp(22px,3vh,28px)] font-semibold leading-none tracking-[-0.01em] text-[#c9a86a]" }, "Demande de devis"),
            React.createElement("p", { className: "text-sm leading-snug text-white/80" }, "Gratuit et sans engagement. Plus votre description est précise, plus notre estimation est juste.")),
        sent ? React.createElement("div", { role: "status", className: "rounded-2xl border border-[#c9a86a]/60 bg-[#0b0b0b] p-5 text-white" },
            React.createElement("p", { className: "text-lg font-semibold text-[#f5e3ae]" }, "Demande préparée ✔"),
            React.createElement("p", { className: "mt-2 text-sm leading-relaxed text-white/80" }, "Votre application WhatsApp ou de messagerie s’est ouverte avec le détail de votre demande : appuyez sur « Envoyer » pour la transmettre. Vous pouvez aussi la renvoyer par un autre moyen :"),
            React.createElement("pre", { className: "mt-3 max-h-48 overflow-y-auto whitespace-pre-wrap rounded-xl bg-black p-3 text-xs leading-relaxed text-white/75" }, plain()),
            React.createElement("div", { className: "mt-4 grid grid-cols-1 gap-2 min-[400px]:grid-cols-2" },
                React.createElement("button", { type: "button", onClick: () => sendVia("wa"), className: "rounded-full bg-[#c9a86a] py-2.5 text-sm font-semibold text-black" }, "WhatsApp"),
                React.createElement("button", { type: "button", onClick: () => sendVia("mail"), className: "rounded-full border border-[#c9a86a] py-2.5 text-sm text-white" }, "E-mail"),
                React.createElement("button", { type: "button", onClick: () => sendVia("tel"), className: "rounded-full border border-[#c9a86a] py-2.5 text-sm text-white" }, "Appeler le 06 68 60 75 86"),
                React.createElement("button", { type: "button", onClick: copy, className: "rounded-full border border-white/25 py-2.5 text-sm text-white" }, copied ? "Copié ✔" : "Copier le détail")),
            React.createElement("button", { type: "button", onClick: () => { setF(DEVIS_EMPTY); setSent(false); }, className: "mt-3 w-full text-center text-xs text-white/60 underline-offset-2 hover:text-white hover:underline" }, "Nouvelle demande"))
        : React.createElement("form", { id: "devis-form", onSubmit: submit, noValidate: true, className: "flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#0b0b0b] p-4 shadow-[0_10px_30px_rgba(0,0,0,0.45)] sm:p-5" },
            React.createElement("fieldset", null,
                React.createElement("legend", { className: labelCls }, "1. Quelles prestations souhaitez-vous ?"),
                cartKey && React.createElement("p", { className: "mb-2 rounded-xl border border-[#c9a86a]/50 bg-[#c9a86a]/10 px-3 py-2 text-xs leading-snug text-[#f5e3ae]" }, "✔ Votre panier est repris ci-dessous : vous pouvez ajouter ou décocher des prestations."),
                React.createElement("div", { className: "grid grid-cols-1 gap-2 min-[400px]:grid-cols-2" }, DEVIS_PRESTATIONS.map((p) => React.createElement("label", { key: p, className: `flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-sm transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#c9a86a] ${has(p) ? "border-[#c9a86a] bg-[#c9a86a]/15 text-white" : "border-white/15 text-white/85 hover:border-white/40"}` },
                    React.createElement("input", { type: "checkbox", checked: has(p), onChange: () => toggle(p), className: "h-4 w-4 shrink-0 accent-[#c9a86a]" }), p))),
                errors.prestations && React.createElement("p", { id: "devis-prestations-err", role: "alert", className: "mt-1.5 text-xs text-red-300" }, errors.prestations)),
            React.createElement("div", { className: "flex flex-col gap-4" },
                React.createElement("p", { className: labelCls.replace("mb-1.5 block ", "") }, "2. Votre chantier"),
                choice("bien", "Type de bien", ["Maison", "Appartement / copropriété", "Local professionnel", "Autre"]),
                field("ville", "Commune du chantier *", { type: "text", autoComplete: "address-level2", placeholder: "Ex. Tours" }),
                field("surface", "Surface du jardin / terrain (m²)", { type: "number", inputMode: "numeric", min: "0", placeholder: "Ex. 400" }, "Une estimation suffit."),
                has("Taille de haies") && field("haies", "Haies : longueur à tailler (mètres linéaires)", { type: "number", inputMode: "decimal", min: "0", placeholder: "Ex. 25" }, "Hauteur au-delà de 2 m ? Précisez-le plus bas."),
                has("Élagage & abattage") && React.createElement("div", { className: "grid grid-cols-2 gap-3" },
                    field("arbres", "Nombre d’arbres", { type: "number", inputMode: "numeric", min: "0", placeholder: "Ex. 2" }),
                    field("hauteur", "Hauteur ≈ (m)", { type: "number", inputMode: "decimal", min: "0", placeholder: "Ex. 8" })),
                choice("dechets", "Évacuation des déchets verts", ["Oui", "Non, je m’en occupe", "À voir"]),
                choice("acces", "Accès au chantier", ["Facile", "Étroit (portail < 2 m)", "Difficile (pente, escaliers)"]),
                choice("delai", "Délai souhaité", ["Urgent", "Sous 1 mois", "Dans les 3 mois", "Pas pressé"])),
            React.createElement("div", null,
                React.createElement("label", { htmlFor: "devis-details", className: labelCls }, "3. Décrivez votre projet"),
                React.createElement("textarea", { id: "devis-details", rows: 4, value: f.details, onChange: (e) => set("details", e.target.value), placeholder: "Ex. haie de thuyas côté rue, pelouse à remettre en état, souche à retirer…", className: inputCls("details") + " resize-y" })),
            React.createElement("div", { className: "flex flex-col gap-4" },
                React.createElement("p", { className: labelCls.replace("mb-1.5 block ", "") }, "4. Vos coordonnées"),
                field("nom", "Nom et prénom *", { type: "text", autoComplete: "name" }),
                field("tel", "Téléphone *", { type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "06 00 00 00 00" }),
                field("email", "E-mail (facultatif)", { type: "email", autoComplete: "email", inputMode: "email" }),
                choice("contact", "Je préfère être recontacté par", ["WhatsApp", "Téléphone", "E-mail"])),
            React.createElement("div", null,
                React.createElement("label", { className: "flex cursor-pointer items-start gap-2.5 text-sm leading-snug text-white/80" },
                    React.createElement("input", { type: "checkbox", checked: f.rgpd, onChange: (e) => set("rgpd", e.target.checked), className: "mt-0.5 h-4 w-4 shrink-0 accent-[#c9a86a]", "aria-invalid": errors.rgpd ? "true" : undefined }),
                    "J’accepte que LMV Solutions utilise ces informations uniquement pour répondre à ma demande de devis."),
                errors.rgpd && React.createElement("p", { role: "alert", className: "mt-1 text-xs text-red-300" }, errors.rgpd)),
            React.createElement("p", { className: "text-sm font-semibold text-[#f5e3ae]" }, "5. Recevoir le détail de ma demande par :"),
            React.createElement("div", { className: "flex flex-col gap-2" },
                React.createElement("button", { type: "submit", className: "w-full rounded-full bg-[#c9a86a] py-3 text-base font-semibold text-black transition hover:opacity-90 active:scale-[0.98]" }, "Envoyer par WhatsApp"),
                React.createElement("div", { className: "grid grid-cols-2 gap-2" },
                    React.createElement("button", { type: "button", onClick: () => submit(null, "mail"), className: "rounded-full border border-[#c9a86a] py-3 text-sm font-semibold text-white transition hover:bg-[#c9a86a]/15 active:scale-[0.98]" }, "Envoyer par e-mail"),
                    React.createElement("button", { type: "button", onClick: () => submit(null, "tel"), className: "rounded-full border border-[#c9a86a] py-3 text-sm font-semibold text-white transition hover:bg-[#c9a86a]/15 active:scale-[0.98]" }, "Être rappelé / appeler"))),
            React.createElement("p", { className: "text-center text-xs text-white/55" }, "Le récapitulatif (prestations, superficie, adresse, coordonnées) s’ouvre prêt à envoyer. Les champs * sont obligatoires."))));
}

function App() {
    const [panel, setPanel] = useState(null);
    const savedChat = useState(loadChat)[0];
    const [messages, setMessages] = useState(savedChat ? savedChat.messages : [CHAT_WELCOME]);
    const [chatFlow, setChatFlow] = useState(savedChat ? savedChat.flow : null);
    const [chatFails, setChatFails] = useState(0);
    const [typing, setTyping] = useState(false);
    const chatEnd = React.useRef(null);
    const [draft, setDraft] = useState("");
    useEffect(() => {
        try { window.sessionStorage.setItem("lmv-chat", JSON.stringify({ messages: messages.slice(-40).map(({ actions, ...m }) => ({ ...m, actions: actions ? actions.map((x) => ({ label: x.label, go: x.go, quote: x.quote, primary: x.primary, href: x.href })) : undefined })), flow: chatFlow })); } catch { /* ignore */ }
    }, [messages, chatFlow]);
    useEffect(() => { if (chatEnd.current && chatEnd.current.scrollIntoView) chatEnd.current.scrollIntoView({ block: "end" }); }, [messages, typing, panel]);
    const [homePressed, setHomePressed] = useState(false);
    const [route, setRoute] = useState(readRoute);
    const [devisPre, setDevisPre] = useState(null);
    useEffect(() => {
        const onHash = () => { setRoute(readRoute()); window.scrollTo({ top: 0 }); };
        window.addEventListener("hashchange", onHash);
        return () => window.removeEventListener("hashchange", onHash);
    }, []);
    useEffect(() => { document.title = route ? `${ROUTES[route]} – LMV Solutions` : "LMV Solutions – Création, entretien et élagage de jardins"; }, [route]);
    const go = (r) => {
        setPanel(null);
        if (readRoute() === r) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
        window.location.hash = r ? "/" + r : "/";
    };
    const goQuote = (label) => { setDevisPre(label || null); go("devis"); };
    const [cart, setCart] = useState([]);
    const [cartLoading, setCartLoading] = useState(true);
    const [cartError, setCartError] = useState(null);
    const [addingId, setAddingId] = useState(null);
    const [addedId, setAddedId] = useState(null);
    const [addError, setAddError] = useState(null);
    const [updatingId, setUpdatingId] = useState(null);
    const reloadRecords = useCallback(async () => {
        const data = await callApi("records.list", { collection: "cart" });
        const records = Array.isArray(data === null || data === void 0 ? void 0 : data.records) ? data.records : [];
        setCart(records
            .filter((record) => { var _a; return (_a = record === null || record === void 0 ? void 0 : record.value) === null || _a === void 0 ? void 0 : _a.serviceId; })
            .map((record) => ({ id: record.id, value: record.value })));
    }, []);
    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                await reloadRecords();
                if (!cancelled)
                    setCartError(null);
            }
            catch {
                if (!cancelled)
                    setCartError("Panier indisponible pour le moment.");
            }
            finally {
                if (!cancelled)
                    setCartLoading(false);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [reloadRecords]);
    useEffect(() => {
        const onKey = (event) => {
            if (event.key === "Escape")
                setPanel(null);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);
    const goHome = (event) => {
        event === null || event === void 0 ? void 0 : event.stopPropagation();
        event === null || event === void 0 ? void 0 : event.preventDefault();
        go("");
        setHomePressed(true);
        window.setTimeout(() => setHomePressed(false), 350);
    };
    const goToDevis = () => goQuote();
    const goToServices = () => go("services");
    const sendChat = (override) => {
        const text = (typeof override === "string" ? override : draft).trim();
        if (!text || typing)
            return;
        const r = respond(text, chatFlow, chatFails);
        setMessages((current) => [...current.map((m) => ({ ...m, quick: undefined })), { role: "user", text }]);
        setDraft("");
        setTyping(true);
        window.setTimeout(() => {
            setChatFlow(r.flow || null);
            setChatFails(r.fails || 0);
            setMessages((current) => [...current, { role: "bot", text: r.text, actions: r.actions ? r.actions.map((x) => ({ ...x, href: typeof x.href === "function" ? x.href() : x.href })) : undefined, quick: r.quick }]);
            setTyping(false);
        }, Math.min(900, 350 + r.text.length * 4));
    };
    const resetChat = () => { setMessages([CHAT_WELCOME]); setChatFlow(null); setChatFails(0); setTyping(false); };
    const runAction = (a) => {
        if (a.go) go(a.go);
        else if (a.quote) goQuote(a.quote);
    };
    const cartCount = cart.reduce((sum, item) => sum + (item.value.qty || 0), 0);
    const qtyFor = (serviceId) => { var _a, _b; return (_b = (_a = cart.find((item) => item.value.serviceId === serviceId)) === null || _a === void 0 ? void 0 : _a.value.qty) !== null && _b !== void 0 ? _b : 0; };
    const addToCart = async (service) => {
        if (addingId)
            return;
        setAddingId(service.id);
        setAddError(null);
        setAddedId(null);
        try {
            const existing = cart.find((item) => item.value.serviceId === service.id);
            if (existing) {
                await callApi("records.replace", {
                    collection: "cart",
                    id: existing.id,
                    value: { ...existing.value, qty: existing.value.qty + 1 },
                });
            }
            else {
                await callApi("records.create", {
                    collection: "cart",
                    value: { serviceId: service.id, name: service.name, price: service.price, qty: 1 },
                    idempotency_key: `cart-${service.id}-${Date.now()}`,
                });
            }
            await reloadRecords();
            setAddedId(service.id);
            window.setTimeout(() => setAddedId((current) => (current === service.id ? null : current)), 1800);
        }
        catch {
            setAddError("Ajout impossible pour le moment. Réessayez.");
        }
        finally {
            setAddingId(null);
        }
    };
    const changeQty = async (item, nextQty) => {
        if (updatingId)
            return;
        setUpdatingId(item.id);
        setCartError(null);
        try {
            if (nextQty <= 0) {
                await callApi("records.delete", { collection: "cart", id: item.id });
            }
            else {
                await callApi("records.replace", {
                    collection: "cart",
                    id: item.id,
                    value: { ...item.value, qty: nextQty },
                });
            }
            await reloadRecords();
        }
        catch {
            setCartError("Modification du panier impossible. Réessayez.");
        }
        finally {
            setUpdatingId(null);
        }
    };
    const panelAlignment = panel === "menu" || panel === "cart"
        ? "items-start justify-end pr-3 sm:pr-6"
        : panel === "chat"
            ? "items-end justify-end pr-3 sm:pr-6"
            : "items-center justify-center px-4";
    const panelTitle = panel === "menu" ? "Menu" : panel === "cart" ? "Mon panier" : panel === "contact" ? "Contact" : panel === "services" ? "Nos services" : panel === "devis" ? "Demande de devis" : "Chat Bot";
    return (React.createElement("main", { "data-safe-area-inset-root": true, className: "relative min-h-dvh w-full overflow-x-clip bg-black [text-rendering:optimizeLegibility] [-webkit-font-smoothing:antialiased] [-moz-osx-font-smoothing:grayscale] [font-synthesis:none] [text-shadow:none]", style: { boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" } },
        React.createElement("h1", { className: "sr-only" }, "LMV Solutions"),
        React.createElement("svg", { "aria-hidden": "true", focusable: "false", style: { position: "absolute", width: 0, height: 0, overflow: "hidden" } },
            React.createElement("defs", null,
                React.createElement("filter", { id: "lmv-remove-checker", x: "-20%", y: "-20%", width: "140%", height: "140%", colorInterpolationFilters: "sRGB" },
                    React.createElement("feColorMatrix", { type: "matrix", values: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  2.2 0 -2.2 0 0" })))),
        React.createElement("div", { className: "relative z-[1] flex w-full flex-col bg-transparent pb-24" },
            React.createElement("div", { className: "relative h-[38dvh] min-h-[250px] w-full shrink-0 overflow-hidden bg-black" },
                React.createElement("img", { src: topHeroUrl, alt: "Jardin de nuit LMV Solutions \u2014 olivier, \u00E9clairage chaud et mur en pierre", className: "block h-full w-full object-cover object-top" }),
                React.createElement("button", { type: "button", "aria-label": "LMV Solutions \u2014 Ouvrir le menu", onClick: () => setPanel("menu"), className: "absolute left-[4%] top-[5%] z-10 flex h-10 w-[14%] min-w-[52px] max-w-[84px] cursor-pointer items-center border-0 bg-transparent p-0 transition duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white active:scale-[0.97]" },
                    React.createElement("img", { src: logoUrl, alt: "", "aria-hidden": "true", draggable: false, className: "block h-full w-full object-contain object-left", style: { filter: "url(#lmv-remove-checker)" } })),
                React.createElement("div", { className: "absolute right-[4%] top-[5%] z-10 flex h-10 w-auto flex-row flex-nowrap items-center justify-end gap-2.5" },
                    React.createElement("button", { type: "button", "aria-label": `Ouvrir Mon panier${cartCount ? `, ${cartCount} article${cartCount > 1 ? "s" : ""}` : ""}`, onClick: () => setPanel("cart"), className: "relative aspect-square h-full w-auto shrink-0 cursor-pointer self-center overflow-hidden rounded-full border-0 bg-[#c9a86a] p-0 shadow-[0_2px_10px_rgba(0,0,0,0.45)] transition duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white active:scale-95" },
                        React.createElement("img", { src: topButtonsUrl, alt: "", "aria-hidden": "true", className: "absolute h-auto max-w-none", style: { width: "280%", left: "-31.2%", top: "-50.8%" } }),
                        cartCount > 0 && (React.createElement("span", { className: "absolute right-0 top-0 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-black px-1 text-[11px] font-bold text-[#c9a86a]" }, cartCount))),
                    React.createElement("button", { type: "button", "aria-label": "Ouvrir le menu", onClick: () => setPanel("menu"), className: "relative aspect-square h-full w-auto shrink-0 cursor-pointer self-center overflow-hidden rounded-full border-0 bg-[#c9a86a] p-0 shadow-[0_2px_10px_rgba(0,0,0,0.45)] transition duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white active:scale-95" },
                        React.createElement("img", { src: topButtonsUrl, alt: "", "aria-hidden": "true", className: "absolute h-auto max-w-none", style: { width: "280%", left: "-150.2%", top: "-50.8%" } })))),
            React.createElement("div", { className: "relative flex flex-col justify-start gap-0.5 bg-transparent px-5 pb-3 pt-2 sm:gap-1 sm:px-6 sm:pb-4" },
                React.createElement(VineMarquee, { className: "-mx-5 mb-1.5 h-9 sm:-mx-6" }),
                React.createElement("p", { className: "text-[clamp(10px,1.35vh,12px)] font-semibold leading-tight tracking-[0.24em] text-white/90 [overflow-wrap:anywhere]" }, "CR\u00C9ATION \u2022 ENTRETIEN \u2022 \u00C9LAGAGE"),
                React.createElement("p", { className: "text-[clamp(15px,2vh,19px)] font-normal leading-tight text-white/95 [overflow-wrap:anywhere]" }, "Des jardins soign\u00E9s, pens\u00E9s pour durer"),
                (route === "" || route === "services") && React.createElement("p", { className: "text-[clamp(22px,3vh,28px)] font-semibold leading-none tracking-[-0.01em] text-[#c9a86a] [overflow-wrap:anywhere]" }, "Nos services")),
            route === "services" && React.createElement(ServicesPage, { qtyFor: qtyFor, addToCart: addToCart, addingId: addingId, addError: addError, onQuote: goQuote }),
            route === "" && React.createElement("section", { id: "services-list", "aria-label": "Nos services", className: "mx-auto flex w-full max-w-[560px] flex-col gap-3 bg-transparent px-5 pb-2 sm:gap-3.5 sm:px-6" },
                addError && (React.createElement("p", { role: "alert", className: "rounded-xl border border-red-400/40 bg-red-950/50 px-4 py-3 text-sm text-red-100 [overflow-wrap:anywhere]" }, addError)),
                services.map((service) => {
                    const qty = qtyFor(service.id);
                    const isAdding = addingId === service.id;
                    const isAdded = addedId === service.id;
                    return (React.createElement("article", { key: service.id, className: "w-full max-w-full overflow-hidden rounded-2xl border border-[#4f7d3d]/40 bg-[#0b0b0b] shadow-[0_10px_30px_rgba(0,0,0,0.45)]" },
                        React.createElement("button", { type: "button", onClick: () => addToCart(service), disabled: isAdding, "aria-label": `Ajouter ${service.name} au panier — ${service.price}${qty ? `, déjà ${qty} dans le panier` : ""}`, "aria-live": "polite", className: `relative block w-full max-w-full cursor-pointer overflow-hidden border-0 bg-black p-0 transition active:scale-[0.99] disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c9a86a] ${isAdded ? "ring-2 ring-inset ring-[#c9a86a]" : ""}` },
                            React.createElement("span", { "aria-hidden": "true", className: "pointer-events-none absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-black/45" },
                                React.createElement(LeafMark, { className: "h-4 w-4" })),
                            React.createElement("img", { src: service.image, alt: service.alt, className: "block h-auto w-full object-contain" }),
                            qty > 0 && (React.createElement("span", { "aria-hidden": "true", className: "absolute bottom-2 left-2 z-10 rounded-full bg-[#c9a86a] px-2.5 py-1 text-xs font-bold text-black shadow-[0_2px_10px_rgba(0,0,0,0.45)]" },
                                isAdding ? "AJOUT…" : isAdded ? "AJOUTÉ • " : "",
                                "PANIER \u2022 ",
                                qty))),
                        React.createElement("div", { className: "relative flex flex-col gap-1.5 py-2.5 pl-4 pr-20 sm:py-3" },
                            React.createElement("span", { "aria-hidden": "true", className: "pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" }, React.createElement(LeafSprig, { className: "h-6 w-16 opacity-80" })),
                            React.createElement("h2", { className: "text-[15px] font-bold leading-snug tracking-[0.01em] text-[#f5e3ae] [overflow-wrap:anywhere] sm:text-[16px]" }, service.name),
                            React.createElement("p", { className: "text-sm font-semibold leading-snug tracking-[0.04em] text-white [overflow-wrap:anywhere]" }, service.price)),
                        servicePhoto(service.id, "block aspect-[16/10] w-full object-cover")));
                })),
            (route === "" || route === "services") && React.createElement(DevisForm, { key: "inline", cart: cart }),
            route === "" && React.createElement(HomeShortcuts, { go: go }),
            route === "" && React.createElement(ValuesSection, null),
            route === "devis" && React.createElement(DevisForm, { key: devisPre || "none", initial: devisPre, cart: cart }),
            route === "chantiers" && React.createElement(ChantiersPage, null),
            route === "contact" && React.createElement(ContactPage, { onQuote: goQuote, onChat: () => setPanel("chat") }),
            React.createElement(SiteFooter, null)),
        React.createElement(WhatsAppGrass, null),
        React.createElement("nav", { "aria-label": "Navigation principale", className: "fixed inset-x-0 bottom-0 z-30 h-[76px] overflow-hidden border-t border-[#c9a86a]/30 bg-black" },
            React.createElement("div", { "aria-hidden": "true", className: "absolute inset-0 bg-cover bg-bottom opacity-0", style: { backgroundImage: `url(${heroUrl})` } }),
            React.createElement("div", { "aria-hidden": "true", className: "absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/35" }),
            React.createElement("div", { className: "relative grid h-full grid-cols-4" },
                React.createElement("button", { type: "button", "aria-label": "LMV Solutions \u2014 Accueil", onClick: (event) => goHome(event), className: `flex cursor-pointer flex-col items-center justify-center gap-0.5 border-0 bg-transparent p-1 transition active:scale-95 ${homePressed ? "bg-white/10" : ""}` },
                    React.createElement("img", { src: logoUrl, alt: "", "aria-hidden": "true", draggable: false, className: "h-7 w-auto max-w-[68px] object-contain", style: { filter: "url(#lmv-remove-checker)" } }),
                    React.createElement("span", { className: "text-[9px] font-bold tracking-[0.16em] text-white" }, "ACCUEIL")),
                React.createElement("button", { type: "button", "aria-label": "Afficher les informations de contact", onClick: () => go("contact"), className: "flex cursor-pointer flex-col items-center justify-center gap-1 border-0 bg-transparent p-1 text-white transition hover:text-[#e6c98f] active:scale-95" },
                    React.createElement(GoldBadge, { kind: "contact", className: "h-9 w-9 shrink-0" }),
                    React.createElement("span", { className: NAV_LABEL }, "CONTACT")),
                React.createElement("button", { type: "button", "aria-label": `Ouvrir Mon panier${cartCount ? `, ${cartCount} articles` : ""}`, onClick: () => setPanel("cart"), className: "relative flex cursor-pointer flex-col items-center justify-center gap-1 border-0 bg-transparent p-1 text-white transition hover:text-[#e6c98f] active:scale-95" },
                    React.createElement(GoldBadge, { kind: "panier", className: "h-9 w-9 shrink-0" }),
                    React.createElement("span", { className: NAV_LABEL }, "MON PANIER"),
                    cartCount > 0 && (React.createElement("span", { className: "absolute left-1/2 top-0.5 ml-2 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-black px-1 text-[11px] font-bold text-[#e6c98f] ring-1 ring-[#c9a86a]" }, cartCount))),
                React.createElement("button", { type: "button", "aria-label": "Ouvrir le Chat Bot", onClick: () => setPanel("chat"), className: "flex cursor-pointer flex-col items-center justify-center gap-1 border-0 bg-transparent p-1 text-white transition hover:text-[#e6c98f] active:scale-95" },
                    React.createElement(GoldBadge, { kind: "chatbot", className: "h-9 w-9 shrink-0" }),
                    React.createElement("span", { className: NAV_LABEL }, "CHAT BOT")))),
        panel && (React.createElement("div", { className: panel === "chat" ? "pointer-events-none fixed inset-x-0 z-[45] flex justify-end px-3 pb-3 sm:px-6" : "fixed inset-0 z-50 overflow-y-auto pt-[max(1rem,var(--safe-area-inset-top))] pb-6", style: panel === "chat" ? { bottom: "calc(76px + env(safe-area-inset-bottom, 0px))", zIndex: 45 } : undefined },
            React.createElement("div", { className: panel === "chat" ? "pointer-events-none relative flex w-full justify-end" : `relative flex min-h-full w-full ${panelAlignment}` },
                panel !== "chat" && React.createElement("button", { type: "button", "aria-label": "Fermer", onClick: () => setPanel(null), className: "absolute inset-0 h-full w-full cursor-pointer border-0 bg-black/60 p-0" }),
                React.createElement("section", { "aria-label": panelTitle, className: panel === "chat" ? "lmv-chat-pop pointer-events-auto relative rounded-2xl border border-[#c9a86a]/50 bg-[#0b0b0b] p-4 text-white shadow-2xl" : "relative w-full max-w-sm rounded-2xl border border-white/15 bg-[#0b0b0b] p-6 text-white shadow-2xl", style: panel === "chat" ? { width: "min(380px, 100%)", boxShadow: "0 14px 44px rgba(0,0,0,0.75)" } : undefined },
                    panel === "chat" && React.createElement("span", { "aria-hidden": "true", className: "absolute -bottom-2 h-4 w-4 rotate-45 border-b border-r border-[#c9a86a]/50 bg-[#0b0b0b]", style: { right: "max(16px, calc(12.5vw - 20px))" } }),
                    React.createElement("div", { className: "mb-4 flex items-start justify-between gap-3" },
                        React.createElement("h2", { className: "text-lg font-semibold leading-snug tracking-[-0.01em] [overflow-wrap:anywhere]" }, panelTitle),
                        React.createElement("button", { type: "button", onClick: () => setPanel(null), "aria-label": "Fermer", className: "shrink-0 rounded-full border border-white/25 px-3 py-1 text-sm transition hover:bg-white/10 active:scale-95" }, "\u2715")),
                    panel === "menu" && (React.createElement("nav", { className: "flex flex-col", "aria-label": "Menu principal" },
                        React.createElement("button", { type: "button", onClick: goHome, className: "border-b border-white/10 py-3 text-left transition hover:text-[#e6c98f] active:scale-[0.98]" }, "Accueil"),
                        React.createElement("button", { type: "button", onClick: goToServices, className: "border-b border-white/10 py-3 text-left transition hover:text-[#e6c98f] active:scale-[0.98]" }, "Nos services"),
                        React.createElement("button", { type: "button", onClick: () => go("chantiers"), className: "border-b border-white/10 py-3 text-left transition hover:text-[#e6c98f] active:scale-[0.98]" }, "Nos chantiers"),
                        React.createElement("button", { type: "button", onClick: goToDevis, className: "border-b border-white/10 py-3 text-left transition hover:text-[#e6c98f] active:scale-[0.98]" }, "Devis"),
                        React.createElement("button", { type: "button", onClick: () => go("contact"), className: "py-3 text-left transition hover:text-[#e6c98f] active:scale-[0.98]" }, "Contact"))),
                    panel === "cart" && (React.createElement("div", null,
                        cartLoading ? (React.createElement("p", { className: "text-white/80" }, "Chargement du panier\u2026")) : cartError ? (React.createElement("p", { role: "alert", className: "text-sm leading-relaxed text-red-200 [overflow-wrap:anywhere]" }, cartError)) : cart.length === 0 ? (React.createElement("p", { className: "text-white/80" }, "Votre panier est vide.")) : (React.createElement("div", { className: "flex flex-col gap-3" }, cart.map((item) => (React.createElement("div", { key: item.id, className: "rounded-xl border border-white/10 bg-black/40 p-3" },
                            React.createElement("p", { className: "text-sm font-bold text-[#f5e3ae] [overflow-wrap:anywhere]" }, item.value.name),
                            React.createElement("p", { className: "mt-1 text-xs font-semibold tracking-[0.04em] text-white/80 [overflow-wrap:anywhere]" }, item.value.price),
                            React.createElement("div", { className: "mt-3 flex items-center justify-between gap-2" },
                                React.createElement("div", { className: "flex items-center gap-2" },
                                    React.createElement("button", { type: "button", "aria-label": `Diminuer la quantité de ${item.value.name}`, disabled: updatingId === item.id, onClick: () => changeQty(item, item.value.qty - 1), className: "h-8 w-8 rounded-full border border-white/25 text-base transition hover:bg-white/10 active:scale-95 disabled:opacity-50" }, "\u2212"),
                                    React.createElement("span", { className: "min-w-[28px] text-center text-sm font-bold" }, item.value.qty),
                                    React.createElement("button", { type: "button", "aria-label": `Augmenter la quantité de ${item.value.name}`, disabled: updatingId === item.id, onClick: () => changeQty(item, item.value.qty + 1), className: "h-8 w-8 rounded-full border border-[#c9a86a] text-base text-[#e6c98f] transition hover:bg-[#c9a86a]/15 active:scale-95 disabled:opacity-50" }, "+")),
                                React.createElement("button", { type: "button", onClick: () => changeQty(item, 0), disabled: updatingId === item.id, className: "rounded-full px-2 py-1 text-xs text-white/70 underline-offset-2 hover:text-white hover:underline disabled:opacity-50" }, "Retirer"))))))),
                        cart.length > 0 && React.createElement("button", { type: "button", onClick: goToDevis, className: "mt-5 w-full rounded-full bg-[#c9a86a] py-3 text-sm font-semibold text-black transition hover:opacity-90 active:scale-[0.98]" }, "Demander un devis avec ma s\u00E9lection (" + cartCount + ")"),
                        React.createElement("button", { type: "button", onClick: goToServices, className: "mt-3 w-full rounded-full border border-[#c9a86a] py-2.5 text-sm transition hover:bg-[#c9a86a]/15 active:scale-[0.98]" }, "D\u00E9couvrir nos services"))),
                    panel === "contact" && (React.createElement("div", null,
                        React.createElement("p", { className: "font-medium text-[#e6c98f]" }, "LMV Solutions"),
                        React.createElement("p", { className: "mt-2 text-white/80" }, "Cr\u00E9ation \u2022 Entretien \u2022 \u00C9lagage"),
                        React.createElement("p", { className: "mt-3 text-sm leading-relaxed text-white/70" }, "Pour une demande, utilisez le chat ou pr\u00E9parez votre demande de devis en pr\u00E9cisant votre jardin et la prestation souhait\u00E9e."),
                        React.createElement("div", { className: "mt-5 flex gap-2" },
                            React.createElement("button", { type: "button", onClick: goToDevis, className: "flex-1 rounded-full border border-[#c9a86a] py-2.5 text-sm transition hover:bg-[#c9a86a]/15 active:scale-[0.98]" }, "Devis"),
                            React.createElement("button", { type: "button", onClick: () => setPanel("chat"), className: "flex-1 rounded-full bg-[#c9a86a] py-2.5 text-sm font-semibold text-black transition hover:opacity-90 active:scale-[0.98]" }, "Chat Bot")))),
                    panel === "services" && (React.createElement("div", null,
                        React.createElement("div", { className: "divide-y divide-white/20 rounded-xl bg-black px-4 py-1" },
                            React.createElement("div", { className: "py-4" },
                                React.createElement("p", { className: "font-bold tracking-[0.01em] text-[#f5e3ae] [overflow-wrap:anywhere]" }, "Cr\u00E9ation"),
                                React.createElement("p", { className: "mt-2 text-sm font-normal leading-6 tracking-[0.01em] text-white [overflow-wrap:anywhere]" }, "Un espace pens\u00E9 pour votre jardin : plantations, massifs et am\u00E9nagements.")),
                            React.createElement("div", { className: "py-4" },
                                React.createElement("p", { className: "font-bold tracking-[0.01em] text-[#f5e3ae] [overflow-wrap:anywhere]" }, "Entretien"),
                                React.createElement("p", { className: "mt-2 text-sm font-normal leading-6 tracking-[0.01em] text-white [overflow-wrap:anywhere]" }, "Taille, tonte et suivi de vos espaces verts au fil des saisons.")),
                            React.createElement("div", { className: "py-4" },
                                React.createElement("p", { className: "font-bold tracking-[0.01em] text-[#f5e3ae] [overflow-wrap:anywhere]" }, "\u00C9lagage"),
                                React.createElement("p", { className: "mt-2 text-sm font-normal leading-6 tracking-[0.01em] text-white [overflow-wrap:anywhere]" }, "S\u00E9curiser et structurer vos arbres, en respectant leur croissance."))),
                        React.createElement("button", { type: "button", onClick: goToServices, className: "mt-5 w-full rounded-full bg-[#c9a86a] py-2.5 text-sm font-semibold text-black transition hover:opacity-90 active:scale-[0.98]" }, "Voir les 6 services"),
                        React.createElement("button", { type: "button", onClick: goToDevis, className: "mt-2 w-full rounded-full border border-[#c9a86a] py-2.5 text-sm transition hover:bg-[#c9a86a]/15 active:scale-[0.98]" }, "Demander un devis"))),
                    panel === "devis" && (React.createElement("div", null,
                        React.createElement("p", { className: "text-sm leading-relaxed text-white/80" }, "D\u00E9crivez votre jardin et la prestation souhait\u00E9e : cr\u00E9ation, entretien ou \u00E9lagage. Le chat peut vous guider pour pr\u00E9parer votre demande."),
                        React.createElement("button", { type: "button", onClick: () => setPanel("chat"), className: "mt-5 w-full rounded-full bg-[#c9a86a] py-2.5 text-sm font-semibold text-black transition hover:opacity-90 active:scale-[0.98]" }, "Pr\u00E9parer ma demande dans le chat"))),
                    panel === "chat" && (React.createElement("div", null,
                        React.createElement("div", { className: "flex min-h-[160px] flex-col gap-2.5 overflow-y-auto pr-1", role: "log", "aria-live": "polite", "aria-label": "Conversation avec l’assistant", style: { maxHeight: "min(46dvh, 380px)" } },
                            messages.map((message, index) => {
                                const isLast = index === messages.length - 1;
                                const bot = message.role === "bot";
                                const resolve = (x) => (x.key ? A[x.key] : x);
                                return React.createElement("div", { key: index, className: `flex max-w-[92%] flex-col gap-2 ${bot ? "self-start" : "self-end"}` },
                                    React.createElement("p", { className: `whitespace-pre-line rounded-2xl px-3 py-2 text-sm leading-relaxed [overflow-wrap:anywhere] ${bot ? "bg-white/10 text-white" : "bg-[#c9a86a] text-black"}` }, message.text),
                                    bot && message.actions && message.actions.length > 0 && React.createElement("div", { className: "flex flex-wrap gap-2" }, message.actions.map((x, i) => {
                                        const act = x.label ? x : resolve(x);
                                        const cls = `rounded-full px-3.5 py-2 text-xs font-semibold transition active:scale-95 ${act.primary ? "bg-[#c9a86a] text-black" : "border border-[#c9a86a] text-[#f5e3ae] hover:bg-[#c9a86a]/15"}`;
                                        const href = typeof act.href === "function" ? act.href() : act.href;
                                        return href ? React.createElement("a", { key: i, href: href, target: href.startsWith("tel:") ? undefined : "_blank", rel: "noopener noreferrer", className: cls }, act.label)
                                            : React.createElement("button", { key: i, type: "button", onClick: () => runAction(act), className: cls }, act.label);
                                    })),
                                    bot && isLast && !typing && message.quick && React.createElement("div", { className: "flex flex-wrap gap-1.5" }, message.quick.map((q) => React.createElement("button", { key: q, type: "button", onClick: () => sendChat(q), className: "rounded-full border border-white/25 px-3 py-1.5 text-xs text-white/90 transition hover:bg-white/10 active:scale-95" }, q))));
                            }),
                            typing && React.createElement("p", { className: "self-start rounded-2xl bg-white/10 px-3 py-2 text-sm text-white/70", "aria-label": "L’assistant écrit" }, "• • •"),
                            React.createElement("div", { ref: chatEnd })),
                        React.createElement("form", { className: "mt-4 flex gap-2", onSubmit: (event) => { event.preventDefault(); sendChat(); } },
                            React.createElement("label", { className: "sr-only", htmlFor: "chat-message" }, "Votre message"),
                            React.createElement("input", { id: "chat-message", value: draft, onChange: (event) => setDraft(event.target.value), placeholder: "Écrivez votre message…", autoComplete: "off", enterKeyHint: "send", className: "min-w-0 flex-1 rounded-full border border-white/20 bg-black/40 px-3 py-2.5 text-base text-white placeholder:text-white/40 focus:outline focus:outline-2 focus:outline-[#c9a86a]" }),
                            React.createElement("button", { type: "submit", disabled: typing, className: "shrink-0 rounded-full bg-[#c9a86a] px-4 py-2.5 text-sm font-semibold text-black transition hover:opacity-90 active:scale-95 disabled:opacity-60" }, "Envoyer")),
                        React.createElement("button", { type: "button", onClick: resetChat, className: "mt-3 w-full text-center text-xs text-white/50 underline-offset-2 hover:text-white hover:underline" }, "Nouvelle conversation")))))))));
}

// ---------- Écran de chargement (ouverture du site) ----------
// ---------- Ambiance de l'écran de chargement : lucioles dorées et feuilles qui flottent ----------
function SplashParticles() {
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const dots = Array.from({ length: 26 }, (_, i) => {
        const size = 2 + rnd() * 3.2;
        return React.createElement("span", { key: "d" + i, style: { position: "absolute", left: (rnd() * 100).toFixed(1) + "%", bottom: "-12px", width: size + "px", height: size + "px", borderRadius: "50%", background: "radial-gradient(circle, #fff3c4 0%, #f0d27a 45%, rgba(212,175,95,0) 72%)", boxShadow: "0 0 8px rgba(240,210,122,.8)", "--dx": ((rnd() - 0.5) * 120).toFixed(0) + "px", animation: `lmvRise ${(7 + rnd() * 7).toFixed(1)}s linear ${(rnd() * 7).toFixed(1)}s infinite`, opacity: 0 } });
    });
    const leaves = Array.from({ length: 12 }, (_, i) => {
        const size = 12 + rnd() * 14;
        return React.createElement("svg", { key: "l" + i, viewBox: "0 0 24 24", "aria-hidden": "true", style: { position: "absolute", top: 0, left: (rnd() * 96).toFixed(1) + "%", width: size + "px", height: size + "px", "--dx": ((rnd() - 0.5) * 160).toFixed(0) + "px", "--rot": ((rnd() > .5 ? 1 : -1) * (200 + rnd() * 240)).toFixed(0) + "deg", animation: `lmvFall ${(18 + rnd() * 12).toFixed(1)}s linear ${(rnd() * 10).toFixed(1)}s infinite`, opacity: 0 } },
            React.createElement("path", { d: "M5 19 C 5 10 10 5 19 5 C 19 14 14 19 5 19 Z", fill: i % 2 ? "#6da252" : "#8cbf6e" }),
            React.createElement("path", { d: "M6 18 C 9 13 12 10 18 6", stroke: "#2d5016", strokeWidth: "1", strokeLinecap: "round", fill: "none" }));
    });
    return React.createElement("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-0 overflow-hidden" }, leaves, dots);
}
const SplashView = (() => {
    const S = (t, p) => React.createElement(t, p), A = S;
    function SplashView({e}){return A("div",{"data-safe-area-inset-root":!0,style:{boxSizing:"border-box",paddingTop:"var(--safe-area-inset-top)",background:"#051405",minHeight:"100dvh"},className:"relative flex w-full flex-col items-center justify-center overflow-x-clip px-6 antialiased",children:[A("div",{className:"pointer-events-none absolute inset-0",children:[S("div",{className:"absolute inset-0 bg-[#051405]"}),S("div",{className:"absolute inset-0",style:{background:`
              radial-gradient(720px 560px at 50% -10%, rgba(18,64,18,0.72) 0%, rgba(5,20,5,0) 70%),
              radial-gradient(900px 700px at 50% 118%, rgba(0,0,0,0.88) 0%, transparent 70%)
            `}}),S("div",{className:"absolute inset-0",style:{background:"radial-gradient(130% 92% at 50% 50%, transparent 62%, rgba(0,0,0,0.58) 100%)"}}),S("div",{className:"absolute inset-0 opacity-[0.032] mix-blend-soft-light",style:{backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.92' numOctaves='5' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`}}),SplashParticles()]}),A("div",{className:"relative z-10 flex w-full max-w-[600px] flex-col items-center justify-center py-8",children:[A("div",{className:"relative flex justify-center",style:{transform:"translateZ(0)"},children:[S("div",{className:"pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full",style:{width:"120%",aspectRatio:"1 / 1",background:"radial-gradient(52% 52% at 50% 50%, rgba(212,175,95,0.22) 0%, rgba(212,175,95,0) 72%)",filter:"blur(20px)",transform:"translateZ(0) translate(-50%, -50%)"}}),A("div",{className:"relative flex items-center justify-center rounded-full",style:{width:"clamp(328px, 48vw, 500px)",aspectRatio:"1 / 1",background:"radial-gradient(115% 115% at 50% 28%, rgba(22,58,22,0.72) 0%, rgba(10,35,10,0.88) 58%, rgba(5,20,5,0.96) 100%)",backdropFilter:"blur(12px) saturate(1.12)",WebkitBackdropFilter:"blur(12px) saturate(1.12)",boxShadow:"0 0 30px rgba(212,175,95,0.28), 0 0 60px rgba(212,175,95,0.10), inset 0 1px 0 rgba(255,248,220,0.10), inset 0 -1px 1px rgba(0,0,0,0.6)",transform:"translateZ(0)",isolation:"isolate",animation:"lmvCircle 1000ms cubic-bezier(.2,.8,.2,1) both, glowPulse 3.6s ease-in-out 1.2s infinite"},children:[A("svg",{className:"pointer-events-none absolute inset-0 h-full w-full",viewBox:"0 0 200 200",preserveAspectRatio:"none","aria-hidden":!0,children:[S("defs",{children:A("linearGradient",{id:"goldStroke",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[S("stop",{offset:"0%",stopColor:"#fff8dc"}),S("stop",{offset:"28%",stopColor:"#f0d27a"}),S("stop",{offset:"62%",stopColor:"#d4af5f"}),S("stop",{offset:"100%",stopColor:"#b8964a"})]})}),S("circle",{cx:"100",cy:"100",r:"98.2",fill:"none",stroke:"url(#goldStroke)",strokeWidth:"0.7",strokeLinecap:"round",shapeRendering:"geometricPrecision",pathLength:"1",strokeDasharray:"1",style:{filter:"drop-shadow(0 0 6px rgba(212,175,95,0.35))",transform:"rotate(-90deg)",transformOrigin:"100px 100px",animation:"lmvRing 1900ms cubic-bezier(.4,0,.2,1) 150ms both"}})]}),S("div",{className:"pointer-events-none absolute inset-0 overflow-hidden rounded-full",style:{zIndex:30},children:S("div",{style:{position:"absolute",top:0,bottom:0,left:0,width:"38%",background:"linear-gradient(105deg, transparent 0%, rgba(255,248,220,.38) 50%, transparent 100%)",animation:"lmvSweep 1500ms cubic-bezier(.4,0,.2,1) 2300ms both"}})}),A("div",{className:"relative flex h-full w-full flex-col items-center justify-center",children:[S("div",{className:"pointer-events-none absolute left-1/2 z-20 flex -translate-x-1/2 justify-center",style:{top:"6.5%",width:"44%",maxWidth:"192px",minWidth:"128px",filter:"drop-shadow(0 6px 14px rgba(0,0,0,0.45)) drop-shadow(0 1px 2px rgba(0,0,0,0.6))",transform:"translateZ(0) translateX(-50%)"},children:A("svg",{viewBox:"0 0 240 128",className:"h-auto w-full overflow-visible",shapeRendering:"geometricPrecision",style:{transformOrigin:"50% 100%",animation:"lmvLeaf 1400ms cubic-bezier(.2,.9,.25,1.15) 350ms both, lmvSway 5s ease-in-out 1.9s infinite"},children:[A("defs",{children:[A("linearGradient",{id:"leafMainGrad",x1:"18%",y1:"6%",x2:"82%",y2:"92%",children:[S("stop",{offset:"0%",stopColor:"#e8ff9a"}),S("stop",{offset:"14%",stopColor:"#a8eb2e"}),S("stop",{offset:"32%",stopColor:"#7ed321"}),S("stop",{offset:"58%",stopColor:"#4a9a12"}),S("stop",{offset:"82%",stopColor:"#2d5016"}),S("stop",{offset:"100%",stopColor:"#132808"})]}),A("linearGradient",{id:"leafLeftGrad",x1:"5%",y1:"25%",x2:"95%",y2:"75%",children:[S("stop",{offset:"0%",stopColor:"#c8ff6e"}),S("stop",{offset:"22%",stopColor:"#7ed321"}),S("stop",{offset:"52%",stopColor:"#3d7d0f"}),S("stop",{offset:"100%",stopColor:"#1a3510"})]}),A("linearGradient",{id:"leafRightGrad",x1:"95%",y1:"25%",x2:"5%",y2:"75%",children:[S("stop",{offset:"0%",stopColor:"#d4ff82"}),S("stop",{offset:"22%",stopColor:"#8ae02a"}),S("stop",{offset:"52%",stopColor:"#3d7d0f"}),S("stop",{offset:"100%",stopColor:"#1a3510"})]}),A("linearGradient",{id:"veinLight",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[S("stop",{offset:"0%",stopColor:"#f6ffcf",stopOpacity:"0"}),S("stop",{offset:"22%",stopColor:"#f6ffcf",stopOpacity:"0.35"}),S("stop",{offset:"50%",stopColor:"#f6ffcf",stopOpacity:"0.95"}),S("stop",{offset:"78%",stopColor:"#f6ffcf",stopOpacity:"0.35"}),S("stop",{offset:"100%",stopColor:"#f6ffcf",stopOpacity:"0"})]}),A("radialGradient",{id:"leafHighlight",cx:"38%",cy:"28%",r:"68%",children:[S("stop",{offset:"0%",stopColor:"#ffffff",stopOpacity:"0.42"}),S("stop",{offset:"35%",stopColor:"#ffffff",stopOpacity:"0.08"}),S("stop",{offset:"100%",stopColor:"#ffffff",stopOpacity:"0"})]})]}),A("g",{children:[S("path",{d:"M120 2.5 C 128.5 12, 138 30, 138 54.5 C 138 68, 131 84, 120 103.5 C 109 84, 102 68, 102 54.5 C 102 30, 111.5 12, 120 2.5 Z",fill:"url(#leafMainGrad)",stroke:"#eaf5c0",strokeWidth:"0.6",strokeOpacity:"0.55"}),S("path",{d:"M120 2.5 C 128.5 12, 138 30, 138 54.5 C 138 68, 131 84, 120 103.5 C 109 84, 102 68, 102 54.5 C 102 30, 111.5 12, 120 2.5 Z",fill:"url(#leafHighlight)"}),S("path",{d:"M120 6 L120 100",stroke:"url(#veinLight)",strokeWidth:"1.2",fill:"none",strokeLinecap:"round"}),S("path",{d:"M120 28 L108 36",stroke:"#f6ffcf",strokeOpacity:"0.45",strokeWidth:"0.5",fill:"none"}),S("path",{d:"M120 28 L132 36",stroke:"#f6ffcf",strokeOpacity:"0.45",strokeWidth:"0.5",fill:"none"}),S("path",{d:"M120 45 L106 53",stroke:"#f6ffcf",strokeOpacity:"0.38",strokeWidth:"0.45",fill:"none"}),S("path",{d:"M120 45 L134 53",stroke:"#f6ffcf",strokeOpacity:"0.38",strokeWidth:"0.45",fill:"none"})]}),A("g",{children:[S("path",{d:"M 14 46.5 C 22 41.5, 44 39, 78 56.5 C 82 60, 88 67.5, 84 71.5 C 66 79.5, 36 83, 20 71.5 C 14 63, 12 48, 14 46.5 Z",fill:"url(#leafLeftGrad)",stroke:"#e0f0a8",strokeWidth:"0.5",strokeOpacity:"0.45"}),S("path",{d:"M 14 46.5 C 22 41.5, 44 39, 78 56.5 C 82 60, 88 67.5, 84 71.5 C 66 79.5, 36 83, 20 71.5 C 14 63, 12 48, 14 46.5 Z",fill:"url(#leafHighlight)",opacity:"0.5"}),S("path",{d:"M 16 49 Q 48 58, 80 62",stroke:"#f6ffcf",strokeOpacity:"0.78",strokeWidth:"0.85",fill:"none",strokeLinecap:"round"}),S("path",{d:"M 36 48 L 32 62",stroke:"#f6ffcf",strokeOpacity:"0.28",strokeWidth:"0.35",fill:"none"}),S("path",{d:"M 54 53 L 50 68",stroke:"#f6ffcf",strokeOpacity:"0.28",strokeWidth:"0.35",fill:"none"})]}),A("g",{children:[S("path",{d:"M 226 46.5 C 218 41.5, 196 39, 162 56.5 C 158 60, 152 67.5, 156 71.5 C 174 79.5, 204 83, 220 71.5 C 226 63, 228 48, 226 46.5 Z",fill:"url(#leafRightGrad)",stroke:"#e0f0a8",strokeWidth:"0.5",strokeOpacity:"0.45"}),S("path",{d:"M 226 46.5 C 218 41.5, 196 39, 162 56.5 C 158 60, 152 67.5, 156 71.5 C 174 79.5, 204 83, 220 71.5 C 226 63, 228 48, 226 46.5 Z",fill:"url(#leafHighlight)",opacity:"0.5"}),S("path",{d:"M 224 49 Q 192 58, 160 62",stroke:"#f6ffcf",strokeOpacity:"0.78",strokeWidth:"0.85",fill:"none",strokeLinecap:"round"}),S("path",{d:"M 204 48 L 208 62",stroke:"#f6ffcf",strokeOpacity:"0.28",strokeWidth:"0.35",fill:"none"}),S("path",{d:"M 186 53 L 190 68",stroke:"#f6ffcf",strokeOpacity:"0.28",strokeWidth:"0.35",fill:"none"})]})]})}),S("div",{className:"flex w-full flex-col items-center justify-center pt-[14%]",children:A("h1",{"aria-label":"LMV SOLUTIONS",className:"flex flex-col items-center justify-center",children:[S("span",{className:"flex items-center justify-center",style:{gap:"0.04em",filter:"drop-shadow(0 2px 10px rgba(0,0,0,0.5)) drop-shadow(0 0 20px rgba(212,175,95,0.4))"},children:["L","M","V"].map((t,i)=>S("span",{style:{animation:`lmvLetter 900ms cubic-bezier(.2,.8,.2,1) ${800+i*170}ms both`,display:"inline-block",fontFamily:"'Playfair Display', 'Cormorant Garamond', serif",fontWeight:800,fontSize:"clamp(58px, 10vw, 104px)",lineHeight:0.84,letterSpacing:"0.075em",background:"linear-gradient(180deg, #fff8dc 0%, #fde9a6 16%, #f0d27a 36%, #d4af5f 64%, #b8964a 88%, #9a7a32 100%)",WebkitBackgroundClip:"text",backgroundClip:"text",color:"transparent",WebkitTextStroke:"0.45px rgba(82,60,16,0.38)",paintOrder:"stroke fill",transform:"translateZ(0)"},children:t},t))}),S("span",{style:{animation:"lmvSub 1100ms cubic-bezier(.2,.8,.2,1) 1500ms both",marginTop:"0.42em",fontFamily:"'Montserrat', system-ui, sans-serif",fontWeight:700,fontSize:"clamp(13.5px, 2.2vw, 22px)",letterSpacing:"0.38em",color:"#d4af5f",paddingLeft:"0.38em",textShadow:"0 1px 0 rgba(0,0,0,0.85), 0 0 18px rgba(212,175,95,0.42)",transform:"translateZ(0)"},children:"SOLUTIONS"})]})})]})]})]}),A("div",{className:"mt-12 flex w-full flex-col items-center sm:mt-[48px]",style:{transform:"translateZ(0)",animation:"lmvBar 900ms ease 1000ms both"},children:[S("div",{className:"relative w-full max-w-[440px]",children:S("div",{className:"relative w-full overflow-hidden rounded-full",style:{height:"6px",padding:"1px",background:"linear-gradient(90deg, rgba(212,175,95,0.12) 0%, rgba(212,175,95,0.75) 50%, rgba(212,175,95,0.12) 100%)",boxShadow:"0 0 0 1px rgba(212,175,95,0.18), 0 0 18px rgba(212,175,95,0.18), inset 0 1px 0 rgba(255,255,255,0.08)",backdropFilter:"blur(6px)",WebkitBackdropFilter:"blur(6px)",transform:"translateZ(0)"},children:S("div",{className:"relative h-full w-full overflow-hidden rounded-full bg-[#0a1f0a]/90",children:S("div",{className:"absolute left-0 top-0 h-full rounded-full will-change-transform",style:{width:`${e}%`,background:"linear-gradient(90deg, #1a2e0a 0%, #8a6f2b 18%, #d4af5f 38%, #fff8dc 52%, #f0d27a 64%, #d4af5f 78%, #b8964a 100%)",boxShadow:"0 0 10px rgba(212,175,95,0.9), 0 0 22px rgba(212,175,95,0.42)",transform:"translateZ(0)",transition:"width 90ms linear",overflow:"hidden"},children:S("div",{className:"absolute inset-y-0 -left-[40%] w-[42%] will-change-transform",style:{background:"linear-gradient(100deg, transparent 0%, rgba(255,255,255,0) 18%, rgba(255,255,255,0.92) 50%, rgba(255,255,255,0) 82%, transparent 100%)",animation:"shimmerMove 1.25s cubic-bezier(0.4,0,0.2,1) infinite",transform:"translateZ(0)"}})})})})}),S("p",{className:"mt-7 uppercase",style:{fontFamily:"'Montserrat', system-ui, sans-serif",fontWeight:700,fontSize:"clamp(13px, 1.6vw, 15px)",letterSpacing:"0.32em",color:"#e9d9a0",textShadow:"0 1px 0 rgba(0,0,0,0.7), 0 0 16px rgba(212,175,95,0.28)",WebkitFontSmoothing:"antialiased",transform:"translateZ(0)"},children:e<40?"CHARGEMENT...":e<85?"CRÉATION • ENTRETIEN • ÉLAGAGE":"BIENVENUE CHEZ LMV"})]})]})]})}
    return SplashView;
})();
function Splash({ onDone }) {
    const [p, setP] = useState(0);
    const [leaving, setLeaving] = useState(false);
    useEffect(() => {
        const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const DURATION = reduce ? 900 : 3600;
        let raf = 0, start = null, t1 = 0, t2 = 0, t3 = 0, t4 = 0;
        const finish = () => { setLeaving(true); t2 = setTimeout(onDone, 850); };
        const step = (now) => {
            if (start === null) start = now;
            const x = Math.min(1, (now - start) / DURATION);
            const pct = 100 * (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2); // départ doux, accélération, arrivée douce
            setP(Math.round(pct));
            if (pct < 100) { raf = requestAnimationFrame(step); return; }
            // 100 % atteint : on attend que la page soit entièrement chargée avant d'ouvrir le site
            let fired = false;
            const go = () => { if (fired) return; fired = true; t1 = setTimeout(finish, 250); };
            if (document.readyState === "complete") go(); else { window.addEventListener("load", go, { once: true }); t3 = setTimeout(go, 1200); }
        };
        raf = requestAnimationFrame(step);
        t4 = setTimeout(() => { setP(100); finish(); }, 9000); // sécurité : jamais bloqué plus de 9 s
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => { cancelAnimationFrame(raf); clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); document.body.style.overflow = prev; };
    }, []);
    return React.createElement("div", { role: "status", "aria-label": "Chargement de LMV Solutions", className: "lmv-splash fixed inset-0 z-[9999] overflow-y-auto", style: { background: "#051405", opacity: leaving ? 0 : 1, transform: leaving ? "scale(1.07)" : "scale(1)", filter: leaving ? "blur(6px)" : "none", transition: "opacity 800ms ease, transform 900ms cubic-bezier(.4,0,.2,1), filter 800ms ease", pointerEvents: leaving ? "none" : "auto" } },
        React.createElement(SplashView, { e: p }));
}
// ---------- Pluie de verdure au ralenti (sur tout le site) ----------
function LeafRain({ count = 18 }) {
    let seed = 11;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const greens = ["#3e6b31", "#4f7d3d", "#6da252", "#8cbf6e", "#a8d37f"];
    const shapes = [
        "M5 19 C 5 10 10 5 19 5 C 19 14 14 19 5 19 Z",
        "M12 2 C 18 8 19 15 12 22 C 5 15 6 8 12 2 Z",
        "M3 12 C 6 5 15 3 21 6 C 20 14 12 20 3 12 Z",
    ];
    const veins = ["M6 18 C 9 13 12 10 18 6", "M12 4 L12 20", "M5 12 C 10 10 15 8 19 7"];
    const leaves = Array.from({ length: count }, (_, i) => {
        const size = 14 + rnd() * 22, far = size < 22;
        const fall = 22 + rnd() * 20;               // 22 à 42 s pour traverser l'écran
        const sh = i % shapes.length;
        return React.createElement("span", { key: i, style: { position: "absolute", top: 0, left: (rnd() * 98).toFixed(1) + "%", width: size + "px", height: size + "px", "--drift": ((rnd() - 0.5) * 140).toFixed(0) + "px", "--op": (far ? 0.5 : 0.85).toFixed(2), opacity: 0, animation: `lmvRainFall ${fall.toFixed(1)}s linear ${(-rnd() * fall).toFixed(1)}s infinite`, willChange: "transform", filter: far ? "blur(0.6px)" : "drop-shadow(0 3px 4px rgba(0,0,0,.45))" } },
            React.createElement("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", style: { display: "block", width: "100%", height: "100%", "--sway": (14 + rnd() * 26).toFixed(0) + "px", "--tilt": (20 + rnd() * 50).toFixed(0) + "deg", animation: `lmvRainSway ${(4.5 + rnd() * 4).toFixed(1)}s ease-in-out ${(-rnd() * 6).toFixed(1)}s infinite alternate` } },
                React.createElement("path", { d: shapes[sh], fill: greens[i % greens.length] }),
                React.createElement("path", { d: veins[sh], stroke: "#1f3d18", strokeOpacity: "0.5", strokeWidth: "0.9", strokeLinecap: "round", fill: "none" })));
    });
    return React.createElement("div", { "aria-hidden": "true", className: "lmv-rain pointer-events-none fixed inset-0 z-0 overflow-hidden" }, leaves);
}
function Root() {
    const [splashDone, setSplashDone] = useState(false);
    return React.createElement(React.Fragment, null,
        React.createElement(App, null),
        React.createElement(LeafRain, null),
        !splashDone && React.createElement(Splash, { onDone: () => setSplashDone(true) }));
}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(Root, null));

