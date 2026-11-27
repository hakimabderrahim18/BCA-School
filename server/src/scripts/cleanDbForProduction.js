import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '../../.env') });

const uri = process.env.MONGO_URI;

async function cleanForProduction() {
  console.log('--- Nettoyage de la base de données Atlas pour la Production ---');
  await mongoose.connect(uri);
  const db = mongoose.connection.db;

  const collectionsToClean = [
    'preinscriptions',
    'quoterequests',
    'contactmessages',
    'eventproposals',
    'petiteannonces',
    'adslots',
    'annonceurs',
    'articles',
    'events',
    'albums',
    'mediaitems',
    'testimonials',
    'partners',
    'realisations',
    'sessions',
    'formations',
    'prestations',
  ];

  for (const colName of collectionsToClean) {
    try {
      const result = await db.collection(colName).deleteMany({});
      console.log(`[Nettoyé] ${colName}: ${result.deletedCount} documents supprimés.`);
    } catch (e) {
      console.log(`[Info] ${colName}: non existante ou déjà vide.`);
    }
  }

  // Vérification des collections conservées
  const userCount = await db.collection('users').countDocuments();
  const categoryCount = await db.collection('categories').countDocuments();
  const settingsCount = await db.collection('sitesettings').countDocuments();

  console.log('\n--- ÉTAT FINAL DE LA BASE DE DONNÉES (PRÊTE POUR LA PRODUCTION) ---');
  console.log(`users (Comptes d'accès conservés) : ${userCount}`);
  console.log(`categories (Catégories structurelles) : ${categoryCount}`);
  console.log(`sitesettings (Paramètres du centre) : ${settingsCount}`);

  const collections = await db.listCollections().toArray();
  for (const c of collections) {
    const count = await db.collection(c.name).countDocuments();
    if (!['users', 'categories', 'sitesettings'].includes(c.name)) {
      console.log(`${c.name}: ${count}`);
    }
  }

  await mongoose.disconnect();
  console.log('--- Déconnexion réussie. Base de données propre pour la production ! ---');
}

cleanForProduction().catch(err => {
  console.error('Erreur nettoyage:', err);
  process.exit(1);
});
