// Catalogue des bouquets
// Les bouquets sont chargés depuis data/bouquets.json, puis affichés dans la page.

const liste = document.querySelector('#liste-bouquets');
const filtres = document.querySelector('#filtres');

let bouquets = [];

function echapperHtml(valeur) {
  return String(valeur).replace(/[&<>"']/g, (caractere) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[caractere]);
}

function formaterPrix(prix) {
  return prix.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });
}

function carte(bouquet) {
  return `
    <li class="overflow-hidden rounded-2xl bg-creme shadow-sm">
      <img src="${echapperHtml(bouquet.image)}" alt="${echapperHtml(bouquet.alt)}" class="aspect-4/3 w-full object-cover" width="480" height="360">
      <div class="p-6">
        <h3 class="font-titre text-xl font-bold">${echapperHtml(bouquet.nom)}</h3>
        <p class="mt-2 text-sm text-encre/80">${echapperHtml(bouquet.description)}</p>
        <div class="mt-6 flex items-center justify-between">
          <p class="text-lg font-semibold text-bordeaux">${echapperHtml(formaterPrix(bouquet.prix))}</p>
          <a href="https://boutique.fleurs-roussel.fr/?bouquet=${encodeURIComponent(bouquet.id)}" class="font-semibold text-framboise underline-offset-4 hover:underline">
            Commander<span class="sr-only"> le bouquet ${echapperHtml(bouquet.nom)}</span>
          </a>
        </div>
      </div>
    </li>`;
}

function afficher(occasion) {
  const choisis = occasion === 'toutes'
    ? bouquets
    : bouquets.filter((b) => b.occasions.includes(occasion));
  liste.innerHTML = choisis.map(carte).join('');
}

filtres.addEventListener('click', (evenement) => {
  const bouton = evenement.target.closest('button');
  if (!bouton) return;
  filtres.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === bouton));
  afficher(bouton.dataset.occasion);
});

async function charger() {
  const reponse = await fetch('data/bouquets.json');
  if (!reponse.ok) {
    throw new Error(`Impossible de charger le catalogue (${reponse.status})`);
  }
  const donnees = await reponse.json();
  bouquets = donnees.bouquets;
  filtres.closest('fieldset').disabled = false;
}

charger();
