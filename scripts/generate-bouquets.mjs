import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataPath = path.join(root, 'data', 'bouquets.json');
const htmlPath = path.join(root, 'bouquets.html');

function echapperHtml(valeur) {
  return String(valeur).replace(/[&<>"']/g, (caractere) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[caractere]);
}

function carte(bouquet) {
  return `          <li class="overflow-hidden rounded-2xl bg-creme shadow-sm">
            <img src="${echapperHtml(bouquet.image)}" alt="${echapperHtml(bouquet.alt)}" class="aspect-4/3 w-full object-cover" width="480" height="360">
            <div class="p-6">
              <h3 class="font-titre text-xl font-bold">${echapperHtml(bouquet.nom)}</h3>
              <p class="mt-2 text-sm text-encre/80">${echapperHtml(bouquet.description)}</p>
              <div class="mt-6 flex items-center justify-between">
                <p class="text-lg font-semibold text-bordeaux">${echapperHtml(Number(bouquet.prix).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' }))}</p>
                <a href="https://boutique.fleurs-roussel.fr/?bouquet=${encodeURIComponent(bouquet.id)}" class="font-semibold text-framboise underline-offset-4 hover:underline">
                  Commander<span class="sr-only"> le bouquet ${echapperHtml(bouquet.nom)}</span>
                </a>
              </div>
            </div>
          </li>`;
}

function remplacerZone(html, nom, contenu) {
  const marqueurs = new RegExp(`(<!-- generated:${nom}:start -->)[\\s\\S]*?(<!-- generated:${nom}:end -->)`);
  if (!marqueurs.test(html)) {
    throw new Error(`Marqueurs de génération manquants pour « ${nom} » dans bouquets.html`);
  }
  return html.replace(marqueurs, (_, debut, fin) => `${debut}\n${contenu}\n          ${fin}`);
}

const donnees = JSON.parse(await readFile(dataPath, 'utf8'));
if (!Array.isArray(donnees.occasions) || !Array.isArray(donnees.bouquets)) {
  throw new TypeError('data/bouquets.json doit contenir les tableaux « occasions » et « bouquets »');
}

const boutons = [{ id: 'toutes', libelle: 'Toutes' }, ...donnees.occasions]
  .map((occasion) => `            <button type="button" data-occasion="${echapperHtml(occasion.id)}"
              class="rounded-full border-2 border-framboise px-4 py-1 text-sm font-semibold text-framboise aria-pressed:bg-framboise aria-pressed:text-white"
              aria-pressed="${occasion.id === 'toutes'}">${echapperHtml(occasion.libelle)}</button>`)
  .join('\n');
const cartes = donnees.bouquets.map(carte).join('\n');

const html = await readFile(htmlPath, 'utf8');
const htmlGenere = remplacerZone(
  remplacerZone(html, 'filters', boutons),
  'cards',
  cartes,
);

if (htmlGenere !== html) {
  await writeFile(htmlPath, htmlGenere);
}
