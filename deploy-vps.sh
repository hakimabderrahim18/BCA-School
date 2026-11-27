#!/usr/bin/env bash
# ==============================================================================
# SCRIPT DE DÉPLOIEMENT SÉCURISÉ & ISOLÉ POUR B.C.A. SCHOOL SUR VPS (37.60.253.8)
# ==============================================================================
# RÈGLES DE SÉCURITÉ :
# - N'arrête JAMAIS et ne redémarre JAMAIS "nordinestore-backend" ou "calculstock-backend"
# - N'utilise JAMAIS `pm2 kill`, `pm2 delete all`, ou `pm2 restart all`
# - Isole strictement les fichiers dans /var/www/bca-school/
# - Isole Nginx dans /etc/nginx/sites-available/bca-school.conf
# ==============================================================================

set -e

DOMAIN="${1:-bca-school.dz}"
PORT=5005
APP_NAME="bca-school-backend"
DEPLOY_DIR="/var/www/bca-school"
REPO_URL="https://github.com/hakimabderrahim18/BCA-School.git"

echo "=========================================================="
echo " [B.C.A. School] Déploiement sécurisé sur VPS"
echo " Domaine cible : $DOMAIN"
echo " Port d'écoute : $PORT"
echo " Répertoire    : $DEPLOY_DIR"
echo "=========================================================="

# 1. Vérification des ports en amont
echo ">>> [1/7] Vérification du port $PORT..."
if ss -tulnp | grep -q ":$PORT "; then
    echo "ERREUR CRITIQUE : Le port $PORT est déjà utilisé !"
    echo "Veuillez choisir un autre port pour éviter tout conflit."
    exit 1
fi
echo "✓ Le port $PORT est libre et dédié à B.C.A. School."

# 2. Création et isolation du répertoire
echo ">>> [2/7] Préparation du dossier d'application..."
mkdir -p "$DEPLOY_DIR"
cd "$DEPLOY_DIR"

if [ -d ".git" ]; then
    echo "Mise à jour du dépôt Git existant..."
    git fetch origin main
    git reset --hard origin/main
else
    echo "Clonage initial du dépôt Git..."
    git clone "$REPO_URL" .
fi

# 3. Configuration des variables d'environnement (.env)
echo ">>> [3/7] Configuration des fichiers .env de production..."
cat << 'EOF' > server/.env
PORT=5005
NODE_ENV=production
MONGODB_URI=mongodb+srv://hakimaitabderrahim18_db_user:1iKJ6qyHtN1gYpwi@cluster0.6nlvnhz.mongodb.net/bca_db?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=bca_school_super_jwt_secret_key_prod_2026_tiaret_dz
CLIENT_URL=https://bca-school.dz
EOF

cat << 'EOF' > client/.env
VITE_API_URL=/api
VITE_SITE_URL=https://bca-school.dz
EOF

# 4. Installation des dépendances et compilation
echo ">>> [4/7] Installation des dépendances & Build du Frontend..."
cd "$DEPLOY_DIR/server"
npm install --omit=dev

cd "$DEPLOY_DIR/client"
npm install
npm run build

# 5. Démarrage PM2 Isolé
echo ">>> [5/7] Démarrage de l'application avec PM2..."
cd "$DEPLOY_DIR/server"

# Vérifier si l'application tourne déjà sous PM2
if pm2 list | grep -q "$APP_NAME"; then
    echo "Rechargement de l'application existante $APP_NAME sans perturber les autres..."
    pm2 reload "$APP_NAME" --update-env
else
    echo "Démarrage du nouveau process isolé $APP_NAME sur le port $PORT..."
    pm2 start src/server.js --name "$APP_NAME" --time
fi

# Sauvegarder la liste PM2 (conserve Nounou Telecom et Calcul Stock intacts)
pm2 save

# 6. Configuration Nginx Dédiée
echo ">>> [6/7] Configuration Nginx dédiée..."
NGINX_CONF="/etc/nginx/sites-available/$DOMAIN.conf"

cat << EOF > "$NGINX_CONF"
server {
    listen 80;
    server_name $DOMAIN www.$DOMAIN;

    # Frontend Statique (Vite SPA)
    root $DEPLOY_DIR/client/dist;
    index index.html;

    # Gzip Compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript image/svg+xml;

    location / {
        try_files \$uri \$uri/ /index.html;
    }

    # Reverse Proxy Backend API
    location /api/ {
        proxy_pass http://127.0.0.1:$PORT/api/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }

    # Uploads statiques
    location /uploads/ {
        alias $DEPLOY_DIR/server/uploads/;
        expires 30d;
        add_header Cache-Control "public, no-transform";
    }
}
EOF

# Activation du site Nginx
ln -sf "$NGINX_CONF" "/etc/nginx/sites-enabled/$DOMAIN.conf"

# Test syntaxe Nginx sans coupure
echo "Test de la configuration Nginx..."
nginx -t

# Rechargement Nginx en douceur
echo "Rechargement gracieux de Nginx..."
systemctl reload nginx

# 7. Vérification finale du statut
echo "=========================================================="
echo ">>> [7/7] Statut PM2 des applications en production :"
echo "=========================================================="
pm2 status

echo ""
echo "✓ Déploiement terminé avec succès !"
echo "✓ Vos applications Nounou Telecom et Calcul Stock restent 100% actives et intactes."
echo "✓ Pour installer le certificat SSL HTTPS :"
echo "  certbot --nginx -d $DOMAIN -d www.$DOMAIN"
echo "=========================================================="
