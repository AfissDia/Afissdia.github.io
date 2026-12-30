# Portfolio - Afiss DIA

Version 11 : site statique pour GitHub Pages.

## Aperçu local
Depuis la racine : `python3 -m http.server 8080 --bind 127.0.0.1`.

## Structure
- index.html : accueil et sélection de projets
- projects/ : études de cas
- assets/css/ : identité visuelle
- assets/js/ : filtres, thèmes et choix de langue
- assets/images/ et assets/documents/ : futurs visuels et documents

Les liens correspondent aux dépôts fournis par Afiss. La sélection privilégie la cybersécurité. Les projets académiques ne sont pas présentés comme des expériences professionnelles. Avant publication, valider les descriptions, les intitulés de formation, le CV et les coordonnées publiques. Ajouter uniquement des captures vérifiées et anonymisées.

Publication : GitHub Pages, branche main, racine du dépôt. Aucun backend, compte utilisateur ou secret nécessaire.

## Personnalisation V3

Photo fournie par Afiss, coordonnées publiques validées (email et LinkedIn), présentation du parcours à partir du CV communiqué. Le CV original et son numéro de téléphone ne sont pas inclus. Les dates/intitulés doivent être confirmés avant publication. Les logos institutionnels et les captures de projets restent à intégrer à partir de fichiers authentiques autorisés ; aucun logo factice n'est utilisé.

## V4 : images AEGIS SOC

Copier les cinq captures choisies dans assets/images/aegis-soc/ (leurs noms sont conservés). Elles ne sont pas incluses dans l'archive car seules leurs références ont été fournies. Vérifier visuellement chacune avant toute publication : pas de secrets, données personnelles ou informations de configuration sensibles. Les images absentes ne sont pas affichées.

Profil TryHackMe : lien public, sans classement ou statistiques non vérifiés.

## V5

Deux nouvelles galeries : DataHelix (architecture et flux de journaux) et Souveraineté Cloud (inventaire, planning, tests et dashboard). Les images sont volontairement absentes de l'archive. Le script import-visuels.sh copie uniquement les fichiers explicitement sélectionnés depuis les dossiers de projets locaux, sans modifier les sources. Contrôler chaque image avant publication.

## V6

Nouvelle fiche scientifique : TER M2 FSI, cryptographie homomorphe Ring-LWE avec OpenFHE, d’après le README fourni. Les objectifs ne sont pas assimilés à des résultats mesurés. Pas de lien GitLab publié sans confirmation. Les liens documentaires des fiches pointent vers des dépôts connus ou vers une preuve locale visible après import des captures. Les liens détaillés non vérifiés seront complétés lors de la revue Git.

## V7

Souveraineté Cloud : trois architectures originales et dashboard de migration. TER : prototype Condorcet et trois séries de mesures extraites des CSV communiqués, avec limites méthodologiques ; graphiques originaux après import. Les 18 visuels sont copiés localement via bash import-visuels.sh ; les fichiers sources ne sont pas modifiés. Vérifier les droits de diffusion du travail collectif et les informations visibles dans les graphiques et captures avant publication. Aucun rapport privé ni CSV brut ajouté.

## V8

La fiche sur les canaux auxiliaires distingue le projet universitaire de 2022 et le poster scientifique AMU de 2024-2025. Les conclusions sont limitées à la comparaison présentée dans le poster. Le PDF original, contenant notamment un QR code et des éléments de travail collectif, n’est pas inclus dans le site ; diffusion à confirmer. Titres et ponctuation harmonisés.

## V9

Ajout de la fiche cybersécurité industrielle (TER M1 FSI), du filtre OT / ICS et de deux blocs de compétences OT et IA / cryptographie. Schéma conceptuel original intégré en HTML/CSS. Aucun document universitaire protégé importé. Les liens GitHub des dépôts OpenFHE et Industrial-Cybersecurity restent à confirmer après autorisation de diffusion et passage en public.

## V10

Ajout de la fiche Elastic SOC, badges techniques locaux sur les études de cas, correction de la formation UCAD (2022-2024) et mise à jour des liens AtlasCloud et OSINT à partir de la liste de dépôts publics fournie. Les deux dépôts privés restent sans lien. Les nouveaux visuels et logos seront intégrés après sélection et vérification.

## V11

Les 18 visuels locaux sont importés avec bash import-visuels.sh. Les 13 nouveaux visuels sélectionnés dans les dépôts personnels publics sont importés séparément avec bash import-visuels-github.sh. Les fichiers déjà présents ne sont pas remplacés par ce dernier script. Vérifier les droits de diffusion, les identifiants, les données personnelles et les informations sensibles avant publication. Les visuels absents sont masqués.

Le poster original n’est pas inclus. Après autorisation de diffusion et vérification du QR code, des illustrations et des droits collectifs, placer la version approuvée dans assets/documents/poster-sca.pdf. Le lien apparaît automatiquement lors d’un aperçu via HTTP. Aucun document protégé n’est copié.
