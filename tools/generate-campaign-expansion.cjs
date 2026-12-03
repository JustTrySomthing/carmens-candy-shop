'use strict';

const fs = require('node:fs');
const path = require('node:path');
const assets = path.resolve(__dirname, '../app/src/main/assets');
const original = require(path.join(assets, 'campaign.js'));

const colors = ['berry', 'lemon', 'mint', 'violet', 'orange', 'blue'];
const districtNames = [
  'Amber', 'Apricot', 'Berry', 'Buttercup', 'Cane', 'Cherry', 'Cinnamon', 'Citrus', 'Clover', 'Cocoa',
  'Cream', 'Fig', 'Ginger', 'Golden', 'Grape', 'Guava', 'Honey', 'Juniper', 'Lavender', 'Lemon',
  'Lilac', 'Lime', 'Maple', 'Melon', 'Mint', 'Mulberry', 'Nectar', 'Orange', 'Orchid', 'Peach',
  'Pear', 'Plum', 'Poppy', 'Quince', 'Raspberry', 'Rose', 'Saffron', 'Sherbet', 'Sparkling', 'Strawberry',
  'Sugar', 'Tangerine', 'Toffee', 'Vanilla', 'Violet', 'Wafer', 'Walnut', 'Willow', 'Winter', 'Zest'
];
const themes = [
  ['market', ['Arbor', 'Glasshouse', 'Meadow', 'Orchard Court'], 'Fill the market trays and open the frosted paths.'],
  ['pier', ['Canal Steps', 'Ferry Court', 'Landing', 'Quay'], 'Pack the dock orders and use line clears to reach the edges.'],
  ['square', ['Arcade', 'Lantern Hall', 'Promenade', 'Tasting Court'], 'Fill the evening orders and pair specials around the sugar glass.']
];
const masks = [
  '....... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .......',
  '..fff.. ..f.f.. ....... ..fff.. ....... ..f.f.. ..fff..',
  '.f..... .f.f... ...f... ...f.f. .....f. ...f.f. ...f...',
  '....... ..fff.. .f...f. .f...f. .f...f. ..fff.. .......',
  '.f...f. f.f.f.f ..f.f.. ....... ..f.f.. f.f.f.f .f...f.',
  '....... ....... fffffff ....... fffffff ....... .......',
  'f.....f .f...f. ..f.f.. ....... ..f.f.. .f...f. f.....f',
  '...f... ...f... ..fff.. .ffgff. ..fff.. ...f... ...f...',
  '....... .fgfgf. .f...f. .f.g.f. .f...f. .fgfgf. .......',
  '..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..',
  '....... .fgf... .f.f... ..fgf.. ...f.f. ...fgf. .......',
  '.f...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.',
  '....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......',
  '....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......',
  'f.....f ....... ...g... ..ggg.. ...g... ....... f.....f',
  '...f... ..fgf.. .fg.fg. f..f..f .gf.fg. ..fgf.. ...f...',
].map(mask => mask.replaceAll(' ', ''));
const openingSets = [
  [[24, 'burst']], [[24, 'rainbow']], [[16, 'row'], [32, 'column']],
  [[17, 'column'], [24, 'burst']], [[21, 'row'], [19, 'column']],
  [[23, 'column'], [24, 'row']], [[17, 'burst'], [31, 'burst']],
  [[17, 'column'], [18, 'rainbow']], [[23, 'burst'], [24, 'burst']],
];

const styles = {
  counter: { label: 'Counter Order', quantities: [21, 19], moves: 26 },
  frost: { label: 'Frosted Path', quantities: [21], moves: 27, ice: 'frost' },
  sampler: { label: 'Candy Assortment', quantities: [16, 15, 13], moves: 35 },
  glaze: { label: 'Sugar Glass', quantities: [20, 15], moves: 34, ice: 'glaze', opening: 'sometimes' },
  delivery: { label: 'Special Delivery', quantities: [22, 18], moves: 27, opening: 'always' },
  border: { label: 'Iced Edges', quantities: [23], moves: 31, ice: 'edge', opening: 'sometimes' },
  tasting: { label: 'Mixed Trays', quantities: [15, 14, 12], moves: 41, ice: 'glaze', opening: 'always' },
  closing: { label: 'Closing Order', quantities: [24, 19], moves: 37, ice: 'glaze', opening: 'always' },
};
const rhythms = [
  ['counter', 'frost', 'sampler', 'glaze', 'delivery', 'border', 'tasting', 'closing'],
  ['delivery', 'counter', 'glaze', 'sampler', 'border', 'tasting', 'frost', 'closing'],
  ['frost', 'sampler', 'counter', 'border', 'delivery', 'glaze', 'tasting', 'closing'],
  ['counter', 'glaze', 'delivery', 'frost', 'tasting', 'border', 'sampler', 'closing'],
  ['delivery', 'border', 'sampler', 'frost', 'counter', 'tasting', 'glaze', 'closing'],
];

let seed = 0x46c0ffee;
function random(max) {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return Math.floor(seed * max / 4294967296);
}

function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const other = random(i + 1);
    [items[i], items[other]] = [items[other], items[i]];
  }
  return items;
}

function transform(tile, orientation) {
  let row = Math.floor(tile / 7);
  let column = tile % 7;
  if (orientation & 1) [row, column] = [column, row];
  if (orientation & 2) row = 6 - row;
  if (orientation & 4) column = 6 - column;
  return row * 7 + column;
}

function frosting(type, orientation) {
  if (!type) return '';
  const choices = type === 'edge' ? [1, 4, 5, 6, 9, 12, 14] : type === 'frost' ? [0, 1, 2, 3, 5] : [7, 8, 9, 10, 11, 12, 13, 14, 15];
  const pattern = masks[choices[random(choices.length)]];
  const tiles = Array(49);
  for (const [tile, mark] of [...pattern].entries()) {
    tiles[transform(tile, orientation)] = type === 'glaze' || mark !== 'g' ? mark : 'f';
  }
  // Move a little icing along an edge so repeated motifs play differently.
  const covered = tiles.flatMap((mark, tile) => mark === 'f' ? [tile] : []);
  const border = tiles.flatMap((mark, tile) => {
    const row = Math.floor(tile / 7);
    const column = tile % 7;
    const besideIce = row > 0 && tiles[tile - 7] !== '.' || row < 6 && tiles[tile + 7] !== '.'
      || column > 0 && tiles[tile - 1] !== '.' || column < 6 && tiles[tile + 1] !== '.';
    return mark === '.' && besideIce ? [tile] : [];
  });
  if (random(4) > 0) tiles[border[random(border.length)]] = 'f';
  if (random(3) > 0) tiles[covered[random(covered.length)]] = '.';
  return tiles.join('').match(/.{7}/g).join(' ');
}

function fingerprint([, , targets, palette, mask, opening]) {
  return JSON.stringify([palette, Object.entries(targets).sort(), mask.replaceAll(' ', ''), opening.slice().sort((a, b) => a[0] - b[0])]);
}

const seen = new Set(original.flatMap(([, , , stops]) => stops.map(fingerprint)));
const districts = [];
for (let district = 0; district < 500; district++) {
  const [theme, nouns, story] = themes[Math.floor(district / 3 + district % 3) % themes.length];
  const name = districtNames[district % districtNames.length] + ' ' + nouns[Math.floor(district / districtNames.length) % nouns.length];
  const rhythm = rhythms[(district + Math.floor(district / 5)) % rhythms.length];
  const stops = rhythm.map(style => {
    const { label, quantities, moves, ice, opening } = styles[style];
    const light = style === 'frost' || style === 'counter';
    const palette = light && random(5) === 0 ? 4 : light || random(3) === 0 ? 5 : 6;
    const flavors = shuffle(colors.slice(0, palette));
    const targets = Object.fromEntries(quantities.map((quantity, index) => [flavors[index], quantity + random(6) - 2]));
    const orientation = random(8);
    const mask = frosting(ice, orientation);
    const layout = opening === 'always' || opening === 'sometimes' && random(3) === 0
      ? openingSets[random(openingSets.length)].map(([tile, special], index) => [
        transform(tile, orientation), flavors[index], (orientation & 1) && special === 'row' ? 'column'
          : (orientation & 1) && special === 'column' ? 'row' : special
      ]) : [];
    const stop = [label, moves + (palette === 6 ? 2 : 0) + random(5) - 2, targets, palette, mask, layout];
    while (seen.has(fingerprint(stop))) {
      targets[flavors[0]]++;
      if (targets[flavors[0]] > 30) {
        targets[flavors[0]] = 17;
        targets[flavors[1]] = (targets[flavors[1]] || 11) + 1;
      }
    }
    seen.add(fingerprint(stop));
    return stop;
  });
  districts.push([name + ' ' + (district + 1), theme, story, stops]);
}

const budgets = require('./campaign-expansion-moves.json');
const lines = districts.map(([name, theme, story, stops], district) => {
  const header = JSON.stringify([name, theme, story]).slice(0, -1);
  const rows = stops.map((stop, index) => {
    stop[1] = budgets[1001 + district * 8 + index] ?? stop[1];
    return '      ' + JSON.stringify(stop);
  });
  return '    ' + header + ', [\n' + rows.join(',\n') + '\n    ]]';
});
const script = [
  '// Fixed layouts and move budgets for Levels 1,001–5,000. See tools/generate-campaign-expansion.cjs.',
  '(function (root) {',
  "  'use strict';",
  '  const districts = [',
  lines.join(',\n'),
  '  ];',
  "  if (typeof module !== 'undefined' && module.exports) module.exports = districts;",
  '  else root.BonbonExpansion = districts;',
  '})(globalThis);',
  ''
].join('\n');
fs.writeFileSync(path.join(assets, 'campaign-expansion.js'), script);
