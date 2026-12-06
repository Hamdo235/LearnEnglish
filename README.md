# HamdoLearn

Un coach de langue quotidien pensé pour l'iPhone : 20 minutes par jour pour devenir fluide en anglais au travail (et dans 7 autres langues). **100 % gratuit et autonome** : l'appli tourne sur le téléphone, sans PC, sans abonnement.

## La séance du jour

| Étape | Durée | Ce que tu fais |
|---|---|---|
| Mots du jour | 3 min | 5 expressions pro avec audio, prononciation et exemple |
| Révision | 5 min | Cartes à répétition espacée (l'appli choisit quand les revoir) |
| Shadowing | 3 min | Écoute, répète au micro : l'appli note ta prononciation |
| Conversation | 7 min | Jeu de rôle au travail à la voix, chaque phrase corrigée |
| Défi 60 s | 2 min | Parle une minute, l'appli transcrit et te donne un bilan |

**Simple à suivre** : un seul bouton « Commencer ma séance » enchaîne les étapes, avec une version express de 5 minutes les jours chargés. Un rappel quotidien s'ajoute au Calendrier de l'iPhone.

**Le Prof** : un enseignant IA bilingue. Il parle surtout anglais, explique en français quand tu bloques, et connaît ta progression (mots, erreurs, scores, activité). Un bouton « Pourquoi ? » sur chaque correction l'interroge directement.

**Mode vocal** : un vrai appel avec le prof. Tu parles, l'appli détecte ta pause, transcrit (Whisper), et le prof répond à voix haute avec une voix naturelle (Orpheus, via Groq). Il corrige tes erreurs à l'écran et t'explique en français si tu bloques.

**Astuces de francophone** : 125 règles et raccourcis (le circonflexe = un s caché, é- = s-, g = w, la logique des particules up/out/off, faux amis, -ed, pluriels…), avec exemples audio, recherche et suivi de ce que tu connais. Le prof peut approfondir ou te tester sur chacune.

**Shadowing guidé** : écoute lente, puis 3 répétitions en même temps que la voix, puis enregistrement noté.

En plus : 4 mini-jeux (quiz éclair, phrase à trous, paires, écoute), XP et niveaux, 12 badges, calendrier d'activité, carnet de mots et d'erreurs, outil « Comment dire ? », correcteur d'email pro, thème clair/sombre.

## L'IA (gratuite)

- **Groq** (en ligne) : conversation, corrections et transcription de la voix (Whisper). Crée une clé gratuite sur [console.groq.com/keys](https://console.groq.com/keys), sans carte bancaire, puis colle-la dans l'appli. La clé reste uniquement sur ton téléphone, elle n'est jamais envoyée sur GitHub.
- **IA de l'iPhone** (hors ligne) : un petit modèle (Qwen 2.5 1.5B ou Llama 3.2 1B, ~1 Go) téléchargé une fois et exécuté dans Safari grâce à WebGPU. Il prend le relais quand tu n'as pas de réseau.

Sans IA, l'appli marche quand même : révisions, jeux, shadowing, pack de 40 expressions pro, voix de l'iPhone.

## Installer sur l'iPhone

1. Activer GitHub Pages : *Settings → Pages → Source : Deploy from a branch → `main` / root*.
2. Ouvrir `https://hamdo235.github.io/LearnEnglish/` dans Safari.
3. Partager → **Sur l'écran d'accueil**.
4. Ouvrir l'appli, coller la clé Groq dans la carte « Active ton coach IA ».

La progression est gardée dans l'appli sur le téléphone.
