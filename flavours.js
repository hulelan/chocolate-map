/* Flavour points shared by the Flavor Profile page and the Collection wall:
   the IICCT map's points, the wrapper words that count as each, and the matcher.
   Classic script: these consts are globals for the pages' own scripts. */
'use strict';
const Y = '#eed31f', OL = '#8c7613', PK = '#d63384', MR = '#8e1a4c', GR = '#3f8a3a', DG = '#2a5a2a', BL = '#3a8fc0', TL = '#1f4a55';
// [name, quadrant, x, y, colour (or [from, to] for a point between two quadrants), [words on wrappers that count as this point]]
// Longer phrases are matched first and used up, so "orange blossom" is jasmin, not citrus.
const NODES = [
  ['Cinnamon', 0, 563, 128, Y, ['cinnamon', 'clove', 'nutmeg', 'allspice', 'cardamom', 'ginger', 'wild ginger', 'saffron', 'anise', 'star anise', 'spice', 'spicy', 'spiced', 'warm spice', 'baking spice', 'gingerbread']],
  ['Capsicum (dried)', 0, 387, 183, Y, ['capsicum', 'pepper', 'peppery', 'black pepper', 'pink pepper', 'sweet pepper', 'fruity sweet pepper', 'chili', 'chile', 'chilli', 'arbol chili', 'paprika']],
  ['Dried leaves', 0, 208, 307, Y, ['dried leaves', 'tea', 'green tea', 'black tea', 'darjeeling tea', 'strawberry tea', 'tobacco', 'hay', 'herbal', 'herb', 'bay leaf', 'bayleaf', 'mint', 'minty', 'lemongrass', 'eucalyptus', 'sage', 'thyme']],
  ['Sour cherry', 0, 726, 112, [Y, PK], ['sour cherry', 'cherry', 'tart cherry', 'morello']],
  ['Geranium', 0, 578, 263, OL, ['geranium', 'rose', 'damask rose', 'violet', 'lavender', 'lilac', 'bergamot', 'bergamot orange', 'perfume', 'perfumed']],
  ['Jasmin', 0, 414, 340, OL, ['jasmine', 'jasmin', 'orange blossom', 'honeysuckle', 'blossom', 'floral', 'flower', 'flowery', 'orchid', 'camomile', 'chamomile', 'elderflower']],
  ['Citrus', 0, 725, 243, [OL, MR], ['citrus', 'citric', 'citrusy', 'citrus zest', 'citrus fruit', 'zest', 'zesty', 'orange', 'tangerine', 'mandarin', 'marmalade', 'orange marmalade', 'candied orange', 'orange peel', 'lemon', 'lime', 'grapefruit', 'pomelo', 'yuzu']],
  ['Cranberry', 1, 890, 125, PK, ['cranberry', 'dried cranberry', 'redcurrant', 'red currant', 'currant', 'pomegranate']],
  ['Raspberry', 1, 1068, 177, PK, ['raspberry', 'red fruit', 'red berry', 'berry', 'berry jam']],
  ['Physalis', 1, 1252, 298, PK, ['physalis', 'gooseberry', 'passion fruit', 'passionfruit', 'pineapple', 'tamarind', 'kiwi']],
  ['Melon', 1, 873, 262, MR, ['melon', 'mango', 'papaya', 'apricot', 'dried apricot', 'peach', 'nectarine', 'cucumber']],
  ['Guanabana', 1, 1038, 335, MR, ['guanabana', 'soursop', 'cherimoya', 'lucuma', 'mamey', 'guava', 'tropical', 'tropical fruit', 'exotic fruit', 'starfruit']],
  ['Strawberry', 1, 1140, 513, ['#6b2a55', '#24384f'], ['strawberry', 'strawberry jam', 'strawberry ice cream']],
  ['Blackberry', 1, 1350, 513, [PK, BL], ['blackberry', 'blueberry', 'blackcurrant', 'black currant', 'cassis', 'dark berry', 'black fruit', 'dark fruit']],
  ['Banana', 4, 725, 380, '#3d2417', ['banana', 'green banana', 'ripe banana']],
  ['Honey', 4, 603, 417, '#3b2c13', ['honey', 'honeyed', 'acacia honey', 'clover honey', 'golden honey']],
  ['Lychee', 4, 847, 416, '#3d1b1a', ['lychee', 'litchi', 'grape', 'green grape', 'white grape', 'apple', 'green apple', 'baked apple', 'hot buttered apple', 'pear', 'spiced pear']],
  ['Plum', 4, 931, 515, '#301812', ['plum', 'mirabelle plum', 'dark cherry', 'black cherry', 'cherry jam', 'jam', 'jammy', 'stone fruit']],
  ['Raisin', 4, 847, 615, '#1f2b22', ['raisin', 'sultana', 'fig', 'dried fig', 'mission fig', 'dried fruit', 'brown dried fruit', 'ripe fruit']],
  ['Rum', 4, 725, 653, '#1c2518', ['rum', 'whisky', 'whiskey', 'brandy', 'cognac', 'liqueur', 'boozy', 'bourbon']],
  ['Dairy', 4, 603, 617, '#1d2719', ['dairy', 'cream', 'creamy', 'creaminess', 'fresh cream', 'ice cream', 'milk', 'milky', 'creamy milk', 'lactic', 'fior di latte', 'butter', 'buttery', 'yogurt', 'yoghurt', 'greek yogurt', 'turkish yogurt', 'blueberry yogurt', 'custard', 'custardy', 'gelato', 'vanilla', 'cheesecake']],
  ['Almond', 4, 518, 516, '#251c12', ['almond', 'amond', 'roasted almond', 'marzipan', 'nut', 'nutty', 'nuttiness', 'cashew', 'peanut', 'peanut butter', 'roasted peanut', 'brazil nut', 'macadamia', 'pistachio']],
  ['Chocolatey', 4, 725, 515, '#160d08', ['chocolatey', 'chocolaty', 'brownie', 'chocolate cake', 'black forest cake', 'fudge', 'truffle', 'chocolate truffle', 'rich cocoa', 'cocoa']],
  ['Walnut', 2, 111, 518, [Y, GR], ['walnut', 'black walnut', 'pecan', 'pecan nut', 'honeyed pecan']],
  ['Hazelnut', 2, 313, 517, '#2f5a1f', ['hazelnut', 'gianduja', 'praline']],
  ['Coconut', 2, 413, 697, DG, ['coconut']],
  ['Olive', 2, 200, 733, GR, ['olive', 'green olive', 'black olive']],
  ['Grassy', 2, 578, 773, DG, ['grassy', 'grass', 'green', 'vegetal', 'fresh herbs', 'green pepper']],
  ['Woody', 2, 384, 858, '#4f9a45', ['woody', 'wood', 'oak', 'cedar', 'ceder', 'sandalwood', 'cade', 'pine', 'pine tree', 'moist wood', 'scented wood', 'tropical wood', 'palo santo', 'palo santo smoke', 'bark']],
  ['Loam', 2, 561, 912, '#3e8a35', ['loam', 'earthy', 'earth', 'undergrowth', 'forest floor', 'mushroom', 'umami', 'miso', 'mineral']],
  ['Cocoa powder', 2, 725, 792, '#1f4a2c', ['cocoa powder', 'roasted cocoa', 'roasted cocoa bean', 'raw cocoa', 'cocoa nib', 'nib', 'roasted and peppery fine cocoa']],
  ['Coffee', 2, 725, 927, ['#3e8a35', BL], ['coffee', 'mocha', 'espresso', 'turkish coffee', 'café con leche', 'roasted', 'roast', 'toast', 'toasted', 'toasty', 'malt', 'roasted malt', 'bread', 'bread crust', 'banana bread', 'biscuit', 'cookie', 'pie crust', 'graham cracker', 'cereal', 'smoke', 'smoky', 'smoked']],
  ['Winey', 3, 1038, 695, TL, ['winey', 'winy', 'wine', 'red wine', 'white wine', 'chardonnay', 'cabernet', 'cabernet grape', 'port', 'porto wine', 'sherry', 'balsamic', 'balsamic vinegar', 'vinegar', 'sake', 'beer', 'cider', 'fermented']],
  ['Mulberry', 3, 1255, 730, BL, ['mulberry']],
  ['Prune', 3, 873, 772, TL, ['prune', 'dried plum', 'date']],
  ['Dark sugars', 3, 1070, 858, BL, ['dark sugar', 'brown sugar', 'muscovado', 'panela', 'rapadura', 'jaggery', 'caramel', 'caramelized', 'caramelised', 'caramelized sugar', 'toffee', 'butterscotch', 'dulce de leche', 'goat milk caramel', 'maple', 'maple syrup', 'treacle']],
  ['Molasses', 3, 888, 912, BL, ['molasses', 'licorice', 'liquorice', 'liquorice stick', 'fennel', 'fennel seed']],
];
const CHOC = NODES.findIndex(n => n[0] === 'Chocolatey');
// Phrases about the base chocolate or its taste balance, not a point on the map
const IGNORE = ['milk chocolate', 'dark chocolate', 'rich chocolate', 'chocolate flavor', 'chocolate flavour', 'chocolatey base', 'cocoa base', 'base chocolate', 'low bitterness', 'minimal acidity', 'low acidity'];

const PHRASES = [];   // [phrase, nodeIndex], longest first
NODES.forEach(([, , , , , words], i) => words.forEach(w => PHRASES.push([w, i])));
IGNORE.forEach(w => PHRASES.push([w, -1]));
PHRASES.sort((a, b) => b[0].length - a[0].length);
const reFor = w => {
  const body = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '[\\s-]+');
  const word = /[^aeiou]y$/.test(w) ? body.slice(0, -1) + '(y|ies)' : body + '(e?s)?';   // cherry / cherries
  return new RegExp('(^|[^a-zà-ÿ])' + word + '(?=$|[^a-zà-ÿ])', 'g');
};
PHRASES.forEach(p => p.push(reFor(p[0])));

function notesOf(text) {
  let t = ' ' + String(text).toLowerCase().replace(/\(from description\)|\(inferred translation\)/g, ' ') + ' ';
  const hits = new Set();
  for (const [, i, re] of PHRASES) {
    re.lastIndex = 0;
    if (!re.test(t)) continue;
    if (i >= 0) hits.add(i);
    re.lastIndex = 0;
    t = t.replace(re, m => ' '.repeat(m.length));
  }
  return hits;
}
