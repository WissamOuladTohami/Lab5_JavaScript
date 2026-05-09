# 📚 Bibliothèque App — Express + EJS (Dark UI)

Application web simple pour gérer **Auteurs** ✍️ et **Livres** 📖 avec une interface **dark moderne**, animations douces et quelques emojis ✨.

---

## 🧭 Sommaire

- 🚀 Démarrage rapide
- 🧱 Stack & dépendances
- 🗂️ Structure du projet
- 🧩 Routes principales
- 🛢️ Base de données (PostgreSQL)
- 🎨 UI / Front
- 🧯 Dépannage

---

## 🚀 Démarrage rapide

### 1) Prérequis ✅

- Node.js (projet en ES Modules)
- PostgreSQL (base + tables)

### 2) Installation 📦

```bash
npm install
```

### 3) Configuration 🔐

Crée / complète le fichier `.env` à la racine (déjà présent dans ce repo) :

```env
DB_USER=postgres
DB_HOST=localhost
DB_DATABASE=bibliotheque
DB_PASSWORD=your_password
DB_PORT=5432
PORT=3000
```

### 4) Lancer le projet ▶️

Mode dev (recommandé) :

```bash
npm run dev
```

Mode production :

```bash
npm start
```

Puis ouvre :

- `http://localhost:3000` 🏠
- `http://localhost:3000/livres` 📚
- `http://localhost:3000/auteurs` ✍️

---

## 🧱 Stack & dépendances

- **Express** (serveur web)
- **EJS** (templates)
- **pg** (PostgreSQL)
- **dotenv** (variables d’environnement)
- **nodemon** (dev)

Scripts NPM :

- `npm run dev` — reload automatique
- `npm start` — exécute `app.js`

---

## 🗂️ Structure du projet

```
bibliotheque-app/
├─ app.js
├─ config/
│  └─ db.js
├─ controllers/
│  ├─ auteurController.js
│  └─ livreController.js
├─ models/
│  ├─ auteurModel.js
│  └─ livreModel.js
├─ routes/
│  ├─ auteurRoutes.js
│  └─ livreRoutes.js
├─ public/
│  ├─ css/
│  │  └─ style.css
│  └─ js/
│     └─ main.js
└─ views/
   ├─ partials/
   │  ├─ header.ejs
   │  ├─ navigation.ejs
   │  └─ footer.ejs
   └─ pages/
      ├─ accueil.ejs
      ├─ 404.ejs
      ├─ error.ejs
      ├─ auteurs/
      │  ├─ liste.ejs
      │  ├─ details.ejs
      │  ├─ ajouter.ejs
      │  └─ modifier.ejs
      └─ livres/
         ├─ liste.ejs
         ├─ details.ejs
         ├─ ajouter.ejs
         └─ modifier.ejs
```

---

## 🧩 Routes principales

### 🏠 Accueil

- `GET /` — page d’accueil

### ✍️ Auteurs

- `GET /auteurs` — liste des auteurs
- `GET /auteurs/ajouter` — formulaire d’ajout
- `POST /auteurs/ajouter` — création
- `GET /auteurs/:id` — détails + livres de l’auteur
- `GET /auteurs/:id/modifier` — formulaire de modification
- `POST /auteurs/:id/modifier` — update
- `POST /auteurs/:id/supprimer` — suppression

### 📚 Livres

- `GET /livres` — liste des livres
- `GET /livres/recherche?q=...` — recherche
- `GET /livres/ajouter` — formulaire d’ajout
- `POST /livres/ajouter` — création
- `GET /livres/:id` — détails
- `GET /livres/:id/modifier` — formulaire de modification
- `POST /livres/:id/modifier` — update
- `POST /livres/:id/supprimer` — suppression

---

## 🛢️ Base de données (PostgreSQL)

Le projet attend 2 tables :

- `auteurs`
- `livres` (avec `auteur_id` relié à `auteurs.id`)

Notes importantes ⚠️

- La page `/livres` fait un `JOIN` sur `auteurs` : il faut des auteurs existants pour afficher proprement les livres.
- Si ta base n’a pas encore les tables, crée-les avant de démarrer l’app.

---

## 🎨 UI / Front

- Styles : `public/css/style.css` 🌑 (dark modern + animations)
- JS : `public/js/main.js` ✨
  - confirmation avant suppression (`data-confirm`)
  - petit “sparkle” emoji au clic sur un bouton (désactivé si *prefers-reduced-motion*)

---

## 🧯 Dépannage

### Page blanche / erreur 500 😵‍💫

- Vérifie `.env` (identifiants Postgres)
- Vérifie que PostgreSQL tourne
- Vérifie que les tables existent (`auteurs`, `livres`)

### Rien dans /livres ou /auteurs 📭

- Ajoute d’abord un auteur ✍️, puis un livre 📚 (un livre référence un auteur)

### Port déjà utilisé 🔌

- Change `PORT` dans `.env` (ex: `PORT=3001`)

---

## 🌟 Idées d’amélioration (si tu veux aller plus loin)

- ✅ Validation côté serveur (champs obligatoires, formats)
- 🔐 Protection CSRF pour les formulaires
- 📄 Pagination + tri
- 🔍 Recherche côté auteurs aussi

---

## 🎥 Vidéo Démonstratif :

https://github.com/user-attachments/assets/97182c4a-ac7a-4f0e-b5fc-176a74307eab




