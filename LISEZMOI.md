# Invitation · Saturnin & Lauricia · 19 décembre 2026

## Contenu du dossier

```
site/
├── index.html      ← tous les textes du site
├── css/style.css   ← couleurs, polices, mise en page
├── js/main.js      ← réglages : date du compte à rebours, coordonnées GPS des lieux
└── img/            ← photos et ornements (extraits de la carte)
```

## Personnaliser

| Je veux changer…                       | Où                                                                  |
|----------------------------------------|---------------------------------------------------------------------|
| Un texte (familles, versets, histoire) | `index.html`, chercher le texte et le remplacer                     |
| Le plan de l'église                    | `js/main.js`, `eglise: { lat: …, lng: … }`                         |
| Le lieu de la réception                | `js/main.js`, `reception: { lat: …, lng: … }`                       |
| La date du compte à rebours            | `js/main.js`, `dateMariage` (heure GMT = heure de Ouagadougou)      |
| Une photo                              | remplacer le fichier dans `img/` **en gardant le même nom** (galerie : `galerie-1.jpg`, `galerie-2.jpg`) |
| Les couleurs                           | `css/style.css`, en haut (`--or`, `--ivoire`, `--rouge`…)            |

**Récupérer les coordonnées d'un lieu :** ouvrir Google Maps, appuyer longuement sur le lieu, puis copier les deux nombres affichés (par exemple `12.3340515, -1.480503`).
Si les coordonnées d'un lieu valent `null`, le site affiche « Plan disponible prochainement » à la place de la carte.

### Textes proposés pour « Notre histoire »
Le site affiche la proposition A. Pour en changer, remplacez le texte dans `index.html` (section `id="histoire"`).

- **A, poétique :** « Deux chemins, une même promesse. Entourés de nos familles et de ceux que nous aimons, nous avons choisi de nous dire oui, pour la vie. Votre présence à nos côtés en ce jour béni sera notre plus belle joie. »
- **B, spirituelle :** « Par la grâce de Dieu, nos deux familles n'en feront bientôt plus qu'une. Nous serions honorés de partager avec vous la joie de ce jour où nous nous dirons oui, devant Dieu et devant les hommes. »
- **C, courte :** « Un oui pour la vie. Nous avons hâte de le célébrer avec vous. »
- **D, votre vraie histoire :** envoyez-moi quelques faits (rencontre, demande en mariage…) et je la rédige.

## Mettre en ligne sur GitHub Pages (gratuit)

1. Créez un compte sur [github.com](https://github.com), puis un **nouveau dépôt public**, par exemple `mariage`.
2. Dans le dépôt, choisissez **Add file › Upload files**, puis glissez **le contenu** du dossier `site/` (index.html, css, js, img). Validez avec **Commit changes**.
3. Ouvrez **Settings › Pages**. Sous « Branch », choisissez `main` et `/ (root)`, puis **Save**.
4. Une à deux minutes plus tard, le site est en ligne à l'adresse `https://VOTRE-NOM.github.io/mariage/`.
5. **Aperçu WhatsApp :** dans `index.html`, remplacez `https://ADRESSE-DU-SITE/img/apercu.jpg` par l'adresse réelle, par exemple `https://VOTRE-NOM.github.io/mariage/img/apercu.jpg`. Sans cette adresse complète, WhatsApp n'affiche pas l'image de la carte dans l'aperçu du lien.

## Nom de domaine personnalisé (payant)

Un nom de domaine ne peut contenir **ni espace, ni « & », ni apostrophe**. Voici des idées :
- `saturnin-et-lauricia.com`
- `saturnin-lauricia.com`
- `mariage-saturnin-lauricia.com`

Ces noms coûtent environ 10 à 15 € par an chez Namecheap, OVH ou Porkbun. Vérifiez d'abord qu'ils sont disponibles sur le site du vendeur.

Une fois le nom acheté :
1. **Dans GitHub,** ouvrez **Settings › Pages › Custom domain**, saisissez `www.saturnin-et-lauricia.com`, puis **Save**. Cochez ensuite **Enforce HTTPS** dès que l'option apparaît.
2. **Chez le vendeur du domaine,** dans la zone DNS :
   - ajoutez un enregistrement **CNAME** : `www` vers `VOTRE-NOM.github.io` ;
   - ajoutez quatre enregistrements **A** sur `@`, vers `185.199.108.153`, `185.199.109.153`, `185.199.110.153` et `185.199.111.153`.
3. Mettez à jour l'adresse de l'aperçu WhatsApp (étape 5 ci-dessus) avec le nouveau domaine.

La prise en compte du DNS prend de quelques minutes à 24 h.

## Tester sur votre ordinateur

Depuis le dossier `site/`, lancez :
```bash
python3 -m http.server 8000
```
Ouvrez ensuite http://localhost:8000. L'enveloppe ne s'affiche qu'une fois par session : pour la revoir, ouvrez un nouvel onglet en navigation privée.
