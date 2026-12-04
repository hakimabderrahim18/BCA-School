import path from 'path';
import fs from 'fs';
import sharp from 'sharp';
import SiteSettings from '../models/SiteSettings.js';
import Partner from '../models/Partner.js';
import Testimonial from '../models/Testimonial.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';

const saveUploadedBuffer = async (fileObj, subfolder = 'settings', width = 1920) => {
  if (!fileObj || !fileObj.buffer) return null;
  const uploadDir = path.join(process.cwd(), 'uploads', subfolder);
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(2, 8);
  if (fileObj.mimetype === 'image/svg+xml') {
    const filename = `${subfolder}-${timestamp}-${randomStr}.svg`;
    fs.writeFileSync(path.join(uploadDir, filename), fileObj.buffer);
    return `/uploads/${subfolder}/${filename}`;
  }
  const filename = `${subfolder}-${timestamp}-${randomStr}.webp`;
  const filePath = path.join(uploadDir, filename);
  await sharp(fileObj.buffer)
    .resize({ width, withoutEnlargement: true, fit: 'inside' })
    .toFormat('webp', { quality: 85 })
    .toFile(filePath);
  return `/uploads/${subfolder}/${filename}`;
};

export const settingsController = {
  // ============================================================================
  // PARAMÈTRES DU SITE (PUBLIC)
  // ============================================================================

  /**
   * Récupère la configuration globale publique du site (coordonnées, réseaux, À propos, SEO, tarifs pub)
   * GET /api/settings
   */
  async getSettings(req, res, next) {
    try {
      let settings = await SiteSettings.findOne();
      if (!settings) {
        settings = await SiteSettings.create({});
      }
      // Auto-correction de l'ancienne URL Google Maps cassée (paramètre pb invalide)
      if (
        settings.contact?.mapEmbedUrl &&
        settings.contact.mapEmbedUrl.includes('!1d104500!2d1.3!3d35.37')
      ) {
        settings.contact.mapEmbedUrl =
          'https://maps.google.com/maps?q=Tiaret,Algeria&t=&z=14&ie=UTF8&iwloc=&output=embed';
        await settings.save();
      }
      return sendSuccess(res, 200, 'Paramètres du site', settings);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Récupère les partenaires et logos pour le bandeau défilant et la page À propos
   * GET /api/settings/partners
   */
  async getPartners(req, res, next) {
    try {
      const partners = await Partner.find({ isActive: true }).sort({ order: 1 });
      return sendSuccess(res, 200, 'Partenaires et agréments', partners);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Récupère tous les partenaires pour le panneau admin
   * GET /api/settings/partners/admin
   */
  async getAllPartnersAdmin(req, res, next) {
    try {
      const partners = await Partner.find().sort({ order: 1, createdAt: -1 });
      return sendSuccess(res, 200, 'Tous les partenaires (Admin)', partners);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Récupère les avis et témoignages validés
   * GET /api/settings/testimonials
   */
  async getTestimonials(req, res, next) {
    try {
      const { type } = req.query;
      const query = { isActive: true };
      if (type) query.type = type;

      const testimonials = await Testimonial.find(query)
        .populate('formation', 'title slug')
        .populate('prestation', 'title slug')
        .sort({ isFeatured: -1, order: 1, createdAt: -1 });

      return sendSuccess(res, 200, 'Témoignages clients et stagiaires', testimonials);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Récupère tous les avis et témoignages pour l'administration
   * GET /api/settings/testimonials/admin
   */
  async getAllTestimonialsAdmin(req, res, next) {
    try {
      const testimonials = await Testimonial.find()
        .populate('formation', 'title slug')
        .populate('prestation', 'title slug')
        .sort({ createdAt: -1 });

      return sendSuccess(res, 200, 'Tous les témoignages (Admin)', testimonials);
    } catch (error) {
      next(error);
    }
  },

  // ============================================================================
  // GESTION ADMIN (PARAMÈTRES, PARTENAIRES & TÉMOIGNAGES)
  // ============================================================================

  /**
   * Met à jour les paramètres généraux du site (Admin only)
   * PUT /api/settings
   */
  async updateSettings(req, res, next) {
    try {
      const data = { ...req.body };
      let settings = await SiteSettings.findOne();
      if (!settings) settings = new SiteSettings();

      // Traitement des objets imbriqués envoyés en FormData ou JSON
      const jsonFields = [
        'contact',
        'socialLinks',
        'about',
        'stats',
        'advertisingRates',
        'adPricing',
        'seo',
        'colors',
        'homePhotos',
        'homeSlides',
      ];
      jsonFields.forEach((field) => {
        if (typeof data[field] === 'string') {
          try {
            data[field] = JSON.parse(data[field]);
          } catch {}
        }
      });

      // Normalisation des fichiers téléversés (compatible multer.any() et multer.fields())
      const filesByField = {};
      if (Array.isArray(req.files)) {
        req.files.forEach((file) => {
          if (!filesByField[file.fieldname]) filesByField[file.fieldname] = [];
          filesByField[file.fieldname].push(file);
        });
      } else if (req.files && typeof req.files === 'object') {
        Object.assign(filesByField, req.files);
      }

      // Fusion des objets imbriqués pour préserver les sous-champs
      if (data.homePhotos) {
        const cleanHomePhotos = {};
        for (const [k, v] of Object.entries(data.homePhotos)) {
          if (v && !String(v).startsWith('blob:')) {
            cleanHomePhotos[k] = v;
          }
        }
        settings.homePhotos = {
          ...(settings.homePhotos ? (settings.homePhotos.toObject ? settings.homePhotos.toObject() : settings.homePhotos) : {}),
          ...cleanHomePhotos,
        };
        delete data.homePhotos;
      }

      // Nettoyer les champs de marque s'ils contiennent 'blob:'
      if (data.logo && String(data.logo).startsWith('blob:')) delete data.logo;
      if (data.logoWhite && String(data.logoWhite).startsWith('blob:')) delete data.logoWhite;
      if (data.favicon && String(data.favicon).startsWith('blob:')) delete data.favicon;

      // Gestion des fichiers téléversés (priorité absolue sur les champs texte)
      if (filesByField.logo?.[0]) {
        settings.logo = await saveUploadedBuffer(filesByField.logo[0], 'settings', 600);
        delete data.logo;
      }
      if (filesByField.logoWhite?.[0]) {
        settings.logoWhite = await saveUploadedBuffer(filesByField.logoWhite[0], 'settings', 600);
        delete data.logoWhite;
      }
      if (filesByField.favicon?.[0]) {
        settings.favicon = await saveUploadedBuffer(filesByField.favicon[0], 'settings', 128);
        delete data.favicon;
      }
      if (!settings.homePhotos) settings.homePhotos = {};
      if (filesByField.heroSlide1?.[0]) {
        settings.homePhotos.heroSlide1 = await saveUploadedBuffer(filesByField.heroSlide1[0], 'home', 1920);
      }
      if (filesByField.heroSlide2?.[0]) {
        settings.homePhotos.heroSlide2 = await saveUploadedBuffer(filesByField.heroSlide2[0], 'home', 1920);
      }
      if (filesByField.heroSlide3?.[0]) {
        settings.homePhotos.heroSlide3 = await saveUploadedBuffer(filesByField.heroSlide3[0], 'home', 1920);
      }
      if (filesByField.ctaBanner?.[0]) {
        settings.homePhotos.ctaBanner = await saveUploadedBuffer(filesByField.ctaBanner[0], 'home', 1920);
      }

      // Gestion de la section "À propos" (textes, valeurs, équipe, locaux + images)
      if (data.about) {
        const currentAbout = settings.about
          ? settings.about.toObject
            ? settings.about.toObject()
            : settings.about
          : {};
        const incomingAbout = { ...data.about };
        if (incomingAbout.presentationImage && String(incomingAbout.presentationImage).startsWith('blob:')) {
          delete incomingAbout.presentationImage;
        }
        if (Array.isArray(incomingAbout.team)) {
          incomingAbout.team = incomingAbout.team
            .filter((m) => m && (m.name || m.role))
            .map((m, idx) => ({
              ...m,
              name: m.name || 'Membre',
              role: m.role || 'Équipe B.C.A.',
              photo: m.photo && !String(m.photo).startsWith('blob:') ? m.photo : currentAbout.team?.[idx]?.photo || '',
            }));
        }
        if (Array.isArray(incomingAbout.facilities)) {
          incomingAbout.facilities = incomingAbout.facilities
            .filter((f) => f && f.title)
            .map((f, idx) => ({
              ...f,
              photo: f.photo && !String(f.photo).startsWith('blob:') ? f.photo : currentAbout.facilities?.[idx]?.photo || '',
            }));
        }
        if (Array.isArray(incomingAbout.valuesItems)) {
          incomingAbout.valuesItems = incomingAbout.valuesItems.filter((v) => v && (v.title || v.description));
          if (incomingAbout.valuesItems.length > 0) {
            incomingAbout.values = incomingAbout.valuesItems.map((v) => v.title).filter(Boolean);
          }
        }
        settings.about = {
          ...currentAbout,
          ...incomingAbout,
        };
        delete data.about;
      }

      // Traitement des images uploadées pour "À propos" (présentation, équipe, locaux)
      if (filesByField.aboutPresentationImage?.[0]) {
        if (!settings.about) settings.about = {};
        settings.about.presentationImage = await saveUploadedBuffer(filesByField.aboutPresentationImage[0], 'about', 1200);
      }
      for (const [fieldname, fileList] of Object.entries(filesByField)) {
        if (fieldname.startsWith('teamPhoto_') && fileList?.[0]) {
          const idx = Number(fieldname.replace('teamPhoto_', ''));
          if (!Number.isNaN(idx) && settings.about?.team?.[idx]) {
            settings.about.team[idx].photo = await saveUploadedBuffer(fileList[0], 'about', 600);
          }
        }
        if (fieldname.startsWith('facilityPhoto_') && fileList?.[0]) {
          const idx = Number(fieldname.replace('facilityPhoto_', ''));
          if (!Number.isNaN(idx) && settings.about?.facilities?.[idx]) {
            settings.about.facilities[idx].photo = await saveUploadedBuffer(fileList[0], 'about', 1000);
          }
        }
      }

      if (data.homeSlides) {
        const currentSlides = settings.homeSlides
          ? settings.homeSlides.toObject
            ? settings.homeSlides.toObject()
            : settings.homeSlides
          : {};
        settings.homeSlides = {
          slide1: { ...(currentSlides.slide1 || {}), ...(data.homeSlides.slide1 || {}) },
          slide2: { ...(currentSlides.slide2 || {}), ...(data.homeSlides.slide2 || {}) },
          slide3: { ...(currentSlides.slide3 || {}), ...(data.homeSlides.slide3 || {}) },
          cta: { ...(currentSlides.cta || {}), ...(data.homeSlides.cta || {}) },
        };
        delete data.homeSlides;
      }

      if (data.stats) {
        settings.stats = {
          ...(settings.stats ? (settings.stats.toObject ? settings.stats.toObject() : settings.stats) : {}),
          ...data.stats,
        };
        delete data.stats;
      }

      if (data.adPricing) {
        settings.adPricing = {
          ...(settings.adPricing ? (settings.adPricing.toObject ? settings.adPricing.toObject() : settings.adPricing) : {}),
          ...data.adPricing,
        };
        delete data.adPricing;
      }

      if (data.contact) {
        if (typeof data.contact.mapEmbedUrl === 'string') {
          const rawMap = data.contact.mapEmbedUrl.trim();
          const iframeMatch = rawMap.match(/src=["']([^"']+)["']/i);
          if (iframeMatch?.[1]) {
            data.contact.mapEmbedUrl = iframeMatch[1];
          } else if (rawMap.includes('!1d104500!2d1.3!3d35.37')) {
            data.contact.mapEmbedUrl =
              'https://maps.google.com/maps?q=Tiaret,Algeria&t=&z=14&ie=UTF8&iwloc=&output=embed';
          }
        }
        settings.contact = {
          ...(settings.contact ? (settings.contact.toObject ? settings.contact.toObject() : settings.contact) : {}),
          ...data.contact,
        };
        delete data.contact;
      }

      if (data.socialLinks) {
        settings.socialLinks = {
          ...(settings.socialLinks ? (settings.socialLinks.toObject ? settings.socialLinks.toObject() : settings.socialLinks) : {}),
          ...data.socialLinks,
        };
        delete data.socialLinks;
      }

      if (data.seo) {
        settings.seo = {
          ...(settings.seo ? (settings.seo.toObject ? settings.seo.toObject() : settings.seo) : {}),
          ...data.seo,
        };
        delete data.seo;
      }

      Object.assign(settings, data);
      await settings.save();

      return sendSuccess(res, 200, 'Paramètres du site enregistrés avec succès', settings);
    } catch (error) {
      next(error);
    }
  },

  // PARTENAIRES CRUD
  async createPartner(req, res, next) {
    try {
      const data = { ...req.body };
      if (req.file) data.logo = req.file.path.replace(/\\/g, '/');

      if (!data.name) {
        return sendError(res, 400, 'Le nom du partenaire est obligatoire.');
      }
      if (!data.logo) {
        data.logo = '/uploads/partners/default-partner.webp';
      }

      const partner = await Partner.create(data);
      return sendSuccess(res, 201, 'Partenaire ajouté', partner);
    } catch (error) {
      next(error);
    }
  },

  async updatePartner(req, res, next) {
    try {
      const { id } = req.params;
      const data = { ...req.body };
      if (req.file) data.logo = req.file.path.replace(/\\/g, '/');

      const partner = await Partner.findByIdAndUpdate(id, data, { new: true, runValidators: true });
      if (!partner) return sendError(res, 404, 'Partenaire introuvable.');

      return sendSuccess(res, 200, 'Partenaire mis à jour', partner);
    } catch (error) {
      next(error);
    }
  },

  async deletePartner(req, res, next) {
    try {
      const { id } = req.params;
      const deleted = await Partner.findByIdAndDelete(id);
      if (!deleted) return sendError(res, 404, 'Partenaire introuvable.');

      return sendSuccess(res, 200, 'Partenaire supprimé.');
    } catch (error) {
      next(error);
    }
  },

  // TÉMOIGNAGES CRUD
  async createTestimonial(req, res, next) {
    try {
      const data = { ...req.body };
      if (req.file) data.avatar = req.file.path.replace(/\\/g, '/');

      data.authorName = data.authorName || data.name;
      data.roleOrCompany = data.roleOrCompany || data.role || 'Stagiaire B.C.A.';

      if (!data.authorName || !data.content) {
        return sendError(res, 400, 'Nom et texte du témoignage sont obligatoires.');
      }

      const testimonial = await Testimonial.create(data);
      return sendSuccess(res, 201, 'Témoignage ajouté', testimonial);
    } catch (error) {
      next(error);
    }
  },

  async updateTestimonial(req, res, next) {
    try {
      const { id } = req.params;
      const data = { ...req.body };
      if (req.file) data.avatar = req.file.path.replace(/\\/g, '/');

      if (data.name && !data.authorName) data.authorName = data.name;
      if (data.role && !data.roleOrCompany) data.roleOrCompany = data.role;

      const testimonial = await Testimonial.findByIdAndUpdate(id, data, { new: true, runValidators: true });
      if (!testimonial) return sendError(res, 404, 'Témoignage introuvable.');

      return sendSuccess(res, 200, 'Témoignage mis à jour', testimonial);
    } catch (error) {
      next(error);
    }
  },

  async deleteTestimonial(req, res, next) {
    try {
      const { id } = req.params;
      const deleted = await Testimonial.findByIdAndDelete(id);
      if (!deleted) return sendError(res, 404, 'Témoignage introuvable.');

      return sendSuccess(res, 200, 'Témoignage supprimé.');
    } catch (error) {
      next(error);
    }
  },
};

export default settingsController;
