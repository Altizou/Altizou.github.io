/* ===== À MODIFIER ===== */
// Pour ajouter un lien de projet : remplir "demo" (site en ligne) et/ou "code" (dépôt GitHub). Laisser "" tant qu’il n’existe pas.
const PROJECTS = [
  {t:"Gestion de station-service (web)", d:"Application web pour organiser les activités d’une station-service.", f:["Gestion des carburants","Gestion des clients","Gestion des fournisseurs","Gestion des pompistes","Gestion des ventes"], k:["PHP","MySQL","HTML","CSS","JavaScript"], demo:"", code:""},
  {t:"Gestion de station-service (desktop)", d:"Application de bureau pour gérer une station-service, avec authentification sécurisée.", f:["Gestion des utilisateurs","Authentification sécurisée","Carburants, clients, fournisseurs","Pompistes et ventes"], k:["C#",".NET 8","Avalonia UI","MySQL","BCrypt"], demo:"", code:""},
  {t:"Tri automatique de fichiers", d:"Programme qui range les fichiers selon leur extension et leur catégorie.", f:[], k:["Python"], demo:"", code:""},
  {t:"Automatisation avec C#", d:"Projet de programmation consacré à l’automatisation de tâches informatiques.", f:[], k:["C#"], demo:"", code:""},
  {t:"Gestion de parking", d:"Conception d’un système de gestion de parking : modélisation des données avec MCD, MLD et MPD.", f:[], k:["Merise","MCD","MLD","MPD"], demo:"", code:""},
  {t:"Site e-commerce", d:"Plateforme de commerce en ligne avec présentation et organisation des produits.", f:[], k:["JavaScript","React.js","Next.js"], demo:"", code:""}
];

const SKILLS = [
  ["Développement front-end",["HTML5","CSS3","JavaScript","TypeScript","React.js","Next.js","Tailwind CSS"]],
  ["Développement back-end",["PHP","Python","Flask","C#","Java","NestJS"]],
  ["Bases de données",["MySQL","PostgreSQL","SQL"]],
  ["Développement logiciel",["C#",".NET 8","Avalonia UI","Programmation orientée objet"]],
  ["Outils et environnements",["Visual Studio Code","Git","GitHub","Ubuntu Linux","Windows","Apache","Visual Paradigm","Cisco Packet Tracer"]]
];

const FAV = [
  ["Front-end",["HTML","CSS","JavaScript","TypeScript","React","Next.js","Tailwind CSS"]],
  ["Back-end",["PHP","Python","Flask","C#","Java","NestJS"]],
  ["Database",["MySQL","PostgreSQL"]],
  ["Tools",["Git","GitHub","VS Code","Ubuntu"]]
];
/* ====================== */

const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const icons = ["M3 3h18v18H3zM8 8h8v8H8z","M3 4h18v12H3zM8 20h8M12 16v4","M4 4h16v16H4zM4 9h16M9 9v11","M8 3 3 8l5 5M16 21l5-5-5-5","M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5","M6 2h12v20H6zM10 18h4"];

document.getElementById("skills").innerHTML = SKILLS.map((s,i)=>
  `<article class="card skill"><header>${esc(s[0])}<em>${String(i+1).padStart(2,"0")}</em></header><ul>${s[1].map(x=>`<li>${esc(x)}</li>`).join("")}</ul></article>`).join("");

document.getElementById("projects").innerHTML = PROJECTS.map((p,i)=>{
  const links = (p.demo||p.code)
    ? `<div class="plinks">${p.demo?`<a href="${esc(p.demo)}" target="_blank" rel="noopener">Voir le projet</a>`:""}${p.code?`<a href="${esc(p.code)}" target="_blank" rel="noopener">Code source</a>`:""}</div>`
    : `<div class="plinks"><span>Lien bientôt disponible</span></div>`;
  return `<article class="card proj"><div class="proj-top"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[i%icons.length]}"/></svg><code>PRJ.${String(i+1).padStart(3,"0")}</code></div>
  <h3>${esc(p.t)}</h3><p>${esc(p.d)}</p>${p.f.length?`<ul>${p.f.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
  <div class="chips">${p.k.map(x=>`<span class="chip">${esc(x)}</span>`).join("")}</div>${links}</article>`;
}).join("");

document.getElementById("fav").innerHTML = FAV.map(f=>
  `<div><b>${esc(f[0])}</b>${f[1].map(x=>`<span class="chip">${esc(x)}</span>`).join("")}</div>`).join("");

// Texte tapé une seule fois à l’ouverture
const TEXT = "> Développeur passionné par les applications web modernes et le développement logiciel. Qualité du code, design et expérience utilisateur.";
const el = document.getElementById("typed");
if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = TEXT; }
else { let i = 0; (function tick(){ el.textContent = TEXT.slice(0, ++i); if (i < TEXT.length) setTimeout(tick, 28); })(); }
