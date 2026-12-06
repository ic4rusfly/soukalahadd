/**
 * Category vocabulary shared by API + UI (soukmap-style, emoji-ready).
 * Human labels live in i18n (`cat.*` keys, 6 languages) — this module owns
 * ids + emoji only, plus en/fr/ar fallbacks for the API response shape.
 */
export const CATEGORIES = [
  { id: 'all', emoji: '🧺', en: 'Everything', fr: 'Tout', ar: 'كل شيء' },
  { id: 'gate', emoji: '🚪', en: 'Gates', fr: 'Portes', ar: 'البوابات' },
  { id: 'fruits', emoji: '🥕', en: 'Fruit & veg', fr: 'Fruits & légumes', ar: 'الفواكه والخضر' },
  { id: 'spices', emoji: '🌶️', en: 'Spices', fr: 'Épices', ar: 'التوابل' },
  { id: 'meat', emoji: '🍖', en: 'Butchers', fr: 'Bouchers', ar: 'اللحوم' },
  { id: 'fish', emoji: '🐟', en: 'Fish', fr: 'Poissonnerie', ar: 'السمك' },
  { id: 'sweets', emoji: '🍬', en: 'Sweets', fr: 'Confiseries', ar: 'الحلويات' },
  { id: 'honey', emoji: '🍯', en: 'Honey & argan', fr: 'Miel & argan', ar: 'العسل والأركان' },
  { id: 'clothes', emoji: '👕', en: 'Clothing', fr: 'Vêtements', ar: 'الملابس' },
  { id: 'shoes', emoji: '👞', en: 'Shoes', fr: 'Chaussures', ar: 'الأحذية' },
  { id: 'leather', emoji: '👜', en: 'Bags & leather', fr: 'Sacs & cuir', ar: 'الحقائب والجلود' },
  { id: 'jewelry', emoji: '💍', en: 'Jewellery', fr: 'Bijoux', ar: 'المجوهرات' },
  { id: 'perfumery', emoji: '🌸', en: 'Perfumery', fr: 'Parfumerie', ar: 'العطور' },
  { id: 'carpets', emoji: '🧶', en: 'Carpets', fr: 'Tapis', ar: 'السجاد' },
  { id: 'crafts', emoji: '🧺', en: 'Handicrafts', fr: 'Artisanat', ar: 'الحرف' },
  { id: 'pottery', emoji: '🏺', en: 'Pottery', fr: 'Poterie', ar: 'الفخار' },
  { id: 'furniture', emoji: '🪑', en: 'Furniture', fr: 'Meubles', ar: 'الأثاث' },
  { id: 'household', emoji: '🏠', en: 'Household', fr: 'Maison', ar: 'أدوات المنزل' },
  { id: 'electronics', emoji: '📱', en: 'Electronics', fr: 'Électronique', ar: 'الإلكترونيات' },
  { id: 'books', emoji: '📚', en: 'Books', fr: 'Livres', ar: 'الكتب' },
  { id: 'music', emoji: '🎵', en: 'Music', fr: 'Musique', ar: 'الموسيقى' },
  { id: 'atm', emoji: '🏧', en: 'ATM', fr: 'Distributeur', ar: 'صراف آلي' },
  { id: 'money', emoji: '💱', en: 'Money transfer', fr: 'Transfert d’argent', ar: 'تحويل الأموال' },
  { id: 'transport', emoji: '🚌', en: 'Bus stops', fr: 'Arrêts de bus', ar: 'موقف الحافلات' },
  { id: 'parking', emoji: '🅿️', en: 'Parking', fr: 'Parking', ar: 'مواقف السيارات' },
  { id: 'taxi', emoji: '🚕', en: 'Taxis', fr: 'Taxis', ar: 'الطاكسي' },
  { id: 'mosque', emoji: '🕌', en: 'Mosque', fr: 'Mosquée', ar: 'المسجد' },
  { id: 'post', emoji: '📮', en: 'Post office', fr: 'Poste', ar: 'البريد' },
  { id: 'pharmacy', emoji: '💊', en: 'Pharmacy', fr: 'Pharmacie', ar: 'الصيدلية' },
  { id: 'health', emoji: '👓', en: 'Health', fr: 'Santé', ar: 'الصحة' },
  { id: 'eatery', emoji: '☕', en: 'Cafés & food', fr: 'Cafés & restos', ar: 'المقاهي والمطاعم' },
  { id: 'toilets', emoji: '🚻', en: 'Toilets', fr: 'Toilettes', ar: 'الحمامات' },
  { id: 'water', emoji: '⛲', en: 'Fountains', fr: 'Fontaines', ar: 'النوافير' },
  { id: 'services', emoji: '🛠️', en: 'Services', fr: 'Services', ar: 'الخدمات' },
];

export const CATEGORY_IDS = CATEGORIES.map((c) => c.id);

export function emojiOf(id) {
  return CATEGORIES.find((c) => c.id === id)?.emoji || '📍';
}
