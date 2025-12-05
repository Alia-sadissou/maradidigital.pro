# Configuration d'Airtable pour le Formulaire d'Inscription

## Étapes de Configuration

### 1. Créer un Compte Airtable
1. Allez sur [airtable.com](https://airtable.com/)
2. Créez un compte gratuit ou connectez-vous si vous en avez déjà un

### 2. Créer une Base Airtable
1. Cliquez sur "+ Add a base" (Ajouter une base)
2. Sélectionnez "Start from scratch" (Commencer à partir de zéro)
3. Donnez un nom à votre base (ex: "Inscriptions Maradi Digital Pro")

### 3. Configurer la Structure de la Table
1. Dans votre nouvelle base, renommez la table par défaut en "Inscriptions"
2. Ajoutez les champs suivants :
   - **Nom complet** (Single line text)
   - **WhatsApp** (Phone number)
   - **Activité** (Single line text)
   - **Lieu** (Single line text)
   - **Site vitrine** (Single select) avec options : "oui", "non"
   - **Comment connu** (Long text)
   - **Date d'inscription** (Date)

### 4. Obtenir les Identifiants d'API
1. Cliquez sur votre icône de profil en haut à droite
2. Sélectionnez "Account settings" (Paramètres du compte)
3. Cliquez sur "Developer" dans le menu de gauche
4. Cliquez sur "Generate API key" (Générer une clé API) si vous n'en avez pas encore
5. Copiez votre clé API (vous en aurez besoin plus tard)

### 5. Obtenir l'Identifiant de la Base
1. Dans votre base Airtable, cliquez sur le bouton "Help" en bas à gauche
2. Sélectionnez "API documentation"
3. Sur la page de documentation, vous trouverez :
   - **BASE_ID** : L'identifiant de votre base (commence généralement par "app" suivi de caractères alphanumériques)
   - **TABLE_NAME** : Le nom de votre table (ex: "Inscriptions")

### 6. Mettre à Jour le Fichier .env
Dans le fichier `.env` à la racine du projet, remplacez les valeurs suivantes :

```env
VITE_AIRTABLE_API_KEY=votre_clé_api_airtable_ici
VITE_AIRTABLE_BASE_ID=votre_identifiant_de_base_ici
VITE_AIRTABLE_TABLE_NAME=Inscriptions
```

### 7. Tester l'Intégration
1. Démarrez l'application avec `npm run dev`
2. Remplissez le formulaire d'inscription
3. Vérifiez que les données apparaissent dans votre base Airtable

## Notes Importantes

- Assurez-vous de ne jamais partager votre clé API publiquement
- Le nom de la table doit correspondre exactement à celui configuré dans Airtable
- Les noms des champs dans le code doivent correspondre aux noms des champs dans Airtable

## Dépannage

Si les données ne s'enregistrent pas dans Airtable :
1. Vérifiez que toutes les variables d'environnement sont correctement définies
2. Assurez-vous que les noms des champs correspondent exactement
3. Vérifiez la console du navigateur pour les erreurs
4. Confirmez que votre clé API Airtable est valide