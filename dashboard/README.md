# NexInsight Pro - Club Med Dashboard

Dashboard interactif de marketing intelligence propulsé par IA pour Club Med.

## 🚀 Fonctionnalités

### 1. **Opportunités SEO/SEA/Social Ads**
- Détection automatique de 143 opportunités marketing
- Analyse détaillée avec ROI projeté
- Filtres par catégorie (SEO, SEA, Social Ads)
- Plans d'action détaillés pour chaque opportunité
- Analyse concurrentielle
- Projections de performance
- Évaluation des risques

### 2. **Nano-influenceurs**
- 52 profils d'influenceurs qualifiés
- Scoring de compatibilité avec la marque
- Métriques d'engagement détaillées
- ROI estimé par influenceur
- Filtres par niche (Famille, Solo Travel, Sports, Lifestyle)

### 3. **E-réputation & Community Management**
- Score e-réputation en temps réel (94/100)
- Analyse de sentiment
- Temps de réponse moyen (4.2h)
- Taux de résolution (94%)
- Suivi des mentions (2.847 totales)

### 4. **Optimisation Allocation Média**
- Comparaison budget actuel vs optimisé
- Projections de performance sur 12 mois
- Impact estimé : +32% ROI, +4.2M€ CA
- Recommandations par canal

### 5. **Contenus & Messages IA**
- 38 assets générés par IA
- Performance par type de contenu (SEO, Social, Email, etc.)
- Graphique radar de performance

## 📊 Fonctionnalités Interactives

### Calculateur ROI
- Calcul dynamique du ROI
- Paramètres personnalisables :
  - Budget campagne
  - Taux de conversion
  - Valeur moyenne réservation
  - Durée campagne
- Résultats en temps réel

### Modales de Détails
Chaque opportunité dispose d'une vue détaillée comprenant :
- Analyse de marché complète
- Positionnement concurrentiel
- Plan d'action en 3-4 étapes
- Projections hebdomadaires/mensuelles
- KPIs à suivre
- Analyse des risques avec plans de mitigation
- Ressources nécessaires

### Filtres et Recherche
- Recherche textuelle en temps réel
- Filtres par catégorie
- Tri par ROI
- Filtres par niche d'influenceur

### Notifications
- Feedback visuel pour chaque action
- Notifications temporaires (3 secondes)
- Types : succès, information

### Graphiques Interactifs (Chart.js)
- Graphique en barres pour les opportunités
- Doughnut chart pour la répartition des influenceurs
- Line chart pour l'évolution du sentiment
- Graphique comparatif pour l'allocation média
- Radar chart pour la performance des contenus

## 🎨 Design

- Interface moderne avec gradient bleu (#0000ff → #0033ff)
- Animations fluides (cubic-bezier)
- Cartes interactives avec effets hover
- Responsive design (mobile, tablette, desktop)
- Police : Inter (Google Fonts)
- Thème : Club Med branding

## 🔧 Technologies Utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Styles modernes avec animations
  - Variables CSS
  - Flexbox & Grid
  - Transitions & Animations
  - Media queries
- **JavaScript Vanilla** - Logique interactive
- **Chart.js 3.9.1** - Visualisations de données

## 📁 Structure des Fichiers

```
dashboard/
├── index.html          # Page principale
├── styles.css          # Feuille de styles
├── app.js             # Logique JavaScript
├── README.md          # Documentation
└── assets/            # Assets (à ajouter)
    ├── fonts/         # Polices Nexa (optionnel)
    └── images/        # Images et logos
```

## 🚀 Installation & Utilisation

### Méthode 1 : Ouverture Directe
1. Ouvrez `index.html` directement dans votre navigateur
2. Aucune dépendance serveur requise

### Méthode 2 : Serveur Local (Recommandé)
```bash
# Avec Python 3
cd dashboard
python -m http.server 8000

# Avec Node.js (http-server)
npx http-server

# Avec PHP
php -S localhost:8000
```

Puis ouvrez : `http://localhost:8000`

## 📱 Navigation

### Onglets Principaux
Cliquez sur les onglets dans le header pour naviguer entre les sections :
- **Opportunités SEO/SEA** - Opportunités marketing détectées
- **Nano-influenceurs** - Profils d'influenceurs qualifiés
- **E-réputation** - Analyse de sentiment et community management
- **Allocation média** - Optimisation des budgets publicitaires
- **Contenus IA** - Assets générés automatiquement

### Cartes Métriques
Cliquez sur les cartes métriques en haut du dashboard pour accéder directement à la section correspondante.

### Actions Disponibles
- **Lancer la campagne** - Initier une campagne marketing
- **Voir détails** - Ouvrir la modal avec analyse complète
- **Calculateur ROI** - Ouvrir le calculateur de ROI
- **Exporter rapport** - (Simulation) Télécharger le rapport
- **Comparer périodes** - (Simulation) Activer la comparaison
- **Contacter influenceur** - (Simulation) Envoyer un email

## 📊 Données

Les données sont stockées dans `app.js` dans l'objet `opportunitiesData` avec 3 opportunités détaillées :

1. **maurice** - SEO Featured Snippet (ROI: 420%)
2. **tiktok** - Social Ads TikTok (ROI: 385%)
3. **greece** - SEA Google Performance Max (ROI: 295%)

Chaque opportunité contient :
- Analyse de marché (6 métriques)
- Positionnement concurrentiel (4 concurrents)
- Plan d'action détaillé (3-4 étapes)
- Projections (3-4 périodes)
- KPIs (5 indicateurs)
- Risques (3 risques avec mitigation)
- Ressources (budget, équipe, outils, timeline)

## 🎯 Cas d'Usage

### Pour un Marketing Manager
- Identifier rapidement les opportunités à fort ROI
- Prioriser les actions par impact/effort
- Obtenir des plans d'action détaillés
- Justifier les budgets avec projections

### Pour un CMO
- Vue d'ensemble des opportunités marketing
- Benchmark concurrentiel
- Allocation optimale des budgets
- Suivi de la performance e-réputation

### Pour une Agence Marketing
- Dashboard client professionnel
- Présentation visuelle des recommandations
- Calculateur ROI pour justifier les investissements
- Rapports détaillés par opportunité

## 🔄 Personnalisation

### Modifier les Couleurs
Éditez les variables CSS dans `styles.css` :
```css
:root {
    --primary: #0000ff;          /* Bleu principal */
    --primary-dark: #0033ff;     /* Bleu foncé */
    --success: #22c55e;          /* Vert succès */
    --warning: #f59e0b;          /* Orange warning */
    --danger: #ef4444;           /* Rouge danger */
}
```

### Ajouter des Opportunités
Ajoutez des entrées dans `opportunitiesData` dans `app.js` :
```javascript
const opportunitiesData = {
    'nouvelle-opportunite': {
        title: 'Titre de l\'opportunité',
        category: 'SEO',
        roi: 350,
        // ... autres propriétés
    }
};
```

### Modifier les Graphiques
Éditez la fonction `initCharts()` dans `app.js` pour personnaliser les visualisations Chart.js.

## 🌐 Compatibilité Navigateurs

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 📝 Notes

- Les fonctionnalités "Exporter", "Contacter", "Télécharger" sont simulées
- Les données sont statiques (pas de backend)
- Prêt pour intégration avec API REST
- 100% client-side, aucune donnée envoyée à un serveur

## 🚀 Évolutions Futures

- [ ] Intégration API backend
- [ ] Export PDF des rapports
- [ ] Dashboard en temps réel avec WebSocket
- [ ] Authentification utilisateur
- [ ] Sauvegarde des préférences
- [ ] Mode sombre
- [ ] Comparaison de périodes fonctionnelle
- [ ] Filtres avancés multiples
- [ ] Notifications push

## 📄 Licence

Propriété de NexInsight Pro / VirtuFutura

## 👤 Contact

Pour toute question ou support : contact@virtufutura.com

---

**Version** : 1.0.0
**Date** : Octobre 2025
**Développé pour** : Club Med
