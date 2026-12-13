# Majestic Claws

Site vitrine de Majestic Claws, nail artist à Lambesc (Anti Basic Nail Club).
Site statique : HTML, CSS et un fichier JavaScript, sans dépendance ni étape de build.

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html` | Page d'accueil (FR, bascule EN intégrée) |
| `app.js` | Menu mobile, choix de langue, curseur, chargement de la police manuscrite |
| `mentions-legales.html` | Mentions légales et confidentialité (non indexée) |
| `404.html` | Page d'erreur |
| ``, `` | Visuels WebP en plusieurs tailles, polices hébergées localement |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Référencement (Google et moteurs IA) |
| `.htaccess` | Configuration Apache (OVH) : HTTPS, cache, compression, en-têtes de sécurité |
| `_headers`, `vercel.json` | Même configuration pour Netlify, Cloudflare Pages ou Vercel |

## Mise en ligne

**Hébergement OVH (mutualisé) :** déposer tout le contenu du dépôt à la racine du dossier `www` (FTP ou déploiement Git OVH). Le fichier `.htaccess` gère la redirection HTTPS, le cache et la sécurité.

**Netlify, Cloudflare Pages ou Vercel :** connecter le dépôt GitHub, sans commande de build, dossier de publication `/`.

**GitHub Pages :** fonctionne aussi, mais n'applique pas les en-têtes de sécurité ni le cache longue durée. Ajouter un fichier `CNAME` contenant le nom de domaine.

## Domaine

Le site est configuré pour `https://majesticlaws.fr/`. Si le domaine est différent, remplacer `majesticlaws.fr` dans :
`index.html`, `mentions-legales.html`, `sitemap.xml`, `robots.txt`, `llms.txt`, `.htaccess`.

## Liens externes

- Réservation : https://calendly.com/majestic-claws
- Instagram : https://www.instagram.com/majesticclaws/

## Après la mise en ligne

1. Déclarer le site dans Google Search Console et envoyer `sitemap.xml`.
2. Créer la fiche Google Business Profile (catégorie « Prothésiste ongulaire », adresse masquée, lien du site et de Calendly).
3. Ajouter le lien du site dans la bio Instagram.
4. Vérifier le score sur https://pagespeed.web.dev/

## Modifier une photo

Chaque photo existe en 3 largeurs (360, 480 et 720 px, format 4:5, WebP). Remplacer les trois fichiers en gardant les mêmes noms.
