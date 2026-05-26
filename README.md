# 📚 Gestionnaire de Bibliothèque - Massif Central

Ce projet est une application de gestion de bibliothèque conçue pour un village du Massif Central. Développée selon la méthode Agile Scrum, elle répond aux besoins des lecteurs et des gestionnaires de la bibliothèque.

## 🚀 Installation et Démarrage

### Prérequis
- Node.js (version 18+)
- pnpm (recommandé) ou npm

### Installation
1. Clonez le dépôt (ou extrayez l'archive).
2. Ouvrez un terminal dans le dossier du projet.
3. Installez les dépendances :
   ```bash
   pnpm install
   ```

### Démarrage
Lancez l'application en mode développement :
```bash
pnpm dev
```
L'application sera accessible par défaut à l'adresse `http://localhost:5173`.

---

## 📖 Guide d'Utilisation (Documentation Client)

L'application dispose de deux interfaces distinctes selon votre rôle.

### 🔐 Comptes de Test
Pour tester l'application, vous pouvez utiliser les identifiants suivants :

| Rôle | Email | Mot de passe |
| :--- | :--- | :--- |
| **Administrateur** | `admin@bibliotheque.fr` | `adminpassword` |
| **Lecteur** | `jean.dupont@email.fr` | `userpassword` |

---

### 👤 Espace Lecteur
L'espace lecteur est dédié aux usagers de la bibliothèque.

1. **Consulter le Catalogue** : Accédez à la liste complète des ouvrages disponibles.
2. **Recherche** : Recherchez un livre par titre, auteur ou genre.
3. **Localisation** : Visualisez l'emplacement physique d'un ouvrage (ex: Rayon A1) pour le retrouver facilement en rayon.
4. **Réservation** : Réservez un livre directement depuis le catalogue pour venir le chercher plus tard.
5. **Mon Profil** : Consultez vos informations personnelles et vos réservations en cours.

---

### 🛠️ Espace Gestionnaire (Admin)
L'espace gestionnaire permet de piloter l'activité de la bibliothèque.

1. **Gestion des Usagers** :
   - Inscrire de nouveaux lecteurs.
   - Consulter la liste des usagers.
   - Voir l'historique des prêts d'un usager spécifique.
2. **Gestion du Catalogue** :
   - Ajouter de nouveaux ouvrages.
   - Modifier ou supprimer des livres existants.
3. **Gestion des Flux** :
   - Enregistrer un prêt lorsqu'un lecteur emprunte un livre.
   - Enregistrer un retour lorsqu'un livre est ramené.
   - Consulter et valider les réservations effectuées par les lecteurs.

---

## 🛠️ Stack Technique
- **Framework** : React 18
- **Build Tool** : Vite
- **Routage** : React Router 7
- **UI Components** : Material UI (MUI), Radix UI, Lucide React
- **Styling** : Tailwind CSS, Emotion
- **Gestion d'état** : React Context API

---

## 👥 Équipe de Projet (Groupe I)
- **Product Owner** : David
- **Scrum Master** : Soufiane
- **Architecte** : Arthur VILLETTE
- **Développeuses** : Mirola, Amel
- **Testeuse** : Alisa

---

## 📄 Licence
Ce projet a été réalisé dans un cadre pédagogique pour le cours de Méthodes Agiles.
