# Franchise Finder

**L'IA pour libérer le business**

Application de détection et qualification de franchisés potentiels via une analyse automatisée basée sur l'IA.

[![Symfony](https://img.shields.io/badge/Symfony-7.0-black)](https://symfony.com/)
[![PHP](https://img.shields.io/badge/PHP-8.3-blue)](https://www.php.net/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue)](https://www.postgresql.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC)](https://tailwindcss.com/)

## 🎯 Objectifs

Franchise Finder permet aux franchiseurs de :

- **Automatiser** la détection de profils de franchisés potentiels
- **Qualifier** automatiquement les candidats selon des critères métier
- **Réduire de 70%** le temps de prospection
- **Augmenter** le taux de conversion avec des leads ultra-qualifiés
- **Obtenir** des recommandations d'actions contextuelles

## ✨ Fonctionnalités

### Phase 1 (MVP) - Inclus

- ✅ Configuration des critères de recherche via upload de documents (PDF/CSV)
- ✅ Extraction automatique des critères par IA (Claude Sonnet 4)
- ✅ Scoring et qualification automatique des profils (algorithme avancé)
- ✅ Affichage et gestion des profils détectés
- ✅ Dashboard analytique avec KPIs temps réel
- ✅ Suggestions d'actions de contact personnalisées
- ✅ Historique des interactions
- ✅ Export CSV/JSON des données

### Phase 2 (Roadmap)

- 🔲 Scraping LinkedIn en temps réel (API officielle)
- 🔲 Envoi automatique des emails/messages
- 🔲 Intégration CRM externe (Salesforce, HubSpot)
- 🔲 Notifications temps réel
- 🔲 Templates d'emails personnalisables

## 🏗️ Architecture Technique

### Stack

**Backend:**
- **Symfony 7.x** - Framework PHP moderne
- **PHP 8.3+** - Dernière version LTS
- **PostgreSQL 16** - Base de données relationnelle
- **Doctrine ORM** - Mapping objet-relationnel
- **API Platform 3.x** - API REST automatique

**IA & Machine Learning:**
- **Anthropic Claude API** (Sonnet 4) - Analyse de documents
- **Algorithme de scoring propriétaire** - Qualification des profils
- **PDF Parser** (smalot/pdfparser) - Extraction de texte

**Frontend:**
- **Twig** - Templating server-side
- **Stimulus.js** - Framework JavaScript léger
- **Tailwind CSS** - Utility-first CSS
- **Chart.js** - Visualisations de données

**Infrastructure:**
- **Docker & Docker Compose** - Containerisation
- **Redis** - Cache et sessions
- **RabbitMQ** - Queue de messages asynchrones
- **Nginx** - Serveur web

## 📋 Prérequis

- **Docker** 20.10+ et **Docker Compose** 2.0+
- **Compte Anthropic** avec clé API ([obtenir ici](https://console.anthropic.com/))
- **Git** pour cloner le projet
- 4 GB RAM minimum (8 GB recommandé)
- 10 GB d'espace disque

## 🚀 Installation Rapide

```bash
# 1. Cloner le projet
git clone <repository-url> franchise-finder
cd franchise-finder

# 2. Copier le fichier d'environnement
cp .env.example .env

# 3. Configurer la clé API Anthropic dans .env
# Éditer .env et ajouter votre clé:
# ANTHROPIC_API_KEY=sk-ant-api03-votre-cle-ici

# 4. Démarrer les containers Docker
docker-compose up -d

# 5. Installer les dépendances PHP
docker-compose exec php composer install

# 6. Créer la base de données
docker-compose exec php php bin/console doctrine:database:create
docker-compose exec php php bin/console doctrine:migrations:migrate --no-interaction

# 7. Charger les données de démo (500+ profils simulés)
docker-compose exec php php bin/console doctrine:fixtures:load --no-interaction

# 8. Installer les dépendances JavaScript (optionnel)
docker-compose exec php npm install
docker-compose exec php npm run build
```

**L'application est prête !** 🎉

Accédez à : **http://localhost:8000**

### Compte de démo

- **Email:** demo@gorillias.com
- **Mot de passe:** demo123

## 📖 Guide d'Utilisation

### 1. Créer une Configuration

1. Cliquez sur **"Configurations"** dans le menu
2. Cliquez sur **"Nouvelle configuration"**
3. Uploadez un PDF ou CSV décrivant votre profil de franchisé idéal
4. L'IA analyse automatiquement le document (30 secondes environ)
5. Vérifiez et modifiez les critères extraits si nécessaire

### 2. Lancer une Recherche

1. Une fois la configuration terminée, cliquez sur **"Lancer la recherche"**
2. L'application recherche dans la base de profils simulés (Phase 1)
3. Les profils sont automatiquement scorés et qualifiés
4. Consultez les résultats dans la page **"Profils"**

### 3. Gérer les Profils

- **Filtrer** par statut, score, secteur, localisation
- **Trier** par score, date, nom
- **Voir les détails** d'un profil
- **Changer le statut** : Nouveau → Contacté → Engagé → Qualifié
- **Ajouter des interactions** (emails, appels, notes, réunions)
- **Exporter** en CSV pour utilisation externe

### 4. Analyser les Performances

Le **Dashboard** affiche :

- **KPIs temps réel** : Total profils, nouveaux, contactés, engagés, qualifiés
- **Score moyen** des profils
- **Taux de conversion** à chaque étape du funnel
- **Répartition par secteur** (graphique)
- **Funnel de conversion** (graphique)
- **Top 10 profils** par score

## 🔧 Configuration Avancée

### Variables d'Environnement

Éditez le fichier `.env` :

```env
# Base de données
DATABASE_URL=postgresql://franchise:franchise_password@postgres:5432/franchise_finder

# IA - Anthropic Claude
ANTHROPIC_API_KEY=sk-ant-api03-votre-cle-ici
ANTHROPIC_MODEL=claude-sonnet-4-20250514

# Messages asynchrones
MESSENGER_TRANSPORT_DSN=amqp://rabbitmq:rabbitmq@rabbitmq:5672/%2f/messages

# Cache
REDIS_URL=redis://redis:6379

# Application
APP_ENV=prod
APP_SECRET=CHANGEZ_CETTE_VALEUR_EN_PRODUCTION
```

### Algorithme de Scoring

Le score (0-100) est calculé selon :

```
Score base = 50

+ Expérience match (max +20)
  - Si expérience >= minimum : +10 points
  - Bonus : +2 points par année au-dessus (max +10)

+ Budget match (max +15)
  - Si budget >= minimum : +10 points
  - Bonus proportionnel (max +5)

+ Secteur match (max +20)
  - Correspondance exacte : +20 points
  - Secteur connexe : +10 points

+ Localisation match (max +15)
  - Même ville : +15 points
  - Même région : +10 points
  - Même pays : +5 points
```

### Actions Suggérées

Selon le score :

- **85-100** : Appel téléphonique prioritaire
- **75-84** : Message LinkedIn personnalisé
- **60-74** : Email de présentation
- **< 60** : Suivi différé

## 🧪 Tests

```bash
# Tests unitaires
docker-compose exec php php bin/phpunit

# Tests fonctionnels
docker-compose exec php php bin/phpunit --testsuite functional

# Couverture de code
docker-compose exec php php bin/phpunit --coverage-html var/coverage
```

## 📊 Performance

### Objectifs

- ✅ Temps de réponse page < 200ms (95e percentile)
- ✅ Analyse de document < 30s
- ✅ Calcul de 100 scores < 5s
- ✅ Génération dashboard < 1s

### Optimisations

- **Cache Redis** pour résultats de recherche (TTL 1h), scores (24h), stats (15min)
- **Index PostgreSQL** sur score, status, secteur, localisation
- **Pagination** systématique (20 profils/page)
- **Lazy loading** des relations Doctrine
- **Messages asynchrones** pour tâches longues (analyse IA, scoring)

## 🔒 Sécurité

- ✅ Authentification avec sessions sécurisées
- ✅ Protection CSRF sur tous les formulaires
- ✅ Validation des entrées utilisateur
- ✅ Limitation taille fichiers (10MB PDF, 5MB CSV)
- ✅ Clés API en variables d'environnement
- ✅ HTTPS obligatoire en production
- ✅ Rate limiting (10 analyses/heure par user)

## 🐛 Dépannage

### L'analyse de document échoue

- Vérifiez votre clé API Anthropic dans `.env`
- Vérifiez les logs : `docker-compose logs php`
- Testez la connexion : `docker-compose exec php php bin/console app:test-ai`

### Les profils ne s'affichent pas

- Chargez les fixtures : `docker-compose exec php php bin/console doctrine:fixtures:load`
- Vérifiez la base de données : `docker-compose exec postgres psql -U franchise franchise_finder`

### Erreur de connexion à la base

- Redémarrez les containers : `docker-compose restart`
- Vérifiez les logs PostgreSQL : `docker-compose logs postgres`

## 📚 Documentation Complète

- **[INSTALL.md](INSTALL.md)** - Guide d'installation détaillé
- **[SETUP.md](SETUP.md)** - Configuration et déploiement
- **[API.md](API.md)** - Documentation de l'API REST (Phase 2)

## 🤝 Contribution

Ce projet est développé pour **Gorillias**. Pour toute question ou suggestion :

- **Email:** contact@gorillias.com
- **Product Owner:** Hervé

## 📄 Licence

Propriétaire - © 2025 Gorillias

## 🌟 Crédits

Développé avec ❤️ par Claude AI (Anthropic)

**Stack technique :**
- Symfony 7
- PHP 8.3
- PostgreSQL 16
- Anthropic Claude API (Sonnet 4)
- Tailwind CSS
- Docker

---

**Baseline :** L'IA pour libérer le business
