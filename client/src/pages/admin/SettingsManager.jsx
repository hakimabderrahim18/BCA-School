import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { useSettings } from '../../context/SettingsContext';
import { SEOHelmet } from '../../components/common/SEOHelmet';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Textarea } from '../../components/common/Textarea';
import { ImageUploader } from '../../components/admin/ImageUploader';
import {
  Settings,
  Save,
  Building,
  Phone,
  Share2,
  Tag,
  Search,
  Sparkles,
  Layers,
  Image as ImageIcon,
  BarChart3,
  Info,
  Users,
  MapPin,
  Plus,
  Trash2,
} from 'lucide-react';

const DEFAULT_STATS = {
  studentsCount: '+500',
  studentsLabel: 'Stagiaires Formés',
  coursesCount: '25+',
  coursesLabel: 'Modules Pratiques',
  satisfactionRate: '98%',
  satisfactionLabel: 'Taux de Satisfaction',
  partnersCount: '40+',
  partnersLabel: 'Entreprises Partenaires',
};

const DEFAULT_VALUES_ITEMS = [
  {
    title: 'Excellence et Rigueur',
    description: 'Chaque cours et chaque prestation sont conçus avec rigueur pour garantir des résultats mesurables.',
  },
  {
    title: 'Pédagogie 100% Pratique',
    description: 'Des ateliers concrets orientés marché avec des cas réels et un accompagnement pas à pas.',
  },
  {
    title: 'Engagement Régional',
    description: 'Une présence de proximité au service des talents, entreprises et institutions de Tiaret.',
  },
  {
    title: 'Innovation Continue',
    description: 'Des programmes et outils numériques constamment actualisés selon les standards professionnels.',
  },
];

const DEFAULT_TEAM = [
  {
    name: 'Direction Générale B.C.A.',
    role: 'Directeur du Centre',
    bio: 'Spécialiste en management de formation professionnelle et stratégies de communication.',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'M. Sofiane Cherif',
    role: 'Directeur Artistique & Formateur Infographie',
    bio: 'Diplômé en Beaux-Arts et PAO, plus de 12 ans d’expérience sur les logiciels de création.',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Ing. Walid Benali',
    role: 'Formateur Développement Web & Systèmes',
    bio: 'Ingénieur Full Stack, consultant en digitalisation et architecture logicielle MERN.',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  },
];

const DEFAULT_FACILITIES = [
  {
    title: 'Laboratoire Informatique & Web',
    description: 'PC haute performance équipés des suites Adobe, logiciels de comptabilité et environnements de codage.',
    photo: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Salle de Conférence & Réunions',
    description: "Espace modulable avec vidéoprojecteur interactif pour séminaires d'entreprises et soutenances.",
    photo: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Studio Graphique & Audiovisuel',
    description: 'Tablettes graphiques, caméras 4K, micros professionnels et éclairages studio pour la création de contenu.',
    photo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  },
];

const DEFAULT_ABOUT = {
  heroTag: 'Notre Histoire & Notre Vocation',
  heroTitle: 'Le Centre B.C.A. à Tiaret',
  heroDescription:
    "Pôle d'excellence en formation professionnelle continue et solutions globales de communication pour particuliers, entreprises et institutions de la région.",
  whoTag: 'Qui Sommes-Nous ?',
  whoTitle: 'Un Centre Moderne Ancré au Cœur de la Dynamique de Tiaret',
  presentation:
    'B.C.A. est né de la volonté de doter la wilaya de Tiaret d’une structure pédagogique et d’une agence de communication de standard professionnel élevé. Nous formons des profils directement opérationnels et accompagnons les entreprises dans leur croissance.',
  history:
    'Fondé pour répondre aux nouveaux enjeux de la digitalisation, de la gestion d’entreprise et de la communication de marque, B.C.A. combine l’exigence académique et l’esprit pratique du terrain.',
  missionTitle: 'Notre Mission',
  mission:
    'Transmettre des compétences concrètes et certifiées facilitant l’insertion professionnelle et la performance économique.',
  qualityTitle: 'Agrément & Qualité',
  qualityDescription:
    'Formations certifiantes reconnues avec délivrance d’attestations de réussite et suivi post-formation.',
  presentationImage:
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
  traineesCount: '+500',
  traineesLabel: 'Stagiaires diplômés et formés avec succès au centre B.C.A.',
  valuesItems: DEFAULT_VALUES_ITEMS,
  team: DEFAULT_TEAM,
  facilities: DEFAULT_FACILITIES,
};

const DEFAULT_HOME_SLIDES = {
  slide1: {
    tag: 'Centre de Formation Agréé B.C.A.',
    title: 'Formez-vous aux Métiers d’Avenir à Tiaret',
    subtitle:
      'Infographie, Développement Web, Langues & Comptabilité. Des cursus 100% pratiques animés par des professionnels reconnus.',
    btn1Text: "S'inscrire à une formation",
    btn2Text: 'Nous contacter',
  },
  slide2: {
    tag: 'Agence de Communication & Médias',
    title: 'Propulsez l’Image et la Visibilité de Votre Entreprise',
    subtitle:
      'Création d’identités visuelles percutantes, spots publicitaires vidéo 4K et gestion professionnelle de vos réseaux sociaux.',
    btn1Text: 'Découvrir nos prestations',
    btn2Text: 'Demander un devis gratuit',
  },
  slide3: {
    tag: 'Portail d’Information & Annuaire Local',
    title: 'Toute l’Actualité et les Événements de la Wilaya de Tiaret',
    subtitle:
      'Agenda culturel et professionnel, petites annonces vérifiées et vitrine publicitaire pour les commerçants et acteurs régionaux.',
    btn1Text: 'Consulter l’agenda',
    btn2Text: 'Espace Annonceurs',
  },
  cta: {
    tag: 'Rejoignez B.C.A.',
    title: 'Prêt à Développer Vos Compétences ou Accélérer Votre Entreprise ?',
    subtitle:
      'Inscrivez-vous dès aujourd’hui à nos prochaines sessions de formation ou contactez notre équipe pour concevoir votre stratégie de communication sur-mesure.',
    btn1Text: 'Consulter nos formations',
    btn2Text: 'Contacter un conseiller',
  },
};

export const SettingsManager = () => {
  const { showToast } = useToast();
  const { refreshSettings } = useSettings();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Settings State
  const [settings, setSettings] = useState({
    siteName: 'B.C.A. - Centre de Formation & Communication',
    tagline: 'L’excellence en formation et communication professionnelle à Tiaret',
    logo: '',
    logoWhite: '',
    favicon: '',
    homePhotos: {
      heroSlide1: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1920&q=80',
      heroSlide2: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1920&q=80',
      heroSlide3: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1920&q=80',
      ctaBanner: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80',
    },
    homeSlides: DEFAULT_HOME_SLIDES,
    contact: {
      address: 'Cité Administrative, Boulevard Principal, Tiaret',
      commune: 'Tiaret',
      wilaya: 'Tiaret (14)',
      phone1: '0550 00 00 00',
      phone2: '046 00 00 00',
      email: 'contact@bca-tiaret.dz',
      whatsappNumber: '213550000000',
      openingHours: 'Du Samedi au Jeudi : 08h30 - 17h00',
      closedDays: 'Vendredi : Fermé',
      mapEmbedUrl: 'https://maps.google.com/maps?q=Tiaret,Algeria&t=&z=14&ie=UTF8&iwloc=&output=embed',
    },
    stats: DEFAULT_STATS,
    about: DEFAULT_ABOUT,
    socialLinks: {
      facebook: '',
      instagram: '',
      linkedin: '',
      youtube: '',
      tiktok: '',
    },
    adPricing: {
      bannerHomeTop: '25 000 DA / mois',
      bannerHomeMiddle: '18 000 DA / mois',
      sponsoredArticle: '12 000 DA',
      advertiserPageAnnual: '35 000 DA / an',
    },
    seo: {
      defaultTitle: 'B.C.A. Tiaret - Centre de Formation & Agence de Communication',
      defaultDescription: 'Formations certifiantes, agence de communication média, annonces locales et actualités à Tiaret (Algérie).',
      keywords: 'formation tiaret, communication tiaret, annuaire tiaret, actualites tiaret',
    },
  });

  const [filesToUpload, setFilesToUpload] = useState({});

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        setLoading(true);
        const res = await api.get('/settings');
        if (res.data.data) {
          const d = res.data.data;
          const legacyValues = Array.isArray(d.about?.values) && d.about.values.length > 0
            ? d.about.values.map((v, idx) => ({
                title: v,
                description: DEFAULT_VALUES_ITEMS[idx]?.description || 'Chaque cours et chaque prestation sont conçus avec rigueur pour garantir des résultats mesurables.',
              }))
            : DEFAULT_VALUES_ITEMS;

          setSettings({
            ...d,
            contact: {
              address: d.contact?.address || 'Cité Administrative, Boulevard Principal, Tiaret',
              commune: d.contact?.commune || 'Tiaret',
              wilaya: d.contact?.wilaya || 'Tiaret (14)',
              phone1: d.contact?.phone1 || '0550 00 00 00',
              phone2: d.contact?.phone2 || '046 00 00 00',
              email: d.contact?.email || 'contact@bca-tiaret.dz',
              whatsappNumber: d.contact?.whatsappNumber || '213550000000',
              openingHours: d.contact?.openingHours || 'Du Samedi au Jeudi : 08h30 - 17h00',
              closedDays: d.contact?.closedDays ?? 'Vendredi : Fermé',
              mapEmbedUrl:
                d.contact?.mapEmbedUrl && !d.contact.mapEmbedUrl.includes('!1d104500!2d1.3!3d35.37')
                  ? d.contact.mapEmbedUrl
                  : 'https://maps.google.com/maps?q=Tiaret,Algeria&t=&z=14&ie=UTF8&iwloc=&output=embed',
            },
            stats: {
              ...DEFAULT_STATS,
              ...(d.stats || {}),
            },
            about: {
              ...DEFAULT_ABOUT,
              ...(d.about || {}),
              valuesItems:
                Array.isArray(d.about?.valuesItems) && d.about.valuesItems.length > 0
                  ? d.about.valuesItems
                  : legacyValues,
              team:
                Array.isArray(d.about?.team) && d.about.team.length > 0
                  ? d.about.team
                  : DEFAULT_TEAM,
              facilities:
                Array.isArray(d.about?.facilities) && d.about.facilities.length > 0
                  ? d.about.facilities
                  : DEFAULT_FACILITIES,
            },
            homePhotos: {
              heroSlide1: d.homePhotos?.heroSlide1 || 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1920&q=80',
              heroSlide2: d.homePhotos?.heroSlide2 || 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1920&q=80',
              heroSlide3: d.homePhotos?.heroSlide3 || 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1920&q=80',
              ctaBanner: d.homePhotos?.ctaBanner || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80',
            },
            homeSlides: {
              slide1: { ...DEFAULT_HOME_SLIDES.slide1, ...(d.homeSlides?.slide1 || {}) },
              slide2: { ...DEFAULT_HOME_SLIDES.slide2, ...(d.homeSlides?.slide2 || {}) },
              slide3: { ...DEFAULT_HOME_SLIDES.slide3, ...(d.homeSlides?.slide3 || {}) },
              cta: { ...DEFAULT_HOME_SLIDES.cta, ...(d.homeSlides?.cta || {}) },
            },
            adPricing: {
              bannerHomeTop: d.adPricing?.bannerHomeTop || '25 000 DA / mois',
              bannerHomeMiddle: d.adPricing?.bannerHomeMiddle || '18 000 DA / mois',
              sponsoredArticle: d.adPricing?.sponsoredArticle || '12 000 DA',
              advertiserPageAnnual: d.adPricing?.advertiserPageAnnual || '35 000 DA / an',
            },
          });
        }
      } catch (err) {
        console.error('Erreur chargement paramètres:', err);
        showToast('Impossible de charger les paramètres.', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  const handlePhotoFileSelect = (key, file) => {
    setFilesToUpload((prev) => ({ ...prev, [key]: file }));
    if (file) {
      const localUrl = URL.createObjectURL(file);
      setSettings((prev) => ({
        ...prev,
        homePhotos: {
          ...(prev.homePhotos || {}),
          [key]: localUrl,
        },
      }));
    }
  };

  const handleBrandFileSelect = (key, file) => {
    setFilesToUpload((prev) => ({ ...prev, [key]: file }));
    if (file) {
      const localUrl = URL.createObjectURL(file);
      setSettings((prev) => ({
        ...prev,
        [key]: localUrl,
      }));
    }
  };

  const handleAboutPresentationFileSelect = (file) => {
    setFilesToUpload((prev) => ({ ...prev, aboutPresentationImage: file }));
    if (file) {
      const localUrl = URL.createObjectURL(file);
      setSettings((prev) => ({
        ...prev,
        about: {
          ...(prev.about || {}),
          presentationImage: localUrl,
        },
      }));
    }
  };

  const handleArrayPhotoFileSelect = (arrayKey, index, fieldPrefix, file) => {
    const fileKey = `${fieldPrefix}_${index}`;
    setFilesToUpload((prev) => ({ ...prev, [fileKey]: file }));
    if (file) {
      const localUrl = URL.createObjectURL(file);
      setSettings((prev) => {
        const list = [...(prev.about?.[arrayKey] || [])];
        if (list[index]) {
          list[index] = { ...list[index], photo: localUrl };
        }
        return {
          ...prev,
          about: {
            ...(prev.about || {}),
            [arrayKey]: list,
          },
        };
      });
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const data = new FormData();
      data.append('siteName', settings.siteName || '');
      data.append('tagline', settings.tagline || '');
      if (settings.contact) data.append('contact', JSON.stringify(settings.contact));
      if (settings.socialLinks) data.append('socialLinks', JSON.stringify(settings.socialLinks));
      if (settings.adPricing) data.append('adPricing', JSON.stringify(settings.adPricing));
      if (settings.seo) data.append('seo', JSON.stringify(settings.seo));
      if (settings.homePhotos) data.append('homePhotos', JSON.stringify(settings.homePhotos));
      if (settings.homeSlides) data.append('homeSlides', JSON.stringify(settings.homeSlides));
      if (settings.stats) data.append('stats', JSON.stringify(settings.stats));
      if (settings.about) data.append('about', JSON.stringify(settings.about));

      // Append all selected files for upload
      Object.entries(filesToUpload).forEach(([key, file]) => {
        if (file) {
          data.append(key, file);
        }
      });

      const res = await api.put('/settings', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (res.data?.data) {
        setSettings((prev) => ({
          ...prev,
          ...res.data.data,
        }));
        setFilesToUpload({});
        await refreshSettings();
      }

      showToast('Paramètres et visuels enregistrés avec succès !', 'success');
    } catch (err) {
      console.error('Erreur sauvegarde paramètres:', err);
      showToast(err.response?.data?.message || 'Erreur lors de la sauvegarde.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const updateSlideField = (slideKey, field, value) => {
    setSettings((prev) => ({
      ...prev,
      homeSlides: {
        ...(prev.homeSlides || DEFAULT_HOME_SLIDES),
        [slideKey]: {
          ...((prev.homeSlides && prev.homeSlides[slideKey]) || DEFAULT_HOME_SLIDES[slideKey]),
          [field]: value,
        },
      },
    }));
  };

  if (loading) {
    return (
      <div className="py-20 text-center">
        <div className="w-10 h-10 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mx-auto mb-3" />
        <p className="text-xs text-slate-500">Chargement de la configuration générale...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SEOHelmet title="Paramètres Généraux du Site - B.C.A. Admin" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center">
            <Settings className="w-6 h-6 mr-2 text-brand-600" />
            Paramètres & Configuration du Site
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Configurez les photos de l'accueil, l'identité de marque, les coordonnées, tarifs publicitaires et SEO.
          </p>
        </div>
        <Button onClick={handleSave} variant="primary" size="md" loading={saving}>
          <Save className="w-4 h-4 mr-1.5" /> Enregistrer les réglages
        </Button>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* Section 1: Photos & Visuels de la Page d'Accueil */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center">
              <ImageIcon className="w-5 h-5 mr-2 text-brand-600" />
              Photos & Visuels de la Page d'Accueil
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Personnalisez les diapositives du grand carrousel de bienvenue et la bannière d'appel à l'action. Téléversez une photo locale ou entrez directement une URL.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Slide 1 : Formations */}
            <div className="p-5 rounded-2xl border border-slate-200/80 bg-slate-50/50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-100 text-brand-700 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" /> Diapositive 1 - Pôle Formation
                </span>
                <span className="text-[11px] text-slate-400">1920 x 800px recommandé</span>
              </div>
              <p className="text-xs text-slate-600">
                Arrière-plan du slide d'accroche formation : <em>"Formez-vous aux Métiers d'Avenir à Tiaret"</em>.
              </p>
              <ImageUploader
                value={settings.homePhotos?.heroSlide1}
                previewUrl={settings.homePhotos?.heroSlide1}
                onFileSelect={(file) => handlePhotoFileSelect('heroSlide1', file)}
                onChange={(url) =>
                  setSettings({
                    ...settings,
                    homePhotos: { ...settings.homePhotos, heroSlide1: url },
                  })
                }
              />
              <Input
                label="Ou URL directe de l'image"
                value={settings.homePhotos?.heroSlide1 || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    homePhotos: { ...settings.homePhotos, heroSlide1: e.target.value },
                  })
                }
                placeholder="https://..."
              />
              <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
                <span className="text-xs font-bold text-slate-700 block">Textes de la Diapositive 1</span>
                <Input
                  label="Badge (Sur-titre)"
                  value={settings.homeSlides?.slide1?.tag || ''}
                  onChange={(e) => updateSlideField('slide1', 'tag', e.target.value)}
                />
                <Input
                  label="Titre principal"
                  value={settings.homeSlides?.slide1?.title || ''}
                  onChange={(e) => updateSlideField('slide1', 'title', e.target.value)}
                />
                <Textarea
                  label="Sous-titre / Description"
                  value={settings.homeSlides?.slide1?.subtitle || ''}
                  onChange={(e) => updateSlideField('slide1', 'subtitle', e.target.value)}
                  rows={2}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <Input
                    label="Bouton principal"
                    value={settings.homeSlides?.slide1?.btn1Text || ''}
                    onChange={(e) => updateSlideField('slide1', 'btn1Text', e.target.value)}
                  />
                  <Input
                    label="Bouton secondaire"
                    value={settings.homeSlides?.slide1?.btn2Text || ''}
                    onChange={(e) => updateSlideField('slide1', 'btn2Text', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Slide 2 : Agence & Médias */}
            <div className="p-5 rounded-2xl border border-slate-200/80 bg-slate-50/50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-accent-100 text-accent-700 text-xs font-bold">
                  <Layers className="w-3.5 h-3.5" /> Diapositive 2 - Agence de Communication
                </span>
                <span className="text-[11px] text-slate-400">1920 x 800px recommandé</span>
              </div>
              <p className="text-xs text-slate-600">
                Arrière-plan et textes du slide communication : <em>"{settings.homeSlides?.slide2?.title || DEFAULT_HOME_SLIDES.slide2.title}"</em>.
              </p>
              <ImageUploader
                value={settings.homePhotos?.heroSlide2}
                previewUrl={settings.homePhotos?.heroSlide2}
                onFileSelect={(file) => handlePhotoFileSelect('heroSlide2', file)}
                onChange={(url) =>
                  setSettings({
                    ...settings,
                    homePhotos: { ...settings.homePhotos, heroSlide2: url },
                  })
                }
              />
              <Input
                label="Ou URL directe de l'image"
                value={settings.homePhotos?.heroSlide2 || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    homePhotos: { ...settings.homePhotos, heroSlide2: e.target.value },
                  })
                }
                placeholder="https://..."
              />
              <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
                <span className="text-xs font-bold text-slate-700 block">Textes de la Diapositive 2</span>
                <Input
                  label="Badge (Sur-titre)"
                  value={settings.homeSlides?.slide2?.tag || ''}
                  onChange={(e) => updateSlideField('slide2', 'tag', e.target.value)}
                />
                <Input
                  label="Titre principal"
                  value={settings.homeSlides?.slide2?.title || ''}
                  onChange={(e) => updateSlideField('slide2', 'title', e.target.value)}
                />
                <Textarea
                  label="Sous-titre / Description"
                  value={settings.homeSlides?.slide2?.subtitle || ''}
                  onChange={(e) => updateSlideField('slide2', 'subtitle', e.target.value)}
                  rows={2}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <Input
                    label="Bouton principal"
                    value={settings.homeSlides?.slide2?.btn1Text || ''}
                    onChange={(e) => updateSlideField('slide2', 'btn1Text', e.target.value)}
                  />
                  <Input
                    label="Bouton secondaire"
                    value={settings.homeSlides?.slide2?.btn2Text || ''}
                    onChange={(e) => updateSlideField('slide2', 'btn2Text', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Slide 3 : Portail & Agenda */}
            <div className="p-5 rounded-2xl border border-slate-200/80 bg-slate-50/50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-700 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" /> Diapositive 3 - Portail & Agenda Tiaret
                </span>
                <span className="text-[11px] text-slate-400">1920 x 800px recommandé</span>
              </div>
              <p className="text-xs text-slate-600">
                Arrière-plan et textes du slide portail : <em>"{settings.homeSlides?.slide3?.title || DEFAULT_HOME_SLIDES.slide3.title}"</em>.
              </p>
              <ImageUploader
                value={settings.homePhotos?.heroSlide3}
                previewUrl={settings.homePhotos?.heroSlide3}
                onFileSelect={(file) => handlePhotoFileSelect('heroSlide3', file)}
                onChange={(url) =>
                  setSettings({
                    ...settings,
                    homePhotos: { ...settings.homePhotos, heroSlide3: url },
                  })
                }
              />
              <Input
                label="Ou URL directe de l'image"
                value={settings.homePhotos?.heroSlide3 || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    homePhotos: { ...settings.homePhotos, heroSlide3: e.target.value },
                  })
                }
                placeholder="https://..."
              />
              <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
                <span className="text-xs font-bold text-slate-700 block">Textes de la Diapositive 3</span>
                <Input
                  label="Badge (Sur-titre)"
                  value={settings.homeSlides?.slide3?.tag || ''}
                  onChange={(e) => updateSlideField('slide3', 'tag', e.target.value)}
                />
                <Input
                  label="Titre principal"
                  value={settings.homeSlides?.slide3?.title || ''}
                  onChange={(e) => updateSlideField('slide3', 'title', e.target.value)}
                />
                <Textarea
                  label="Sous-titre / Description"
                  value={settings.homeSlides?.slide3?.subtitle || ''}
                  onChange={(e) => updateSlideField('slide3', 'subtitle', e.target.value)}
                  rows={2}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <Input
                    label="Bouton principal"
                    value={settings.homeSlides?.slide3?.btn1Text || ''}
                    onChange={(e) => updateSlideField('slide3', 'btn1Text', e.target.value)}
                  />
                  <Input
                    label="Bouton secondaire"
                    value={settings.homeSlides?.slide3?.btn2Text || ''}
                    onChange={(e) => updateSlideField('slide3', 'btn2Text', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* CTA Banner : Appel à l'action */}
            <div className="p-5 rounded-2xl border border-slate-200/80 bg-slate-50/50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-100 text-purple-700 text-xs font-bold">
                  <Layers className="w-3.5 h-3.5" /> Bannière Appel à l'Action (CTA Accueil)
                </span>
                <span className="text-[11px] text-slate-400">1920 x 600px recommandé</span>
              </div>
              <p className="text-xs text-slate-600">
                Visuel et textes du grand bandeau final : <em>"{settings.homeSlides?.cta?.title || DEFAULT_HOME_SLIDES.cta.title}"</em>.
              </p>
              <ImageUploader
                value={settings.homePhotos?.ctaBanner}
                previewUrl={settings.homePhotos?.ctaBanner}
                onFileSelect={(file) => handlePhotoFileSelect('ctaBanner', file)}
                onChange={(url) =>
                  setSettings({
                    ...settings,
                    homePhotos: { ...settings.homePhotos, ctaBanner: url },
                  })
                }
              />
              <Input
                label="Ou URL directe de l'image"
                value={settings.homePhotos?.ctaBanner || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    homePhotos: { ...settings.homePhotos, ctaBanner: e.target.value },
                  })
                }
                placeholder="https://..."
              />
              <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
                <span className="text-xs font-bold text-slate-700 block">Textes de la Bannière CTA</span>
                <Input
                  label="Badge (Sur-titre)"
                  value={settings.homeSlides?.cta?.tag || ''}
                  onChange={(e) => updateSlideField('cta', 'tag', e.target.value)}
                />
                <Input
                  label="Titre principal"
                  value={settings.homeSlides?.cta?.title || ''}
                  onChange={(e) => updateSlideField('cta', 'title', e.target.value)}
                />
                <Textarea
                  label="Sous-titre / Description"
                  value={settings.homeSlides?.cta?.subtitle || ''}
                  onChange={(e) => updateSlideField('cta', 'subtitle', e.target.value)}
                  rows={2}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <Input
                    label="Bouton principal"
                    value={settings.homeSlides?.cta?.btn1Text || ''}
                    onChange={(e) => updateSlideField('cta', 'btn1Text', e.target.value)}
                  />
                  <Input
                    label="Bouton secondaire"
                    value={settings.homeSlides?.cta?.btn2Text || ''}
                    onChange={(e) => updateSlideField('cta', 'btn2Text', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Identification & Logos de Marque */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center">
            <Building className="w-4 h-4 mr-2 text-brand-600" />
            Identité du Centre & Logotypes
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Nom de la plateforme / Centre"
              value={settings.siteName}
              onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              required
            />
            <Input
              label="Slogan / Tagline d'accroche"
              value={settings.tagline}
              onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
            <div>
              <ImageUploader
                label="Logo Principal (Sur fond clair)"
                value={settings.logo}
                previewUrl={settings.logo}
                onFileSelect={(file) => handleBrandFileSelect('logo', file)}
                onChange={(url) => setSettings({ ...settings, logo: url })}
                helpText="PNG ou WebP transparent recommandé"
              />
            </div>
            <div>
              <ImageUploader
                label="Logo Blanc (Sur fond sombre / Header)"
                value={settings.logoWhite}
                previewUrl={settings.logoWhite}
                onFileSelect={(file) => handleBrandFileSelect('logoWhite', file)}
                onChange={(url) => setSettings({ ...settings, logoWhite: url })}
                helpText="Version blanche détourée pour navigation sombre"
              />
            </div>
            <div>
              <ImageUploader
                label="Favicon (Icône d'onglet navigateur)"
                value={settings.favicon}
                previewUrl={settings.favicon}
                onFileSelect={(file) => handleBrandFileSelect('favicon', file)}
                onChange={(url) => setSettings({ ...settings, favicon: url })}
                helpText="Format ICO ou PNG carré 32x32px ou 64x64px"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Coordonnées & Horaires */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center">
            <Phone className="w-4 h-4 mr-2 text-brand-600" />
            Coordonnées, Horaires & Plan d'Accès
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="Téléphone principal"
              value={settings.contact?.phone1 || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, phone1: e.target.value },
                })
              }
              placeholder="0550 00 00 00"
            />
            <Input
              label="Téléphone secondaire / Fixe"
              value={settings.contact?.phone2 || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, phone2: e.target.value },
                })
              }
              placeholder="046 00 00 00"
            />
            <Input
              label="Numéro WhatsApp direct"
              value={settings.contact?.whatsappNumber || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, whatsappNumber: e.target.value },
                })
              }
              placeholder="213550000000"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="Adresse e-mail officielle"
              type="email"
              value={settings.contact?.email || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, email: e.target.value },
                })
              }
              placeholder="contact@bca-tiaret.dz"
            />
            <Input
              label="Commune"
              value={settings.contact?.commune || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, commune: e.target.value },
                })
              }
              placeholder="Tiaret"
            />
            <Input
              label="Wilaya"
              value={settings.contact?.wilaya || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, wilaya: e.target.value },
                })
              }
              placeholder="Tiaret (14)"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Adresse physique complète"
              value={settings.contact?.address || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, address: e.target.value },
                })
              }
              placeholder="Cité Administrative, Boulevard Principal, Tiaret"
            />
            <Input
              label="Horaires d'ouverture au public"
              value={settings.contact?.openingHours || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, openingHours: e.target.value },
                })
              }
              placeholder="Du Samedi au Jeudi : 08h30 - 17h00"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Jours de fermeture / Note horaires"
              value={settings.contact?.closedDays || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, closedDays: e.target.value },
                })
              }
              placeholder="Vendredi : Fermé"
            />
            <Input
              label="Lien iframe Google Maps (ou code <iframe>)"
              value={settings.contact?.mapEmbedUrl || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, mapEmbedUrl: e.target.value },
                })
              }
              placeholder="https://maps.google.com/maps?q=Tiaret,Algeria&t=&z=14&ie=UTF8&iwloc=&output=embed"
            />
          </div>
          <p className="text-[11px] text-slate-400">
            Astuce : vous pouvez coller directement le code complet &lt;iframe src="..."&gt; de Google Maps, l'URL sera extraite automatiquement.
          </p>
        </div>

        {/* Section 3B: Chiffres Clés (Page d'Accueil) */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center">
              <BarChart3 className="w-4 h-4 mr-2 text-brand-600" />
              Chiffres Clés & Statistiques (Bandeau Accueil)
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Modifiez les 4 indicateurs affichés sous le carrousel principal de la page d'accueil.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3">
              <Input
                label="Chiffre 1 (ex: +500)"
                value={settings.stats?.studentsCount || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    stats: { ...settings.stats, studentsCount: e.target.value },
                  })
                }
              />
              <Input
                label="Libellé 1"
                value={settings.stats?.studentsLabel || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    stats: { ...settings.stats, studentsLabel: e.target.value },
                  })
                }
              />
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3">
              <Input
                label="Chiffre 2 (ex: 25+)"
                value={settings.stats?.coursesCount || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    stats: { ...settings.stats, coursesCount: e.target.value },
                  })
                }
              />
              <Input
                label="Libellé 2"
                value={settings.stats?.coursesLabel || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    stats: { ...settings.stats, coursesLabel: e.target.value },
                  })
                }
              />
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3">
              <Input
                label="Chiffre 3 (ex: 98%)"
                value={settings.stats?.satisfactionRate || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    stats: { ...settings.stats, satisfactionRate: e.target.value },
                  })
                }
              />
              <Input
                label="Libellé 3"
                value={settings.stats?.satisfactionLabel || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    stats: { ...settings.stats, satisfactionLabel: e.target.value },
                  })
                }
              />
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3">
              <Input
                label="Chiffre 4 (ex: 40+)"
                value={settings.stats?.partnersCount || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    stats: { ...settings.stats, partnersCount: e.target.value },
                  })
                }
              />
              <Input
                label="Libellé 4"
                value={settings.stats?.partnersLabel || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    stats: { ...settings.stats, partnersLabel: e.target.value },
                  })
                }
              />
            </div>
          </div>
        </div>

        {/* Section 3C: Page "À propos" (Présentation, Valeurs, Équipe & Locaux) */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center">
              <Info className="w-4 h-4 mr-2 text-brand-600" />
              Page "À propos" (Présentation, Valeurs, Équipe & Locaux)
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Modifiez l'ensemble des textes, photos, valeurs d'engagement, membres de l'équipe pédagogique et équipements du centre.
            </p>
          </div>

          {/* En-tête & Qui sommes-nous */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Badge En-tête (À propos)"
              value={settings.about?.heroTag || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  about: { ...settings.about, heroTag: e.target.value },
                })
              }
            />
            <Input
              label="Titre principal (À propos)"
              value={settings.about?.heroTitle || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  about: { ...settings.about, heroTitle: e.target.value },
                })
              }
            />
          </div>

          <Textarea
            label="Sous-titre / Description d'en-tête (À propos)"
            value={settings.about?.heroDescription || ''}
            onChange={(e) =>
              setSettings({
                ...settings,
                about: { ...settings.about, heroDescription: e.target.value },
              })
            }
            rows={2}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Sur-titre section Présentation"
              value={settings.about?.whoTag || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  about: { ...settings.about, whoTag: e.target.value },
                })
              }
            />
            <Input
              label="Titre section Présentation"
              value={settings.about?.whoTitle || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  about: { ...settings.about, whoTitle: e.target.value },
                })
              }
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Textarea
              label="Paragraphe 1 (Présentation du centre)"
              value={settings.about?.presentation || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  about: { ...settings.about, presentation: e.target.value },
                })
              }
              rows={3}
            />
            <Textarea
              label="Paragraphe 2 (Histoire & positionnement)"
              value={settings.about?.history || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  about: { ...settings.about, history: e.target.value },
                })
              }
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3">
                <Input
                  label="Titre bloc Mission"
                  value={settings.about?.missionTitle || ''}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      about: { ...settings.about, missionTitle: e.target.value },
                    })
                  }
                />
                <Textarea
                  label="Texte Notre Mission"
                  value={settings.about?.mission || ''}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      about: { ...settings.about, mission: e.target.value },
                    })
                  }
                  rows={2}
                />
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3">
                <Input
                  label="Titre bloc Agrément & Qualité"
                  value={settings.about?.qualityTitle || ''}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      about: { ...settings.about, qualityTitle: e.target.value },
                    })
                  }
                />
                <Textarea
                  label="Texte Agrément & Qualité"
                  value={settings.about?.qualityDescription || ''}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      about: { ...settings.about, qualityDescription: e.target.value },
                    })
                  }
                  rows={2}
                />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3">
              <ImageUploader
                label="Photo de présentation (Section Qui Sommes-Nous)"
                value={settings.about?.presentationImage}
                previewUrl={settings.about?.presentationImage}
                onFileSelect={handleAboutPresentationFileSelect}
                onChange={(url) =>
                  setSettings({
                    ...settings,
                    about: { ...settings.about, presentationImage: url },
                  })
                }
              />
              <Input
                label="Ou URL directe de la photo"
                value={settings.about?.presentationImage || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    about: { ...settings.about, presentationImage: e.target.value },
                  })
                }
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <Input
                  label="Badge chiffre (ex: +500)"
                  value={settings.about?.traineesCount || ''}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      about: { ...settings.about, traineesCount: e.target.value },
                    })
                  }
                />
                <Input
                  label="Texte du badge"
                  value={settings.about?.traineesLabel || ''}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      about: { ...settings.about, traineesLabel: e.target.value },
                    })
                  }
                />
              </div>
            </div>
          </div>

          {/* Valeurs d'engagement */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Nos Valeurs d'Engagement</h3>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  setSettings({
                    ...settings,
                    about: {
                      ...settings.about,
                      valuesItems: [
                        ...(settings.about?.valuesItems || []),
                        { title: 'Nouvelle valeur', description: '' },
                      ],
                    },
                  })
                }
              >
                <Plus className="w-3.5 h-3.5 mr-1" /> Ajouter une valeur
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(settings.about?.valuesItems || []).map((valItem, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-brand-700">Valeur #{idx + 1}</span>
                    {(settings.about?.valuesItems || []).length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          const updated = [...settings.about.valuesItems];
                          updated.splice(idx, 1);
                          setSettings({ ...settings, about: { ...settings.about, valuesItems: updated } });
                        }}
                        className="text-rose-500 hover:text-rose-700 p-1"
                        title="Supprimer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <Input
                    label="Titre"
                    value={valItem.title || ''}
                    onChange={(e) => {
                      const updated = [...settings.about.valuesItems];
                      updated[idx] = { ...updated[idx], title: e.target.value };
                      setSettings({ ...settings, about: { ...settings.about, valuesItems: updated } });
                    }}
                  />
                  <Textarea
                    label="Description"
                    value={valItem.description || ''}
                    onChange={(e) => {
                      const updated = [...settings.about.valuesItems];
                      updated[idx] = { ...updated[idx], description: e.target.value };
                      setSettings({ ...settings, about: { ...settings.about, valuesItems: updated } });
                    }}
                    rows={2}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Direction & Équipe Pédagogique */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Users className="w-4 h-4 text-brand-600" />
                Direction & Équipe Pédagogique
              </h3>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  setSettings({
                    ...settings,
                    about: {
                      ...settings.about,
                      team: [
                        ...(settings.about?.team || []),
                        { name: '', role: '', bio: '', photo: '' },
                      ],
                    },
                  })
                }
              >
                <Plus className="w-3.5 h-3.5 mr-1" /> Ajouter un membre
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(settings.about?.team || []).map((member, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-brand-700">Membre #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = [...settings.about.team];
                        updated.splice(idx, 1);
                        setSettings({ ...settings, about: { ...settings.about, team: updated } });
                      }}
                      className="text-rose-500 hover:text-rose-700 p-1"
                      title="Supprimer ce membre"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <ImageUploader
                    label="Photo"
                    value={member.photo}
                    previewUrl={member.photo}
                    onFileSelect={(file) => handleArrayPhotoFileSelect('team', idx, 'teamPhoto', file)}
                    onChange={(url) => {
                      const updated = [...settings.about.team];
                      updated[idx] = { ...updated[idx], photo: url };
                      setSettings({ ...settings, about: { ...settings.about, team: updated } });
                    }}
                  />
                  <Input
                    label="Nom complet"
                    value={member.name || ''}
                    onChange={(e) => {
                      const updated = [...settings.about.team];
                      updated[idx] = { ...updated[idx], name: e.target.value };
                      setSettings({ ...settings, about: { ...settings.about, team: updated } });
                    }}
                  />
                  <Input
                    label="Poste / Fonction"
                    value={member.role || ''}
                    onChange={(e) => {
                      const updated = [...settings.about.team];
                      updated[idx] = { ...updated[idx], role: e.target.value };
                      setSettings({ ...settings, about: { ...settings.about, team: updated } });
                    }}
                  />
                  <Textarea
                    label="Biographie courte"
                    value={member.bio || ''}
                    onChange={(e) => {
                      const updated = [...settings.about.team];
                      updated[idx] = { ...updated[idx], bio: e.target.value };
                      setSettings({ ...settings, about: { ...settings.about, team: updated } });
                    }}
                    rows={2}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Nos Locaux & Équipements */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-600" />
                Nos Locaux & Équipements à Tiaret
              </h3>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  setSettings({
                    ...settings,
                    about: {
                      ...settings.about,
                      facilities: [
                        ...(settings.about?.facilities || []),
                        { title: '', description: '', photo: '' },
                      ],
                    },
                  })
                }
              >
                <Plus className="w-3.5 h-3.5 mr-1" /> Ajouter un espace
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(settings.about?.facilities || []).map((fac, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-brand-700">Espace #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = [...settings.about.facilities];
                        updated.splice(idx, 1);
                        setSettings({ ...settings, about: { ...settings.about, facilities: updated } });
                      }}
                      className="text-rose-500 hover:text-rose-700 p-1"
                      title="Supprimer cet espace"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <ImageUploader
                    label="Photo de l'espace"
                    value={fac.photo}
                    previewUrl={fac.photo}
                    onFileSelect={(file) => handleArrayPhotoFileSelect('facilities', idx, 'facilityPhoto', file)}
                    onChange={(url) => {
                      const updated = [...settings.about.facilities];
                      updated[idx] = { ...updated[idx], photo: url };
                      setSettings({ ...settings, about: { ...settings.about, facilities: updated } });
                    }}
                  />
                  <Input
                    label="Titre de l'espace"
                    value={fac.title || ''}
                    onChange={(e) => {
                      const updated = [...settings.about.facilities];
                      updated[idx] = { ...updated[idx], title: e.target.value };
                      setSettings({ ...settings, about: { ...settings.about, facilities: updated } });
                    }}
                  />
                  <Textarea
                    label="Description"
                    value={fac.description || ''}
                    onChange={(e) => {
                      const updated = [...settings.about.facilities];
                      updated[idx] = { ...updated[idx], description: e.target.value };
                      setSettings({ ...settings, about: { ...settings.about, facilities: updated } });
                    }}
                    rows={2}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 4: Réseaux Sociaux */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center">
            <Share2 className="w-4 h-4 mr-2 text-brand-600" />
            Liens Réseaux Sociaux Officiels
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="Page Facebook"
              value={settings.socialLinks?.facebook || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, facebook: e.target.value },
                })
              }
              placeholder="https://facebook.com/bca.tiaret"
            />
            <Input
              label="Compte Instagram"
              value={settings.socialLinks?.instagram || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, instagram: e.target.value },
                })
              }
              placeholder="https://instagram.com/bca.tiaret"
            />
            <Input
              label="Page LinkedIn"
              value={settings.socialLinks?.linkedin || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, linkedin: e.target.value },
                })
              }
              placeholder="https://linkedin.com/company/bca-tiaret"
            />
          </div>
        </div>

        {/* Section 5: Grille Tarifaire Publicitaire */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center">
            <Tag className="w-4 h-4 mr-2 text-brand-600" />
            Tarifs Publicitaires Publics (Page Annonces & Publicité)
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Bannière d'accueil - Haut"
              value={settings.adPricing?.bannerHomeTop || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  adPricing: { ...settings.adPricing, bannerHomeTop: e.target.value },
                })
              }
              placeholder="25 000 DA / mois"
            />
            <Input
              label="Grand Encart Central"
              value={settings.adPricing?.bannerHomeMiddle || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  adPricing: { ...settings.adPricing, bannerHomeMiddle: e.target.value },
                })
              }
              placeholder="18 000 DA / mois"
            />
            <Input
              label="Article sponsorisé"
              value={settings.adPricing?.sponsoredArticle || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  adPricing: { ...settings.adPricing, sponsoredArticle: e.target.value },
                })
              }
              placeholder="12 000 DA"
            />
            <Input
              label="Page annonceur dédiée (annuelle)"
              value={settings.adPricing?.advertiserPageAnnual || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  adPricing: { ...settings.adPricing, advertiserPageAnnual: e.target.value },
                })
              }
              placeholder="35 000 DA / an"
            />
          </div>
        </div>

        {/* Section 6: SEO par Défaut */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center">
            <Search className="w-4 h-4 mr-2 text-brand-600" />
            Référencement Naturel (SEO par défaut)
          </h2>

          <Input
            label="Titre par défaut (Balise Title)"
            value={settings.seo?.defaultTitle || ''}
            onChange={(e) =>
              setSettings({
                ...settings,
                seo: { ...settings.seo, defaultTitle: e.target.value },
              })
            }
          />

          <Textarea
            label="Description par défaut (Meta Description)"
            value={settings.seo?.defaultDescription || ''}
            onChange={(e) =>
              setSettings({
                ...settings,
                seo: { ...settings.seo, defaultDescription: e.target.value },
              })
            }
            rows={2}
          />

          <Input
            label="Mots-clés généraux (Keywords)"
            value={settings.seo?.keywords || ''}
            onChange={(e) =>
              setSettings({
                ...settings,
                seo: { ...settings.seo, keywords: e.target.value },
              })
            }
            placeholder="formation, tiaret, communication, centre"
          />
        </div>

        <div className="flex justify-end">
          <Button type="submit" variant="primary" size="lg" loading={saving}>
            <Save className="w-4 h-4 mr-2" /> Enregistrer toutes les modifications
          </Button>
        </div>
      </form>
    </div>
  );
};

export default SettingsManager;
