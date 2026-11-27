# Fluent Coach

Un coach de langue quotidien pensé pour l'iPhone : 20 minutes par jour pour devenir fluide en anglais au travail (et dans 7 autres langues). **100 % gratuit** : l'IA tourne sur ton PC avec [Ollama](https://ollama.com), aucune clé API, aucun abonnement.

## La séance du jour

| Étape | Durée | Ce que tu fais |
|---|---|---|
| Mots du jour | 3 min | 5 expressions pro avec audio, prononciation et exemple |
| Révision | 5 min | Cartes à répétition espacée (l'appli choisit quand les revoir) |
| Shadowing | 3 min | Écoute, répète, imite ; mode dictée pour l'oreille |
| Conversation | 7 min | Jeu de rôle au travail, chaque phrase corrigée par l'IA |
| Défi 60 s | 2 min | Parler une minute sans s'arrêter, puis bilan |

En plus : 4 mini-jeux (quiz éclair, phrase à trous, paires, écoute), XP et niveaux, 12 badges, calendrier d'activité, carnet de mots et d'erreurs, outil « Comment dire ? », correcteur d'email pro, thème clair/sombre.

## Lancer l'appli avec l'IA gratuite (PC Windows)

1. Installer [Node.js](https://nodejs.org) (LTS) et [Ollama](https://ollama.com/download).
2. Double-cliquer sur **`start.bat`**. La première fois, il télécharge le modèle `qwen2.5:3b` (~1,9 Go).
3. Sur le PC : ouvrir `http://localhost:8080`.
4. Sur l'iPhone (même Wi-Fi) : ouvrir l'adresse `http://192.168.x.x:8080` affichée par `start.bat`, puis Partager → **Sur l'écran d'accueil**.
   Si Windows demande l'accès réseau pour Node.js, autorise les **réseaux privés**.

Le modèle `qwen2.5:3b` tient dans 16 Go de RAM et répond en quelques secondes sur un processeur portable. Ferme les applis gourmandes (navigateur avec beaucoup d'onglets, Teams…) pour qu'il reste fluide. Tu peux en essayer un autre dans Profil → Réglages (par ex. `gemma3:4b`, après `ollama pull gemma3:4b`).

## Sans le PC

Sur GitHub Pages (Settings → Pages → `main` / root), l'appli marche aussi sans IA : révisions, jeux, shadowing, pack de 40 expressions pro, voix de l'iPhone. La progression est gardée dans le navigateur.

## Fichiers

- `index.html` : toute l'appli (une seule page, sans dépendances)
- `server.js` : petit serveur local qui sert l'appli et relaie l'IA d'Ollama vers l'iPhone
- `start.bat` : lance Ollama, télécharge le modèle si besoin et démarre le serveur

Astuce : ajoute le clavier anglais sur l'iPhone, puis utilise la touche micro du clavier pour dicter tes réponses.
