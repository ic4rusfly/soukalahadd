/**
 * Soukmap layer system — the category filter list of soukmap.com (public
 * taxonomy, factual/functional list) mapped onto this project's data
 * categories (shared/categories.js ids, assigned from OpenStreetMap tags).
 *
 * `match` holds the internal cat ids whose POIs light up for each layer.
 * Layers with an empty match exist in soukmap's list but have no
 * OSM-mapped stalls in this dataset yet (they simply return no results).
 *
 * Deviations, on purpose: soukmap calls the taxi layer "Petit taxi" while
 * our OSM placement is the Grand Taxis rank — we keep the neutral
 * `cat.taxi` label; brand chips ("Western Union") are folded into their
 * generic service layer.
 */
export const SOUKMAP_LAYERS = [
  { id: 'toilets', emoji: '🚻', key: 'cat.toilets', match: ['toilets'] },
  { id: 'atm', emoji: '🏧', key: 'cat.atm', match: ['atm'] },
  { id: 'wu', emoji: '💱', key: 'layer.wu', match: ['money'] },
  { id: 'mosque', emoji: '🕌', key: 'cat.mosque', match: ['mosque'] },
  { id: 'taxi', emoji: '🚕', key: 'cat.taxi', match: ['taxi'] },
  { id: 'fruits', emoji: '🥬', key: 'cat.fruits', match: ['fruits'] },
  { id: 'olives', emoji: '🫒', key: 'layer.olives', match: ['spices'] },
  { id: 'dates', emoji: '🥜', key: 'layer.dates', match: ['sweets'] },
  { id: 'meat', emoji: '🥩', key: 'cat.meat', match: ['meat'] },
  { id: 'fish', emoji: '🐟', key: 'cat.fish', match: ['fish'] },
  { id: 'spices', emoji: '🌿', key: 'cat.spices', match: ['spices'] },
  { id: 'honey', emoji: '🍯', key: 'cat.honey', match: ['honey'] },
  { id: 'mill', emoji: '🌾', key: 'layer.mill', match: [] },
  { id: 'eatery', emoji: '☕', key: 'cat.eatery', match: ['eatery'] },
  { id: 'clothes', emoji: '👕', key: 'cat.clothes', match: ['clothes'] },
  { id: 'shoes', emoji: '👟', key: 'cat.shoes', match: ['shoes'] },
  { id: 'tradClothes', emoji: '👘', key: 'layer.tradClothes', match: ['clothes'] },
  { id: 'leather', emoji: '👜', key: 'cat.leather', match: ['leather'] },
  { id: 'fabrics', emoji: '🧵', key: 'layer.fabrics', match: ['clothes'] },
  { id: 'tailor', emoji: '🪡', key: 'layer.tailor', match: ['services'] },
  { id: 'secondClothes', emoji: '👔', key: 'layer.secondClothes', match: ['clothes'] },
  { id: 'secondShoes', emoji: '🥾', key: 'layer.secondShoes', match: ['shoes'] },
  { id: 'jewelry', emoji: '💍', key: 'cat.jewelry', match: ['jewelry'] },
  { id: 'perfumery', emoji: '🌸', key: 'cat.perfumery', match: ['perfumery'] },
  { id: 'household', emoji: '🥣', key: 'cat.household', match: ['household'] },
  { id: 'furniture', emoji: '🪑', key: 'cat.furniture', match: ['furniture'] },
  { id: 'carpets', emoji: '🧶', key: 'cat.carpets', match: ['carpets'] },
  { id: 'crafts', emoji: '🏺', key: 'cat.crafts', match: ['crafts'] },
  { id: 'copper', emoji: '🫖', key: 'layer.copper', match: ['crafts'] },
  { id: 'souvenir', emoji: '🎁', key: 'layer.souvenir', match: ['crafts'] },
  { id: 'electronics', emoji: '📱', key: 'cat.electronics', match: ['electronics'] },
  { id: 'gaming', emoji: '🎮', key: 'layer.gaming', match: ['electronics'] },
  { id: 'postalBank', emoji: '📮', key: 'layer.postalBank', match: ['post', 'atm'] },
  { id: 'transfer', emoji: '💸', key: 'cat.money', match: ['money'] },
  { id: 'optician', emoji: '👓', key: 'layer.optician', match: ['health'] },
  { id: 'seating', emoji: '🏞️', key: 'layer.seating', match: [] },
  { id: 'birds', emoji: '🐦', key: 'layer.birds', match: [] },
  { id: 'ornFish', emoji: '🐠', key: 'layer.ornFish', match: [] },
];

export function layerMatches(layerId, cat) {
  if (layerId === 'all') return true;
  const l = SOUKMAP_LAYERS.find((x) => x.id === layerId);
  return !l || l.match.length === 0 ? false : l.match.includes(cat);
}
