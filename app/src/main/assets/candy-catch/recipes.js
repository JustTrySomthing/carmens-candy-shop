'use strict';

(function expose(root) {
  const ingredients = {
    lemon:['Lemon','art-lemon.webp','#ffe084'], honey:['Honey','honey.png','#ffbc71'],
    sugar:['Sugar','sugar.png','#e9d0ff'], berry:['Strawberry','art-berry.webp','#ffa6c6'],
    mint:['Mint','art-mint.webp','#9ce6bd'], orange:['Orange','art-orange.webp','#ffb57d'],
    violet:['Grape','art-violet.webp','#d1a5fb'], cocoa:['Cocoa','cocoa.png','#f7a78e'],
    blueberry:['Blueberry','art-blue.webp','#b9c8ff'], milk:['Milk','milk.webp','#c3e6ff'],
    butter:['Butter','butter.webp','#ffe295'], vanilla:['Vanilla','vanilla.webp','#ffdbab'],
    lime:['Lime','lime.webp','#d5f396'], cherry:['Cherry','cherry.webp','#ffa2b7'],
    coconut:['Coconut','coconut.webp','#f5e3ca'], cinnamon:['Cinnamon','cinnamon.webp','#ffb68d'],
    almond:['Almond','almond.webp','#f7c49f'], hazelnut:['Hazelnut','hazelnut.webp','#e9ae93'],
    pistachio:['Pistachio','pistachio.webp','#d9e9a2'], caramel:['Caramel','caramel.webp','#ffbd89'],
    coffee:['Coffee','coffee.webp','#deb2a1'], maple:['Maple','maple.webp','#ffc17b'],
    raspberry:['Raspberry','raspberry.webp','#ffadcf'], peach:['Peach','peach.webp','#ffc6aa'],
    pineapple:['Pineapple','pineapple.webp','#ffdd7c'], apple:['Apple','apple.webp','#ffb1a3'],
    ginger:['Ginger','ginger.webp','#ffca99'], salt:['Sea Salt','salt.webp','#c8e8ff'],
    cream:['Cream','cream.webp','#ffe2ec'], dark:['Dark Choc.','dark.webp','#e8b4b4'],
    white:['White Choc.','white.webp','#f6dfb8'], marshmallow:['Marshmallow','marshmallow.webp','#f9c7e3'],
    molasses:['Molasses','molasses.webp','#de9d9b'], sesame:['Sesame','sesame.webp','#f4c481'],
    peanut:['Peanut Butter','peanut.webp','#ffca99'],
    broccoli:['Broccoli','broccoli.png','#b5e89a'], mushroom:['Mushroom','mushroom.png','#edb3aa']
  };
  const names = {
    berry:'Strawberry', dark:'Dark Chocolate', white:'White Chocolate',
    salt:'Sea Salt', peanut:'Peanut Butter'
  };
  const label = id => names[id] ?? ingredients[id][0];
  // Each family has its own candy method, core ingredients and ten curated variations.
  const book = [
    ['Honey Drops','lemon','honey sugar','lemon orange lime mint ginger apple peach berry blueberry raspberry'],
    ['Milk Fudge','berry','milk butter sugar','vanilla cocoa coffee caramel maple coconut pistachio almond hazelnut peanut'],
    ['Dark Truffles','violet','dark cream butter','coffee orange raspberry mint cocoa hazelnut almond cinnamon salt vanilla'],
    ['White Chocolate Bark','mint','white','berry+coconut raspberry+pistachio blueberry+almond cherry+hazelnut lemon+vanilla lime+coconut orange+ginger peach+almond maple+salt mint+cocoa'],
    ['Maple Pralines','orange','maple butter cream','almond hazelnut pistachio peanut coffee vanilla cinnamon salt coconut cocoa'],
    ['Cream Caramels','orange','cream butter caramel','salt vanilla coffee cinnamon cocoa apple peach coconut maple mint'],
    ['Sesame Crunch','lemon','sesame sugar','honey vanilla ginger orange lime cocoa coffee cinnamon coconut maple'],
    ['Fruit Cream Chews','berry','cream sugar butter','apple+cinnamon berry+vanilla blueberry+lemon raspberry+lime peach+ginger orange+vanilla pineapple+coconut cherry+cocoa violet+lemon mint+white'],
    ['Coconut Fondants','mint','coconut milk white','vanilla lime lemon orange pineapple cocoa coffee maple mint berry'],
    ['Chocolate Nut Clusters','violet','dark','almond+salt hazelnut+coffee pistachio+orange peanut+caramel coconut+almond almond+cherry pistachio+raspberry hazelnut+vanilla sesame+ginger peanut+salt'],
    ['Swirl Marshmallows','berry','marshmallow sugar vanilla','berry blueberry raspberry peach cherry violet pineapple mint cocoa coffee'],
    ['Molasses Taffy','violet','molasses sugar butter','ginger cinnamon vanilla cocoa coffee peanut almond coconut apple orange'],
    ['Toffee Bites','orange','butter sugar','almond+cocoa hazelnut+dark pistachio+maple salt+dark coffee+vanilla caramel+salt coconut+white ginger+sesame cinnamon+coffee peanut+vanilla'],
    ['Candy Jellies','berry','sugar','berry+lemon blueberry+lime raspberry+orange cherry+lime peach+lemon pineapple+lime violet+lime apple+lemon mint+lime orange+lemon'],
    ['Chocolate Creams','violet','cocoa milk cream','mint vanilla orange raspberry coconut coffee peanut caramel cinnamon maple'],
    ['Honey Nougats','lemon','honey marshmallow','almond+vanilla pistachio+cherry hazelnut+cocoa peanut+cocoa almond+orange pistachio+lemon coconut+pineapple sesame+ginger pistachio+raspberry hazelnut+coffee'],
    ['Honey Brittle','orange','honey sugar butter','peanut sesame almond hazelnut pistachio coconut ginger cocoa salt vanilla'],
    ['Maple Meltaways','lemon','maple white','cream+vanilla almond+salt pistachio+ginger coconut+vanilla cinnamon+butter coffee+cream peanut+salt hazelnut+cream raspberry+cream orange+butter'],
    ['Double Chocolate Buttons','violet','dark white','mint cocoa coffee hazelnut raspberry orange salt cherry coconut pistachio'],
    ['Candied Fruit Bites','orange','sugar honey cream','lemon orange lime peach pineapple cherry berry raspberry apple blueberry'],
    ['Chocolate Bonbons','violet','dark cream','vanilla+caramel mint+cocoa maple+salt peach+ginger pineapple+coconut cherry+almond orange+cinnamon peanut+caramel blueberry+vanilla raspberry+white'],
    ['Creamy Candy Kisses','mint','milk white cream','berry blueberry orange coconut pistachio vanilla cocoa maple cherry mint'],
    ['Candied Fruit Ribbons','orange','sugar ginger','apple peach pineapple orange lemon lime cherry blueberry berry raspberry'],
    ['Layered Shop Squares','berry','milk butter dark white','mint vanilla coffee cocoa almond peanut caramel orange salt cherry'],
    ['Carmen’s Signature Bonbons','berry','dark cream sugar','honey+lemon maple+hazelnut caramel+salt berry+vanilla coconut+pineapple mint+cocoa pistachio+orange coffee+hazelnut cherry+almond peach+ginger']
  ];
  // Rotate the starting family every pass so the same themes never recur at a fixed interval.
  const recipes = Array.from({length:250}, (_,index) => {
    const pass = Math.floor(index / book.length);
    const [family, candy, base, variations] = book[(index + pass * 7) % book.length];
    const flavor = variations.split(' ')[pass].split('+');
    const keys = [...new Set([...flavor, ...base.split(' ')])];
    const total = 37 + (index % 7);
    const order = Object.fromEntries(keys.map((key, i) => [key,
      Math.floor(total / keys.length) + (i < total % keys.length ? 1 : 0)]));
    return {name:`${flavor.map(label).join(' & ')} ${family}`, candy, order, time: Math.min(120, 107 + (total-37)*3)};
  });

  const catalog = {
    recipes,
    ingredients:Object.fromEntries(Object.entries(ingredients).map(([id,[shortLabel,asset,color]]) =>
      [id,{label:label(id),shortLabel,asset,color}]))
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = catalog;
  else root.CandyCatchCatalog = catalog;
})(globalThis);
