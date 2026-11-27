/* Copyright (c) 2026 Egbert Meseure. All rights reserved. */
/* =============================================================================
   ASSORTIMENT — dit is het enige bestand dat een slijterij of bar hoeft te
   wijzigen om de smaakquiz met eigen flessen te laten werken.

   1. Pas SHOP aan (naam, e-mail, korte plaats).
   2. Pas PRICE_TIERS aan voor uw eigen prijscategorieën.
      min is inbegrepen, max niet (de laatste categorie heeft max: Infinity).
      De labels en bedragen hieronder zijn voorbeelden.
   3. Vervang de SPIRITS-array door uw eigen flessen.
   4. Pas COCKTAILS aan (recepten horen bij de flessen via het veld cocktails).

   Elke fles:
     id          — unieke sleutel (voor het aantal flessen in de bestelstap)
     name        — naam van de fles
     producer    — destilleerderij of huis
     type        — 'whisky' | 'gin' | 'rum' | 'tequila' | 'vodka' | 'cognac' | 'likeur'
                   (mezcal valt onder 'tequila')
     region      — herkomst, vrij te lezen (bv. 'Schotland')
     areaKey     — sleutel voor de vertaling van de herkomst
     style       — stijl of categorie (bv. 'London Dry', 'Single malt')
     description — korte toelichting
     price       — prijs in euro, als getal (bv. 34.5). In de demo getoond als
                   voorbeeldprijs. Laat weg of zet op null als de prijs nog
                   niet bekend is.
     example     — true = voorbeeldfles in deze demo (mag weggelaten bij echte flessen)
     image       — optioneel pad of URL naar een flesfoto; anders verschijnt een tekening
     taste       — een of meer van: 'zoet' | 'citrus' | 'bitter' | 'rook' | 'romig'
     strength    — 'licht' | 'midden' | 'sterk'
     serve       — een of meer van: 'puur' | 'cocktail' | 'longdrink'
     occ         — een of meer van: 'aperitief' | 'digestief' | 'feest' | 'cadeau' | 'avond'
     cocktails   — id's uit COCKTAILS die bij deze fles passen
   ============================================================================= */

const SHOP = {
  name: 'Uw Drankhuis',
  email: 'info@uwdrankhuis.be',
  place: 'België'
};

/* Voorbeeld-prijscategorieën — pas labels en grenzen aan naar uw assortiment. */
const PRICE_TIERS = [
  { key: 'tot25',  label: 'Tot €25',    min: 0,  max: 25 },
  { key: '25-40',  label: '€25–€40',    min: 25, max: 40 },
  { key: '40-70',  label: '€40–€70',    min: 40, max: 70 },
  { key: '70plus', label: '€70+',       min: 70, max: Infinity }
];

const SPIRITS = [
  { id: 'huisgin', name: 'Huisgin', producer: 'Voorbeelddrank', type: 'gin', region: 'Engeland', areaKey: 'area.engeland', style: 'London Dry', description: 'Voorbeeld van een frisse, kruidige gin. Vervang deze fiche door een fles uit uw assortiment.', price: 18.5, example: true, image: null, taste: ['citrus'], strength: 'midden', serve: ['puur', 'cocktail', 'longdrink'], occ: ['aperitief', 'feest', 'avond'], cocktails: ['gintonic', 'negroni'] },
  { id: 'witte-rum', name: 'Witte rum', producer: 'Voorbeelddrank', type: 'rum', region: 'Caraïben', areaKey: 'area.cariben', style: 'White rum', description: 'Voorbeeld van een lichte, heldere rum voor cocktails. Vervang deze fiche door een fles uit uw assortiment.', price: 16, example: true, image: null, taste: ['zoet', 'citrus'], strength: 'midden', serve: ['cocktail', 'longdrink'], occ: ['aperitief', 'feest'], cocktails: ['mojito', 'daiquiri'] },
  { id: 'citruslikeur', name: 'Citruslikeur', producer: 'Voorbeelddrank', type: 'likeur', region: 'Frankrijk', areaKey: 'area.frankrijk', style: 'Orange liqueur', description: 'Voorbeeld van een zoete citruslikeur voor cocktails. Vervang deze fiche door een fles uit uw assortiment.', price: 14, example: true, image: null, taste: ['zoet', 'citrus'], strength: 'licht', serve: ['cocktail', 'longdrink'], occ: ['aperitief', 'feest'], cocktails: ['sidecar', 'margarita'] },
  { id: 'kruidenbitter', name: 'Kruidenbitter', producer: 'Voorbeelddrank', type: 'likeur', region: 'Italië', areaKey: 'area.italie', style: 'Amaro', description: 'Voorbeeld van een kruidige, bittere likeur. Vervang deze fiche door een fles uit uw assortiment.', price: 19, example: true, image: null, taste: ['bitter'], strength: 'licht', serve: ['puur', 'cocktail'], occ: ['aperitief', 'digestief'], cocktails: ['negroni'] },
  { id: 'graanwodka', name: 'Graanwodka', producer: 'Voorbeelddrank', type: 'vodka', region: 'Polen', areaKey: 'area.polen', style: 'Grain vodka', description: 'Voorbeeld van een zuivere, neutrale wodka. Vervang deze fiche door een fles uit uw assortiment.', price: 17, example: true, image: null, taste: ['citrus'], strength: 'midden', serve: ['cocktail', 'longdrink', 'puur'], occ: ['feest', 'aperitief'], cocktails: ['moscowmule', 'espressomartini'] },
  { id: 'blanco-tequila', name: 'Blanco tequila', producer: 'Voorbeelddrank', type: 'tequila', region: 'Mexico', areaKey: 'area.mexico', style: 'Blanco', description: 'Voorbeeld van een heldere, frisse tequila. Vervang deze fiche door een fles uit uw assortiment.', price: 22, example: true, image: null, taste: ['citrus'], strength: 'midden', serve: ['puur', 'cocktail', 'longdrink'], occ: ['aperitief', 'feest'], cocktails: ['margarita', 'paloma'] },

  { id: 'blended-whisky', name: 'Blended whisky', producer: 'Voorbeelddrank', type: 'whisky', region: 'Schotland', areaKey: 'area.schotland', style: 'Blended Scotch', description: 'Voorbeeld van een toegankelijke blended whisky. Vervang deze fiche door een fles uit uw assortiment.', price: 27, example: true, image: null, taste: ['zoet', 'rook'], strength: 'midden', serve: ['puur', 'cocktail'], occ: ['avond', 'feest', 'digestief'], cocktails: ['oldfashioned', 'whiskysour'] },
  { id: 'donkere-rum', name: 'Donkere rum', producer: 'Voorbeelddrank', type: 'rum', region: 'Caraïben', areaKey: 'area.cariben', style: 'Dark rum', description: 'Voorbeeld van een rijke, zoete donkere rum. Vervang deze fiche door een fles uit uw assortiment.', price: 29, example: true, image: null, taste: ['zoet', 'romig'], strength: 'midden', serve: ['puur', 'cocktail', 'longdrink'], occ: ['avond', 'feest'], cocktails: ['darkstormy', 'daiquiri'] },
  { id: 'vs-cognac', name: 'Cognac VS-stijl', producer: 'Voorbeelddrank', type: 'cognac', region: 'Frankrijk', areaKey: 'area.frankrijk', style: 'VS', description: 'Voorbeeld van een toegankelijke cognac, puur of in een cocktail. Vervang deze fiche door een fles uit uw assortiment.', price: 36, example: true, image: null, taste: ['romig', 'zoet'], strength: 'midden', serve: ['puur', 'cocktail'], occ: ['digestief', 'cadeau', 'avond', 'feest'], cocktails: ['sidecar'] },
  { id: 'reposado', name: 'Reposado tequila', producer: 'Voorbeelddrank', type: 'tequila', region: 'Mexico', areaKey: 'area.mexico', style: 'Reposado', description: 'Voorbeeld van een kort gerijpte, rondere tequila. Vervang deze fiche door een fles uit uw assortiment.', price: 32, example: true, image: null, taste: ['rook', 'romig'], strength: 'midden', serve: ['puur', 'cocktail'], occ: ['feest', 'cadeau', 'avond'], cocktails: ['margarita', 'paloma'] },
  { id: 'vanillewodka', name: 'Vanillewodka', producer: 'Voorbeelddrank', type: 'vodka', region: 'Polen', areaKey: 'area.polen', style: 'Flavoured vodka', description: 'Voorbeeld van een zachte, vanilleachtige wodka. Vervang deze fiche door een fles uit uw assortiment.', price: 31, example: true, image: null, taste: ['romig', 'zoet'], strength: 'midden', serve: ['cocktail', 'puur'], occ: ['avond', 'feest'], cocktails: ['espressomartini'] },
  { id: 'romige-likeur', name: 'Romige likeur', producer: 'Voorbeelddrank', type: 'likeur', region: 'Ierland', areaKey: 'area.ierland', style: 'Cream liqueur', description: 'Voorbeeld van een zachte, romige likeur. Vervang deze fiche door een fles uit uw assortiment.', price: 26, example: true, image: null, taste: ['romig', 'zoet'], strength: 'licht', serve: ['puur', 'cocktail'], occ: ['avond', 'digestief', 'cadeau'], cocktails: ['espressomartini'] },

  { id: 'malt-12', name: 'Single malt 12 jaar', producer: 'Voorbeelddrank', type: 'whisky', region: 'Schotland', areaKey: 'area.schotland', style: 'Single malt', description: 'Voorbeeld van een klassieke single malt, gerijpt op vat. Vervang deze fiche door een fles uit uw assortiment.', price: 48, example: true, image: null, taste: ['rook'], strength: 'midden', serve: ['puur'], occ: ['avond', 'cadeau', 'digestief'], cocktails: ['oldfashioned'] },
  { id: 'bourbon', name: 'Bourbon-stijl', producer: 'Voorbeelddrank', type: 'whisky', region: 'Verenigde Staten', areaKey: 'area.usa', style: 'Bourbon', description: 'Voorbeeld van een zoete, vanilleachtige bourbon. Vervang deze fiche door een fles uit uw assortiment.', price: 42, example: true, image: null, taste: ['zoet', 'romig'], strength: 'midden', serve: ['puur', 'cocktail'], occ: ['avond', 'feest', 'cadeau'], cocktails: ['oldfashioned', 'whiskysour'] },
  { id: 'navy-rum', name: 'Navy rum', producer: 'Voorbeelddrank', type: 'rum', region: 'Caraïben', areaKey: 'area.cariben', style: 'Overproof', description: 'Voorbeeld van een krachtige, kruidige rum. Vervang deze fiche door een fles uit uw assortiment.', price: 45, example: true, image: null, taste: ['zoet', 'rook'], strength: 'sterk', serve: ['puur', 'cocktail', 'longdrink'], occ: ['feest', 'avond'], cocktails: ['darkstormy', 'daiquiri'] },
  { id: 'mezcal', name: 'Mezcal artesanal', producer: 'Voorbeelddrank', type: 'tequila', region: 'Mexico', areaKey: 'area.mexico', style: 'Mezcal', description: 'Voorbeeld van een rokerige, ambachtelijke mezcal. Vervang deze fiche door een fles uit uw assortiment.', price: 52, example: true, image: null, taste: ['rook'], strength: 'sterk', serve: ['puur', 'cocktail'], occ: ['cadeau', 'avond'], cocktails: ['margarita', 'paloma'] },
  { id: 'vsop-cognac', name: 'Cognac VSOP-stijl', producer: 'Voorbeelddrank', type: 'cognac', region: 'Frankrijk', areaKey: 'area.frankrijk', style: 'VSOP', description: 'Voorbeeld van een gerijpte, ronde cognac. Vervang deze fiche door een fles uit uw assortiment.', price: 58, example: true, image: null, taste: ['romig'], strength: 'midden', serve: ['puur', 'cocktail'], occ: ['digestief', 'cadeau', 'avond'], cocktails: ['sidecar'] },
  { id: 'botanical-gin', name: 'Botanical gin', producer: 'Voorbeelddrank', type: 'gin', region: 'Engeland', areaKey: 'area.engeland', style: 'Contemporary', description: 'Voorbeeld van een aromatische gin met uitgesproken kruiden. Vervang deze fiche door een fles uit uw assortiment.', price: 44, example: true, image: null, taste: ['citrus', 'bitter'], strength: 'midden', serve: ['puur', 'cocktail', 'longdrink'], occ: ['aperitief', 'cadeau', 'feest'], cocktails: ['negroni', 'gintonic'] },

  { id: 'malt-18', name: 'Single malt 18 jaar', producer: 'Voorbeelddrank', type: 'whisky', region: 'Schotland', areaKey: 'area.schotland', style: 'Single malt', description: 'Voorbeeld van een lang gerijpte, complexe single malt. Vervang deze fiche door een fles uit uw assortiment.', price: 89, example: true, image: null, taste: ['rook', 'romig'], strength: 'midden', serve: ['puur'], occ: ['cadeau', 'digestief', 'avond'], cocktails: ['oldfashioned'] },
  { id: 'cask-whisky', name: 'Cask strength whisky', producer: 'Voorbeelddrank', type: 'whisky', region: 'Schotland', areaKey: 'area.schotland', style: 'Cask strength', description: 'Voorbeeld van een krachtige whisky op vatsterkte. Vervang deze fiche door een fles uit uw assortiment.', price: 78, example: true, image: null, taste: ['rook'], strength: 'sterk', serve: ['puur'], occ: ['avond', 'cadeau'], cocktails: ['whiskysour'] },
  { id: 'xo-cognac', name: 'Cognac XO-stijl', producer: 'Voorbeelddrank', type: 'cognac', region: 'Frankrijk', areaKey: 'area.frankrijk', style: 'XO', description: 'Voorbeeld van een lang gerijpte, rijke cognac. Vervang deze fiche door een fles uit uw assortiment.', price: 110, example: true, image: null, taste: ['romig', 'zoet'], strength: 'midden', serve: ['puur'], occ: ['cadeau', 'digestief'], cocktails: ['sidecar'] },
  { id: 'prestige-gin', name: 'Prestige gin', producer: 'Voorbeelddrank', type: 'gin', region: 'Engeland', areaKey: 'area.engeland', style: 'Prestige', description: 'Voorbeeld van een verfijnde, feestelijke gin. Vervang deze fiche door een fles uit uw assortiment.', price: 72, example: true, image: null, taste: ['citrus'], strength: 'midden', serve: ['puur', 'cocktail'], occ: ['cadeau', 'aperitief', 'feest'], cocktails: ['negroni', 'gintonic'] },
  { id: 'prestige-wodka', name: 'Prestige wodka', producer: 'Voorbeelddrank', type: 'vodka', region: 'Polen', areaKey: 'area.polen', style: 'Prestige', description: 'Voorbeeld van een zijdezachte, premium wodka. Vervang deze fiche door een fles uit uw assortiment.', price: 74, example: true, image: null, taste: ['citrus'], strength: 'midden', serve: ['puur', 'cocktail'], occ: ['cadeau', 'feest'], cocktails: ['espressomartini', 'moscowmule'] },
  { id: 'anejo-tequila', name: 'Añejo tequila', producer: 'Voorbeelddrank', type: 'tequila', region: 'Mexico', areaKey: 'area.mexico', style: 'Añejo', description: 'Voorbeeld van een lang gerijpte, rijke tequila. Vervang deze fiche door een fles uit uw assortiment.', price: 76, example: true, image: null, taste: ['romig', 'rook'], strength: 'midden', serve: ['puur', 'cocktail'], occ: ['cadeau', 'digestief', 'avond'], cocktails: ['margarita'] }
];

/* Klassieke voorbeeldrecepten — geen merknamen, bedoeld als inspiratie bij een fles. */
const COCKTAILS = [
  { id: 'gintonic', serve: 'longdrink', types: ['gin'], taste: ['citrus'] },
  { id: 'negroni', serve: 'cocktail', types: ['gin', 'likeur'], taste: ['bitter'] },
  { id: 'espressomartini', serve: 'cocktail', types: ['vodka', 'likeur'], taste: ['romig'] },
  { id: 'moscowmule', serve: 'longdrink', types: ['vodka'], taste: ['citrus'] },
  { id: 'oldfashioned', serve: 'cocktail', types: ['whisky'], taste: ['zoet', 'rook'] },
  { id: 'whiskysour', serve: 'cocktail', types: ['whisky'], taste: ['citrus', 'zoet'] },
  { id: 'mojito', serve: 'longdrink', types: ['rum'], taste: ['citrus'] },
  { id: 'daiquiri', serve: 'cocktail', types: ['rum'], taste: ['citrus'] },
  { id: 'darkstormy', serve: 'longdrink', types: ['rum'], taste: ['zoet'] },
  { id: 'margarita', serve: 'cocktail', types: ['tequila', 'likeur'], taste: ['citrus'] },
  { id: 'paloma', serve: 'longdrink', types: ['tequila'], taste: ['citrus'] },
  { id: 'sidecar', serve: 'cocktail', types: ['cognac', 'likeur'], taste: ['zoet', 'citrus'] }
];
