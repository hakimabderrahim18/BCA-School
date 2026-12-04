import mongoose from 'mongoose';

const siteSettingsSchema = new mongoose.Schema(
  {
    siteName: {
      type: String,
      default: 'B.C.A. - Centre de Formation & Communication',
      trim: true,
    },
    tagline: {
      type: String,
      default: 'L’excellence en formation et communication professionnelle à Tiaret',
      trim: true,
    },
    logo: {
      type: String,
      default: '/uploads/settings/logo-bca.webp',
    },
    logoWhite: {
      type: String,
      default: '/uploads/settings/logo-bca-white.webp',
    },
    favicon: {
      type: String,
      default: '/favicon.ico',
    },
    contact: {
      address: { type: String, default: 'Cité Administrative, Boulevard Principal, Tiaret' },
      commune: { type: String, default: 'Tiaret' },
      wilaya: { type: String, default: 'Tiaret (14)' },
      phone1: { type: String, default: '0550 00 00 00' },
      phone2: { type: String, default: '046 00 00 00' },
      email: { type: String, default: 'contact@bca-tiaret.dz' },
      whatsappNumber: { type: String, default: '213550000000' },
      openingHours: { type: String, default: 'Du Samedi au Jeudi : 08h30 - 17h00' },
      closedDays: { type: String, default: 'Vendredi : Fermé' },
      mapCoordinates: {
        lat: { type: Number, default: 35.371 },
        lng: { type: Number, default: 1.317 },
      },
      mapEmbedUrl: {
        type: String,
        default: 'https://maps.google.com/maps?q=Tiaret,Algeria&t=&z=14&ie=UTF8&iwloc=&output=embed',
      },
    },
    stats: {
      studentsCount: { type: String, default: '+500' },
      studentsLabel: { type: String, default: 'Stagiaires Formés' },
      coursesCount: { type: String, default: '25+' },
      coursesLabel: { type: String, default: 'Modules Pratiques' },
      satisfactionRate: { type: String, default: '98%' },
      satisfactionLabel: { type: String, default: 'Taux de Satisfaction' },
      partnersCount: { type: String, default: '40+' },
      partnersLabel: { type: String, default: 'Entreprises Partenaires' },
    },
    socialLinks: {
      facebook: { type: String, default: 'https://facebook.com/bca.tiaret' },
      instagram: { type: String, default: 'https://instagram.com/bca.tiaret' },
      linkedin: { type: String, default: 'https://linkedin.com/company/bca-tiaret' },
      youtube: { type: String, default: '' },
      tiktok: { type: String, default: '' },
    },
    about: {
      heroTag: { type: String, default: 'Notre Histoire & Notre Vocation' },
      heroTitle: { type: String, default: 'Le Centre B.C.A. à Tiaret' },
      heroDescription: {
        type: String,
        default:
          "Pôle d'excellence en formation professionnelle continue et solutions globales de communication pour particuliers, entreprises et institutions de la région.",
      },
      whoTag: { type: String, default: 'Qui Sommes-Nous ?' },
      whoTitle: {
        type: String,
        default: 'Un Centre Moderne Ancré au Cœur de la Dynamique de Tiaret',
      },
      presentation: {
        type: String,
        default: 'B.C.A. est un pôle d’excellence dédié à la formation professionnelle continue et aux solutions de communication globales pour les entreprises, associations et particuliers de la région de Tiaret.',
      },
      history: {
        type: String,
        default: 'Fondé pour répondre aux besoins grandissants de compétences numériques, linguistiques et managériales, le centre B.C.A. s’est imposé comme un acteur clé du développement économique et pédagogique local.',
      },
      missionTitle: { type: String, default: 'Notre Mission' },
      mission: {
        type: String,
        default: 'Donner à chacun les clés de la réussite à travers des formations pratiques certifiantes et accompagner les organisations dans leur rayonnement local et national.',
      },
      qualityTitle: { type: String, default: 'Agrément & Qualité' },
      qualityDescription: {
        type: String,
        default: 'Formations certifiantes reconnues avec délivrance d’attestations de réussite et suivi post-formation.',
      },
      presentationImage: {
        type: String,
        default: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
      },
      traineesCount: { type: String, default: '+500' },
      traineesLabel: {
        type: String,
        default: 'Stagiaires diplômés et formés avec succès au centre B.C.A.',
      },
      values: {
        type: [String],
        default: ['Excellence et Rigueur', 'Pédagogie 100% Pratique', 'Engagement Régional', 'Innovation Continue'],
      },
      valuesItems: [
        {
          title: { type: String, default: '' },
          description: { type: String, default: '' },
        },
      ],
      team: [
        {
          name: { type: String, required: true },
          role: { type: String, required: true },
          photo: { type: String, default: '' },
          bio: { type: String, default: '' },
        },
      ],
      facilities: [
        {
          title: { type: String, required: true },
          description: { type: String, default: '' },
          photo: { type: String, default: '' },
        },
      ],
    },
    advertisingRates: [
      {
        title: { type: String, default: 'Bannière En-Tête Accueil' },
        description: { type: String, default: 'Visibilité maximale en haut de la page d’accueil' },
        price: { type: String, default: '20 000 DZD / mois' },
        duration: { type: String, default: '30 jours' },
      },
      {
        title: { type: String, default: 'Fiche Annuaire Pro Dédiée' },
        description: { type: String, default: 'Page complète avec photos, coordonnées, horaires et réseaux' },
        price: { type: String, default: '15 000 DZD / an' },
        duration: { type: String, default: '1 an' },
      },
      {
        title: { type: String, default: 'Article Sponsorisé & Réseaux' },
        description: { type: String, default: 'Rédaction d’un article vitrine avec relai Facebook/Instagram' },
        price: { type: String, default: '10 000 DZD' },
        duration: { type: String, default: 'Permanent' },
      },
    ],
    seo: {
      defaultMetaTitle: {
        type: String,
        default: 'B.C.A. | Centre de Formation, Communication & Portail Local à Tiaret',
      },
      defaultMetaDescription: {
        type: String,
        default: 'Formations professionnelles agréées, agence de communication, actualités régionales et annonces à Tiaret, Algérie.',
      },
      keywords: {
        type: [String],
        default: ['formation tiaret', 'centre formation tiaret', 'communication tiaret', 'actualites tiaret', 'annonces tiaret'],
      },
      defaultOgImage: {
        type: String,
        default: '/uploads/settings/bca-og-banner.webp',
      },
      googleAnalyticsId: {
        type: String,
        default: '',
      },
    },
    colors: {
      primary: { type: String, default: '#082849' },
      accent: { type: String, default: '#f59e0b' },
    },
    homePhotos: {
      heroSlide1: {
        type: String,
        default: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1920&q=80',
      },
      heroSlide2: {
        type: String,
        default: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1920&q=80',
      },
      heroSlide3: {
        type: String,
        default: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1920&q=80',
      },
      ctaBanner: {
        type: String,
        default: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80',
      },
    },
    homeSlides: {
      slide1: {
        tag: { type: String, default: 'Centre de Formation Agréé B.C.A.' },
        title: { type: String, default: 'Formez-vous aux Métiers d’Avenir à Tiaret' },
        subtitle: {
          type: String,
          default:
            'Infographie, Développement Web, Langues & Comptabilité. Des cursus 100% pratiques animés par des professionnels reconnus.',
        },
        btn1Text: { type: String, default: "S'inscrire à une formation" },
        btn2Text: { type: String, default: 'Nous contacter' },
      },
      slide2: {
        tag: { type: String, default: 'Agence de Communication & Médias' },
        title: { type: String, default: 'Propulsez l’Image et la Visibilité de Votre Entreprise' },
        subtitle: {
          type: String,
          default:
            'Création d’identités visuelles percutantes, spots publicitaires vidéo 4K et gestion professionnelle de vos réseaux sociaux.',
        },
        btn1Text: { type: String, default: 'Découvrir nos prestations' },
        btn2Text: { type: String, default: 'Demander un devis gratuit' },
      },
      slide3: {
        tag: { type: String, default: 'Portail d’Information & Annuaire Local' },
        title: { type: String, default: 'Toute l’Actualité et les Événements de la Wilaya de Tiaret' },
        subtitle: {
          type: String,
          default:
            'Agenda culturel et professionnel, petites annonces vérifiées et vitrine publicitaire pour les commerçants et acteurs régionaux.',
        },
        btn1Text: { type: String, default: 'Consulter l’agenda' },
        btn2Text: { type: String, default: 'Espace Annonceurs' },
      },
      cta: {
        tag: { type: String, default: 'Rejoignez B.C.A.' },
        title: { type: String, default: 'Prêt à Développer Vos Compétences ou Accélérer Votre Entreprise ?' },
        subtitle: {
          type: String,
          default:
            'Inscrivez-vous dès aujourd’hui à nos prochaines sessions de formation ou contactez notre équipe pour concevoir votre stratégie de communication sur-mesure.',
        },
        btn1Text: { type: String, default: 'Consulter nos formations' },
        btn2Text: { type: String, default: 'Contacter un conseiller' },
      },
    },
    adPricing: {
      bannerHomeTop: { type: String, default: '25 000 DA / mois' },
      bannerHomeMiddle: { type: String, default: '18 000 DA / mois' },
      sponsoredArticle: { type: String, default: '12 000 DA' },
      advertiserPageAnnual: { type: String, default: '35 000 DA / an' },
    },
    legalMentions: {
      type: String,
      default: 'Éditeur du site : Centre B.C.A. Tiaret - Algérie. Agrément n°...',
    },
    privacyPolicy: {
      type: String,
      default: 'Conformément aux lois algériennes relatives à la protection des données à caractère personnel (Loi 18-07)...',
    },
    maintenanceMode: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const SiteSettings = mongoose.model('SiteSettings', siteSettingsSchema);
export default SiteSettings;
