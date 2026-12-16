export const UI = {
  searchPrompt: { en: 'What are you looking for?', fr: 'Que cherchez-vous ?', ar: 'عمّ تبحث؟' },
  subtitle: { en: 'Souk El Had · Agadir', fr: 'Souk El Had · Agadir', ar: 'سوق الأحد · أكادير' },
  need: { en: 'What do you need?', fr: 'De quoi avez-vous besoin ?', ar: 'ماذا تحتاج؟' },
  categories: { en: 'Categories', fr: 'Catégories', ar: 'الفئات' },
  gates: { en: 'Gates', fr: 'Portes', ar: 'الأبواب' },
  close: { en: 'Close', fr: 'Fermer', ar: 'إغلاق' },
  searchLabel: { en: 'Search the souk', fr: 'Rechercher dans le souk', ar: 'ابحث في السوق' },
  searchPlaceholder: { en: 'Clothing, spices, electronics…', fr: 'Vêtements, épices, électronique…', ar: 'ملابس، توابل، إلكترونيات…' },
  noResults: { en: 'No results', fr: 'Aucun résultat', ar: 'لا توجد نتائج' },
  gate: { en: 'Gate', fr: 'Porte', ar: 'باب' },
  zone: { en: 'Zone', fr: 'Zone', ar: 'منطقة' },
  clearCategory: { en: 'Clear category', fr: 'Effacer la catégorie', ar: 'إلغاء الفئة' },
  nearestGates: { en: 'Nearest gates', fr: 'Portes les plus proches', ar: 'أقرب الأبواب' },
  nearestZones: { en: 'Nearest zones', fr: 'Zones les plus proches', ar: 'أقرب المناطق' },
  categoriesInZone: { en: 'Categories in this zone', fr: 'Catégories dans cette zone', ar: 'الفئات في هذه المنطقة' },
  keyTitle: { en: 'What the colours mean', fr: 'Ce que signifient les couleurs', ar: 'معنى الألوان' },
  locate: { en: 'Locate', fr: 'Me situer', ar: 'موقعي' },
  locating: { en: 'Locating…', fr: 'Localisation…', ar: 'جارٍ تحديد الموقع…' },
  locateFar: {
    en: 'You seem to be far from the souk, so the map stays on Souk El Had.',
    fr: 'Vous semblez loin du souk : la carte reste sur le Souk El Had.',
    ar: 'يبدو أنك بعيد عن السوق: تبقى الخريطة على سوق الأحد.',
  },
  locateOff: {
    en: 'Location is switched off for this site. You can still browse the map.',
    fr: 'La localisation est désactivée pour ce site. Vous pouvez quand même parcourir la carte.',
    ar: 'الموقع الجغرافي متوقف لهذا الموقع. يمكنك تصفح الخريطة.',
  },
  locateError: {
    en: 'We could not find where you are. Try again in the open air.',
    fr: 'Impossible de vous localiser. Réessayez à l’air libre.',
    ar: 'تعذر تحديد موقعك. حاول مرة أخرى في الهواء الطلق.',
  },
  resetMap: { en: 'Reset map', fr: 'Réinitialiser la carte', ar: 'إعادة تعيين الخريطة' },
  zoomIn: { en: 'Zoom in', fr: 'Zoom avant', ar: 'تكبير' },
  zoomOut: { en: 'Zoom out', fr: 'Zoom arrière', ar: 'تصغير' },
  zoomControls: { en: 'Map zoom', fr: 'Zoom de la carte', ar: 'تكبير الخريطة' },
  mapKey: { en: 'Key', fr: 'Légende', ar: 'المفتاح' },
  directions: { en: 'Open in Google Maps', fr: 'Ouvrir dans Google Maps', ar: 'افتح في خرائط Google' },
};

const SERVICE_LABELS = {
  post: { en: 'Post office', fr: 'Poste', ar: 'البريد' },
  atm: { en: 'Cash machine', fr: 'Distributeur', ar: 'صراف آلي' },
  exchange: { en: 'Money exchange', fr: 'Change', ar: 'تحويل العملات' },
  toilets: { en: 'Toilets', fr: 'Toilettes', ar: 'المراحيض' },
  mosque: { en: 'Mosque', fr: 'Mosquée', ar: 'المسجد' },
  admin: { en: 'Market administration', fr: 'Administration du souk', ar: 'إدارة السوق' },
  cereals: { en: 'Cereals pavilion', fr: 'Pavillon des céréales', ar: 'جناح الحبوب' },
  plan: { en: 'City plan board', fr: 'Plan de la ville', ar: 'لوحة مخطط المدينة' },
  restaurant: { en: 'Restaurant', fr: 'Restaurant', ar: 'مطعم' },
  cafe: { en: 'Café', fr: 'Café', ar: 'مقهى' },
  pharmacy: { en: 'Pharmacy', fr: 'Pharmacie', ar: 'صيدلية' },
};

export function detectLang() {
  let saved = null;
  try { saved = localStorage.getItem('souk-widget-lang'); } catch {}
  const list = saved ? [saved] : (navigator.languages?.length ? navigator.languages : [navigator.language || 'en']);
  for (const raw of list) {
    const l = String(raw || '').toLowerCase();
    if (l.startsWith('ar')) return 'ar';
    if (l.startsWith('fr')) return 'fr';
    if (l.startsWith('en')) return 'en';
  }
  return 'en';
}

export function tr(value, lang) {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[lang] ?? value.en ?? Object.values(value)[0] ?? '';
}

export function zoneCount(lang, n) {
  if (lang === 'ar') {
    const label = n === 1 ? 'منطقة واحدة' : n === 2 ? 'منطقتان' : n >= 3 && n <= 10 ? `${n} مناطق` : `${n} منطقة`;
    return label;
  }
  if (lang === 'fr') return `${n} ${n < 2 ? 'zone' : 'zones'}`;
  return `${n} ${n === 1 ? 'zone' : 'zones'}`;
}

export function strengthLabel(strengths, strength, lang) {
  return strengths?.labels?.[strength]?.[lang] ?? strengths?.labels?.[strength]?.en ?? strength;
}

export function serviceLabel(type, lang) {
  return SERVICE_LABELS[type]?.[lang] ?? SERVICE_LABELS[type]?.en ?? type;
}
