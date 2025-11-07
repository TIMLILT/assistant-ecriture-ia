\# 🤖 Assistant d'Écriture IA



Application web qui utilise l'intelligence artificielle pour corriger et améliorer vos textes en français.



!\[Screenshot](https://via.placeholder.com/800x400?text=Screenshot+de+l%27application)



\## ✨ Fonctionnalités



\- 📝 \*\*Correction orthographique\*\* - Détecte et corrige toutes les fautes

\- ✍️ \*\*Amélioration grammaticale\*\* - Restructure les phrases

\- 🎨 \*\*Optimisation du style\*\* - Rend le texte plus fluide et professionnel

\- ⚡ \*\*Traitement instantané\*\* - Résultats en quelques secondes

\- 📋 \*\*Copie facile\*\* - Un clic pour copier le texte corrigé



\## 🛠️ Technologies utilisées



\*\*Frontend :\*\*

\- React + Vite

\- Axios

\- CSS inline moderne



\*\*Backend :\*\*

\- Node.js + Express

\- API d'IA (Groq / OpenAI / Hugging Face)



\## 🚀 Installation



\### Prérequis

\- Node.js (version 16+)

\- npm ou yarn

\- Une clé API (Groq, OpenAI ou Hugging Face)



\### 1. Cloner le projet

```bash

git clone https://github.com/VOTRE-USERNAME/assistant-ecriture-ia.git

cd assistant-ecriture-ia

```



\### 2. Installer les dépendances



\*\*Backend :\*\*

```bash

cd server

npm install

```



\*\*Frontend :\*\*

```bash

cd ../client

npm install

```



\### 3. Configuration des clés API



Crée un fichier `.env` dans le dossier `server` :

```env

\# Pour Groq (GRATUIT) - Recommandé

GROQ\_API\_KEY=gsk\_xxxxxxxxxx



\# OU pour OpenAI

\# OPENAI\_API\_KEY=sk-xxxxxxxxxx



\# OU pour Hugging Face

\# HUGGINGFACE\_API\_KEY=hf\_xxxxxxxxxx

```



\*\*Obtenir une clé API gratuite :\*\*

\- \*\*Groq\*\* (recommandé) : https://console.groq.com/

\- \*\*OpenAI\*\* : https://platform.openai.com/

\- \*\*Hugging Face\*\* : https://huggingface.co/settings/tokens



\### 4. Lancer l'application



\*\*Terminal 1 - Backend :\*\*

```bash

cd server

node server.js

```



\*\*Terminal 2 - Frontend :\*\*

```bash

cd client

npm run dev

```



Ouvre ton navigateur sur : \*\*http://localhost:5173\*\*



\## 📸 Screenshots



\### Interface principale

!\[Interface](https://via.placeholder.com/600x400?text=Interface+principale)



\### Résultat de correction

!\[Résultat](https://via.placeholder.com/600x400?text=Texte+corrigé)



\## 🎯 Utilisation



1\. Écris ou colle ton texte dans la zone de saisie

2\. Clique sur "Corriger et améliorer avec l'IA"

3\. Attends quelques secondes

4\. Récupère ton texte amélioré !



\## 📁 Structure du projet

```

mon-assistant-ia/

├── server/              # Backend Node.js

│   ├── server.js       # Serveur Express + API

│   ├── .env            # Variables d'environnement (non versionné)

│   └── package.json

├── client/             # Frontend React

│   ├── src/

│   │   └── App.jsx    # Composant principal

│   ├── package.json

│   └── vite.config.js

├── .gitignore

└── README.md

```



\## 🔐 Sécurité



⚠️ \*\*IMPORTANT :\*\* Ne JAMAIS commit le fichier `.env` avec vos clés API !



Le fichier `.gitignore` est configuré pour exclure :

\- Les clés API (`.env`)

\- Les dépendances (`node\_modules`)

\- Les fichiers de build



\## 🤝 Contribution



Les contributions sont les bienvenues ! N'hésite pas à :

1\. Fork le projet

2\. Créer une branche (`git checkout -b feature/amelioration`)

3\. Commit tes changements (`git commit -m 'Ajout d'une fonctionnalité'`)

4\. Push sur la branche (`git push origin feature/amelioration`)

5\. Ouvrir une Pull Request



\## 📝 Licence



Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.



\## 👨‍💻 Auteur



\*\*Ton Nom\*\*

\- GitHub : \[@ton-username](https://github.com/ton-username)

\- Email : ton.email@example.com



\## 🙏 Remerciements



\- API fournie par Groq / OpenAI / Hugging Face

\- Design inspiré par les meilleures pratiques UI/UX modernes



---



⭐ Si ce projet t'a aidé, n'hésite pas à lui donner une étoile sur GitHub !

"# assistant-ecriture-ia" 
