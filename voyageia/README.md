# 🌍 VoyageIA — Site de voyage alimenté par l'IA Claude

> Un site web de planification de voyages personnalisés, inspiré d'Opodo.fr,
> utilisant l'IA Claude d'Anthropic pour générer des itinéraires sur mesure.

---

## 📋 Prérequis

Avant de commencer, installe ces outils :

1. **Node.js** (version 18 ou plus) → https://nodejs.org
   - Vérifie l'installation : `node --version`

2. **Git** → https://git-scm.com
   - Vérifie : `git --version`

3. **Un compte Anthropic** → https://console.anthropic.com
   - Pour obtenir ta clé API Claude

---

## 🚀 Installation et lancement en local

### Étape 1 — Cloner ou télécharger le projet
```bash
cd bureau  # Va sur ton Bureau
# Si tu as le dossier : entre dedans
cd voyageia
```

### Étape 2 — Installer les dépendances
```bash
npm install
```
> ⏳ Patiente 1-2 minutes, npm télécharge toutes les librairies

### Étape 3 — Configurer la clé API
```bash
# Copie le fichier d'exemple
cp .env.local.example .env.local

# Ouvre .env.local avec un éditeur de texte et remplace :
# ANTHROPIC_API_KEY=ta_cle_ici
# par ta vraie clé depuis https://console.anthropic.com
```

### Étape 4 — Lancer en développement
```bash
npm run dev
```
> ✅ Ouvre http://localhost:3000 dans ton navigateur

---

## 📁 Structure du projet expliquée

```
voyageia/
├── app/
│   ├── layout.jsx          → Cadre général (polices, métadonnées)
│   ├── page.jsx            → Page d'accueil (/)
│   ├── globals.css         → Styles globaux
│   ├── api/
│   │   └── travel/
│   │       └── route.js    → API qui appelle Claude ← ICI la magie IA
│   └── results/
│       └── page.jsx        → Page de résultats (/results)
├── components/
│   ├── Header.jsx          → Navigation fixe
│   ├── SearchForm.jsx      → Formulaire + destinations populaires
│   └── Footer.jsx          → Pied de page
├── config/
│   └── affiliates.js       → Liens partenaires (Booking, Skyscanner...)
├── .env.local              → Clé API (NE PAS partager !)
├── .env.local.example      → Modèle du fichier .env.local
├── next.config.js          → Config Next.js
├── tailwind.config.js      → Config Tailwind CSS
└── package.json            → Liste des dépendances
```

---

## 🔑 Où trouver ta clé API Anthropic

1. Va sur **https://console.anthropic.com**
2. Clique sur **"Sign Up"** si tu n'as pas de compte (c'est gratuit)
3. Dans le menu gauche : **API Keys**
4. Clique **"Create Key"**
5. Donne un nom : `voyageia`
6. **Copie la clé** (elle commence par `sk-ant-...`)
7. Colle-la dans ton fichier `.env.local`

> 💡 Les nouveaux comptes Anthropic reçoivent des crédits gratuits pour tester !

---

## 💳 Configurer les liens affiliés (optionnel mais recommandé)

Modifie `config/affiliates.js` avec tes vrais IDs :

| Partenaire | Inscription | Commission |
|---|---|---|
| Booking.com | booking.com/affiliate | ~4% |
| Skyscanner | skyscanner.net/affiliates | Variable |
| GetYourGuide | partner.getyourguide.com | 8% |

---

## 🌐 Déploiement gratuit sur Vercel

### Étape 1 — Crée un compte GitHub
- Va sur **https://github.com**
- Crée un compte gratuit

### Étape 2 — Envoie le code sur GitHub
```bash
git init
git add .
git commit -m "Premier commit VoyageIA"
git branch -M main
# Remplace TON_USERNAME par ton nom GitHub
git remote add origin https://github.com/TON_USERNAME/voyageia.git
git push -u origin main
```

### Étape 3 — Déploie sur Vercel
1. Va sur **https://vercel.com**
2. Clique **"Sign Up"** → connecte-toi avec GitHub
3. Clique **"New Project"**
4. Sélectionne ton repo `voyageia`
5. Clique **"Deploy"**

### Étape 4 — Ajoute la clé API sur Vercel
1. Dans ton projet Vercel → **Settings**
2. Clic **"Environment Variables"**
3. Ajoute :
   - Nom : `ANTHROPIC_API_KEY`
   - Valeur : ta clé `sk-ant-...`
4. Clique **"Save"**
5. Va dans **Deployments** → **Redeploy**

> 🎉 Ton site est en ligne sur `https://voyageia-XXX.vercel.app` !

---

## 🛠️ Commandes utiles

| Commande | Description |
|---|---|
| `npm run dev` | Lance en développement (localhost:3000) |
| `npm run build` | Compile pour la production |
| `npm run start` | Lance la version compilée |
| `npm run lint` | Vérifie les erreurs de code |

---

## ❓ Problèmes fréquents

**"Module not found"**
→ Lance `npm install`

**"Invalid API Key"**
→ Vérifie que `.env.local` contient `ANTHROPIC_API_KEY=sk-ant-...`

**Images Unsplash qui ne chargent pas**
→ Normal en développement lent. Elles apparaissent en ligne.

**Erreur CORS sur les images**
→ Les images Unsplash avec `source.unsplash.com` peuvent être lentes. Alternative : utilise des images locales dans `/public/`.

---

## 📚 Ressources pour aller plus loin

- [Documentation Next.js](https://nextjs.org/docs)
- [Documentation Tailwind CSS](https://tailwindcss.com/docs)
- [API Claude d'Anthropic](https://docs.anthropic.com)
- [Déploiement Vercel](https://vercel.com/docs)

---

Fait avec ❤️ et 🤖 par VoyageIA
