# Guide de Configuration et Déploiement
## Franchise Finder

Ce document décrit la configuration avancée et le déploiement en production de Franchise Finder.

## Table des Matières

1. [Configuration de l'environnement](#configuration-de-lenvironnement)
2. [Configuration de la base de données](#configuration-de-la-base-de-données)
3. [Configuration de l'IA](#configuration-de-lia)
4. [Configuration des services](#configuration-des-services)
5. [Déploiement en production](#déploiement-en-production)
6. [Monitoring et logs](#monitoring-et-logs)
7. [Backup et restauration](#backup-et-restauration)

## Configuration de l'environnement

### Fichier .env

Le fichier `.env` contient toutes les variables d'environnement nécessaires:

```env
###> Symfony Framework ###
APP_ENV=prod
APP_SECRET=CHANGEZ_CETTE_VALEUR_GENEREE_ALEATOIREMENT
###< Symfony Framework ###

###> Database ###
DATABASE_URL=postgresql://franchise:STRONG_PASSWORD@postgres:5432/franchise_finder?serverVersion=16&charset=utf8
###< Database ###

###> Messaging ###
MESSENGER_TRANSPORT_DSN=amqp://rabbitmq:STRONG_PASSWORD@rabbitmq:5672/%2f/messages
###< Messaging ###

###> Redis ###
REDIS_URL=redis://redis:6379
###< Redis ###

###> Anthropic API ###
ANTHROPIC_API_KEY=sk-ant-api03-votre-cle-api-ici
ANTHROPIC_MODEL=claude-sonnet-4-20250514
###< Anthropic API ###

###> Application ###
MAX_UPLOAD_SIZE=10485760
UPLOADS_DIRECTORY=/var/www/html/var/uploads
PROFILES_PER_PAGE=20
MAX_SEARCH_RESULTS=100
###< Application ###
```

### Génération du APP_SECRET

```bash
# Générer un secret aléatoire sécurisé
php -r "echo bin2hex(random_bytes(16));"
```

## Configuration de la base de données

### PostgreSQL Optimisations

Créez un fichier `docker/postgresql.conf`:

```conf
# Performance
shared_buffers = 256MB
effective_cache_size = 1GB
maintenance_work_mem = 64MB
work_mem = 16MB

# Logging
logging_collector = on
log_directory = 'pg_log'
log_filename = 'postgresql-%Y-%m-%d_%H%M%S.log'
log_statement = 'all'
log_duration = on
log_min_duration_statement = 1000

# Connections
max_connections = 100
```

### Backup automatique

Créez un script `bin/backup-db.sh`:

```bash
#!/bin/bash
DATE=$(date +%Y-%m-%d_%H%M%S)
docker-compose exec postgres pg_dump -U franchise franchise_finder | gzip > backups/db_$DATE.sql.gz
find backups/ -mtime +30 -delete  # Supprimer les backups > 30 jours
```

## Configuration de l'IA

### Anthropic Claude API

1. **Obtenir une clé API:**
   - Créez un compte sur https://console.anthropic.com/
   - Allez dans "API Keys"
   - Générez une nouvelle clé

2. **Configurer les limites:**
   - Par défaut: 10 analyses/heure par utilisateur
   - Modifiable dans `config/services.yaml`

3. **Tester la connexion:**

```bash
docker-compose exec php php bin/console app:test-ai
```

## Déploiement en production

### 1. Préparation du serveur

Serveur recommandé:
- 4 CPU cores
- 8 GB RAM
- 50 GB SSD
- Ubuntu 22.04 LTS

### 2. Installation Docker

```bash
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh
sudo usermod -aG docker $USER
```

### 3. Déploiement

```bash
# Cloner le projet
git clone <repository-url> /opt/franchise-finder
cd /opt/franchise-finder

# Configuration
cp .env.example .env
nano .env  # Éditer avec les vraies valeurs

# Build et démarrage
docker-compose up -d --build

# Installation des dépendances
docker-compose exec php composer install --no-dev --optimize-autoloader

# Créer la base de données
docker-compose exec php php bin/console doctrine:database:create
docker-compose exec php php bin/console doctrine:migrations:migrate --no-interaction

# Cache warmup
docker-compose exec php php bin/console cache:warmup --env=prod
```

## Support

Pour toute question sur le déploiement, contactez:
- **Email:** contact@gorillias.com
- **Documentation:** README.md
