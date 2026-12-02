# Prompts de rédaction des bouquets

## Prompt utilisé

À partir des notes de la cliente présentes dans `data/bouquets.json`, rédiger pour chaque bouquet :

- Une description courte et naturelle en français.
- Un texte alternatif (`alt`) qui décrit précisément le bouquet.

Règles à respecter :

- Utiliser uniquement les informations présentes dans les notes.
- Ne pas inventer de fleurs, de couleurs, de provenance ou de services.
- Ne pas publier d'informations personnelles concernant les clients.
- Ne pas reprendre les promotions expirées.
- Mentionner les périodes de disponibilité lorsqu'elles sont indiquées.
- Rédiger des textes clairs, utiles et adaptés aux visiteurs du site.
- L'alt doit décrire l'image, sans accumulation de mots-clés.

## Tableau de vérification

| Bouquet | Description vérifiée | Alt vérifié | Contrôle |
|---|---|---|---|
| Bouquet du marché | Oui | Oui | Conforme aux notes |
| Roses anciennes | Oui | Oui | Anecdote personnelle exclue |
| Champêtre | Oui | Oui | Conforme aux notes |
| Douceur de maman | Oui | Oui | Promotion expirée exclue |
| Blanc pur | Oui | Oui | Conforme aux notes |
| Le petit mot | Oui | Oui | Conforme aux notes |
| Soleil d'automne | Oui | Oui | Disponibilité saisonnière indiquée |
| Hommage | Oui | Oui | Conforme aux notes |
| Bienvenue bébé | Oui | Oui | Condition de livraison conservée |
| Pivoine poudrée | Oui | Oui | Disponibilité saisonnière indiquée |
| Orchidée blanche | Oui | Oui | Conseils d'entretien vérifiés |
| Coup de cœur | Oui | Oui | Conforme aux notes |

## Vérification finale

Les descriptions et les textes alternatifs ont été relus et comparés aux notes de la cliente dans `data/bouquets.json`. Les informations personnelles et les promotions expirées ont été exclues.