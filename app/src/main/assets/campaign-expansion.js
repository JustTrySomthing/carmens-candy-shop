// Fixed layouts and move budgets for Levels 1,001–5,000. See tools/generate-campaign-expansion.cjs.
(function (root) {
  'use strict';
  const districts = [
    ["Amber Arbor 1","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",23,{"mint":23,"lemon":21},5,"",[]],
      ["Frosted Path",20,{"berry":21},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Candy Assortment",29,{"violet":17,"berry":14,"mint":14},6,"",[]],
      ["Sugar Glass",41,{"lemon":18,"orange":18},6,"....... .fgfgf. .f...f. .f.g.f. .f...ff .fgfgf. .......",[]],
      ["Special Delivery",29,{"berry":20,"mint":21},6,"",[[32,"berry","column"],[16,"mint","row"]]],
      ["Iced Edges",39,{"berry":21},6,"....... f...f.f .f.f.f. ..fff.. .f.fff. f.f.f.f .......",[[24,"berry","burst"]]],
      ["Mixed Trays",32,{"lemon":14,"orange":14,"mint":10},5,"....... ...f... ..fff.. fffgff. ..fff.. ...f... .......",[[3,"lemon","column"],[39,"orange","row"]]],
      ["Closing Order",29,{"orange":25,"berry":19},6,"...f... ...f... ..fff.. .ffgff. ..fff.. ...f... ...f...",[[25,"orange","burst"],[24,"berry","burst"]]]
    ]],
    ["Apricot Canal Steps 2","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",21,{"orange":21,"berry":17},5,"",[[3,"orange","column"],[39,"berry","row"]]],
      ["Counter Order",22,{"berry":22,"mint":20},5,"",[]],
      ["Sugar Glass",26,{"mint":23,"berry":15},5,"....... f.f.f.. .g.f.g. ..fgf.. .g.f.g. f.fff.f .......",[]],
      ["Candy Assortment",29,{"violet":15,"berry":17,"mint":11},6,"",[]],
      ["Iced Edges",22,{"orange":23},5,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..fff..",[[18,"orange","column"],[30,"violet","row"]]],
      ["Mixed Trays",34,{"lemon":18,"orange":16,"mint":10},5,"f.....f f...... ...g... ..ggg.. ...g... ....... f.....f",[[23,"lemon","row"],[24,"orange","burst"]]],
      ["Frosted Path",18,{"lemon":20},5,"....... ....... fffffff ....... ffff.ff f...... .......",[]],
      ["Closing Order",32,{"berry":24,"orange":20},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f......",[[31,"berry","row"],[24,"orange","column"]]]
    ]],
    ["Berry Arcade 3","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",24,{"orange":24},5,"....... ..fff.. .f..... .f...f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",29,{"violet":16,"berry":13,"lemon":13},5,"",[]],
      ["Counter Order",23,{"lemon":22,"mint":22},5,"",[]],
      ["Iced Edges",45,{"violet":24},6,"..fff.. ...f.f. .f...f. f.f.f.f .f...f. .f.f.f. ..fff..",[]],
      ["Special Delivery",37,{"lemon":24,"berry":18},6,"",[[31,"lemon","burst"],[17,"berry","burst"]]],
      ["Sugar Glass",27,{"violet":23,"berry":14},5,"....... fffgfff .f.f.f. ...g... .f.f.f. fffgfff .......",[]],
      ["Mixed Trays",34,{"violet":13,"lemon":13,"orange":12},5,"....... .fffff. .g...g. .ffg.f. .g...g. .ffff.. .......",[[32,"violet","column"],[16,"lemon","row"]]],
      ["Closing Order",27,{"orange":22,"lemon":17},5,"...f... ..fgf.. .gf.fg. f..f..f .fg.fg. ..fgf.. ...f...",[[24,"orange","rainbow"]]]
    ]],
    ["Buttercup Canal Steps 4","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",23,{"orange":20,"mint":20},5,"",[]],
      ["Sugar Glass",32,{"orange":22,"berry":17},6,"....... .ff.... .g.f... .ffgff. ...f.g. ....ff. .....f.",[]],
      ["Special Delivery",25,{"orange":20,"berry":18},6,"",[[24,"orange","burst"]]],
      ["Frosted Path",25,{"lemon":23},5,"....... .f..... ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Mixed Trays",33,{"violet":13,"berry":12,"mint":15},5,"f.....f ...f... ...g... ..ggg.. ...g... ....... f......",[[17,"violet","burst"],[24,"berry","burst"]]],
      ["Iced Edges",36,{"blue":26},6,"f.....f ..f..f. ..f.f.. ....... ..f.f.. .f...f. f.....f",[[27,"blue","row"],[15,"lemon","column"]]],
      ["Candy Assortment",30,{"mint":14,"violet":14,"berry":12},6,"",[]],
      ["Closing Order",30,{"blue":23,"orange":20},6,"....f.. ...fgf. ...f... ..fgf.. .f.f... .fgf... .......",[[25,"blue","column"],[24,"orange","row"]]]
    ]],
    ["Cane Arcade 5","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",23,{"mint":22,"blue":19},6,"",[[25,"mint","burst"],[23,"blue","burst"]]],
      ["Iced Edges",31,{"lemon":24},6,"ff....f .f...f. ..f.f.. ....... ..f.f.. .f...f. ......f",[]],
      ["Candy Assortment",27,{"berry":15,"violet":17,"mint":15},5,"",[]],
      ["Frosted Path",25,{"berry":19},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .....f. .......",[]],
      ["Counter Order",20,{"lemon":21,"violet":21},5,"",[]],
      ["Mixed Trays",34,{"violet":17,"mint":14,"blue":10},6,"....... .fgfgf. .f...f. .f.g.f. .f...f. .fgfgf. ...f...",[[31,"violet","column"],[32,"mint","rainbow"]]],
      ["Sugar Glass",28,{"violet":22,"mint":16},5,"....... ff.gfff .f.f.f. ...g... .f.f.f. fffgfff .......",[]],
      ["Closing Order",39,{"violet":27,"lemon":22},6,"f....ff ....... ...g... ..ggg.. ...g... ....... ......f",[[24,"violet","burst"]]]
    ]],
    ["Cherry Arbor 6","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",29,{"mint":25,"violet":18},6,"",[[24,"mint","rainbow"]]],
      ["Counter Order",24,{"lemon":22,"berry":19},5,"",[]],
      ["Sugar Glass",34,{"violet":23,"berry":18},6,"..fff.. ...g.f. .ff..f. f.g.g.f .f...f. .f.g.f. ..fff..",[[25,"violet","burst"],[24,"berry","burst"]]],
      ["Candy Assortment",30,{"mint":17,"lemon":16,"orange":12},6,"",[]],
      ["Iced Edges",30,{"orange":25},6,".f...f. .f....f .ff.ff. ....... .ff.ff. f.....f .f...f.",[]],
      ["Mixed Trays",35,{"berry":15,"violet":16,"mint":14},5,"....... ...fgf. ...f.f. ..fgf.. .f.f... .fgf... .......",[[24,"berry","burst"]]],
      ["Frosted Path",18,{"lemon":20},4,"....... ....f.. fffff.f ....... fffffff ....... .......",[]],
      ["Closing Order",51,{"lemon":24,"orange":18},6,"f...... ......f ...g... ..ggg.. ...g... ....... f.....f",[[24,"lemon","rainbow"]]]
    ]],
    ["Cinnamon Arcade 7","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",17,{"mint":22},4,"....... .f..... ff.f.ff f..f..f ff.f..f ....... .......",[]],
      ["Candy Assortment",28,{"mint":19,"orange":16,"lemon":16},5,"",[]],
      ["Counter Order",22,{"mint":22,"lemon":21},5,"",[]],
      ["Iced Edges",25,{"mint":23},5,".f...f. f.f.f.f ..f.f.. ....... ..f.... f.f.f.f .f...f.",[[24,"mint","burst"]]],
      ["Special Delivery",28,{"mint":24,"lemon":20},6,"",[[31,"mint","burst"],[17,"lemon","burst"]]],
      ["Sugar Glass",28,{"orange":19,"blue":14},6,"....... .fffff. .g...g. .f.g... .g...g. .fffff. ....f..",[[17,"orange","row"],[24,"blue","column"]]],
      ["Mixed Trays",31,{"lemon":14,"berry":17,"orange":11},5,"..fff.. .f.gff. .f...f. f.g.g.f .f...f. ...g.f. ..fff..",[[17,"lemon","column"],[24,"berry","burst"]]],
      ["Closing Order",38,{"blue":27,"orange":18},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f..f..",[[17,"blue","burst"],[24,"orange","burst"]]]
    ]],
    ["Citrus Arbor 8","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",23,{"berry":23,"violet":18},5,"",[]],
      ["Sugar Glass",46,{"orange":22,"violet":18},6,"f.....f ....... ...g... ..ggg.. ...gf.. ....... f.....f",[]],
      ["Special Delivery",37,{"orange":24,"lemon":21},6,"",[[45,"orange","column"],[9,"lemon","row"]]],
      ["Frosted Path",24,{"orange":24},5,"..f.f.. ..f.f.. ..f.f.. ..f.f.. .ff.f.. ..f.f.. ..f.f..",[]],
      ["Mixed Trays",36,{"mint":14,"violet":17,"berry":14},6,"....... .fgf... .f.f... ..fgf.. .....f. ...fgf. .......",[[31,"mint","column"],[30,"violet","rainbow"]]],
      ["Iced Edges",34,{"blue":25},6,"..fff.. .fff.f. .f...f. f.f.f.f .....f. .f.f.f. ..fff..",[]],
      ["Candy Assortment",31,{"lemon":14,"violet":17,"orange":14},6,"",[]],
      ["Closing Order",31,{"violet":22,"berry":22},5,"....... .fffff. .g...g. .f.g.f. .g...g. ..ffff. .......",[[45,"violet","column"],[11,"berry","row"]]]
    ]],
    ["Clover Canal Steps 9","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",24,{"orange":23,"violet":18},5,"",[[30,"orange","column"],[18,"violet","row"]]],
      ["Iced Edges",29,{"violet":26},6,"..f.f.. ..f.f.. ..fff.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[[24,"violet","burst"]]],
      ["Candy Assortment",29,{"lemon":18,"mint":14,"orange":12},6,"",[]],
      ["Frosted Path",18,{"mint":21},4,"....... .f...f. ..f.f.. ...ff.. ..f.f.. .f...f. .......",[]],
      ["Counter Order",22,{"berry":23,"violet":19},5,"",[]],
      ["Mixed Trays",37,{"mint":14,"berry":14,"blue":11},6,"...f... ..fgf.. .gf.fgf ...f..f .gf.gf. ..fgf.. ...f...",[[24,"mint","rainbow"]]],
      ["Sugar Glass",31,{"lemon":22,"violet":16},6,"....... ..fgf.. .g..fg. .f...f. .gf.fg. .ffgf.. .......",[]],
      ["Closing Order",28,{"mint":25,"lemon":20},5,"....... .fffff. .g...g. .f.g... .g...g. .fffff. ...f...",[[23,"mint","row"],[24,"lemon","burst"]]]
    ]],
    ["Cocoa Arbor 10","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",20,{"berry":19,"mint":17},5,"",[]],
      ["Frosted Path",22,{"mint":21},5,".f..... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Candy Assortment",26,{"orange":19,"mint":13,"lemon":12},5,"",[]],
      ["Sugar Glass",31,{"mint":18,"lemon":17},6,".f...f. .ff.ff. .f...f. .gfgfg. .f...ff .ff.ff. .....f.",[]],
      ["Special Delivery",20,{"orange":21,"mint":20},6,"",[[31,"orange","burst"],[24,"mint","burst"]]],
      ["Iced Edges",22,{"violet":23},5,".f...f. f...f.f .ff.ff. ....... ..f.ff. f.....f .f...f.",[[17,"violet","row"],[24,"mint","column"]]],
      ["Mixed Trays",33,{"lemon":17,"berry":15,"orange":15},5,"....... ..gfg.. .ff.ff. .g...gf .ff.ff. ..gfg.. .......",[[24,"lemon","rainbow"]]],
      ["Closing Order",36,{"berry":23,"blue":18},6,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f ....f..",[[24,"berry","burst"]]]
    ]],
    ["Cream Canal Steps 11","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",22,{"violet":23},5,"....... ....... .ffffff ...f... fffffff ....... .......",[]],
      ["Candy Assortment",29,{"lemon":17,"mint":17,"violet":16},6,"",[]],
      ["Counter Order",22,{"violet":20,"lemon":18},5,"",[]],
      ["Iced Edges",25,{"orange":22},5,"....... ....... ff.f.ff f..f... ff.f.ff ....... .......",[[32,"orange","column"],[16,"berry","row"]]],
      ["Special Delivery",20,{"orange":21,"berry":16},5,"",[[24,"orange","rainbow"]]],
      ["Sugar Glass",48,{"blue":19,"mint":15},6,"..f.... fffgfff .f.f.f. ...g... .f.f.f. fffgfff .......",[]],
      ["Mixed Trays",32,{"mint":13,"berry":14,"violet":13},5,"....... ..f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[16,"mint","row"],[32,"berry","column"]]],
      ["Closing Order",29,{"mint":24,"berry":19},5,"..fff.. .f.g... .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[[30,"mint","row"],[18,"berry","column"]]]
    ]],
    ["Fig Arcade 12","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",24,{"mint":21,"violet":19},5,"",[]],
      ["Sugar Glass",29,{"berry":20,"blue":14},6,"....... .ff.... .g.f... .f.gff. .f.f.g. ....ff. .......",[]],
      ["Special Delivery",26,{"berry":22,"orange":16},6,"",[[16,"berry","column"],[32,"orange","row"]]],
      ["Frosted Path",22,{"orange":23},5,".f..... .f.f... ...f... ...f.f. .....f. ...f.f. ...f...",[]],
      ["Mixed Trays",34,{"orange":14,"berry":16,"lemon":14},5,"....... ...f... ..fff.. fffgfff ..fff.. ...ff.. .......",[[25,"orange","row"],[24,"berry","burst"]]],
      ["Iced Edges",22,{"berry":24},5,"f.....f ....... ...f... ..fff.. ..ff... ....... f.....f",[[17,"berry","column"],[18,"lemon","rainbow"]]],
      ["Candy Assortment",31,{"orange":18,"mint":13,"berry":11},6,"",[]],
      ["Closing Order",28,{"berry":23,"lemon":22},5,".f....f ....... ...g... ..ggg.. ...g... ....... f.....f",[[25,"berry","burst"],[23,"lemon","burst"]]]
    ]],
    ["Ginger Canal Steps 13","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",28,{"mint":21,"orange":19},6,"",[[23,"mint","burst"],[25,"orange","burst"]]],
      ["Iced Edges",27,{"blue":22},6,".ffff.. .f.f.f. .f...f. f.f.f.f .f...f. .f.f.f. ..f.f..",[]],
      ["Candy Assortment",31,{"orange":14,"blue":17,"lemon":11},6,"",[]],
      ["Frosted Path",19,{"berry":21},5,"....... ....... ff.ffff ....... fffffff f...... .......",[]],
      ["Counter Order",20,{"violet":23,"orange":22},5,"",[]],
      ["Mixed Trays",32,{"lemon":14,"berry":14,"orange":15},5,"f.....f ....... ...g... ..ggg.. ...g... f...... f.....f",[[21,"lemon","row"],[33,"berry","column"]]],
      ["Sugar Glass",30,{"mint":18,"orange":16},6,"..f.... .fffff. .g...g. .f.g.f. .g...g. .ff.ff. .......",[[23,"mint","burst"],[25,"orange","burst"]]],
      ["Closing Order",41,{"mint":23,"blue":22},6,"...f... .ff.f.. f..g..f fg...gf f..g.ff .ff.ff. ...f...",[[25,"mint","burst"],[23,"blue","burst"]]]
    ]],
    ["Golden Arcade 14","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",23,{"violet":23,"orange":21},5,"",[]],
      ["Frosted Path",21,{"violet":24},5,"..f.f.. ..f.ff. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Candy Assortment",25,{"violet":17,"berry":17,"lemon":13},5,"",[]],
      ["Sugar Glass",29,{"violet":21,"mint":18},5,"....... fffgfff .f.f... ...g... .f.f.f. fffgfff .......",[]],
      ["Special Delivery",22,{"blue":20,"violet":16},6,"",[[24,"blue","rainbow"]]],
      ["Iced Edges",44,{"orange":24},6,"f.....f .f...f. ..f.f.. ....... .ff.f.. .f..... f.....f",[[25,"orange","row"],[24,"blue","burst"]]],
      ["Mixed Trays",34,{"blue":18,"berry":13,"violet":12},6,"....... .fgfgf. .f..ff. .f.g.f. .f...f. ..gfgf. .......",[[23,"blue","burst"],[24,"berry","burst"]]],
      ["Closing Order",32,{"berry":24,"blue":22},6,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[[23,"berry","burst"],[24,"blue","burst"]]]
    ]],
    ["Grape Arbor 15","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",21,{"berry":21,"violet":21},5,"",[[32,"berry","column"],[16,"violet","row"]]],
      ["Counter Order",28,{"berry":24,"violet":19},5,"",[]],
      ["Sugar Glass",26,{"orange":20,"violet":18},5,"...f... ..g.f.. .ff.gff fg.f.gf .ff.ff. ..g.g.. ...f...",[]],
      ["Candy Assortment",28,{"berry":17,"blue":14,"orange":12},6,"",[]],
      ["Iced Edges",41,{"berry":24},6,"f....ff ....... ...f... ..fff.. ...f... ....... f.....f",[]],
      ["Mixed Trays",46,{"mint":14,"violet":13,"lemon":15},6,".f...f. ..g.g.. .f.f.f. ...gf.. .f.f.f. .fg.g.. .f...f.",[[24,"mint","rainbow"]]],
      ["Frosted Path",18,{"berry":20},5,"....... .....f. ....... ff.fff. ....... .fff... ...f...",[]],
      ["Closing Order",35,{"mint":22,"berry":17},6,"..fff.. .f.g.f. .f...f. f.gfg.f .f...f. .f.g.f. ..fff..",[[17,"mint","burst"],[31,"berry","burst"]]]
    ]],
    ["Guava Arcade 16","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",19,{"orange":19,"mint":19},5,"",[]],
      ["Sugar Glass",29,{"berry":19,"orange":18},6,"...f... ...f... ..fff.. .ffgff. ..fff.. ...f... ..ff...",[]],
      ["Special Delivery",21,{"berry":20,"lemon":16},5,"",[[45,"berry","column"],[11,"lemon","row"]]],
      ["Frosted Path",26,{"lemon":23},5,"....... .f...f. ..f.f.. ....f.. ..f.f.. .f...f. .......",[]],
      ["Mixed Trays",32,{"mint":17,"lemon":16,"violet":15},5,"...f... ..fg... .gffgf. f..f..f .gf.fg. ..fgf.. ...f...",[[18,"mint","row"],[30,"lemon","column"]]],
      ["Iced Edges",25,{"mint":22},5,"f.....f ....... ...f... ..fff.. ...f... ....... ......f",[]],
      ["Candy Assortment",30,{"blue":19,"berry":14,"lemon":16},6,"",[]],
      ["Closing Order",31,{"lemon":23,"mint":18},5,"....... ..fg... .gf.fgf .f...f. .gf.fg. ..fgf.. .......",[[27,"lemon","row"],[29,"mint","column"]]]
    ]],
    ["Honey Arbor 17","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",19,{"mint":20,"lemon":19},5,"",[[25,"mint","row"],[24,"lemon","burst"]]],
      ["Iced Edges",35,{"berry":24},6,".f...f. f.....f .ff.ff. ....... .ff.fff f.....f .f...f.",[]],
      ["Candy Assortment",30,{"blue":18,"orange":15,"lemon":14},6,"",[]],
      ["Frosted Path",21,{"berry":21},5,"....... ..fff.. .f...f. .....f. .f...f. ..fff.. .......",[]],
      ["Counter Order",23,{"violet":20,"orange":22},5,"",[]],
      ["Mixed Trays",33,{"violet":18,"lemon":17,"berry":12},6,"..ff... ...f... ..fff.. .ffg.f. ..fff.. ...f... ...f...",[[17,"violet","burst"],[31,"lemon","burst"]]],
      ["Sugar Glass",28,{"lemon":19,"mint":13},5,"...f... .ff.ff. ...gf.f fg...gf f..g..f .ff.ff. ...f...",[]],
      ["Closing Order",30,{"mint":23,"violet":18},5,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[[18,"mint","row"],[30,"violet","column"]]]
    ]],
    ["Juniper Canal Steps 18","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",23,{"lemon":21,"berry":21},5,"",[]],
      ["Frosted Path",17,{"violet":20},4,".....f. ...f.f. ...f... .f.f... ....... .f.ff.. ...f...",[]],
      ["Candy Assortment",27,{"orange":19,"violet":17,"lemon":16},5,"",[]],
      ["Sugar Glass",51,{"mint":22,"violet":16},6,".f...f. .ff..f. .f...f. .gfgfg. .f...f. .ff.ff. .f...ff",[]],
      ["Special Delivery",22,{"orange":25,"berry":18},5,"",[[31,"orange","burst"],[24,"berry","burst"]]],
      ["Iced Edges",37,{"orange":22},6,"..fff.. ..f.f.. ....... ..fff.. ....... ....f.. .ffff..",[[23,"orange","burst"],[24,"lemon","burst"]]],
      ["Mixed Trays",34,{"berry":16,"blue":17,"violet":11},6,"f.....f ....... ...g... ..ggg.. ...g... ...f... f.....f",[[23,"berry","row"],[24,"blue","burst"]]],
      ["Closing Order",33,{"lemon":25,"mint":17},6,"f.....f ....... ...g... ..ggg.. ...g... ......f f.....f",[[31,"lemon","column"],[32,"mint","rainbow"]]]
    ]],
    ["Lavender Arbor 19","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",26,{"orange":22,"blue":18},6,"",[[25,"orange","row"],[24,"blue","burst"]]],
      ["Counter Order",25,{"orange":20,"mint":17},5,"",[]],
      ["Sugar Glass",28,{"berry":23,"lemon":18},5,"..fff.. ...g.f. .f...f. f.gfg.f .f...f. .f.g.f. ..fff..",[[31,"berry","burst"],[17,"lemon","burst"]]],
      ["Candy Assortment",27,{"lemon":19,"blue":14,"berry":16},6,"",[]],
      ["Iced Edges",30,{"lemon":23},6,"....... ..f.... fffffff ....... ff.ffff ....... .......",[[18,"lemon","row"],[30,"blue","column"]]],
      ["Mixed Trays",31,{"mint":18,"lemon":16,"berry":14},5,"....... .fgf... .f.f... ..fgf.. ...f.ff ...fgf. .......",[[24,"mint","burst"]]],
      ["Frosted Path",23,{"mint":19},5,"..fff.. ..f.f.. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Closing Order",32,{"berry":24,"violet":19},6,"...f... fffgfff .f.f.f. ...g... .f.f.f. fffg.ff .......",[[23,"berry","row"],[30,"violet","rainbow"]]]
    ]],
    ["Lemon Canal Steps 20","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",25,{"orange":20},5,"....... .f...f. ..f.f.. ...f... ..f.ff. .f...f. .......",[]],
      ["Candy Assortment",27,{"lemon":17,"mint":14,"orange":11},6,"",[]],
      ["Counter Order",24,{"berry":21,"orange":20},5,"",[]],
      ["Iced Edges",26,{"orange":23},6,"....... ....... fffffff ....... .ffffff ....... .......",[]],
      ["Special Delivery",27,{"violet":22,"mint":19},6,"",[[24,"violet","rainbow"]]],
      ["Sugar Glass",28,{"orange":20,"berry":13},5,"....... ..gfg.. .ff.ff. .g...g. .ff..ff ..gfg.. .......",[[25,"orange","row"],[18,"berry","rainbow"]]],
      ["Mixed Trays",36,{"orange":14,"blue":15,"violet":15},6,"f.....f ....... ...g... ..ggg.. ...g... ....... ......f",[[25,"orange","burst"],[24,"blue","burst"]]],
      ["Closing Order",32,{"lemon":23,"violet":17},6,"...f... ..g.g.. .ff.ff. fg.f.gf .fg.ff. ..f.g.. ...f...",[[31,"lemon","row"],[24,"violet","column"]]]
    ]],
    ["Lilac Arcade 21","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",39,{"lemon":25,"violet":21},6,"",[[16,"lemon","row"],[32,"violet","column"]]],
      ["Iced Edges",39,{"orange":26},6,"f...... ......f ...f... ..fff.. ...f... ....... f.....f",[]],
      ["Candy Assortment",29,{"violet":16,"lemon":17,"orange":12},5,"",[]],
      ["Frosted Path",20,{"mint":23},5,"....f.. ..f.f.. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Counter Order",28,{"orange":21,"lemon":22},5,"",[]],
      ["Mixed Trays",33,{"lemon":16,"orange":17,"berry":12},6,"....... ...f... ..fff.. fffgfff ..fff.. ...f... .......",[[16,"lemon","column"],[32,"orange","row"]]],
      ["Sugar Glass",27,{"orange":22,"lemon":17},6,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. ..g.g.. .......",[[31,"orange","burst"],[24,"lemon","burst"]]],
      ["Closing Order",31,{"orange":25,"berry":22},5,"....... f.f.f.. .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[24,"orange","rainbow"]]]
    ]],
    ["Lime Canal Steps 22","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",26,{"mint":22,"berry":21},5,"",[]],
      ["Frosted Path",19,{"berry":21},5,"....... .f...f. ..f.f.. ....... ..fff.. .f...f. .......",[]],
      ["Candy Assortment",31,{"lemon":18,"blue":14,"mint":15},6,"",[]],
      ["Sugar Glass",26,{"violet":23,"lemon":13},5,"...f... ..g.g.. .ff.ff. fg.f.gf .fg.ff. ..f.g.. ...f...",[]],
      ["Special Delivery",36,{"berry":25,"lemon":18},6,"",[[3,"berry","column"],[37,"lemon","row"]]],
      ["Iced Edges",33,{"lemon":26},6,"...f... .ff.ff. f..f..f ff...ff f..f..f .ff.ff. ...f...",[[24,"lemon","burst"]]],
      ["Mixed Trays",34,{"lemon":13,"orange":14,"mint":12},5,"...f... ..g.f.. .ff.gf. fg.f.gf .ff.ff. ..g.g.. ...f...",[[25,"lemon","row"],[24,"orange","burst"]]],
      ["Closing Order",37,{"lemon":26,"orange":17},6,"....... ..ff... ..fff.. fffgfff ..fff.. ...f... .......",[[16,"lemon","column"],[32,"orange","row"]]]
    ]],
    ["Maple Arcade 23","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",28,{"orange":25,"blue":17},6,"",[[23,"orange","burst"],[24,"blue","burst"]]],
      ["Counter Order",23,{"violet":20,"lemon":20},5,"",[]],
      ["Sugar Glass",24,{"violet":20,"berry":15},5,"....... ..gfg.. .ff.ff. .g...gf .ff.ff. ..gfg.. .......",[]],
      ["Candy Assortment",30,{"mint":18,"violet":13,"lemon":11},6,"",[]],
      ["Iced Edges",23,{"orange":24},5,"..f.f.. ..f.ff. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f....",[]],
      ["Mixed Trays",35,{"blue":15,"mint":14,"orange":14},6,".f..... fffgfff .f.f.f. ...g... .f.f.f. fffgfff .......",[[25,"blue","row"],[24,"mint","burst"]]],
      ["Frosted Path",17,{"mint":24},5,"....... ..fff.. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Closing Order",30,{"lemon":25,"mint":17},5,"....... fffgfff .f.f.f. ...g... .f.f.f. fffgfff ....f..",[[3,"lemon","column"],[37,"mint","row"]]]
    ]],
    ["Melon Arbor 24","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",21,{"orange":23},5,"..f.f.. ..f.f.. ..f.... ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",27,{"violet":14,"blue":13,"berry":11},6,"",[]],
      ["Counter Order",17,{"berry":21,"violet":22},4,"",[]],
      ["Iced Edges",34,{"orange":26},6,"....... f.f.f.f .f.f.f. ..fff.. .f.f.f. f...f.f .......",[]],
      ["Special Delivery",20,{"lemon":22,"violet":16},5,"",[[24,"lemon","rainbow"]]],
      ["Sugar Glass",30,{"orange":18,"lemon":17},6,".f...f. ..g.g.. .f.f.f. ..fgf.. ...fff. ..g.g.. .f...f.",[[24,"orange","burst"]]],
      ["Mixed Trays",31,{"berry":13,"mint":17,"violet":12},5,"....... ..gfg.. .ff.ff. .g...g. .f..ff. ..gfg.. .......",[[17,"berry","row"],[24,"mint","column"]]],
      ["Closing Order",29,{"mint":23,"orange":18},5,"f...... ....... ...g... ..ggg.. ...g... ....... f....ff",[[30,"mint","column"],[18,"orange","row"]]]
    ]],
    ["Mint Arcade 25","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",23,{"orange":20,"mint":19},5,"",[]],
      ["Sugar Glass",32,{"lemon":21,"berry":14},6,"....... .ff.... .g.f... .ffgff. .f.f.g. ....ff. .......",[]],
      ["Special Delivery",22,{"mint":25,"violet":16},6,"",[[31,"mint","column"],[30,"violet","rainbow"]]],
      ["Frosted Path",21,{"violet":20},5,"....... ..fff.. ff...f. .f...f. .f..... ..fff.. .......",[]],
      ["Mixed Trays",33,{"lemon":15,"orange":14,"berry":15},5,"......f f...... ...g... ..ggg.. ...g... ....... f.....f",[[30,"lemon","column"],[18,"orange","row"]]],
      ["Iced Edges",40,{"orange":24},6,"f.....f ....... ...f... ..fff.. ....f.. ....... f.....f",[]],
      ["Candy Assortment",29,{"berry":18,"mint":16,"lemon":13},6,"",[]],
      ["Closing Order",28,{"orange":23,"berry":20},5,"....... .fgf... .f.f... ..fgf.. ...f.f. ...fg.. .......",[[31,"orange","burst"],[17,"berry","burst"]]]
    ]],
    ["Mulberry Arbor 26","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",22,{"orange":22,"mint":17},5,"",[]],
      ["Frosted Path",31,{"orange":22},5,"....... ...ff.. .f.f.f. .f...f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",29,{"lemon":18,"mint":17,"berry":14},6,"",[]],
      ["Sugar Glass",30,{"lemon":19,"blue":17},6,"....... ..fg... .gf.fgf .f...f. .gf.fg. ..fgf.. .......",[]],
      ["Special Delivery",21,{"violet":23,"mint":16},5,"",[[23,"violet","burst"],[24,"mint","burst"]]],
      ["Iced Edges",36,{"violet":26},6,".f...f. f.f.f.f ..f.f.. ..f.... ..f.f.. f.f.f.. .f...f.",[[32,"violet","row"],[16,"berry","column"]]],
      ["Mixed Trays",35,{"lemon":18,"orange":13,"blue":10},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. .ffff..",[[31,"lemon","column"],[30,"orange","rainbow"]]],
      ["Closing Order",44,{"blue":27,"violet":18},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g... ..fff..",[[23,"blue","column"],[24,"violet","row"]]]
    ]],
    ["Nectar Canal Steps 27","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",21,{"lemon":20,"violet":21},5,"",[[31,"lemon","column"],[30,"violet","rainbow"]]],
      ["Counter Order",22,{"lemon":24,"orange":21},5,"",[]],
      ["Sugar Glass",34,{"blue":20,"violet":13},6,"...f... ..g.g.. fff.ff. fg.f.gf ..f.gf. ..g.f.. ...f...",[]],
      ["Candy Assortment",28,{"orange":15,"lemon":18,"berry":13},6,"",[]],
      ["Iced Edges",25,{"violet":23},5,".f...f. f.....f .ff.ff. ....... .ff..f. ff....f .f...f.",[[24,"violet","rainbow"]]],
      ["Mixed Trays",34,{"berry":15,"blue":12,"mint":12},6,"...f... ...f... ..fff.. .ffgff. ..fff.. ....... ...ff..",[[17,"berry","column"],[24,"blue","burst"]]],
      ["Frosted Path",20,{"berry":19},5,"....... ....... ff.f.ff f..f..f ff.f.ff ....... .......",[]],
      ["Closing Order",29,{"blue":25,"lemon":20},6,"....... ..fgf.. .gf..gf .f...f. .gf.fg. ..fgf.. .......",[[25,"blue","burst"],[24,"lemon","burst"]]]
    ]],
    ["Orange Arbor 28","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",19,{"berry":21},4,"....... ....... f..f.ff f..f..f ff.f.ff .f..... .......",[]],
      ["Candy Assortment",28,{"mint":19,"orange":13,"violet":15},6,"",[]],
      ["Counter Order",22,{"violet":24,"berry":19},5,"",[]],
      ["Iced Edges",49,{"berry":25},6,"f.....f ....... ...f... ..fff.. ..ff... ....... f.....f",[]],
      ["Special Delivery",31,{"berry":25,"orange":17},6,"",[[24,"berry","burst"]]],
      ["Sugar Glass",37,{"lemon":23,"berry":18},6,"...f... ...f... ..ff... .ffgfff ..fff.. ...f... ...f...",[]],
      ["Mixed Trays",36,{"lemon":13,"blue":15,"violet":14},6,"...f... ..f.ff. f..g..f fg...gf f..g..f fff.ff. ...f...",[[23,"lemon","burst"],[25,"blue","burst"]]],
      ["Closing Order",41,{"berry":27,"lemon":20},6,"....... ...f... .ffff.. fffgfff ..fff.. ...f... .......",[[24,"berry","rainbow"]]]
    ]],
    ["Orchid Canal Steps 29","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",24,{"mint":20,"orange":22},5,"",[]],
      ["Sugar Glass",30,{"mint":19,"orange":14},6,"....... ...fff. ...f.g. .f.gff. .g.f... .ff.... .......",[]],
      ["Special Delivery",30,{"mint":22,"violet":20},6,"",[[45,"mint","column"],[11,"violet","row"]]],
      ["Frosted Path",25,{"violet":23},5,"....... ....... fffffff ....... fffffff ...f... .......",[]],
      ["Mixed Trays",35,{"lemon":16,"berry":17,"blue":15},6,"..ff... ...f... ..fff.. .ffg.f. ..fff.. ...f... ...f...",[[23,"lemon","column"],[24,"berry","row"]]],
      ["Iced Edges",25,{"mint":26},5,"f.....f ....... ....... ..fff.. ...f... ....... f.....f",[]],
      ["Candy Assortment",29,{"orange":19,"violet":15,"lemon":12},6,"",[]],
      ["Closing Order",30,{"blue":22,"berry":21},6,"......f ....... ..fg... ..ggg.. ...g... ....... f.....f",[[25,"blue","row"],[32,"berry","rainbow"]]]
    ]],
    ["Peach Arcade 30","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",30,{"lemon":24,"mint":18},6,"",[[17,"lemon","burst"],[31,"mint","burst"]]],
      ["Iced Edges",33,{"orange":25},6,"......f .f...f. ..f.f.. ....... ..f.ff. .f...f. f.....f",[[30,"orange","row"],[18,"berry","column"]]],
      ["Candy Assortment",29,{"mint":14,"berry":14,"lemon":12},5,"",[]],
      ["Frosted Path",21,{"mint":21},5,"....... ..fff.. .....f. .f...f. .f...f. ..fff.. .......",[]],
      ["Counter Order",17,{"mint":23,"berry":18},4,"",[]],
      ["Mixed Trays",34,{"mint":16,"orange":16,"violet":11},6,"....... .fgfgf. ff...f. .f.g.f. .f...f. .fgfgf. .......",[[25,"mint","column"],[24,"orange","row"]]],
      ["Sugar Glass",28,{"berry":23,"blue":14},6,"....... ....gf. ...f.f. ..fgf.. .f.f... .fgf... .......",[[24,"berry","burst"]]],
      ["Closing Order",32,{"lemon":23,"blue":20},6,"....... .fgfgf. .f...f. .f.g.f. .f...f. .fgfg.. ..f....",[[17,"lemon","column"],[24,"blue","burst"]]]
    ]],
    ["Pear Canal Steps 31","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",20,{"berry":21,"orange":20},5,"",[[23,"berry","row"],[30,"orange","rainbow"]]],
      ["Counter Order",23,{"orange":24,"violet":19},5,"",[]],
      ["Sugar Glass",25,{"violet":21,"berry":14},5,"....... f.f.f.. .g.f.g. ..fgf.. .g.f.g. fff.f.f .......",[]],
      ["Candy Assortment",28,{"berry":16,"violet":14,"lemon":12},6,"",[]],
      ["Iced Edges",26,{"lemon":22},5,"f....ff ....... ...f... ...ff.. ...f... ....... f.....f",[[17,"lemon","burst"],[24,"mint","burst"]]],
      ["Mixed Trays",34,{"blue":17,"lemon":15,"orange":14},6,"....... ..fgf.. .gf.fg. .ff..f. .gf.fg. ..fgf.. .......",[[25,"blue","burst"],[24,"lemon","burst"]]],
      ["Frosted Path",21,{"lemon":20},5,"....... ....... f.fffff ....... fffffff ....... .......",[]],
      ["Closing Order",30,{"lemon":25,"mint":22},6,".f...ff ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f.....",[[23,"lemon","row"],[24,"mint","burst"]]]
    ]],
    ["Plum Arcade 32","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",18,{"berry":20},4,"....f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",28,{"violet":18,"orange":14,"berry":16},5,"",[]],
      ["Counter Order",21,{"mint":19,"lemon":22},5,"",[]],
      ["Iced Edges",24,{"lemon":23},5,"f.....f ....... ...ff.. ..f.f.. ...f... ....... f.....f",[[25,"lemon","burst"],[24,"mint","burst"]]],
      ["Special Delivery",27,{"blue":25,"violet":18},6,"",[[23,"blue","row"],[30,"violet","rainbow"]]],
      ["Sugar Glass",32,{"blue":21,"violet":14},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .ff..f.",[]],
      ["Mixed Trays",34,{"berry":15,"lemon":12,"mint":12},5,"....... .fgfgf. .f.f.f. .f.g.f. .f...f. .fgfgf. .......",[[23,"berry","column"],[24,"lemon","row"]]],
      ["Closing Order",30,{"berry":25,"blue":20},6,"....... ...fgf. ...f.f. ..fgf.. .f.f... .fg.... .......",[[18,"berry","row"],[30,"blue","column"]]]
    ]],
    ["Poppy Arbor 33","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",25,{"mint":23,"orange":18},5,"",[]],
      ["Sugar Glass",34,{"orange":23,"blue":16},6,"f.....f ....... ...g... .fggg.. ...g... ....... f......",[]],
      ["Special Delivery",20,{"blue":20,"orange":18},6,"",[[23,"blue","burst"],[24,"orange","burst"]]],
      ["Frosted Path",24,{"mint":21},5,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f....",[]],
      ["Mixed Trays",36,{"violet":13,"berry":12,"orange":11},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f.....f",[[17,"violet","column"],[18,"berry","rainbow"]]],
      ["Iced Edges",24,{"berry":22},5,".f...f. f.f.f.f ..f.f.. ..f.... ..f.f.. f.f.f.f .f...f.",[[31,"berry","column"],[24,"lemon","burst"]]],
      ["Candy Assortment",27,{"blue":16,"orange":16,"mint":12},6,"",[]],
      ["Closing Order",32,{"orange":22,"violet":17},6,"....... ...fgf. ....ff. ..fgf.. .f.f... .fgf... .......",[[31,"orange","column"],[24,"violet","burst"]]]
    ]],
    ["Quince Arcade 34","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",17,{"orange":23,"lemon":20},5,"",[[23,"orange","row"],[16,"lemon","rainbow"]]],
      ["Iced Edges",26,{"orange":22},5,".f...ff ..f.f.. .f.f.f. ..fff.. .f.f.f. ..f.f.. .f...f.",[]],
      ["Candy Assortment",27,{"blue":18,"violet":17,"berry":14},6,"",[]],
      ["Frosted Path",20,{"mint":19},4,"....... ..fff.. .f...ff .f...f. .f..... ..fff.. .......",[]],
      ["Counter Order",19,{"violet":19,"berry":22},5,"",[]],
      ["Mixed Trays",44,{"blue":18,"violet":17,"mint":15},6,"....... ..gfg.. .ff.f.. .g..fg. .ff.ff. ..gfg.. .......",[[45,"blue","column"],[9,"violet","row"]]],
      ["Sugar Glass",29,{"lemon":21,"berry":18},5,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.ff. .ff..f.",[[27,"lemon","row"],[15,"berry","column"]]],
      ["Closing Order",31,{"berry":22,"violet":17},5,".f...f. .ff.ff. .f...f. .gfgfg. ....ff. .ff.ff. .f...f.",[[17,"berry","burst"],[31,"violet","burst"]]]
    ]],
    ["Raspberry Arbor 35","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",21,{"orange":21,"lemon":19},5,"",[]],
      ["Frosted Path",24,{"orange":19},5,"...ff.. .f.f... .f..... .f.f... ...f... ...f.f. .....f.",[]],
      ["Candy Assortment",28,{"mint":19,"berry":17,"violet":15},6,"",[]],
      ["Sugar Glass",25,{"berry":21,"violet":15},5,"..ff... ..fgf.. .gf.g.. f..f..f .gf.fg. ..fgf.. ...f...",[]],
      ["Special Delivery",21,{"mint":24,"lemon":17},5,"",[[17,"mint","row"],[24,"lemon","column"]]],
      ["Iced Edges",26,{"mint":24},5,"f.....f .f...f. ..f.f.. ....... ..f.f.. .f...f. ......f",[]],
      ["Mixed Trays",33,{"orange":17,"mint":16,"lemon":12},5,"...f... ...f... ..fff.. .ffgff. ..fff.. ..ff... ...f...",[[24,"orange","rainbow"]]],
      ["Closing Order",31,{"lemon":22,"mint":20},5,"...ff.. ...f... ..fff.. .ffgff. ..fff.. ...f... .......",[[27,"lemon","row"],[15,"mint","column"]]]
    ]],
    ["Rose Canal Steps 36","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",19,{"violet":22},4,"....... ....... fffffff .f..... .ffffff ....... .......",[]],
      ["Candy Assortment",29,{"violet":19,"lemon":13,"mint":13},5,"",[]],
      ["Counter Order",21,{"berry":24,"orange":18},5,"",[]],
      ["Iced Edges",27,{"orange":26},5,"f....ff ....... ...f... ...ff.. ...f... ....... f.....f",[]],
      ["Special Delivery",26,{"mint":23,"berry":21},6,"",[[25,"mint","burst"],[24,"berry","burst"]]],
      ["Sugar Glass",24,{"violet":19,"orange":15},5,"f...... ....... ...g... ..ggg.. ...g... ....... f.....f",[]],
      ["Mixed Trays",36,{"blue":14,"orange":16,"berry":11},6,"...f... ....... ..fff.. .ffgff. ..ffff. ...f... ...f...",[[31,"blue","burst"],[17,"orange","burst"]]],
      ["Closing Order",33,{"violet":27,"lemon":21},6,"....... .ff.... .g.f... .ffgff. ..ff.g. .....f. .......",[[23,"violet","burst"],[25,"lemon","burst"]]]
    ]],
    ["Saffron Arbor 37","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",22,{"mint":19,"berry":21},5,"",[]],
      ["Sugar Glass",39,{"blue":22,"mint":17},6,"..ff... ..f.g.. .fg.ff. fg.f.gf .ff..f. ..g.g.. ...f...",[]],
      ["Special Delivery",20,{"mint":24,"lemon":20},5,"",[[31,"mint","burst"],[24,"lemon","burst"]]],
      ["Frosted Path",18,{"violet":24},4,"...f... ...f.f. .....f. ...f... ...f... .f.f... ff.....",[]],
      ["Mixed Trays",31,{"lemon":16,"violet":13,"berry":12},5,"...f... ..fgf.. .gf.fg. f..f..f .fg.fg. ..fg... ...f...",[[31,"lemon","burst"],[17,"violet","burst"]]],
      ["Iced Edges",26,{"mint":21},6,".f...f. ..f.f.. .f.f.f. ..fff.. .f.f.f. ..f.f.. .f...f.",[]],
      ["Candy Assortment",30,{"berry":15,"blue":17,"orange":12},6,"",[]],
      ["Closing Order",34,{"mint":23,"blue":22},6,"f.....f ....... ..fg... ..ggg.. ...g... ....... ......f",[[32,"mint","row"],[16,"blue","column"]]]
    ]],
    ["Sherbet Canal Steps 38","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",28,{"berry":21,"blue":20},6,"",[[25,"berry","column"],[24,"blue","row"]]],
      ["Iced Edges",29,{"blue":23},6,"....... ..f.... fffffff ....... fffffff ....... .......",[]],
      ["Candy Assortment",25,{"berry":17,"violet":16,"orange":11},5,"",[]],
      ["Frosted Path",19,{"violet":19},5,"....... .....f. ..f.f.. ...f... ..f.ff. .f...f. .......",[]],
      ["Counter Order",16,{"orange":22,"lemon":19},5,"",[]],
      ["Mixed Trays",34,{"orange":14,"violet":14,"mint":11},6,"....... ...fgf. ...f.f. ..fgf.. .f.f... .fg.... .......",[[24,"orange","rainbow"]]],
      ["Sugar Glass",25,{"lemon":22,"violet":16},5,".f..... .fgfg.. .f...f. .f.g.f. .f...f. .fgfgf. .......",[]],
      ["Closing Order",36,{"berry":26,"violet":22},6,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. .fgfg.. .......",[[30,"berry","column"],[18,"violet","row"]]]
    ]],
    ["Sparkling Arcade 39","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",20,{"berry":21,"mint":17},5,"",[]],
      ["Frosted Path",21,{"mint":23},5,"..f.f.. ..f.f.. ..f.f.. ....f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",27,{"lemon":14,"mint":14,"violet":15},6,"",[]],
      ["Sugar Glass",45,{"orange":21,"lemon":14},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. .fg.g.. .f...f.",[]],
      ["Special Delivery",26,{"berry":25,"orange":18},6,"",[[31,"berry","column"],[24,"orange","burst"]]],
      ["Iced Edges",48,{"lemon":24},6,".f...f. f.f.f.f ..f.f.. ....... ..f.f.. f.f.f.f .f...f.",[]],
      ["Mixed Trays",35,{"lemon":16,"orange":15,"mint":14},5,"....... ..fgf.. .gf..g. ff...f. .gf.fg. ..fgf.. .......",[[17,"lemon","burst"],[31,"orange","burst"]]],
      ["Closing Order",40,{"lemon":27,"blue":22},6,"....... .ff.... fg.f... ..fgff. ...f.g. ....ff. .......",[[23,"lemon","burst"],[25,"blue","burst"]]]
    ]],
    ["Strawberry Canal Steps 40","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",20,{"berry":25,"orange":17},5,"",[[31,"berry","column"],[24,"orange","burst"]]],
      ["Counter Order",22,{"violet":24,"mint":18},5,"",[]],
      ["Sugar Glass",39,{"violet":18,"berry":16},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f......",[]],
      ["Candy Assortment",29,{"berry":16,"mint":17,"lemon":16},5,"",[]],
      ["Iced Edges",22,{"mint":26},5,".f...f. ..f.f.. .f.f.f. ..fff.. .f.f.f. ..f.f.. .f.....",[[24,"mint","rainbow"]]],
      ["Mixed Trays",32,{"orange":16,"violet":14,"mint":14},5,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. ..f....",[[18,"orange","column"],[30,"violet","row"]]],
      ["Frosted Path",21,{"berry":21},5,".ff.... .f.f... ...f... ...f... .....f. ...f.f. ...f...",[]],
      ["Closing Order",31,{"violet":22,"berry":20},5,"...f... ...f... ..fff.. ..fgff. ..fff.. ..ff... ...f...",[[17,"violet","column"],[16,"berry","rainbow"]]]
    ]],
    ["Sugar Arcade 41","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",18,{"orange":19,"berry":17},5,"",[]],
      ["Sugar Glass",24,{"berry":18,"orange":18},5,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff..f. .ff..f.",[]],
      ["Special Delivery",21,{"lemon":20,"blue":18},6,"",[[25,"lemon","row"],[18,"blue","rainbow"]]],
      ["Frosted Path",24,{"lemon":19},5,"....... .f..... ff.f.ff f..f..f ff.f.ff ....... .......",[]],
      ["Mixed Trays",34,{"mint":13,"orange":12,"lemon":13},6,"...f... ...f... ..ffff. .f.gff. ..fff.. ...f... ...f...",[[25,"mint","burst"],[24,"orange","burst"]]],
      ["Iced Edges",31,{"mint":24},6,"ff....f .f...f. ..f.f.. ....... ..f.f.. .f...f. f.....f",[[31,"mint","column"],[24,"orange","burst"]]],
      ["Candy Assortment",27,{"berry":19,"lemon":13,"orange":16},6,"",[]],
      ["Closing Order",33,{"blue":27,"orange":19},6,"....... ff.gfff .f.f.f. ..fg... .f.f.f. fffgfff .......",[[25,"blue","row"],[24,"orange","burst"]]]
    ]],
    ["Tangerine Arbor 42","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",30,{"mint":21,"orange":18},6,"",[[30,"mint","column"],[18,"orange","row"]]],
      ["Iced Edges",31,{"berry":21},6,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ....f.. ..fff.. ..f.f..",[]],
      ["Candy Assortment",26,{"orange":16,"mint":18,"violet":12},5,"",[]],
      ["Frosted Path",21,{"mint":22},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .....ff .......",[]],
      ["Counter Order",21,{"lemon":21,"berry":17},5,"",[]],
      ["Mixed Trays",35,{"mint":18,"berry":17,"lemon":14},5,".f..... .fffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[31,"mint","row"],[24,"berry","column"]]],
      ["Sugar Glass",27,{"mint":20,"berry":14},5,"f.....f f...... ...g... ..ggg.. ...g... ....... ......f",[]],
      ["Closing Order",32,{"violet":27,"orange":17},6,"....... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f.f.",[[25,"violet","row"],[32,"orange","rainbow"]]]
    ]],
    ["Toffee Arcade 43","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",27,{"violet":24,"berry":22},5,"",[]],
      ["Frosted Path",19,{"violet":23},4,"....... ....... f..f.ff ff.f..f ff.f.ff ....... .......",[]],
      ["Candy Assortment",27,{"mint":16,"violet":17,"berry":15},5,"",[]],
      ["Sugar Glass",24,{"violet":18,"lemon":17},5,"....... .fgfgf. .f...f. .f.g.f. .f...f. .fgfgf. .f.....",[]],
      ["Special Delivery",21,{"violet":21,"orange":19},5,"",[[30,"violet","row"],[18,"orange","column"]]],
      ["Iced Edges",32,{"orange":23},6,"..fff.. ..f.f.. ....... ..f.f.. ....... ..fff.. ..fff..",[[16,"orange","row"],[32,"lemon","column"]]],
      ["Mixed Trays",34,{"lemon":18,"mint":13,"violet":13},5,"....... .fgf... f..f... ..fgf.. ...f.f. ...fgf. .......",[[31,"lemon","column"],[24,"mint","burst"]]],
      ["Closing Order",32,{"lemon":23,"violet":17},6,"f.....f ....... ...gf.. ..ggg.. ...g... ....... f......",[[25,"lemon","burst"],[23,"violet","burst"]]]
    ]],
    ["Vanilla Arbor 44","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",30,{"blue":21,"lemon":16},6,"",[[27,"blue","row"],[29,"lemon","column"]]],
      ["Counter Order",21,{"violet":20,"berry":20},5,"",[]],
      ["Sugar Glass",34,{"mint":18,"lemon":17},5,"...ff.. ...gf.. .fg.fg. f..f..f .gf.fg. ..fgf.. ...f...",[]],
      ["Candy Assortment",29,{"lemon":15,"orange":13,"violet":13},6,"",[]],
      ["Iced Edges",40,{"violet":24},6,"....... f.f.f.f .f..ff. ..fff.. .f.f.f. f.f.f.f .......",[]],
      ["Mixed Trays",33,{"mint":17,"lemon":13,"berry":11},5,"....... .ff.... .g.f... .ffgff. ...f.g. .....f. .......",[[31,"mint","row"],[24,"lemon","column"]]],
      ["Frosted Path",21,{"berry":23},5,"....... ..fff.. .f..... .f...ff .f...f. ..fff.. .......",[]],
      ["Closing Order",41,{"violet":27,"orange":21},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f.....f",[[23,"violet","column"],[24,"orange","row"]]]
    ]],
    ["Violet Canal Steps 45","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",22,{"violet":22},5,"....... ....... ff.ffff f..f..f ff.f.ff ....... .......",[]],
      ["Candy Assortment",31,{"berry":19,"mint":18,"blue":14},6,"",[]],
      ["Counter Order",22,{"lemon":21,"orange":17},5,"",[]],
      ["Iced Edges",25,{"berry":26},5,"....... ....... ff.f..f f..f..f ff.f.ff .f..... .......",[]],
      ["Special Delivery",21,{"berry":21,"mint":16},6,"",[[31,"berry","column"],[30,"mint","rainbow"]]],
      ["Sugar Glass",26,{"berry":19,"violet":13},5,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff..f. .f...f.",[[23,"berry","burst"],[24,"violet","burst"]]],
      ["Mixed Trays",37,{"blue":13,"mint":15,"berry":12},6,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ...gf.. .......",[[17,"blue","column"],[16,"mint","rainbow"]]],
      ["Closing Order",30,{"lemon":25,"orange":19},5,"....... f.f.f.f .g.f.g. ..fgff. .g.f.g. f.f.f.f .......",[[31,"lemon","burst"],[17,"orange","burst"]]]
    ]],
    ["Wafer Arbor 46","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",29,{"mint":23,"berry":18},6,"",[[17,"mint","row"],[24,"berry","column"]]],
      ["Iced Edges",35,{"mint":25},6,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.ff. ..f.f..",[[18,"mint","column"],[30,"blue","row"]]],
      ["Candy Assortment",28,{"orange":17,"berry":16,"blue":13},6,"",[]],
      ["Frosted Path",40,{"violet":23},5,"....... ..fff.. .f...f. .f..... .f...ff ..fff.. .......",[]],
      ["Counter Order",21,{"violet":22,"lemon":20},5,"",[]],
      ["Mixed Trays",34,{"lemon":16,"mint":17,"orange":15},5,".f...f. .fffff. .f...f. .gfgfg. .f...f. .ff..f. .f...f.",[[24,"lemon","rainbow"]]],
      ["Sugar Glass",25,{"berry":22,"violet":18},5,"...f... ...f... ..fff.. fffgff. ...ff.. ...f... ...f...",[[31,"berry","column"],[24,"violet","burst"]]],
      ["Closing Order",31,{"blue":24,"mint":20},6,"....... ...fgf. ...f.f. ..fgf.. .f.f... .fgf... .......",[[27,"blue","row"],[15,"mint","column"]]]
    ]],
    ["Walnut Canal Steps 47","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",25,{"lemon":20,"berry":20},5,"",[]],
      ["Frosted Path",20,{"berry":23},4,"..f.... ..fff.. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",29,{"berry":19,"violet":13,"orange":16},6,"",[]],
      ["Sugar Glass",26,{"orange":20,"violet":18},6,"....... .fgfgf. .f...f. .f.gff. .f...f. .fgfgf. .......",[[17,"orange","column"],[16,"violet","rainbow"]]],
      ["Special Delivery",18,{"berry":22,"violet":17},5,"",[[23,"berry","column"],[24,"violet","row"]]],
      ["Iced Edges",33,{"blue":23},6,"....... ....... ff...ff ff.f..f ff.f.ff ....... .......",[]],
      ["Mixed Trays",46,{"lemon":17,"blue":13,"mint":15},6,"...f... ..fgf.. .gffgf. f..f..f .g..fg. ..fgf.. ...f...",[[17,"lemon","burst"],[31,"blue","burst"]]],
      ["Closing Order",32,{"blue":22,"berry":21},6,"....f.. ..gfg.. .f..ff. .g...g. .ff.ff. ..gfg.. .......",[[16,"blue","column"],[32,"berry","row"]]]
    ]],
    ["Willow Arcade 48","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",22,{"orange":20,"mint":20},6,"",[[31,"orange","column"],[32,"mint","rainbow"]]],
      ["Counter Order",19,{"mint":21,"berry":18},4,"",[]],
      ["Sugar Glass",24,{"mint":21,"orange":16},5,"....... ....ff. ...f.g. .ffgff. .g.f... .ff.... .......",[[25,"mint","row"],[32,"orange","rainbow"]]],
      ["Candy Assortment",28,{"violet":14,"berry":16,"mint":14},6,"",[]],
      ["Iced Edges",31,{"blue":26},6,"f.....f .f..... ..f.f.. ....... ..f.f.. .f...f. f....ff",[[23,"blue","burst"],[25,"lemon","burst"]]],
      ["Mixed Trays",37,{"berry":15,"lemon":14,"mint":15},6,"...f... ...f... ..fff.. .ffgff. ..fff.. ...ff.. ...f...",[[27,"berry","row"],[15,"lemon","column"]]],
      ["Frosted Path",21,{"berry":19},5,"...f... ...f.f. ...f.f. ...f.f. ....... .f.f... .f.....",[]],
      ["Closing Order",29,{"lemon":25,"violet":22},5,"...f... ...f... ..fff.. .ffgff. ..fff.. ...f... ...f...",[[24,"lemon","burst"]]]
    ]],
    ["Winter Canal Steps 49","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",23,{"mint":20},5,"....... ....... f..f.ff f..f..f ff.f.ff ....... .......",[]],
      ["Candy Assortment",27,{"blue":14,"mint":14,"lemon":12},6,"",[]],
      ["Counter Order",19,{"lemon":24,"mint":18},4,"",[]],
      ["Iced Edges",31,{"berry":25},6,"....... f.f.f.f ...f.f. ..fff.. .f.f.f. fff.f.f .......",[[24,"berry","burst"]]],
      ["Special Delivery",32,{"orange":22,"violet":21},6,"",[[45,"orange","column"],[11,"violet","row"]]],
      ["Sugar Glass",27,{"orange":19,"mint":16},6,"....... ...f... ..fff.. fffgf.f ..fff.. ...f... .......",[]],
      ["Mixed Trays",34,{"orange":16,"mint":15,"blue":13},6,"..fff.. .f.g.f. .f...f. ffg.g.f .f...f. .f.g.f. ..fff..",[[25,"orange","column"],[24,"mint","row"]]],
      ["Closing Order",40,{"mint":22,"blue":21},6,"....... .ffff.. .g...g. ff.g.f. .g...g. .fffff. .......",[[24,"mint","rainbow"]]]
    ]],
    ["Zest Arcade 50","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",20,{"violet":22,"mint":21},5,"",[]],
      ["Sugar Glass",28,{"blue":18,"orange":14},6,"...f... ..g.g.. .ff.ff. fg.f.gf .ff.gf. ..gff.. ...f...",[]],
      ["Special Delivery",26,{"violet":22,"orange":21},6,"",[[21,"violet","row"],[19,"orange","column"]]],
      ["Frosted Path",20,{"berry":22},5,"....... ....... fffffff ....... fffffff .f..... .......",[]],
      ["Mixed Trays",35,{"lemon":15,"blue":13,"orange":13},6,"....... ..gfg.. .ff.ff. .g...g. .ff..f. ..gfg.. .......",[[3,"lemon","column"],[37,"blue","row"]]],
      ["Iced Edges",40,{"orange":23},6,"..fff.. .ff.f.. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Candy Assortment",25,{"orange":18,"lemon":14,"violet":15},5,"",[]],
      ["Closing Order",44,{"orange":22,"berry":20},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f.f.f. .f.g.f. ...ff..",[[21,"orange","row"],[33,"berry","column"]]]
    ]],
    ["Amber Glasshouse 51","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",23,{"mint":20,"orange":19},5,"",[]],
      ["Frosted Path",20,{"mint":20},5,"....... .f...f. ....f.. ...f... ..f.f.. .f...f. .f.....",[]],
      ["Candy Assortment",31,{"mint":19,"violet":16,"lemon":12},6,"",[]],
      ["Sugar Glass",35,{"lemon":21,"mint":18},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[]],
      ["Special Delivery",22,{"berry":22,"mint":16},6,"",[[17,"berry","burst"],[24,"mint","burst"]]],
      ["Iced Edges",23,{"lemon":21},5,"ff....f ....... ...f... ..fff.. ....... ....... f.....f",[]],
      ["Mixed Trays",31,{"violet":15,"lemon":13,"mint":13},5,"...f... ...f... ..fff.. .ffgff. ..ffff. ....... ...f...",[[24,"violet","burst"]]],
      ["Closing Order",31,{"mint":22,"berry":20},5,"f.....f ....... ...g... ..ggg.. ..fg... ....... ......f",[[25,"mint","row"],[24,"berry","burst"]]]
    ]],
    ["Apricot Lantern Hall 52","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",17,{"violet":20,"orange":17},5,"",[[23,"violet","row"],[16,"orange","rainbow"]]],
      ["Counter Order",21,{"berry":19,"mint":22},5,"",[]],
      ["Sugar Glass",27,{"berry":23,"orange":15},6,"....... ..gfg.. ff..ff. .g...g. .ff.ff. ..gfg.. .......",[]],
      ["Candy Assortment",31,{"berry":17,"lemon":18,"orange":14},6,"",[]],
      ["Iced Edges",48,{"orange":24},6,"f.....f .f...f. .ff.f.. ....... ..f.f.. .f...f. f.....f",[[17,"orange","row"],[24,"mint","column"]]],
      ["Mixed Trays",33,{"berry":16,"violet":12,"orange":11},6,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. .fffff. .f.....",[[27,"berry","row"],[15,"violet","column"]]],
      ["Frosted Path",21,{"violet":22},5,"....... .fff... ....... f..fff. ....... ....fff .......",[]],
      ["Closing Order",53,{"violet":24,"lemon":19},6,"f.....f ....... ...g... ..ggg.. ..fg... ....... ......f",[[25,"violet","burst"],[23,"lemon","burst"]]]
    ]],
    ["Berry Glasshouse 53","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",24,{"berry":24},5,"....... .f...f. ..f.f.. ...ff.. ..f.f.. .....f. .......",[]],
      ["Candy Assortment",31,{"mint":18,"berry":13,"orange":14},6,"",[]],
      ["Counter Order",19,{"berry":20,"violet":20},4,"",[]],
      ["Iced Edges",35,{"lemon":25},6,"...ff.. ..f.f.. ....... ..fff.. ..f.... ..f.f.. ..fff..",[[24,"lemon","burst"]]],
      ["Special Delivery",24,{"berry":20,"violet":19},6,"",[[24,"berry","burst"]]],
      ["Sugar Glass",28,{"orange":18,"mint":18},5,"f.....f ....... ...g... ..ggg.. ...g... ....... .....ff",[]],
      ["Mixed Trays",37,{"lemon":15,"mint":17,"blue":14},6,"....... .ffgfff .f.f.f. ..fg... .f.f.f. fffgfff .......",[[25,"lemon","row"],[24,"mint","burst"]]],
      ["Closing Order",36,{"lemon":23,"berry":18},6,"f...... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[30,"lemon","row"],[18,"berry","column"]]]
    ]],
    ["Buttercup Ferry Court 54","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",20,{"mint":19,"violet":19},4,"",[]],
      ["Sugar Glass",28,{"lemon":20,"mint":16},5,"...f... ..fgf.. .gf.gf. f..f..f .gf.fg. .ffgf.. ...f...",[[17,"lemon","column"],[16,"mint","rainbow"]]],
      ["Special Delivery",18,{"mint":24,"berry":17},5,"",[[17,"mint","column"],[18,"berry","rainbow"]]],
      ["Frosted Path",19,{"mint":23},5,"....... ..fff.. .f...f. .f...f. .f..ff. ..ff... .......",[]],
      ["Mixed Trays",36,{"mint":13,"blue":17,"lemon":15},6,"...f... ..g.g.. ..f.ff. fg.f.gf .ff.gff ..g.f.. ...f...",[[45,"mint","column"],[11,"blue","row"]]],
      ["Iced Edges",28,{"lemon":21},5,"f.....f .f..... ..f.f.. ....... .ff.f.. .f...f. f.....f",[]],
      ["Candy Assortment",27,{"berry":15,"lemon":14,"orange":11},6,"",[]],
      ["Closing Order",33,{"orange":23,"violet":19},6,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. .fgfg.. .......",[[31,"orange","burst"],[24,"violet","burst"]]]
    ]],
    ["Cane Glasshouse 55","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",21,{"berry":25,"orange":19},5,"",[[23,"berry","row"],[24,"orange","burst"]]],
      ["Iced Edges",36,{"violet":25},6,".f...f. ..f.ff. .f.f.f. ..fff.. .f.f.f. ..f.f.. .f...f.",[]],
      ["Candy Assortment",25,{"lemon":16,"violet":15,"mint":13},5,"",[]],
      ["Frosted Path",23,{"violet":20},5,"....... .....ff ....... ff.fff. ....... .fff... ..f....",[]],
      ["Counter Order",19,{"berry":19,"violet":17},5,"",[]],
      ["Mixed Trays",36,{"blue":14,"violet":16,"berry":15},6,"....... ...gf.. .gf.fg. ff...f. .gf.fg. ..fgf.. .......",[[24,"blue","rainbow"]]],
      ["Sugar Glass",29,{"mint":19,"blue":18},6,"....... .ff.... .g.f... .ffgff. ...f.g. ....ff. .....f.",[[23,"mint","burst"],[25,"blue","burst"]]],
      ["Closing Order",31,{"mint":27,"berry":18},5,"....... ..fgf.. .gf.fg. .f..... .gf.fg. ..fgf.. ..f....",[[17,"mint","column"],[16,"berry","rainbow"]]]
    ]],
    ["Cherry Ferry Court 56","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",24,{"berry":20,"blue":17},6,"",[[25,"berry","burst"],[24,"blue","burst"]]],
      ["Counter Order",22,{"orange":24,"lemon":17},5,"",[]],
      ["Sugar Glass",45,{"violet":23,"berry":14},6,"...f... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. .......",[]],
      ["Candy Assortment",29,{"berry":15,"orange":18,"mint":13},6,"",[]],
      ["Iced Edges",23,{"lemon":26},5,"....... ....... ff.f.ff f..f..f .fff.ff ....... .......",[[25,"lemon","burst"],[23,"orange","burst"]]],
      ["Mixed Trays",37,{"mint":16,"berry":16,"blue":10},6,"....... .fgfgf. .f...f. .f.g... .f.f.f. .fgfgf. .......",[[17,"mint","burst"],[31,"berry","burst"]]],
      ["Frosted Path",29,{"lemon":20},5,"....... .....f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Closing Order",29,{"violet":26,"orange":22},6,"....... .f..... .g.f... .ffgff. ...f.g. ....ff. .......",[[25,"violet","row"],[24,"orange","burst"]]]
    ]],
    ["Cinnamon Lantern Hall 57","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",18,{"violet":19},4,"....... .f...f. ..f.f.. ...f... ..f.... .f...f. .......",[]],
      ["Candy Assortment",29,{"mint":16,"orange":18,"violet":11},6,"",[]],
      ["Counter Order",19,{"mint":24,"berry":18},4,"",[]],
      ["Iced Edges",40,{"berry":22},6,"....... ....... ff.f.ff f..f..f ff.f.ff .f..... .......",[]],
      ["Special Delivery",24,{"orange":25,"violet":19},5,"",[[23,"orange","row"],[16,"violet","rainbow"]]],
      ["Sugar Glass",29,{"blue":18,"mint":13},6,".f...ff .ff.ff. .....f. .gfgfg. .f...f. .ff.ff. .f...f.",[]],
      ["Mixed Trays",36,{"berry":13,"violet":15,"blue":12},6,"....... .fffff. .g...g. .f.g.ff .g...g. .fffff. .......",[[24,"berry","rainbow"]]],
      ["Closing Order",36,{"mint":22,"berry":22},6,"....... fffgfff .f.f.f. ...g... .f.f.f. fffgfff f......",[[24,"mint","rainbow"]]]
    ]],
    ["Citrus Ferry Court 58","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",27,{"orange":24,"mint":17},5,"",[]],
      ["Sugar Glass",27,{"berry":20,"mint":16},5,".f...f. .ff.ff. .f...f. .gfgfgf .f...f. .ff.ff. .f...f.",[[17,"berry","column"],[16,"mint","rainbow"]]],
      ["Special Delivery",23,{"orange":21,"mint":21},6,"",[[25,"orange","row"],[32,"mint","rainbow"]]],
      ["Frosted Path",23,{"orange":22},5,"....... ....... ff.f.ff f..f.ff ff.f..f ....... .......",[]],
      ["Mixed Trays",37,{"berry":18,"mint":14,"orange":13},6,"....... .fgfgf. .f...ff .f.g.f. .....f. .fgfgf. .......",[[25,"berry","burst"],[24,"mint","burst"]]],
      ["Iced Edges",41,{"orange":24},6,"f.....f ....... ...f... ..fff.. ...f... ...f... f.....f",[]],
      ["Candy Assortment",28,{"orange":19,"lemon":13,"blue":12},6,"",[]],
      ["Closing Order",30,{"violet":23,"berry":22},6,"...f... ...f... ...ff.. .ffgfff ..fff.. ...f... ...f...",[[17,"violet","burst"],[31,"berry","burst"]]]
    ]],
    ["Clover Lantern Hall 59","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",33,{"lemon":23,"mint":19},6,"",[[23,"lemon","burst"],[25,"mint","burst"]]],
      ["Iced Edges",28,{"lemon":24},6,".f...f. f.....f .ff.f.. .f..... .ff.ff. f.....f .f...f.",[[30,"lemon","column"],[18,"violet","row"]]],
      ["Candy Assortment",27,{"orange":15,"berry":18,"blue":14},6,"",[]],
      ["Frosted Path",21,{"mint":23},5,"....... ....... ffff.ff ....... fffffff ....... .......",[]],
      ["Counter Order",25,{"mint":24,"lemon":18},5,"",[]],
      ["Mixed Trays",36,{"orange":18,"blue":16,"lemon":10},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[[16,"orange","row"],[32,"blue","column"]]],
      ["Sugar Glass",26,{"mint":21,"lemon":15},5,"....... .f.ffff .g...g. .f.g.f. .g...g. .fffff. .......",[]],
      ["Closing Order",39,{"violet":23,"lemon":19},6,"......f ....... ...g... ..ggg.. ...g... ....... f.....f",[[18,"violet","column"],[30,"lemon","row"]]]
    ]],
    ["Cocoa Glasshouse 60","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",21,{"mint":23,"berry":18},5,"",[]],
      ["Frosted Path",20,{"mint":19},5,"....... ...fff. ....... .fff.ff ....... ff..... .f.....",[]],
      ["Candy Assortment",30,{"blue":19,"mint":15,"berry":12},6,"",[]],
      ["Sugar Glass",26,{"lemon":18,"mint":17},5,"f.....f ....... ..fg... ..ggg.. ...g... ....... f.....f",[[24,"lemon","burst"]]],
      ["Special Delivery",32,{"violet":25,"orange":17},6,"",[[3,"violet","column"],[39,"orange","row"]]],
      ["Iced Edges",40,{"orange":26},6,"f.....f ....... ...f... ..fff.. ...f... ....... f.....f",[[3,"orange","column"],[39,"violet","row"]]],
      ["Mixed Trays",34,{"orange":18,"lemon":16,"mint":10},6,"....... .fffff. .g...g. ...g.f. .g...g. .fffff. .......",[[31,"orange","row"],[24,"lemon","column"]]],
      ["Closing Order",30,{"mint":27,"violet":17},5,"....... ..g.g.. .ff.ff. fg.f.gf .fg.ff. ..f.g.. ...ff..",[[23,"mint","row"],[16,"violet","rainbow"]]]
    ]],
    ["Cream Lantern Hall 61","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",20,{"violet":21},5,"....... ..f..f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Candy Assortment",28,{"mint":18,"berry":14,"violet":13},5,"",[]],
      ["Counter Order",22,{"violet":23,"orange":19},5,"",[]],
      ["Iced Edges",28,{"berry":24},6,".f...f. ..f.f.. .fff.f. ..fff.. .f.f.f. ..f.f.. .f...f.",[]],
      ["Special Delivery",30,{"violet":23,"blue":21},6,"",[[17,"violet","burst"],[24,"blue","burst"]]],
      ["Sugar Glass",26,{"orange":20,"mint":13},5,"...f... .ff.ff. f..g.f. fg...gf f..g..f .ff.ff. ...f...",[[23,"orange","row"],[30,"mint","rainbow"]]],
      ["Mixed Trays",36,{"orange":18,"berry":15,"violet":15},6,"....... .fgf... ff.f... ..fgf.. ...f.f. ...fgf. .......",[[17,"orange","burst"],[31,"berry","burst"]]],
      ["Closing Order",31,{"violet":25,"blue":17},6,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[31,"violet","row"],[24,"blue","column"]]]
    ]],
    ["Fig Glasshouse 62","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",25,{"violet":24,"berry":17},5,"",[]],
      ["Sugar Glass",29,{"lemon":21,"berry":14},5,"....... ..fg... .gf.fg. .f...f. .gf.fg. ..fgf.. ..f....",[]],
      ["Special Delivery",26,{"berry":20,"blue":18},6,"",[[17,"berry","burst"],[24,"blue","burst"]]],
      ["Frosted Path",18,{"orange":20},5,"....... ....... ff.f.ff f..f..f ff...ff ....... .......",[]],
      ["Mixed Trays",32,{"orange":13,"berry":15,"mint":14},5,"....... fffgff. .f.f.f. ...g... ff.f.f. fffgfff .......",[[25,"orange","row"],[24,"berry","burst"]]],
      ["Iced Edges",22,{"violet":22},5,"....... ....... ff.f.ff f..f..f ff..fff ....... .......",[]],
      ["Candy Assortment",29,{"orange":16,"violet":13,"mint":13},6,"",[]],
      ["Closing Order",29,{"mint":25,"violet":18},5,"ff..... ....... ...g... ..ggg.. ...g... ....... f.....f",[[17,"mint","burst"],[24,"violet","burst"]]]
    ]],
    ["Ginger Ferry Court 63","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",17,{"mint":21,"lemon":18},5,"",[[17,"mint","row"],[24,"lemon","column"]]],
      ["Iced Edges",24,{"mint":22},5,"...f... .ff.f.. f..f..f ff...ff ff.f..f .ff.ff. ...f...",[]],
      ["Candy Assortment",31,{"mint":14,"berry":16,"blue":16},6,"",[]],
      ["Frosted Path",23,{"orange":22},5,"..f.f.. ..f.f.. ..f.ff. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Counter Order",19,{"mint":20,"lemon":17},4,"",[]],
      ["Mixed Trays",35,{"berry":17,"mint":13,"lemon":11},5,"....... .f..... .g.f... .ffgff. ...f.g. ....fff .......",[[24,"berry","rainbow"]]],
      ["Sugar Glass",31,{"violet":18,"lemon":18},6,"....... .fgf... .f.f... ..fgf.. ...f.f. ..ffgf. .......",[]],
      ["Closing Order",31,{"blue":26,"violet":17},6,".....f. fffgfff .f.f.f. ...g... .f.f.f. f.fgfff .......",[[25,"blue","row"],[32,"violet","rainbow"]]]
    ]],
    ["Golden Glasshouse 64","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",25,{"lemon":25,"orange":21},5,"",[]],
      ["Frosted Path",24,{"lemon":23},5,"....... .f...f. ..f.ff. ...f... ..f.f.. .f...f. .......",[]],
      ["Candy Assortment",29,{"blue":15,"orange":13,"berry":16},6,"",[]],
      ["Sugar Glass",46,{"mint":21,"lemon":16},6,"...f... .ff..f. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[30,"mint","column"],[18,"lemon","row"]]],
      ["Special Delivery",18,{"lemon":21,"violet":18},5,"",[[31,"lemon","column"],[30,"violet","rainbow"]]],
      ["Iced Edges",32,{"orange":26},5,"f.....f ...f... ....... ..fff.. ...f... ....... f.....f",[]],
      ["Mixed Trays",36,{"lemon":18,"violet":17,"orange":10},6,"...f... .fg.f.. .ff.gf. .g.f.gf .ff.ff. ..g.g.. ...f...",[[25,"lemon","row"],[32,"violet","rainbow"]]],
      ["Closing Order",34,{"orange":23,"berry":19},6,".f...f. .f..ff. .f...f. .gfgfg. ff...f. .ff.ff. .f...f.",[[32,"orange","row"],[16,"berry","column"]]]
    ]],
    ["Grape Ferry Court 65","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",32,{"mint":25,"berry":21},6,"",[[23,"mint","burst"],[25,"berry","burst"]]],
      ["Counter Order",23,{"berry":21,"violet":20},5,"",[]],
      ["Sugar Glass",26,{"mint":19,"violet":13},5,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[]],
      ["Candy Assortment",27,{"orange":18,"lemon":17,"violet":16},5,"",[]],
      ["Iced Edges",24,{"berry":25},5,"..ffff. .f.f.f. .f...f. f.f.f.f .f...f. .f.f.f. ..fff..",[[25,"berry","burst"],[24,"mint","burst"]]],
      ["Mixed Trays",34,{"lemon":17,"violet":15,"berry":14},6,"....... ..fgf.. .gf..g. .f...f. .gf.fg. ..fgf.. .......",[[17,"lemon","column"],[18,"violet","rainbow"]]],
      ["Frosted Path",23,{"mint":24},5,"..fff.. ..f.f.. ....... ..ffff. ....... ..f.f.. ..ff...",[]],
      ["Closing Order",32,{"blue":27,"violet":20},6,"....... ...fgf. ...f... ..fgff. .f.f... .fgf... .......",[[25,"blue","column"],[24,"violet","row"]]]
    ]],
    ["Guava Lantern Hall 66","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",24,{"berry":22,"violet":20},5,"",[]],
      ["Sugar Glass",47,{"blue":18,"lemon":16},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[24,"blue","rainbow"]]],
      ["Special Delivery",19,{"berry":22,"mint":19},5,"",[[21,"berry","row"],[33,"mint","column"]]],
      ["Frosted Path",27,{"orange":21},5,"...f... ...f... ff..... .f.f... ...f... ...f.f. .....f.",[]],
      ["Mixed Trays",34,{"violet":13,"mint":17,"lemon":14},5,"....... ....ff. ...ffg. .ffgff. .g.f... .ff.... .......",[[17,"violet","burst"],[24,"mint","burst"]]],
      ["Iced Edges",28,{"blue":21},6,".f...f. f...... .ff.ff. ....... .ff.ff. f....ff .f...f.",[[3,"blue","column"],[39,"mint","row"]]],
      ["Candy Assortment",30,{"berry":14,"lemon":18,"mint":12},6,"",[]],
      ["Closing Order",29,{"orange":25,"violet":17},5,"....... .ff.... .g..... .ffgff. ...ffg. ....ff. .......",[[23,"orange","burst"],[25,"violet","burst"]]]
    ]],
    ["Honey Ferry Court 67","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",23,{"mint":24,"violet":16},6,"",[[23,"mint","burst"],[25,"violet","burst"]]],
      ["Iced Edges",30,{"berry":23},6,"....... ....... fff.fff ....f.. fffffff ....... .......",[]],
      ["Candy Assortment",30,{"orange":18,"berry":15,"mint":16},6,"",[]],
      ["Frosted Path",23,{"orange":20},5,"....... .f...f. ..f.... ..ff... ..f.f.. .f...f. .......",[]],
      ["Counter Order",23,{"violet":21,"orange":18},5,"",[]],
      ["Mixed Trays",35,{"violet":15,"orange":14,"berry":10},6,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[[25,"violet","burst"],[24,"orange","burst"]]],
      ["Sugar Glass",33,{"blue":20,"mint":16},6,"....... .fgf... .f.f... ..fgf.. ..ff... ...fgf. .......",[[32,"blue","row"],[16,"mint","column"]]],
      ["Closing Order",38,{"berry":24,"violet":21},6,"f...... ....... ...g... ..ggg.. ...g... f...... f.....f",[[31,"berry","burst"],[24,"violet","burst"]]]
    ]],
    ["Juniper Lantern Hall 68","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",22,{"lemon":24,"mint":18},5,"",[]],
      ["Frosted Path",20,{"berry":23},5,"..fff.. ..f.f.. ...f... ..fff.. ....... ..f.f.. ...ff..",[]],
      ["Candy Assortment",29,{"lemon":17,"berry":13,"orange":13},5,"",[]],
      ["Sugar Glass",39,{"lemon":21,"orange":15},6,"f.....f ....... ...g... ..ggg.. ...g... ....... ff....f",[[25,"lemon","column"],[24,"orange","row"]]],
      ["Special Delivery",30,{"violet":21,"blue":16},6,"",[[24,"violet","burst"]]],
      ["Iced Edges",50,{"blue":23},6,".f...f. f.....f .ff.ff. ....... fff.ff. f.....f .f...f.",[]],
      ["Mixed Trays",33,{"blue":18,"orange":15,"mint":10},6,"f.....f ....... ...g... .fggg.. ...g... ....... f.....f",[[18,"blue","column"],[30,"orange","row"]]],
      ["Closing Order",41,{"mint":22,"violet":21},6,".f..... fffgfff .f.f.f. ...g... .f.f.f. fffgf.f .......",[[23,"mint","burst"],[25,"violet","burst"]]]
    ]],
    ["Lavender Glasshouse 69","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",31,{"lemon":21,"blue":21},6,"",[[24,"lemon","rainbow"]]],
      ["Counter Order",19,{"lemon":20,"berry":19},4,"",[]],
      ["Sugar Glass",39,{"violet":22,"mint":16},6,".f...f. .ff.ff. .....f. .gfgfg. .f...f. .ff.ff. .f...ff",[[24,"violet","rainbow"]]],
      ["Candy Assortment",31,{"orange":15,"mint":13,"violet":14},6,"",[]],
      ["Iced Edges",44,{"violet":26},6,".f...f. ..f.f.. .f.f.f. ..fff.. .f.f.f. ....f.. .f...ff",[[17,"violet","row"],[24,"berry","column"]]],
      ["Mixed Trays",55,{"lemon":16,"blue":13,"violet":13},6,"f....ff ....... ...g... ..ggg.. ...g... ....... f.....f",[[31,"lemon","row"],[24,"blue","column"]]],
      ["Frosted Path",20,{"mint":21},5,"..fff.. ..f.f.. ....... ..fff.. ....... .ff.f.. ..fff..",[]],
      ["Closing Order",31,{"violet":26,"mint":18},6,"....... ...f... ..f.f.. fffgfff ..fff.. ...f... .......",[[3,"violet","column"],[39,"mint","row"]]]
    ]],
    ["Lemon Lantern Hall 70","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",25,{"violet":22},5,"....... ....... ffff.ff f..f..f ff.f.ff ....... .......",[]],
      ["Candy Assortment",28,{"lemon":17,"berry":16,"blue":15},6,"",[]],
      ["Counter Order",22,{"violet":20,"mint":21},5,"",[]],
      ["Iced Edges",23,{"berry":25},5,"..f.f.. ..f.f.. ..f.f.. .ff.f.. ..f.f.. ..f.f.. ..f.f..",[[3,"berry","column"],[39,"orange","row"]]],
      ["Special Delivery",21,{"berry":21,"lemon":20},5,"",[[18,"berry","column"],[30,"lemon","row"]]],
      ["Sugar Glass",24,{"orange":18,"lemon":18},5,".f...f. ..g.g.. .f.f.f. ...gf.. .f.f.f. ..g.g.. .f...ff",[[24,"orange","burst"]]],
      ["Mixed Trays",33,{"berry":17,"blue":13,"lemon":15},6,"....... ...f... f.fff.. fffgfff ..fff.. ...f... .......",[[31,"berry","burst"],[24,"blue","burst"]]],
      ["Closing Order",31,{"mint":23,"violet":19},6,"f.....f ....... ...g... ..ggg.. ...g... ......f ......f",[[24,"mint","rainbow"]]]
    ]],
    ["Lilac Glasshouse 71","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",20,{"blue":22,"orange":18},6,"",[[17,"blue","column"],[16,"orange","rainbow"]]],
      ["Iced Edges",35,{"blue":24},6,"....... ...f... ff.f.ff f..f..f ff...ff ....... .......",[]],
      ["Candy Assortment",30,{"mint":18,"violet":14,"blue":12},6,"",[]],
      ["Frosted Path",21,{"orange":23},5,".....f. ...f.f. ...ff.. .f.f... .f..... .f.f... ...f...",[]],
      ["Counter Order",23,{"orange":22,"berry":22},5,"",[]],
      ["Mixed Trays",54,{"violet":14,"orange":15,"blue":10},6,"...f... ..fgf.. .gf.fg. f..f..f .fg.fg. ..fgf.. ...f...",[[24,"violet","burst"]]],
      ["Sugar Glass",31,{"mint":19,"orange":16},6,".f...f. .ff.ff. .f...f. .gfgfg. .f.f.f. .ff.ff. .f...f.",[[31,"mint","burst"],[17,"orange","burst"]]],
      ["Closing Order",29,{"blue":24,"violet":18},6,"....... .fgfgf. .f...f. .f.gff. .f...f. .fgfgf. .......",[[32,"blue","row"],[16,"violet","column"]]]
    ]],
    ["Lime Ferry Court 72","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",18,{"berry":24,"violet":22},4,"",[]],
      ["Frosted Path",22,{"mint":23},5,"..fff.. ..f.f.. ....... ..fff.. ....... .ff.f.. ..fff..",[]],
      ["Candy Assortment",29,{"orange":14,"berry":18,"mint":15},5,"",[]],
      ["Sugar Glass",36,{"violet":23,"orange":16},5,"f...... ....... ...g... ..ggg.. ...g... ......f f.....f",[]],
      ["Special Delivery",28,{"blue":20,"lemon":18},6,"",[[27,"blue","row"],[29,"lemon","column"]]],
      ["Iced Edges",23,{"violet":26},5,"....... .....f. ff.f.ff f..f..f ff.f.ff ....... .......",[]],
      ["Mixed Trays",36,{"violet":17,"blue":12,"berry":13},6,"...f... .fgfgf. .f...f. .f.g.f. .f...f. .fgfg.. .......",[[24,"violet","burst"]]],
      ["Closing Order",46,{"berry":22,"mint":22},6,"..f.... .fff.f. .g...g. .f.g.f. .g...g. .fffff. .......",[[30,"berry","column"],[18,"mint","row"]]]
    ]],
    ["Maple Glasshouse 73","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",30,{"orange":23,"mint":17},6,"",[[32,"orange","row"],[16,"mint","column"]]],
      ["Counter Order",30,{"berry":23,"mint":22},5,"",[]],
      ["Sugar Glass",31,{"orange":19,"berry":13},6,"f...... ....... ...g... ..ggg.. ...g... ....... f....ff",[]],
      ["Candy Assortment",29,{"violet":19,"berry":17,"mint":16},5,"",[]],
      ["Iced Edges",37,{"blue":21},6,"ff....f .f..... ..f.f.. ....... ..f.f.. .f...f. f.....f",[]],
      ["Mixed Trays",32,{"orange":15,"violet":13,"berry":15},5,"...f... .ff.ff. f..g..f fg...gf f..g..f fff.ff. ...f...",[[25,"orange","burst"],[23,"violet","burst"]]],
      ["Frosted Path",20,{"lemon":21},4,"....... ..fff.. .f...f. .f...f. .f...f. .ffff.. .......",[]],
      ["Closing Order",35,{"mint":23,"violet":20},6,"....... .fffff. .g.f.g. .f.g.f. .g...g. .f.fff. .......",[[31,"mint","row"],[24,"violet","column"]]]
    ]],
    ["Melon Ferry Court 74","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",27,{"violet":22},5,"...f... .f.f... .f..... .f.f... ...f... ...f.f. .....f.",[]],
      ["Candy Assortment",26,{"berry":17,"lemon":17,"mint":14},5,"",[]],
      ["Counter Order",22,{"berry":21,"orange":21},5,"",[]],
      ["Iced Edges",44,{"berry":22},6,"....... f.f.f.. .f.f.f. ..fff.. .f.f.f. f.f.f.f .......",[]],
      ["Special Delivery",37,{"orange":23,"berry":18},6,"",[[17,"orange","burst"],[31,"berry","burst"]]],
      ["Sugar Glass",25,{"berry":18,"lemon":15},5,"....... .fgf... ...f... ..fgf.. ...f.f. ...fgf. .......",[[32,"berry","row"],[16,"lemon","column"]]],
      ["Mixed Trays",35,{"orange":18,"lemon":14,"berry":15},5,"f...... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[24,"orange","rainbow"]]],
      ["Closing Order",32,{"berry":27,"blue":20},6,"....... .ffffff .g...g. .f.g.f. .g...g. .ffff.. .......",[[25,"berry","row"],[24,"blue","burst"]]]
    ]],
    ["Mint Lantern Hall 75","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",28,{"violet":22,"lemon":22},5,"",[]],
      ["Sugar Glass",31,{"violet":23,"blue":15},6,".f...f. .ff..ff .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[32,"violet","row"],[16,"blue","column"]]],
      ["Special Delivery",23,{"berry":23,"orange":18},5,"",[[24,"berry","burst"]]],
      ["Frosted Path",20,{"lemon":22},4,".f..... .fff... ...f... ...f.f. .....f. ...f... ...f...",[]],
      ["Mixed Trays",36,{"orange":13,"violet":13,"mint":12},6,"....... ..fgf.. .gfffg. .f...f. .gf.fg. ..fg... .......",[[24,"orange","rainbow"]]],
      ["Iced Edges",29,{"lemon":25},6,"f.....f .f...f. ..f.f.. ....... ..f.f.. .f...f. f.....f",[[17,"lemon","column"],[24,"mint","burst"]]],
      ["Candy Assortment",28,{"violet":16,"lemon":17,"mint":16},5,"",[]],
      ["Closing Order",34,{"violet":27,"blue":18},6,"....... .fgfgf. .f...f. .f.gff. .f...f. .fgfgf. .......",[[27,"violet","row"],[29,"blue","column"]]]
    ]],
    ["Mulberry Ferry Court 76","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",21,{"violet":21,"mint":21},5,"",[]],
      ["Frosted Path",24,{"orange":23},5,"....... ...fff. ....... .f.f.ff .....f. ff..... .......",[]],
      ["Candy Assortment",31,{"blue":17,"berry":17,"mint":16},6,"",[]],
      ["Sugar Glass",34,{"mint":19,"berry":15},6,"....... ..gfg.. .ff.ff. .g...g. .ff..f. ..gfg.. .......",[]],
      ["Special Delivery",21,{"berry":23,"violet":16},5,"",[[30,"berry","row"],[18,"violet","column"]]],
      ["Iced Edges",32,{"lemon":21},6,"..fff.. .f.f... .f...f. f.f.f.f .f..ff. .f.f.f. ..fff..",[]],
      ["Mixed Trays",34,{"violet":15,"berry":16,"blue":10},6,"...f... ...f... ..ff... .ffgff. ..fff.. ...f... ...f...",[[24,"violet","burst"]]],
      ["Closing Order",54,{"berry":24,"violet":19},6,"...f... ..g.... .ff.gf. fg.f.gf fff.ff. ..g.g.. ...f...",[[24,"berry","rainbow"]]]
    ]],
    ["Nectar Lantern Hall 77","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",17,{"orange":23,"violet":16},5,"",[[25,"orange","row"],[32,"violet","rainbow"]]],
      ["Counter Order",25,{"berry":22,"lemon":21},5,"",[]],
      ["Sugar Glass",31,{"blue":21,"lemon":14},6,"...f... ...f... ..fff.. .ffg.f. ..fff.. ...f... ...f...",[]],
      ["Candy Assortment",29,{"mint":17,"berry":13,"blue":16},6,"",[]],
      ["Iced Edges",23,{"lemon":22},5,"..fff.. .f.f.f. .f...f. f.f.f.f .f.f.f. .f.f.f. ..fff..",[[17,"lemon","column"],[18,"mint","rainbow"]]],
      ["Mixed Trays",36,{"violet":18,"lemon":12,"mint":15},6,"...f... .ffgfff .f.f.f. ...g... .f.f.f. fffgfff .......",[[3,"violet","column"],[39,"lemon","row"]]],
      ["Frosted Path",21,{"orange":24},5,"....... ...f... ff.f.ff f..f..f f..f.ff ....... .......",[]],
      ["Closing Order",30,{"violet":22,"berry":17},5,"....... ..gfg.. .fffff. .g...g. .ff..f. ..gfg.. .......",[[24,"violet","burst"]]]
    ]],
    ["Orange Glasshouse 78","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",24,{"orange":22},5,"....... ....... ff.f.ff ff.f..f ff.f.ff ....... .......",[]],
      ["Candy Assortment",28,{"violet":14,"orange":15,"mint":14},5,"",[]],
      ["Counter Order",17,{"lemon":23,"mint":20},4,"",[]],
      ["Iced Edges",39,{"violet":25},6,"..fff.. ..f.f.. ....... .ffff.. ....... ..f.f.. ..fff..",[]],
      ["Special Delivery",24,{"blue":20,"violet":18},6,"",[[25,"blue","row"],[24,"violet","burst"]]],
      ["Sugar Glass",32,{"violet":23,"berry":14},6,"....... ..gfg.. .ff..f. .g...g. .ff.ff. .fgfg.. .......",[]],
      ["Mixed Trays",49,{"mint":13,"blue":15,"berry":13},6,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f...f.f .......",[[18,"mint","row"],[30,"blue","column"]]],
      ["Closing Order",38,{"blue":25,"berry":18},6,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[16,"blue","column"],[32,"berry","row"]]]
    ]],
    ["Orchid Lantern Hall 79","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",25,{"berry":22,"violet":22},5,"",[]],
      ["Sugar Glass",27,{"berry":22,"mint":18},5,"....... ...f... ..fff.. fffgfff ..fff.. ...f... .......",[]],
      ["Special Delivery",21,{"berry":21,"orange":20},5,"",[[24,"berry","rainbow"]]],
      ["Frosted Path",20,{"lemon":22},5,"....... .f..ff. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Mixed Trays",35,{"berry":18,"mint":15,"orange":11},5,"....... ..fgf.. fgf.fg. .f..... .gf.fg. ..fgf.. .......",[[31,"berry","column"],[24,"mint","burst"]]],
      ["Iced Edges",35,{"orange":22},6,".f...f. ..f.f.. .f.fff. ..fff.. .f.f.f. ..f.f.. .f...f.",[]],
      ["Candy Assortment",26,{"berry":17,"violet":15,"mint":15},5,"",[]],
      ["Closing Order",46,{"blue":23,"lemon":19},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..ffff.",[[24,"blue","burst"]]]
    ]],
    ["Peach Glasshouse 80","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",21,{"lemon":24,"berry":21},5,"",[[24,"lemon","rainbow"]]],
      ["Iced Edges",47,{"mint":23},6,"f.....f .f...f. ..f.f.. ....... ..f.f.. .f...f. f.....f",[]],
      ["Candy Assortment",27,{"violet":19,"berry":15,"orange":15},5,"",[]],
      ["Frosted Path",23,{"berry":22},5,"....... .f...ff ..f.f.. ...f... ..f.... .f...f. .......",[]],
      ["Counter Order",20,{"lemon":20,"violet":17},5,"",[]],
      ["Mixed Trays",46,{"mint":17,"lemon":16,"berry":14},6,"...f... ..f.ff. f.fg..f fg...gf f..g..f .ff.ff. ...f...",[[24,"mint","burst"]]],
      ["Sugar Glass",37,{"orange":22,"lemon":18},6,"....... ..g.g.. .ff.ff. fg.f.gf .ff.gff ..g.f.. ...f...",[]],
      ["Closing Order",32,{"blue":22,"lemon":18},6,".f...f. ..g.g.. .f.f.f. .ffgf.. .f.f.f. ..g.g.. .f...f.",[[17,"blue","row"],[24,"lemon","column"]]]
    ]],
    ["Pear Ferry Court 81","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",23,{"berry":22,"lemon":17},6,"",[[17,"berry","burst"],[24,"lemon","burst"]]],
      ["Counter Order",22,{"berry":22,"mint":21},5,"",[]],
      ["Sugar Glass",33,{"orange":21,"blue":13},6,"...f... ...f... ..fff.. .ffgff. ..ff... ...ff.. ...f...",[[30,"orange","row"],[18,"blue","column"]]],
      ["Candy Assortment",31,{"berry":14,"violet":16,"orange":13},6,"",[]],
      ["Iced Edges",30,{"lemon":23},6,"f.....f .f...f. ..f.f.. ....... ..fff.. .f...f. f.....f",[[17,"lemon","column"],[16,"violet","rainbow"]]],
      ["Mixed Trays",35,{"orange":13,"lemon":12,"violet":10},6,"f.....f ...f... ...g... ..ggg.. ...g... ....... f.....f",[[32,"orange","row"],[16,"lemon","column"]]],
      ["Frosted Path",18,{"orange":20},5,"...f... ..fff.. .f...f. .f...f. .f...f. ..ff... .......",[]],
      ["Closing Order",32,{"violet":24,"mint":17},6,"...f... ...f... ..fff.. .ffgff. ..fff.. ...f... ...f...",[[25,"violet","column"],[24,"mint","row"]]]
    ]],
    ["Plum Glasshouse 82","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",19,{"lemon":24},4,"..fff.. ..f.f.. ....... ..fff.. ....... .ff.f.. ..fff..",[]],
      ["Candy Assortment",27,{"violet":14,"lemon":13,"mint":12},5,"",[]],
      ["Counter Order",26,{"violet":24,"lemon":18},5,"",[]],
      ["Iced Edges",33,{"lemon":25},6,"....... ....... ff.f.ff f..f..f f..f.ff .....f. .......",[[24,"lemon","rainbow"]]],
      ["Special Delivery",27,{"lemon":22,"violet":20},6,"",[[24,"lemon","burst"]]],
      ["Sugar Glass",42,{"violet":18,"orange":17},6,".f...f. ..g.g.. ff...f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[3,"violet","column"],[39,"orange","row"]]],
      ["Mixed Trays",36,{"orange":13,"lemon":15,"berry":15},6,"...f... ..fgf.. .gf.gf. f..f..f .gf.fg. .ffgf.. ...f...",[[18,"orange","row"],[30,"lemon","column"]]],
      ["Closing Order",30,{"orange":22,"mint":19},6,".f..... .ff.... .g.f... .ffgff. ...f.g. ....ff. .......",[[24,"orange","rainbow"]]]
    ]],
    ["Poppy Ferry Court 83","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",17,{"berry":19,"mint":19},4,"",[]],
      ["Sugar Glass",26,{"lemon":23,"orange":15},6,"...f... ..g.g.. .ff.ff. fg.f.gf .fg.ff. ..ffg.. ...f...",[[31,"lemon","row"],[24,"orange","column"]]],
      ["Special Delivery",26,{"berry":24,"lemon":16},6,"",[[3,"berry","column"],[39,"lemon","row"]]],
      ["Frosted Path",19,{"berry":19},4,"....... fff.... ....... .fff.ff ....... ...fff. .......",[]],
      ["Mixed Trays",34,{"violet":13,"lemon":16,"berry":14},5,"....... ..fgf.. .gf.fg. .f...f. .gf.fgf ..fgf.. .......",[[31,"violet","column"],[32,"lemon","rainbow"]]],
      ["Iced Edges",42,{"lemon":22},6,"f.....f .f...ff ..f.f.. ....... ..f.f.. .f..... f.....f",[]],
      ["Candy Assortment",27,{"berry":18,"mint":18,"violet":14},6,"",[]],
      ["Closing Order",31,{"orange":24,"mint":17},5,"..f.... .fffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[25,"orange","row"],[32,"mint","rainbow"]]]
    ]],
    ["Quince Lantern Hall 84","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",25,{"mint":22,"orange":16},6,"",[[17,"mint","column"],[18,"orange","rainbow"]]],
      ["Iced Edges",38,{"berry":21},6,"f.....f ff...f. ..f.f.. ....... ..f.... .f...f. f.....f",[]],
      ["Candy Assortment",30,{"orange":18,"violet":14,"berry":14},6,"",[]],
      ["Frosted Path",19,{"orange":24},5,"....... ...fff. ....... .ff..ff ....... ff..... .......",[]],
      ["Counter Order",24,{"lemon":24,"berry":20},5,"",[]],
      ["Mixed Trays",31,{"berry":13,"mint":16,"violet":13},5,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[25,"berry","row"],[24,"mint","burst"]]],
      ["Sugar Glass",27,{"mint":23,"violet":16},6,"..f.... ..fgf.. .gf..g. .f...f. .gf.fg. ..fgf.. .......",[[32,"mint","row"],[16,"violet","column"]]],
      ["Closing Order",34,{"mint":27,"blue":22},6,"...f... ..g.g.. .ff.ff. fg.f.gf .ff.gf. ..g.f.. ...ff..",[[31,"mint","row"],[24,"blue","column"]]]
    ]],
    ["Raspberry Ferry Court 85","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",20,{"orange":20,"mint":18},5,"",[]],
      ["Frosted Path",25,{"mint":21},5,"....... .f...f. ..f.f.. ...f... ..f.ff. .f...f. .......",[]],
      ["Candy Assortment",28,{"violet":19,"blue":17,"berry":11},6,"",[]],
      ["Sugar Glass",53,{"violet":19,"mint":17},6,"....... ..gfg.. .fffff. .g...g. .f..ff. ..gfg.. .......",[[16,"violet","column"],[32,"mint","row"]]],
      ["Special Delivery",29,{"mint":20,"violet":18},6,"",[[25,"mint","burst"],[24,"violet","burst"]]],
      ["Iced Edges",23,{"lemon":24},5,"..f.f.. ..f.... ..f.f.. ..f.f.. ..f.f.. ..f.f.. .ff.f..",[]],
      ["Mixed Trays",36,{"blue":15,"violet":17,"lemon":11},6,"....... .ff.... .g.f.f. .f.gff. ...f.g. ....ff. .......",[[32,"blue","column"],[16,"violet","row"]]],
      ["Closing Order",31,{"mint":23,"blue":19},6,"...f... ..fgf.. .g..fg. f..f..f .gf.gf. .ffgf.. ...f...",[[31,"mint","column"],[24,"blue","burst"]]]
    ]],
    ["Rose Lantern Hall 86","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",20,{"mint":21},4,"....... .....ff ....... ff.fff. ..f.... .fff... .......",[]],
      ["Candy Assortment",27,{"violet":17,"mint":14,"lemon":13},5,"",[]],
      ["Counter Order",18,{"berry":20,"mint":19},4,"",[]],
      ["Iced Edges",31,{"berry":23},6,"....... ....... fffffff ....... fffffff ....... .......",[]],
      ["Special Delivery",26,{"violet":21,"berry":17},6,"",[[24,"violet","rainbow"]]],
      ["Sugar Glass",38,{"berry":18,"blue":15},6,"....... ..f.... .g.f... .ffgff. ...f.g. ....ff. .......",[]],
      ["Mixed Trays",37,{"blue":17,"berry":17,"lemon":12},6,"...f... fffgfff .f.f.f. ...g... .f.f.f. fffgfff .......",[[23,"blue","burst"],[25,"berry","burst"]]],
      ["Closing Order",32,{"orange":24,"violet":19},6,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[17,"orange","row"],[24,"violet","column"]]]
    ]],
    ["Saffron Glasshouse 87","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",20,{"violet":20,"mint":18},5,"",[]],
      ["Sugar Glass",30,{"orange":21,"blue":14},6,"....... ...ff.. ..fff.. fffgf.f ..fff.. ...f... .......",[]],
      ["Special Delivery",23,{"blue":24,"berry":18},6,"",[[25,"blue","row"],[32,"berry","rainbow"]]],
      ["Frosted Path",19,{"violet":20},5,"....... .f..... ..f.f.. ...f... ..f.f.. .f...ff .......",[]],
      ["Mixed Trays",35,{"berry":18,"blue":17,"mint":13},6,"...f... ..fgf.. .fg.fg. ff.f..f .gf.fg. ..fgf.. .......",[[23,"berry","burst"],[24,"blue","burst"]]],
      ["Iced Edges",25,{"lemon":24},5,"..fff.. ..f.f.. ....... ..fff.. ..f.... ..f.f.. ...ff..",[[25,"lemon","burst"],[24,"orange","burst"]]],
      ["Candy Assortment",26,{"violet":17,"orange":15,"lemon":13},5,"",[]],
      ["Closing Order",40,{"orange":24,"violet":22},6,"....... ....fff ...f.g. .ffgff. .g.f... .ff.... .......",[[24,"orange","rainbow"]]]
    ]],
    ["Sherbet Lantern Hall 88","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",39,{"orange":25,"berry":19},6,"",[[45,"orange","column"],[9,"berry","row"]]],
      ["Iced Edges",34,{"lemon":22},6,"f.....f ....... ...f... ..fff.. ...f... ....... ......f",[]],
      ["Candy Assortment",29,{"orange":18,"mint":14,"lemon":15},5,"",[]],
      ["Frosted Path",18,{"mint":23},4,"....... .f...f. ..f.f.. ..ff... ..f.f.. .f...f. .......",[]],
      ["Counter Order",21,{"mint":21,"violet":18},5,"",[]],
      ["Mixed Trays",35,{"blue":17,"violet":16,"orange":14},6,"...f... ...f... ..fff.. fffgff. ..fff.. ...f... ...f...",[[27,"blue","row"],[15,"violet","column"]]],
      ["Sugar Glass",50,{"lemon":20,"blue":15},6,".f..... .ff.ff. .f.f.f. .gfgfg. .f...f. .ff.ff. .f...f.",[[31,"lemon","burst"],[17,"blue","burst"]]],
      ["Closing Order",37,{"mint":23,"lemon":20},6,"..f.... f.f...f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[31,"mint","burst"],[17,"lemon","burst"]]]
    ]],
    ["Sparkling Glasshouse 89","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",22,{"mint":22,"violet":20},5,"",[]],
      ["Frosted Path",24,{"lemon":24},5,"....... ....... ff.f.ff f..f..f ff.f.ff ....... .......",[]],
      ["Candy Assortment",31,{"mint":14,"berry":13,"orange":15},6,"",[]],
      ["Sugar Glass",26,{"berry":22,"violet":15},6,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[[25,"berry","burst"],[24,"violet","burst"]]],
      ["Special Delivery",27,{"blue":25,"lemon":17},6,"",[[31,"blue","column"],[24,"lemon","burst"]]],
      ["Iced Edges",34,{"blue":23},6,"....... f.f.f.f .f.f.f. ..fff.. .f...f. f.f.f.f .......",[]],
      ["Mixed Trays",33,{"berry":15,"violet":17,"lemon":15},5,"...f... ...f... ..fff.. .ffg.f. ..fff.. ...f... ...f...",[[27,"berry","row"],[15,"violet","column"]]],
      ["Closing Order",29,{"lemon":26,"mint":22},5,"....... .fgfgf. .f...f. .f.g.f. .f...f. .fgfgf. ....f..",[[24,"lemon","rainbow"]]]
    ]],
    ["Strawberry Ferry Court 90","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",26,{"mint":23,"blue":17},6,"",[[25,"mint","row"],[24,"blue","burst"]]],
      ["Counter Order",27,{"mint":24,"berry":20},5,"",[]],
      ["Sugar Glass",25,{"mint":18,"berry":17},5,"....... ....ff. ...f.g. ..fgff. .gff... .ff.... .......",[[24,"mint","burst"]]],
      ["Candy Assortment",32,{"blue":18,"orange":18,"lemon":16},6,"",[]],
      ["Iced Edges",40,{"violet":23},6,".f...f. f.f.f.f ....f.. ....... ..f.f.. f.f.f.f .f...f.",[]],
      ["Mixed Trays",31,{"orange":13,"mint":13,"lemon":12},5,"....... .fffff. .g...g. .f.g.f. .g..fg. .fffff. .......",[[25,"orange","burst"],[23,"mint","burst"]]],
      ["Frosted Path",21,{"berry":23},5,"....... .....f. ff.ffff ....... fffffff ....... .......",[]],
      ["Closing Order",27,{"orange":22,"lemon":17},5,"....... ...f... ..fff.. fffgfff .ffff.. ...f... .......",[[17,"orange","row"],[24,"lemon","column"]]]
    ]],
    ["Sugar Glasshouse 91","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",21,{"lemon":22,"orange":19},5,"",[]],
      ["Sugar Glass",26,{"orange":18,"lemon":13},5,"....... ....ff. ..ff.g. .ffgff. .g.f... .ff.... .......",[]],
      ["Special Delivery",20,{"violet":22,"berry":18},5,"",[[24,"violet","rainbow"]]],
      ["Frosted Path",20,{"violet":22},4,"....... ....... .ffffff ....... fffffff ....... .......",[]],
      ["Mixed Trays",42,{"blue":13,"orange":13,"mint":10},6,".f...f. .f..ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[23,"blue","column"],[24,"orange","row"]]],
      ["Iced Edges",50,{"lemon":22},6,"f.....f ....... ...f... ...ff.. ...ff.. ....... f.....f",[]],
      ["Candy Assortment",25,{"lemon":16,"violet":15,"berry":12},5,"",[]],
      ["Closing Order",29,{"mint":25,"violet":20},5,"....... ..gfg.. ..f.ff. .g...g. .ff.ff. ..gfg.. .......",[[24,"mint","burst"]]]
    ]],
    ["Tangerine Ferry Court 92","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",27,{"berry":22,"lemon":20},6,"",[[25,"berry","burst"],[24,"lemon","burst"]]],
      ["Iced Edges",28,{"violet":21},6,"..fff.. ..f.f.. ....... ..f.f.. ....... ..f.f.. ..fff..",[[17,"violet","burst"],[31,"blue","burst"]]],
      ["Candy Assortment",27,{"violet":14,"mint":14,"lemon":12},6,"",[]],
      ["Frosted Path",22,{"orange":22},5,"....... .f...f. ..f.f.. ...ff.. ....f.. .f...f. .......",[]],
      ["Counter Order",20,{"violet":23,"mint":17},4,"",[]],
      ["Mixed Trays",33,{"violet":14,"mint":14,"berry":11},6,"f....ff ....... ...g... ..ggg.. ...g... ....... f......",[[23,"violet","burst"],[24,"mint","burst"]]],
      ["Sugar Glass",41,{"violet":23,"berry":13},5,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[]],
      ["Closing Order",31,{"berry":27,"blue":17},6,"....... fffgfff .f.f.f. ..fg... .f.f.f. fffg.ff .......",[[3,"berry","column"],[39,"blue","row"]]]
    ]],
    ["Toffee Lantern Hall 93","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",24,{"berry":22,"lemon":19},5,"",[]],
      ["Frosted Path",20,{"berry":23},4,"....... ..fff.. ff...f. .....f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",31,{"blue":14,"mint":17,"berry":13},6,"",[]],
      ["Sugar Glass",34,{"orange":20,"violet":15},6,".f...f. ..g.g.. .f.f... ..fgf.. .f.f.f. ..g.g.. .f...f.",[]],
      ["Special Delivery",23,{"blue":22,"mint":20},6,"",[[17,"blue","column"],[16,"mint","rainbow"]]],
      ["Iced Edges",23,{"lemon":26},5,"..f.f.. ..f.... ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Mixed Trays",34,{"berry":16,"orange":17,"violet":12},5,".f...f. .ff.ff. .ff..f. .gfgfg. .f..... .ff.ff. .f...f.",[[23,"berry","column"],[24,"orange","row"]]],
      ["Closing Order",42,{"lemon":27,"orange":18},6,".f...f. fff.ff. .f...f. .gfgfg. .f...f. ..f.ff. .f...f.",[[24,"lemon","rainbow"]]]
    ]],
    ["Vanilla Ferry Court 94","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",22,{"orange":21,"berry":21},6,"",[[25,"orange","row"],[18,"berry","rainbow"]]],
      ["Counter Order",22,{"berry":20,"violet":21},5,"",[]],
      ["Sugar Glass",27,{"orange":22,"violet":17},5,"....... fffgfff .f.f.f. ...g... .f.f.f. fffgfff ....f..",[]],
      ["Candy Assortment",31,{"violet":18,"lemon":16,"blue":15},6,"",[]],
      ["Iced Edges",31,{"lemon":24},6,"f.....f ....... ...f... ..f.f.. ...f... ....... f.....f",[]],
      ["Mixed Trays",55,{"orange":18,"lemon":12,"berry":12},6,".f...f. ..g.gf. .f.f.f. ..fgf.. .f...f. ..g.g.. .f...f.",[[17,"orange","row"],[24,"lemon","column"]]],
      ["Frosted Path",20,{"lemon":24},5,"....... .fff... ....... ff.fff. ...f... .....ff .......",[]],
      ["Closing Order",29,{"lemon":22,"orange":18},5,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[24,"lemon","rainbow"]]]
    ]],
    ["Violet Lantern Hall 95","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",22,{"orange":20},5,"...f... ...f.f. .....f. ...f.f. ...f... .f.f... .f.....",[]],
      ["Candy Assortment",30,{"blue":18,"mint":18,"lemon":11},6,"",[]],
      ["Counter Order",25,{"mint":22,"orange":22},5,"",[]],
      ["Iced Edges",24,{"blue":25},6,"f.....f ....... ...f... ...ff.. ...f... ....... f....ff",[[25,"blue","row"],[18,"berry","rainbow"]]],
      ["Special Delivery",39,{"blue":21,"orange":17},6,"",[[23,"blue","column"],[24,"orange","row"]]],
      ["Sugar Glass",26,{"lemon":22,"violet":16},5,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..f.f..",[]],
      ["Mixed Trays",34,{"orange":18,"blue":16,"mint":12},6,"....... .fgfgf. .f...f. .f.g.f. .f...f. .fgfgf. .......",[[21,"orange","row"],[33,"blue","column"]]],
      ["Closing Order",30,{"mint":25,"lemon":19},5,".f...f. ..g.g.. .fff.f. ..fgf.. ...f.f. ..g.g.. .f...f.",[[31,"mint","row"],[24,"lemon","column"]]]
    ]],
    ["Wafer Glasshouse 96","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",25,{"mint":20,"lemon":18},6,"",[[24,"mint","rainbow"]]],
      ["Iced Edges",22,{"violet":22},5,"....... f.f.f.f .f.f.f. ..fff.. .f.f.f. f.f...f .......",[[25,"violet","burst"],[24,"mint","burst"]]],
      ["Candy Assortment",25,{"mint":18,"orange":15,"violet":13},5,"",[]],
      ["Frosted Path",22,{"lemon":23},5,"..f.f.. ..f.f.. ....f.. ..f.f.. ..f.f.. ..f.f.. ..fff..",[]],
      ["Counter Order",25,{"mint":23,"violet":19},5,"",[]],
      ["Mixed Trays",35,{"lemon":16,"mint":15,"berry":15},6,"..f.f.. .f.g.f. .f..ff. f.g.g.f .f...f. .f.g.f. ..fff..",[[23,"lemon","column"],[24,"mint","row"]]],
      ["Sugar Glass",55,{"orange":20,"lemon":17},6,"f.....f ...f... ...g... ..ggg.. ...g... ....... f.....f",[[23,"orange","burst"],[24,"lemon","burst"]]],
      ["Closing Order",29,{"berry":22,"violet":19},6,"....... ..gfg.. ..f.ff. .g...g. .ff.ff. ..gfg.. .......",[[23,"berry","row"],[30,"violet","rainbow"]]]
    ]],
    ["Walnut Lantern Hall 97","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",22,{"mint":21,"orange":17},5,"",[]],
      ["Frosted Path",18,{"mint":19},5,"....... .f...f. ..f.f.. ....... ..f.f.. .f..ff. .......",[]],
      ["Candy Assortment",29,{"blue":17,"orange":16,"mint":16},6,"",[]],
      ["Sugar Glass",36,{"mint":18,"orange":17},6,".f...f. .f..ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[]],
      ["Special Delivery",33,{"violet":24,"blue":21},6,"",[[25,"violet","column"],[24,"blue","row"]]],
      ["Iced Edges",44,{"orange":25},6,".f...f. f.....f .ff.ff. ....... .ff.ff. f.....f .f..ff.",[]],
      ["Mixed Trays",37,{"berry":13,"violet":17,"blue":14},6,"....... .fgfgf. .f...f. .f.g.f. .....f. .fgfgf. .....f.",[[17,"berry","column"],[18,"violet","rainbow"]]],
      ["Closing Order",29,{"lemon":25,"orange":21},5,"....... f.fff.f .g.f.g. ..fg... .g.f.g. f.f.f.f .......",[[17,"lemon","burst"],[31,"orange","burst"]]]
    ]],
    ["Willow Glasshouse 98","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",25,{"mint":21,"berry":21},6,"",[[17,"mint","column"],[16,"berry","rainbow"]]],
      ["Counter Order",23,{"lemon":24,"berry":22},5,"",[]],
      ["Sugar Glass",28,{"lemon":21,"violet":18},5,"....... .f..... .g.f... .ffgff. ...f.g. ....ff. .......",[]],
      ["Candy Assortment",31,{"orange":19,"blue":16,"mint":15},6,"",[]],
      ["Iced Edges",39,{"lemon":22},6,"f.....f ....... ...f... ..ffff. ...f... ....... f.....f",[]],
      ["Mixed Trays",37,{"orange":17,"blue":17,"mint":15},6,"....... fffgfff .f.f.f. ...g... .f.f.ff fffgfff .......",[[45,"orange","column"],[9,"blue","row"]]],
      ["Frosted Path",20,{"berry":21},5,"..f.f.. ..f.f.. ....f.. ..f.f.. ..fff.. ..f.f.. ..f.f..",[]],
      ["Closing Order",33,{"mint":27,"berry":19},6,"....f.. fffgfff .f.f.f. ...g... .f.f.f. fffgfff .......",[[24,"mint","rainbow"]]]
    ]],
    ["Winter Ferry Court 99","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",24,{"orange":23},5,"...f... ...f... .....f. ...f.f. ...f... .f.f... ff.....",[]],
      ["Candy Assortment",29,{"mint":18,"violet":17,"orange":13},6,"",[]],
      ["Counter Order",23,{"berry":19,"orange":18},5,"",[]],
      ["Iced Edges",28,{"violet":23},6,"..ffff. ..f.f.. ....... ...ff.. ....... ..f.f.. ..fff..",[]],
      ["Special Delivery",24,{"berry":25,"lemon":17},5,"",[[3,"berry","column"],[39,"lemon","row"]]],
      ["Sugar Glass",24,{"lemon":23,"mint":15},5,"...f... ..g.f.. .fffgf. fg.f.gf .ff..f. ..g.g.. ...f...",[[25,"lemon","row"],[32,"mint","rainbow"]]],
      ["Mixed Trays",45,{"mint":13,"berry":17,"blue":12},6,"...f... fff.ff. f..g..f .g...gf f..g..f .ff.ff. ...f...",[[31,"mint","row"],[24,"berry","column"]]],
      ["Closing Order",32,{"berry":26,"orange":17},6,"....... f...f.f .g.f.g. .ffgf.. .g.f.g. f.f.f.f .......",[[24,"berry","rainbow"]]]
    ]],
    ["Zest Glasshouse 100","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",22,{"berry":23,"lemon":20},5,"",[]],
      ["Sugar Glass",28,{"orange":18,"berry":13},6,"....... .ff.... .g.f... .ffgff. ...f.g. ....f.f .......",[[31,"orange","row"],[24,"berry","column"]]],
      ["Special Delivery",19,{"violet":25,"berry":16},5,"",[[17,"violet","column"],[16,"berry","rainbow"]]],
      ["Frosted Path",21,{"lemon":20},5,"..f.... ..fff.. .f...f. .f..... .f...f. ..fff.. .......",[]],
      ["Mixed Trays",31,{"lemon":16,"mint":15,"berry":12},5,"...f... .ff.ff. ff.g..f fg...gf f..g..f .ff.ff. ...f...",[[25,"lemon","row"],[32,"mint","rainbow"]]],
      ["Iced Edges",25,{"mint":23},5,"f.....f .f...f. ..f.f.. ....... ..f.f.. .f...f. f....ff",[]],
      ["Candy Assortment",29,{"orange":15,"lemon":14,"berry":11},6,"",[]],
      ["Closing Order",29,{"mint":24,"lemon":17},5,"....... .fffff. .g...g. .f.g.f. .gf..g. .fffff. .......",[[17,"mint","row"],[24,"lemon","column"]]]
    ]],
    ["Amber Landing 101","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",22,{"orange":21,"mint":21},5,"",[]],
      ["Frosted Path",28,{"berry":20},5,"...ff.. ..f.f.. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Candy Assortment",28,{"blue":17,"mint":14,"lemon":16},6,"",[]],
      ["Sugar Glass",33,{"berry":19,"blue":18},6,"....... .fgfgf. .f...f. .f.g... .f...f. .fgfgff .......",[]],
      ["Special Delivery",20,{"mint":20,"orange":18},5,"",[[24,"mint","rainbow"]]],
      ["Iced Edges",36,{"blue":26},6,"...f... .f..ff. f..f..f ff...ff f..f..f .ff.ff. ...f...",[]],
      ["Mixed Trays",33,{"berry":13,"blue":17,"orange":14},6,".f..... ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[24,"berry","burst"]]],
      ["Closing Order",54,{"lemon":25,"violet":19},6,"....... .fgfgf. .f...f. .f.g.f. .f..f.. .fgfgf. .......",[[25,"lemon","column"],[24,"violet","row"]]]
    ]],
    ["Apricot Promenade 102","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",27,{"berry":21,"mint":16},6,"",[[31,"berry","row"],[24,"mint","column"]]],
      ["Counter Order",21,{"violet":19,"mint":17},5,"",[]],
      ["Sugar Glass",24,{"violet":22,"orange":16},5,"...f... .ff..f. f..g..f fg...gf f.fg..f .ff.ff. ...f...",[]],
      ["Candy Assortment",28,{"violet":17,"lemon":15,"berry":11},5,"",[]],
      ["Iced Edges",29,{"mint":23},6,"...f... .ff.ff. f..f..f ff...ff f.....f .ff.fff ...f...",[[17,"mint","burst"],[24,"lemon","burst"]]],
      ["Mixed Trays",33,{"berry":13,"violet":14,"mint":15},5,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.ff ..g.g.. .....f.",[[24,"berry","burst"]]],
      ["Frosted Path",21,{"orange":24},5,"....... ff..... .....f. .fff.ff ....... ...fff. .......",[]],
      ["Closing Order",35,{"mint":24,"blue":18},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f...ff ..g.g.. .f...f.",[[24,"mint","burst"]]]
    ]],
    ["Berry Landing 103","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",19,{"violet":19},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Candy Assortment",30,{"mint":17,"blue":14,"violet":13},6,"",[]],
      ["Counter Order",16,{"violet":23,"berry":19},4,"",[]],
      ["Iced Edges",29,{"orange":21},6,"f.....f ...f... ...f... ..ff... ...f... ....... f.....f",[]],
      ["Special Delivery",28,{"violet":23,"lemon":18},6,"",[[31,"violet","burst"],[17,"lemon","burst"]]],
      ["Sugar Glass",39,{"violet":21,"berry":13},6,"...f... ..g.g.. ..f.ff. fg.f.gf .ff.gf. ..g.f.. ...f...",[]],
      ["Mixed Trays",31,{"mint":13,"berry":15,"orange":13},5,"....... ..fgf.. .gf.fg. .f...f. .g..fg. ..fgf.. ..f....",[[24,"mint","burst"]]],
      ["Closing Order",33,{"blue":27,"berry":20},6,".f....f ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[25,"blue","row"],[18,"berry","rainbow"]]]
    ]],
    ["Buttercup Promenade 104","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",22,{"lemon":23,"violet":22},5,"",[]],
      ["Sugar Glass",27,{"lemon":22,"mint":17},5,"f...... ....... ...gf.. ..ggg.. ...g... ....... f.....f",[[25,"lemon","burst"],[24,"mint","burst"]]],
      ["Special Delivery",23,{"berry":20,"orange":16},6,"",[[30,"berry","column"],[18,"orange","row"]]],
      ["Frosted Path",25,{"orange":21},5,"....... .f...f. ..f.f.. ...ff.. ..f.f.. .f...f. .......",[]],
      ["Mixed Trays",37,{"violet":13,"blue":17,"berry":15},6,"..fff.. .f.g... .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[[17,"violet","column"],[18,"blue","rainbow"]]],
      ["Iced Edges",32,{"orange":22},6,"f.....f ....... ...f... ..fff.. ...f... ....... ......f",[]],
      ["Candy Assortment",30,{"blue":17,"mint":16,"violet":14},6,"",[]],
      ["Closing Order",30,{"lemon":24,"violet":18},6,"....... ..gfgf. .f...f. .f.g.f. .f.f.f. .fgfgf. .......",[[24,"lemon","burst"]]]
    ]],
    ["Cane Meadow 105","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",22,{"lemon":24,"berry":17},5,"",[[16,"lemon","row"],[32,"berry","column"]]],
      ["Iced Edges",43,{"blue":26},6,"....... f.f.f.f .f.f.f. ..fff.. ff.f.f. f.f.f.f .......",[]],
      ["Candy Assortment",26,{"mint":18,"violet":17,"orange":13},5,"",[]],
      ["Frosted Path",21,{"orange":22},5,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.ff. ..f....",[]],
      ["Counter Order",21,{"violet":20,"orange":18},5,"",[]],
      ["Mixed Trays",50,{"blue":17,"mint":14,"violet":15},6,"f.....f ....... ...g... ..ggg.. ...g... f...... f.....f",[[31,"blue","row"],[24,"mint","column"]]],
      ["Sugar Glass",37,{"mint":19,"berry":16},6,"....... f.f...f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[]],
      ["Closing Order",27,{"mint":27,"lemon":20},5,"...f... ..fgf.. .fg.fg. ff.f..f .gf.fg. ..fgf.. ...f...",[[16,"mint","row"],[32,"lemon","column"]]]
    ]],
    ["Cherry Promenade 106","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",24,{"berry":20,"orange":16},6,"",[[17,"berry","burst"],[31,"orange","burst"]]],
      ["Counter Order",19,{"lemon":21,"mint":21},4,"",[]],
      ["Sugar Glass",30,{"berry":20,"mint":14},6,"..ff... ...f... ..fff.. .ffgff. ..fff.. ...f... ...f...",[]],
      ["Candy Assortment",29,{"orange":16,"mint":13,"blue":15},6,"",[]],
      ["Iced Edges",24,{"violet":25},5,"....... f.f.f.f .f.f.f. ..fff.. .f.f.f. f.f.f.. .......",[]],
      ["Mixed Trays",37,{"orange":14,"berry":15,"lemon":10},6,"....... .f..... .g.f... .ffgff. ...f.g. ....ff. .....f.",[[24,"orange","burst"]]],
      ["Frosted Path",25,{"orange":20},5,"..fff.. ..f.f.. ....... ..fff.. ..f.... ..f.f.. ..fff..",[]],
      ["Closing Order",46,{"violet":27,"lemon":17},6,".f...f. ..gfg.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[3,"violet","column"],[37,"lemon","row"]]]
    ]],
    ["Cinnamon Meadow 107","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",21,{"berry":22},5,"....... ..fff.. .f...f. .....f. .f...f. ..fff.. ..f....",[]],
      ["Candy Assortment",27,{"lemon":16,"orange":18,"mint":15},6,"",[]],
      ["Counter Order",20,{"violet":24,"berry":18},4,"",[]],
      ["Iced Edges",26,{"orange":23},6,"....... ....... f.fffff ....... fffffff ......f .......",[[24,"orange","rainbow"]]],
      ["Special Delivery",30,{"berry":23,"mint":21},6,"",[[18,"berry","column"],[30,"mint","row"]]],
      ["Sugar Glass",26,{"orange":18,"violet":17},5,"..ff... ..fgf.. .fg.fg. f..f..f .gf.fg. ..fgf.. ...f...",[]],
      ["Mixed Trays",46,{"orange":14,"violet":17,"lemon":13},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f.....f",[[31,"orange","row"],[24,"violet","column"]]],
      ["Closing Order",28,{"berry":24,"mint":18},5,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. ....f..",[[45,"berry","column"],[9,"mint","row"]]]
    ]],
    ["Citrus Landing 108","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",25,{"mint":20,"violet":18},5,"",[]],
      ["Sugar Glass",27,{"lemon":23,"mint":18},6,"....... ..fgf.. .gf.fg. ff...f. .gf.fg. ..fgf.. .......",[[17,"lemon","column"],[24,"mint","burst"]]],
      ["Special Delivery",27,{"violet":23,"mint":21},6,"",[[25,"violet","row"],[32,"mint","rainbow"]]],
      ["Frosted Path",21,{"orange":21},5,"....ff. ...f.f. ...f... ...f... .f..... .f.f... ...f...",[]],
      ["Mixed Trays",34,{"mint":16,"blue":15,"lemon":11},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f....f.",[[30,"mint","column"],[18,"blue","row"]]],
      ["Iced Edges",38,{"orange":23},6,"ff...f. f.....f .ff..f. ....... .ff.ff. f.....f .f...f.",[]],
      ["Candy Assortment",27,{"orange":14,"lemon":16,"mint":15},6,"",[]],
      ["Closing Order",35,{"blue":23,"lemon":18},6,"....... .ffff.. .g...g. .f.g.f. .g...g. .fffff. .......",[[3,"blue","column"],[39,"lemon","row"]]]
    ]],
    ["Clover Meadow 109","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",29,{"orange":25,"lemon":16},6,"",[[31,"orange","burst"],[24,"lemon","burst"]]],
      ["Iced Edges",28,{"violet":24},5,".f...f. f.f.f.f ..f.f.. ....... ..f.... f.f.f.f .f..ff.",[[24,"violet","burst"]]],
      ["Candy Assortment",29,{"lemon":18,"violet":16,"orange":13},5,"",[]],
      ["Frosted Path",23,{"berry":23},5,"....... ..fff.. .f...f. .f...f. .ff..f. ..fff.. .......",[]],
      ["Counter Order",20,{"violet":23,"orange":18},5,"",[]],
      ["Mixed Trays",31,{"lemon":17,"mint":17,"berry":11},5,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[23,"lemon","row"],[24,"mint","burst"]]],
      ["Sugar Glass",35,{"lemon":23,"orange":15},6,"f.....f ....... ..fg... ..ggg.. ...g... ....... f......",[]],
      ["Closing Order",33,{"violet":25,"lemon":22},6,"...f... ...f... ..ff... .ffgff. ..fff.. ..ff... ...f...",[[24,"violet","burst"]]]
    ]],
    ["Cocoa Landing 110","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",16,{"berry":21,"mint":19},4,"",[]],
      ["Frosted Path",23,{"mint":21},5,"..fff.. ..f.f.. ....... ..fff.. ....... ..fff.. ..ff...",[]],
      ["Candy Assortment",26,{"violet":14,"mint":14,"berry":13},5,"",[]],
      ["Sugar Glass",36,{"orange":18,"berry":17},6,"...f... ..fgf.. .gf.fg. f..f..f .gf.g.. ..fgf.. ..ff...",[]],
      ["Special Delivery",21,{"orange":21,"berry":18},5,"",[[31,"orange","burst"],[17,"berry","burst"]]],
      ["Iced Edges",33,{"orange":22},6,"ff...f. f.....f .ff.ff. ....... .ff.f.. f.....f .f...f.",[]],
      ["Mixed Trays",38,{"berry":13,"mint":12,"lemon":11},6,"....... fffg.ff .f.f.f. ...g... .f.f.f. fffgfff ....f..",[[24,"berry","burst"]]],
      ["Closing Order",29,{"blue":24,"lemon":19},6,"....... .fgfgf. .f...f. .f.g.ff .f...f. .fgfgf. .......",[[25,"blue","burst"],[24,"lemon","burst"]]]
    ]],
    ["Cream Promenade 111","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",24,{"orange":22},5,"....... ....... fffffff ...f... fffffff ....... .......",[]],
      ["Candy Assortment",26,{"mint":14,"orange":13,"violet":15},5,"",[]],
      ["Counter Order",28,{"lemon":21,"violet":22},5,"",[]],
      ["Iced Edges",22,{"mint":24},5,"..fff.. .f.f.f. .f...f. f.f.f.f .ff..f. .f.f.f. ..fff..",[[31,"mint","column"],[24,"orange","burst"]]],
      ["Special Delivery",28,{"blue":20,"berry":18},6,"",[[31,"blue","row"],[24,"berry","column"]]],
      ["Sugar Glass",31,{"mint":21,"violet":17},6,"....... ..gfg.. .f..ff. .g...g. .ff.ff. ..gfg.. ..f....",[[3,"mint","column"],[37,"violet","row"]]],
      ["Mixed Trays",35,{"mint":13,"lemon":12,"violet":10},5,"......f ....... ...g... ..ggg.. ...g... ......f f.....f",[[24,"mint","rainbow"]]],
      ["Closing Order",29,{"orange":22,"mint":21},5,"..ff... ...f... ..fff.. .ffgff. ..fff.. ...f... ...f...",[[30,"orange","row"],[18,"mint","column"]]]
    ]],
    ["Fig Landing 112","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",19,{"mint":20,"violet":20},5,"",[]],
      ["Sugar Glass",36,{"violet":19,"mint":14},6,"..ff... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[]],
      ["Special Delivery",31,{"mint":24,"blue":18},6,"",[[25,"mint","row"],[24,"blue","burst"]]],
      ["Frosted Path",23,{"orange":23},5,"....... .f...f. ..f.... ...f... ..f.f.. .ff..f. .......",[]],
      ["Mixed Trays",45,{"lemon":17,"orange":16,"blue":15},6,"...ff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[[18,"lemon","row"],[30,"orange","column"]]],
      ["Iced Edges",28,{"blue":21},6,".f...f. f.....f .ff.ff. ....f.. .ff.ff. f.....f .f...f.",[]],
      ["Candy Assortment",31,{"lemon":19,"blue":13,"orange":14},6,"",[]],
      ["Closing Order",38,{"blue":22,"orange":20},6,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[17,"blue","burst"],[31,"orange","burst"]]]
    ]],
    ["Ginger Promenade 113","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",20,{"lemon":24,"violet":16},5,"",[[23,"lemon","burst"],[24,"violet","burst"]]],
      ["Iced Edges",43,{"violet":23},6,"f.....f ....... ...f... ..fff.. ...f... ....... ......f",[]],
      ["Candy Assortment",29,{"violet":14,"mint":18,"orange":12},5,"",[]],
      ["Frosted Path",26,{"berry":21},5,"....... ....... fffffff ....... fffffff ....... .......",[]],
      ["Counter Order",20,{"orange":20,"violet":19},5,"",[]],
      ["Mixed Trays",36,{"blue":17,"lemon":13,"orange":12},6,"f.....f ....... ...gf.. ..ggg.. ...g... ....... f.....f",[[17,"blue","burst"],[24,"lemon","burst"]]],
      ["Sugar Glass",35,{"lemon":22,"violet":16},6,"....... .fg.gf. .f...f. .f.g.f. .f...f. .fgfgf. .......",[]],
      ["Closing Order",28,{"mint":22,"orange":19},5,"f.....f ....... ...g... ..ggg.. ...g... ...f... f.....f",[[23,"mint","row"],[16,"orange","rainbow"]]]
    ]],
    ["Golden Meadow 114","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",26,{"berry":23,"violet":20},5,"",[]],
      ["Frosted Path",33,{"mint":23},5,"....... ..fff.. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",28,{"berry":15,"mint":17,"orange":12},6,"",[]],
      ["Sugar Glass",35,{"berry":23,"lemon":14},6,"...f... ..fg... .gf.fg. f..f..f .fg.fg. ..fgf.. ..ff...",[]],
      ["Special Delivery",27,{"violet":25,"orange":18},5,"",[[24,"violet","burst"]]],
      ["Iced Edges",36,{"orange":26},6,"....... .....f. fffffff ....... ff.ffff ....... .......",[]],
      ["Mixed Trays",55,{"blue":15,"orange":16,"mint":10},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f..ff. .f.g... ..fff..",[[27,"blue","row"],[15,"orange","column"]]],
      ["Closing Order",28,{"lemon":25,"mint":22},5,"....... fff.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[18,"lemon","row"],[30,"mint","column"]]]
    ]],
    ["Grape Promenade 115","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",24,{"orange":25,"blue":20},6,"",[[31,"orange","column"],[30,"blue","rainbow"]]],
      ["Counter Order",26,{"berry":22,"orange":20},5,"",[]],
      ["Sugar Glass",30,{"blue":18,"berry":18},6,"..ff... ..g.f.. .ff.gf. fg.f.gf .f..ff. ..g.g.. ...f...",[]],
      ["Candy Assortment",27,{"mint":17,"blue":18,"lemon":11},6,"",[]],
      ["Iced Edges",43,{"lemon":22},6,"f.....f .f...f. ..f.f.. ....... ....f.. .f..ff. f.....f",[]],
      ["Mixed Trays",32,{"orange":16,"mint":16,"berry":13},5,"...f... ..f.g.. .fg.ff. .gff.gf .ff.ff. ..g.g.. ...f...",[[23,"orange","burst"],[25,"mint","burst"]]],
      ["Frosted Path",23,{"orange":21},5,"....... ..fff.. .f...f. .....f. .f...f. ..fff.. ....f..",[]],
      ["Closing Order",31,{"violet":23,"orange":20},5,"....f.. .fgfgf. .f...f. .f.g.f. .f...f. .fgfgf. .......",[[21,"violet","row"],[19,"orange","column"]]]
    ]],
    ["Guava Meadow 116","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",25,{"lemon":23,"violet":18},5,"",[]],
      ["Sugar Glass",45,{"mint":21,"blue":16},6,"....... fffgfff ...f.f. ...g... .f.f.f. fffgfff ...f...",[]],
      ["Special Delivery",37,{"violet":25,"blue":20},6,"",[[17,"violet","row"],[24,"blue","column"]]],
      ["Frosted Path",17,{"lemon":22},4,"....... ....... ff.f.ff ...f..f ff.f.ff f...... .......",[]],
      ["Mixed Trays",31,{"berry":15,"mint":15,"orange":14},5,"....... ..fgf.. .gf.fg. .....f. .gf.fg. .ffgf.. .......",[[23,"berry","burst"],[24,"mint","burst"]]],
      ["Iced Edges",26,{"mint":22},6,"f...... ....... ...f... ..ffff. ...f... ....... f.....f",[[23,"mint","column"],[24,"orange","row"]]],
      ["Candy Assortment",29,{"orange":14,"violet":17,"lemon":16},6,"",[]],
      ["Closing Order",31,{"lemon":23,"blue":17},6,"...f... .fg.g.. .ff.ff. fg.f.gf .ff.gf. ..g.f.. ...f...",[[25,"lemon","row"],[24,"blue","burst"]]]
    ]],
    ["Honey Landing 117","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",21,{"mint":25,"berry":18},5,"",[[23,"mint","column"],[24,"berry","row"]]],
      ["Iced Edges",32,{"lemon":26},5,"...f... .ff.ff. f..f..f ff...ff f..ff.f .ff.ff. .......",[]],
      ["Candy Assortment",28,{"berry":18,"lemon":13,"blue":12},6,"",[]],
      ["Frosted Path",21,{"mint":19},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Counter Order",20,{"lemon":24,"mint":21},4,"",[]],
      ["Mixed Trays",34,{"violet":15,"mint":15,"lemon":10},5,"...f... ..fgf.. .gf.fg. ...f..f .gf.gf. ..fgf.. ...f...",[[24,"violet","rainbow"]]],
      ["Sugar Glass",27,{"violet":18,"lemon":18},5,"....... .fgf... ..ff... ..fgf.. ...f.f. ...fgf. .......",[[24,"violet","rainbow"]]],
      ["Closing Order",55,{"lemon":24,"orange":17},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f....ff",[[23,"lemon","burst"],[25,"orange","burst"]]]
    ]],
    ["Juniper Meadow 118","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",22,{"lemon":21,"violet":17},5,"",[]],
      ["Frosted Path",25,{"orange":24},5,"....... ..fff.. .f...ff .f...f. .f..... ..fff.. .......",[]],
      ["Candy Assortment",31,{"lemon":15,"mint":17,"blue":11},6,"",[]],
      ["Sugar Glass",29,{"mint":21,"berry":18},6,"...f... .ff.ff. f..g..f fg...gf f.fg..f .ff..f. ...f...",[]],
      ["Special Delivery",21,{"mint":21,"violet":18},6,"",[[31,"mint","burst"],[24,"violet","burst"]]],
      ["Iced Edges",38,{"lemon":25},6,"..ffff. ..f.f.. ....... ...ff.. ....... ..f.f.. ..fff..",[[27,"lemon","row"],[29,"blue","column"]]],
      ["Mixed Trays",35,{"mint":13,"lemon":13,"blue":12},6,"....... ..g.g.. .ff.ff. .g...gf .ff.ff. ..gfg.. .......",[[31,"mint","row"],[24,"lemon","column"]]],
      ["Closing Order",33,{"violet":22,"orange":18},6,"..f.... ..gfg.. .ff.f.. .g...g. .ff.ff. ..gfg.. .......",[[25,"violet","row"],[24,"orange","burst"]]]
    ]],
    ["Lavender Landing 119","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",26,{"blue":21,"orange":19},6,"",[[25,"blue","burst"],[24,"orange","burst"]]],
      ["Counter Order",23,{"mint":21,"lemon":20},5,"",[]],
      ["Sugar Glass",24,{"berry":20,"lemon":13},5,"....... f.fgfff .f.f.f. ...g... .f.f.f. fffgfff .......",[]],
      ["Candy Assortment",31,{"orange":15,"lemon":17,"blue":16},6,"",[]],
      ["Iced Edges",25,{"orange":21},5,"f.....f ....... ..ff... ..fff.. ...f... ....... f.....f",[]],
      ["Mixed Trays",34,{"violet":15,"orange":13,"berry":12},5,"....... ....ff. ...f.g. .f.gff. .g.ff.. .ff.... .......",[[17,"violet","row"],[24,"orange","column"]]],
      ["Frosted Path",27,{"mint":24},5,"...f... ..ff.f. .....f. ...f... ...f... .f.f... .f.....",[]],
      ["Closing Order",28,{"lemon":27,"violet":18},5,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[23,"lemon","row"],[24,"violet","burst"]]]
    ]],
    ["Lemon Promenade 120","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",23,{"berry":20},5,"....... ....... fffffff f...... f.fffff ....... .......",[]],
      ["Candy Assortment",30,{"violet":16,"orange":17,"lemon":11},6,"",[]],
      ["Counter Order",21,{"lemon":23,"mint":20},5,"",[]],
      ["Iced Edges",22,{"lemon":25},5,"....... f.f.f.f .f.f.f. ..fff.. .f.f.f. f.f.f.f .......",[]],
      ["Special Delivery",33,{"mint":25,"lemon":21},6,"",[[3,"mint","column"],[37,"lemon","row"]]],
      ["Sugar Glass",27,{"orange":22,"berry":16},5,"....... ...f... ..fff.. fffgfff ..fff.. ...f... .......",[]],
      ["Mixed Trays",36,{"blue":15,"lemon":14,"berry":15},6,"....... .fgf... .f.f... ..fgff. ...f.f. ....gf. .......",[[27,"blue","row"],[29,"lemon","column"]]],
      ["Closing Order",27,{"mint":27,"berry":18},5,"..fff.. .f.g.f. .f..ff. f.g.g.f .f...f. .f.g.f. ..f.f..",[[31,"mint","column"],[30,"berry","rainbow"]]]
    ]],
    ["Lilac Landing 121","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",26,{"mint":25,"blue":20},6,"",[[24,"mint","rainbow"]]],
      ["Iced Edges",25,{"lemon":25},6,".f...f. f.f.f.f ..f.ff. ....... ..f.f.. f.f.f.. .f...f.",[[17,"lemon","column"],[16,"violet","rainbow"]]],
      ["Candy Assortment",30,{"mint":16,"violet":14,"blue":13},6,"",[]],
      ["Frosted Path",27,{"orange":24},5,"....... ff..... ....... .f.f.ff ....... ...fff. .......",[]],
      ["Counter Order",19,{"berry":20,"violet":17},5,"",[]],
      ["Mixed Trays",36,{"blue":18,"mint":15,"lemon":15},6,"....... ...f... ..fff.. fffgff. ..fff.. ...f... ...f...",[[27,"blue","row"],[15,"mint","column"]]],
      ["Sugar Glass",25,{"violet":20,"berry":13},5,"....... ...f... f.ff... fffgfff ..fff.. ...f... .......",[]],
      ["Closing Order",33,{"blue":24,"violet":19},6,"....... .fgf... .f.f... ..fgf.. ...f... ...fgf. ...f...",[[31,"blue","column"],[24,"violet","burst"]]]
    ]],
    ["Lime Promenade 122","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",24,{"violet":23,"mint":22},5,"",[]],
      ["Frosted Path",21,{"lemon":23},5,"....... ..fff.. .f...f. ff...f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",28,{"violet":19,"orange":15,"mint":15},5,"",[]],
      ["Sugar Glass",28,{"violet":21,"blue":14},6,"..ff... .f.g.f. .f...f. f.g.g.f .f...f. .f.gff. ..fff..",[[17,"violet","burst"],[31,"blue","burst"]]],
      ["Special Delivery",27,{"blue":22,"mint":21},6,"",[[25,"blue","column"],[24,"mint","row"]]],
      ["Iced Edges",25,{"lemon":24},5,"..fff.. ff.f.f. .f...f. f.f.f.f .f...f. .f.f.f. ..fff..",[]],
      ["Mixed Trays",37,{"berry":15,"blue":15,"mint":10},6,"....... f.f.f.f .gff.g. ..fgf.. .g.f.g. f.f.f.f .......",[[31,"berry","column"],[24,"blue","burst"]]],
      ["Closing Order",30,{"berry":24,"violet":21},5,"....... ..gfg.. .ff.ff. .g...g. fff.ff. ..gfg.. .......",[[45,"berry","column"],[11,"violet","row"]]]
    ]],
    ["Maple Meadow 123","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",27,{"blue":23,"violet":19},6,"",[[23,"blue","burst"],[25,"violet","burst"]]],
      ["Counter Order",20,{"orange":22,"mint":19},5,"",[]],
      ["Sugar Glass",25,{"mint":21,"orange":16},5,"....... .ff.ff. .g...g. .f.g.f. .g...g. .fffff. ...f...",[]],
      ["Candy Assortment",28,{"violet":16,"blue":15,"lemon":13},6,"",[]],
      ["Iced Edges",25,{"violet":25},5,"...f... .ff..f. f..f..f fff..ff f..f..f .ff.ff. ...f...",[]],
      ["Mixed Trays",31,{"orange":17,"lemon":14,"berry":10},5,"...f... ..g.g.. .ff.ff. fg.f.gf .ff.gf. ..g.ff. .......",[[45,"orange","column"],[11,"lemon","row"]]],
      ["Frosted Path",27,{"orange":23},5,"...f... .f.f... .f..... .fff... ...f... ...f.f. .....f.",[]],
      ["Closing Order",29,{"orange":26,"mint":20},5,"....... ..gfg.. .ff.ff. .g...g. ..f.ff. ..gfg.. .......",[[3,"orange","column"],[39,"mint","row"]]]
    ]],
    ["Melon Promenade 124","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",20,{"orange":21},5,"....... ..fff.. .f...f. .f...ff .f..... ..fff.. .......",[]],
      ["Candy Assortment",27,{"mint":16,"berry":16,"lemon":11},5,"",[]],
      ["Counter Order",16,{"mint":19,"violet":18},4,"",[]],
      ["Iced Edges",47,{"mint":22},6,"....... ....... ffff.ff ...f..f ff.f.ff ....... .......",[]],
      ["Special Delivery",29,{"berry":23,"mint":21},6,"",[[25,"berry","burst"],[23,"mint","burst"]]],
      ["Sugar Glass",27,{"lemon":20,"berry":16},5,"...f... ..g.g.. .ff.ff. fg.f.g. .fg.ff. ..f.g.. ...f...",[]],
      ["Mixed Trays",34,{"mint":14,"lemon":13,"violet":10},5,"f.....f ....... ...g... ..gggf. ...g... ....... f.....f",[[24,"mint","rainbow"]]],
      ["Closing Order",30,{"orange":25,"lemon":21},6,"....f.. .ff.ff. .g...g. .f.g.f. .g...g. .fffff. .......",[[23,"orange","burst"],[25,"lemon","burst"]]]
    ]],
    ["Mint Meadow 125","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",28,{"orange":23,"lemon":21},5,"",[]],
      ["Sugar Glass",26,{"berry":21,"violet":15},5,"...f... .ff.ff. f..g..f fg...gf f..g... fff.ff. ...f...",[[23,"berry","burst"],[25,"violet","burst"]]],
      ["Special Delivery",29,{"berry":23,"violet":21},6,"",[[27,"berry","row"],[29,"violet","column"]]],
      ["Frosted Path",20,{"violet":20},5,"....... .fff... ....... ff..ff. f...... .....ff .......",[]],
      ["Mixed Trays",33,{"berry":16,"mint":12,"orange":10},6,".f...f. ..g.g.. .f.f.f. ...gf.. .f.f.f. ..g.g.. .f...f.",[[24,"berry","rainbow"]]],
      ["Iced Edges",23,{"orange":22},5,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",31,{"blue":17,"orange":17,"violet":15},6,"",[]],
      ["Closing Order",33,{"blue":27,"mint":20},6,"f.....f f...... ...g... ..ggg.. ...g... ....... f......",[[3,"blue","column"],[39,"mint","row"]]]
    ]],
    ["Mulberry Landing 126","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",21,{"mint":21,"berry":21},5,"",[]],
      ["Frosted Path",23,{"orange":20},5,"....... ..fff.. .f...f. .f...f. .ff..f. ..fff.. .......",[]],
      ["Candy Assortment",28,{"lemon":14,"violet":15,"orange":16},6,"",[]],
      ["Sugar Glass",39,{"mint":18,"violet":18},6,"....... ..gfgf. .ff.ff. .g...g. .ff.ff. ..gfg.. .......",[[24,"mint","rainbow"]]],
      ["Special Delivery",21,{"lemon":24,"mint":18},5,"",[[25,"lemon","row"],[24,"mint","burst"]]],
      ["Iced Edges",37,{"orange":21},6,"..fff.. ..f.f.. ....... .ffff.. ....... ..f.f.. ..fff..",[]],
      ["Mixed Trays",33,{"mint":17,"lemon":15,"orange":11},5,"....... f.f.f.f .g.f.g. ..fgf.. .g.ffg. f.f.f.f .......",[[27,"mint","row"],[15,"lemon","column"]]],
      ["Closing Order",37,{"violet":27,"berry":18},6,"...f... ...f... ..fff.. ..fgff. ..fff.. ...f... ..ff...",[[24,"violet","rainbow"]]]
    ]],
    ["Nectar Meadow 127","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",29,{"berry":25,"violet":19},6,"",[[24,"berry","burst"]]],
      ["Counter Order",26,{"berry":24,"orange":20},5,"",[]],
      ["Sugar Glass",37,{"violet":20,"berry":13},6,"...f.f. .ff..f. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[25,"violet","burst"],[23,"berry","burst"]]],
      ["Candy Assortment",31,{"orange":16,"blue":14,"violet":16},6,"",[]],
      ["Iced Edges",43,{"blue":21},6,".f...ff f.f.f.. ..f.f.. ....... ..f.f.. f.f.f.f .f...f.",[]],
      ["Mixed Trays",33,{"mint":13,"lemon":15,"orange":10},5,"....... ..ffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[24,"mint","rainbow"]]],
      ["Frosted Path",22,{"lemon":23},5,"...f... ...fff. .....f. ...f.f. ...f... .f.f... .f.....",[]],
      ["Closing Order",37,{"violet":27,"blue":19},6,"....... f.f.f.f fg...g. ..fgf.. .g.f.g. f.f.f.f .......",[[24,"violet","rainbow"]]]
    ]],
    ["Orange Landing 128","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",21,{"lemon":22},5,"....... ..f.f.. .f..ff. .f...f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",30,{"orange":16,"berry":16,"blue":15},6,"",[]],
      ["Counter Order",17,{"berry":22,"mint":20},4,"",[]],
      ["Iced Edges",28,{"violet":26},6,"f.....f ....... ...f... ..ffff. ...f... ....... f.....f",[[31,"violet","column"],[24,"lemon","burst"]]],
      ["Special Delivery",22,{"berry":23,"lemon":16},5,"",[[25,"berry","burst"],[23,"lemon","burst"]]],
      ["Sugar Glass",35,{"blue":21,"lemon":17},6,"....f.. ....f.. ...f.g. .ffgff. .g.f... .ff.... .......",[]],
      ["Mixed Trays",33,{"violet":14,"berry":14,"mint":14},6,"...f... .ff.ff. f..g.f. fg...gf f..g..f .ff.ff. ...f...",[[24,"violet","rainbow"]]],
      ["Closing Order",31,{"berry":25,"mint":20},5,"...f... ..fgf.. .gf.gf. ...f.ff .gf.fg. ..fgf.. ...f...",[[24,"berry","burst"]]]
    ]],
    ["Orchid Promenade 129","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",25,{"mint":23,"lemon":19},5,"",[]],
      ["Sugar Glass",30,{"violet":23,"orange":15},6,"f...... ....... ...g... .fggg.. ...g... ....... f.....f",[]],
      ["Special Delivery",27,{"blue":21,"orange":17},6,"",[[24,"blue","burst"]]],
      ["Frosted Path",18,{"lemon":20},4,".f..... .f...f. ..f.f.. ...f... ..f.... .f...f. .......",[]],
      ["Mixed Trays",38,{"orange":15,"berry":12,"mint":11},6,"....... fffgfff .f.f.f. ...g... .f.f.f. ff.gfff .f.....",[[24,"orange","burst"]]],
      ["Iced Edges",51,{"violet":23},6,"f.....f .f...f. ..f.f.. ....... ..f.f.. .f..... f.....f",[]],
      ["Candy Assortment",31,{"mint":19,"orange":16,"blue":16},6,"",[]],
      ["Closing Order",39,{"lemon":23,"mint":21},6,"f.....f f...... ...g... ..ggg.. ...g... ....... f.....f",[[17,"lemon","column"],[24,"mint","burst"]]]
    ]],
    ["Peach Landing 130","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",27,{"orange":24,"berry":19},6,"",[[24,"orange","rainbow"]]],
      ["Iced Edges",47,{"berry":26},6,"....... f.f.f.f .f.f.f. ..fff.. ...f.f. f.fff.f .......",[[24,"berry","rainbow"]]],
      ["Candy Assortment",29,{"mint":18,"lemon":17,"violet":16},5,"",[]],
      ["Frosted Path",23,{"mint":23},5,"....... ...f... ff.f.ff f..f..f f..f.ff ....... .......",[]],
      ["Counter Order",19,{"lemon":20,"violet":21},4,"",[]],
      ["Mixed Trays",39,{"blue":16,"violet":12,"orange":10},6,"ff....f ....... ...g... ..ggg.. ...g... ....... ......f",[[21,"blue","row"],[19,"violet","column"]]],
      ["Sugar Glass",24,{"violet":22,"berry":14},5,"f.....f ....... ...g... ..ggg.. ...g... ...f... f......",[[31,"violet","column"],[30,"berry","rainbow"]]],
      ["Closing Order",28,{"mint":26,"violet":22},5,"....... ...ff.. ..ff... fffgfff ..fff.. ...f... .......",[[30,"mint","column"],[18,"violet","row"]]]
    ]],
    ["Pear Promenade 131","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",37,{"blue":24,"berry":20},6,"",[[17,"blue","burst"],[31,"berry","burst"]]],
      ["Counter Order",23,{"lemon":20,"violet":21},5,"",[]],
      ["Sugar Glass",35,{"orange":23,"lemon":13},6,"...f... .fgf... .f.f... ..fgf.. ...f.f. ...fgf. .......",[]],
      ["Candy Assortment",31,{"mint":14,"blue":13,"violet":11},6,"",[]],
      ["Iced Edges",27,{"blue":22},6,"....... .f..... ff.f.ff f..f..f ff.f.ff ....... .......",[[32,"blue","column"],[16,"orange","row"]]],
      ["Mixed Trays",43,{"berry":16,"mint":13,"orange":10},6,"f.....f ...f... ...g... ..ggg.. ...g... ....... f.....f",[[32,"berry","column"],[16,"mint","row"]]],
      ["Frosted Path",21,{"berry":20},4,"..fff.. ..f.f.. ....... ..ff... ....... ..f.f.. ..fff..",[]],
      ["Closing Order",34,{"mint":25,"blue":22},6,"....... ...f... ..fff.. fffg.ff ..ffff. ...f... .......",[[24,"mint","rainbow"]]]
    ]],
    ["Plum Meadow 132","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",20,{"berry":24},5,"..f.ff. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",28,{"berry":18,"orange":16,"blue":16},6,"",[]],
      ["Counter Order",24,{"lemon":20,"berry":21},5,"",[]],
      ["Iced Edges",29,{"blue":22},6,".ff..f. ..f.f.. .f.f.f. ..fff.. .f.f.f. ..f.f.. .f...f.",[[25,"blue","row"],[24,"mint","burst"]]],
      ["Special Delivery",24,{"berry":24,"lemon":16},6,"",[[25,"berry","row"],[24,"lemon","burst"]]],
      ["Sugar Glass",26,{"berry":18,"violet":18},6,"...f... .ff.ff. f..g..f fg...gf f..g..f .fffff. ...f...",[[25,"berry","row"],[24,"violet","burst"]]],
      ["Mixed Trays",35,{"violet":16,"lemon":12,"mint":14},5,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. .......",[[17,"violet","burst"],[24,"lemon","burst"]]],
      ["Closing Order",33,{"lemon":24,"mint":20},6,"f.....f ......f ...g... ..ggg.. ...g... ....... f.....f",[[30,"lemon","row"],[18,"mint","column"]]]
    ]],
    ["Poppy Promenade 133","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",23,{"violet":23,"lemon":21},5,"",[]],
      ["Sugar Glass",28,{"mint":21,"orange":18},5,"....... .fgfgf. .f...f. .f.g.f. .f...f. ..gfgf. .......",[[32,"mint","row"],[16,"orange","column"]]],
      ["Special Delivery",33,{"lemon":25,"berry":21},6,"",[[25,"lemon","burst"],[23,"berry","burst"]]],
      ["Frosted Path",26,{"violet":23},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .ff.... .......",[]],
      ["Mixed Trays",31,{"orange":13,"mint":16,"violet":13},5,"....... ..gfg.. .ff..f. .g...g. .ff.ff. ..gfg.. .......",[[24,"orange","rainbow"]]],
      ["Iced Edges",31,{"mint":25},6,"f.....f .f...f. ..f.f.. ....... ..f.f.. .f...f. f.....f",[]],
      ["Candy Assortment",29,{"berry":16,"violet":17,"orange":11},5,"",[]],
      ["Closing Order",32,{"orange":25,"berry":21},6,"....... .ff.... .g.f... ..fgff. ...f.g. ...fff. .......",[[32,"orange","column"],[16,"berry","row"]]]
    ]],
    ["Quince Meadow 134","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",37,{"orange":25,"lemon":20},6,"",[[16,"orange","column"],[32,"lemon","row"]]],
      ["Iced Edges",24,{"violet":24},5,"..f.f.. ....f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",29,{"mint":16,"violet":15,"lemon":12},6,"",[]],
      ["Frosted Path",26,{"lemon":24},5,"....... .f...f. ..f.f.. ....... ..f.f.. .f...f. .......",[]],
      ["Counter Order",23,{"violet":24,"mint":20},5,"",[]],
      ["Mixed Trays",37,{"berry":14,"blue":12,"mint":11},6,"...f... ...f... ..fff.. .ffgff. ..ffff. ...f... ...f...",[[21,"berry","row"],[19,"blue","column"]]],
      ["Sugar Glass",25,{"violet":23,"berry":13},5,".f..... .fgf... .f.f... ...gf.. ...f.f. ...fgf. .......",[[16,"violet","row"],[32,"berry","column"]]],
      ["Closing Order",30,{"orange":22,"mint":20},5,".f...f. ..g.gf. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[17,"orange","burst"],[24,"mint","burst"]]]
    ]],
    ["Raspberry Landing 135","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",25,{"orange":23,"violet":19},5,"",[]],
      ["Frosted Path",21,{"orange":19},5,"..fff.. ..f.f.. ....... ..fff.. ....... .ff.f.. ..fff..",[]],
      ["Candy Assortment",30,{"mint":14,"blue":18,"orange":12},6,"",[]],
      ["Sugar Glass",29,{"lemon":19,"mint":14},6,"...f... .ff.ff. f..g..f fgf..gf f..g... .ff.ff. ...f...",[]],
      ["Special Delivery",36,{"mint":25,"blue":20},6,"",[[45,"mint","column"],[11,"blue","row"]]],
      ["Iced Edges",37,{"violet":23},6,"...f... .ff.ff. f..f..f ff...ff f.ff..f .ff.ff. .......",[]],
      ["Mixed Trays",36,{"lemon":16,"violet":15,"mint":10},6,"...f... ..gff.. .ff.gf. fg.f.gf .ff.ff. ..g.g.. ...f...",[[3,"lemon","column"],[39,"violet","row"]]],
      ["Closing Order",34,{"violet":25,"berry":18},6,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[[17,"violet","burst"],[31,"berry","burst"]]]
    ]],
    ["Rose Meadow 136","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",21,{"lemon":20},4,"..fff.. ..f.f.. ....... ..fff.. ....... ..f.f.. ..f.f..",[]],
      ["Candy Assortment",25,{"berry":17,"lemon":14,"orange":15},5,"",[]],
      ["Counter Order",21,{"berry":20,"lemon":19},5,"",[]],
      ["Iced Edges",44,{"orange":22},6,".f...f. f.....f .ff.ff. ....f.. .ff.ff. f.....f .f...f.",[]],
      ["Special Delivery",27,{"berry":23,"blue":20},6,"",[[25,"berry","row"],[18,"blue","rainbow"]]],
      ["Sugar Glass",28,{"orange":23,"berry":18},5,"....... .fgfgf. .f...f. .f.g... .f...f. ffgfgf. .......",[]],
      ["Mixed Trays",34,{"mint":13,"violet":12,"lemon":10},6,"....... .fgfg.. .ff..f. .g...g. .ff.ff. ..gfg.. .......",[[23,"mint","burst"],[25,"violet","burst"]]],
      ["Closing Order",30,{"violet":26,"mint":17},5,"...f... ..fgf.. .gf.fg. f..f..f .fg.fg. ..fg... ...f...",[[23,"violet","burst"],[24,"mint","burst"]]]
    ]],
    ["Saffron Landing 137","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",22,{"violet":22,"orange":18},5,"",[]],
      ["Sugar Glass",36,{"violet":19,"orange":15},6,".f...f. .ff.ff. .....f. .gfgfg. .f...f. fff.ff. .f...f.",[]],
      ["Special Delivery",24,{"blue":21,"berry":18},6,"",[[24,"blue","rainbow"]]],
      ["Frosted Path",17,{"lemon":19},5,"....... .f..... ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Mixed Trays",34,{"violet":18,"berry":15,"orange":15},6,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[25,"violet","burst"],[24,"berry","burst"]]],
      ["Iced Edges",24,{"violet":21},5,"f.....f ....... ...f... ..fff.. ...f... ....... f.....f",[[17,"violet","column"],[24,"lemon","burst"]]],
      ["Candy Assortment",29,{"mint":14,"lemon":18,"berry":13},6,"",[]],
      ["Closing Order",33,{"blue":24,"berry":19},6,"...f... ..fgf.. .gf.gf. f.....f .gf.fg. .ffgf.. ...f...",[[17,"blue","column"],[16,"berry","rainbow"]]]
    ]],
    ["Sherbet Promenade 138","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",20,{"mint":21,"berry":17},5,"",[[24,"mint","burst"]]],
      ["Iced Edges",47,{"blue":25},6,"f.....f f...... ...f... ..fff.. ...f... ....... ......f",[]],
      ["Candy Assortment",30,{"berry":18,"violet":16,"lemon":11},6,"",[]],
      ["Frosted Path",23,{"orange":19},5,"....... .f..... fff.fff ....... fffffff ....... .......",[]],
      ["Counter Order",18,{"mint":23,"violet":20},4,"",[]],
      ["Mixed Trays",34,{"lemon":18,"mint":17,"violet":12},6,"ff..... ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[24,"lemon","burst"]]],
      ["Sugar Glass",28,{"lemon":20,"blue":17},6,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. ...f...",[]],
      ["Closing Order",29,{"lemon":26,"mint":21},5,"....... ..fgf.. .gf.fg. ....ff. .gf.fg. ..fgf.. .......",[[24,"lemon","rainbow"]]]
    ]],
    ["Sparkling Landing 139","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",21,{"violet":19,"mint":22},5,"",[]],
      ["Frosted Path",22,{"lemon":21},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f..... .....f.",[]],
      ["Candy Assortment",28,{"orange":14,"berry":13,"violet":15},6,"",[]],
      ["Sugar Glass",35,{"violet":21,"orange":16},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[]],
      ["Special Delivery",28,{"mint":22,"blue":21},6,"",[[25,"mint","column"],[24,"blue","row"]]],
      ["Iced Edges",38,{"violet":25},6,"....... ....... fffffff .f..... fffffff ....... .......",[[24,"violet","rainbow"]]],
      ["Mixed Trays",36,{"violet":18,"lemon":16,"berry":12},6,"...f... ..f.g.. ..g.ff. fg.f.gf .ff.ff. ..g.gf. ...f...",[[24,"violet","rainbow"]]],
      ["Closing Order",33,{"orange":24,"blue":19},6,"...f... ..ff... ..fff.. .ffgff. ..f.f.. ...f... ...f...",[[24,"orange","rainbow"]]]
    ]],
    ["Strawberry Promenade 140","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",34,{"berry":23,"mint":19},6,"",[[30,"berry","row"],[18,"mint","column"]]],
      ["Counter Order",26,{"berry":23,"orange":21},5,"",[]],
      ["Sugar Glass",24,{"mint":20,"lemon":15},5,"....... .fgfgf. .f...f. .f.g.f. .f...f. .fgfgf. ....f..",[]],
      ["Candy Assortment",30,{"mint":14,"violet":14,"orange":14},6,"",[]],
      ["Iced Edges",23,{"berry":25},5,"f.....f .f...f. ..f.f.. ....... ..f.f.. .f...ff f......",[[31,"berry","row"],[24,"lemon","column"]]],
      ["Mixed Trays",34,{"berry":15,"orange":15,"lemon":13},6,"f.....f ....... ...g... ..ggg.. ...g... ....... ......f",[[31,"berry","burst"],[17,"orange","burst"]]],
      ["Frosted Path",21,{"orange":23},5,"....... ....... ff.f.ff f..f..f f..f.ff .f..... .......",[]],
      ["Closing Order",28,{"mint":25,"berry":20},5,"....... ff.gfff .f.f.f. ...g... .f.f.f. fffgfff .......",[[3,"mint","column"],[37,"berry","row"]]]
    ]],
    ["Sugar Meadow 141","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",19,{"mint":19,"violet":17},5,"",[]],
      ["Sugar Glass",52,{"berry":23,"lemon":17},6,"....... .fgfgf. .f...f. .f.g.f. .f...f. .fgfgf. ....f..",[]],
      ["Special Delivery",31,{"mint":23,"blue":17},6,"",[[3,"mint","column"],[39,"blue","row"]]],
      ["Frosted Path",21,{"orange":23},5,"..fff.. .ff.f.. ....... ...ff.. ....... ..f.f.. ..fff..",[]],
      ["Mixed Trays",35,{"orange":14,"blue":12,"berry":12},6,"....... ...f... ..fff.f fffgfff ..fff.. ....... .......",[[23,"orange","row"],[24,"blue","burst"]]],
      ["Iced Edges",40,{"mint":25},6,"....f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",31,{"mint":18,"lemon":13,"orange":16},6,"",[]],
      ["Closing Order",30,{"lemon":22,"mint":19},6,"...f... ...f... ..fff.. .ffgff. ..fff.. ....f.. ...f...",[[25,"lemon","column"],[24,"mint","row"]]]
    ]],
    ["Tangerine Promenade 142","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",22,{"berry":20,"blue":17},6,"",[[17,"berry","column"],[24,"blue","burst"]]],
      ["Iced Edges",38,{"orange":23},6,"..f.f.. ..f.f.. ..f.f.. ..fff.. ..f.f.. ..f.f.. ....f..",[]],
      ["Candy Assortment",29,{"orange":17,"mint":17,"berry":14},5,"",[]],
      ["Frosted Path",21,{"mint":23},5,"....... ..fff.. .....f. .f...f. .f...f. ..fff.. .......",[]],
      ["Counter Order",24,{"orange":24,"mint":19},5,"",[]],
      ["Mixed Trays",36,{"mint":14,"orange":17,"violet":10},6,"....f.. ...fg.. ...f.f. ..fgf.. .f.f... .fgf... .......",[[24,"mint","rainbow"]]],
      ["Sugar Glass",29,{"blue":22,"berry":13},6,"....... .fgfg.. .f...f. ff.g.f. .f...f. .fgfgf. .......",[[31,"blue","column"],[32,"berry","rainbow"]]],
      ["Closing Order",28,{"mint":24,"berry":21},5,"...f... .ff.ff. ...g..f fg...gf f..g..f .ff.ff. ...f...",[[16,"mint","column"],[32,"berry","row"]]]
    ]],
    ["Toffee Meadow 143","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",22,{"lemon":20,"mint":17},5,"",[]],
      ["Frosted Path",25,{"mint":23},5,"....... .....f. ..f.f.. ...f... ..f.f.. ff...f. .......",[]],
      ["Candy Assortment",28,{"mint":16,"orange":14,"lemon":12},6,"",[]],
      ["Sugar Glass",45,{"violet":18,"mint":14},6,"...f... fffgfff .f.f.f. ...g... .f.f.f. fffgfff .......",[]],
      ["Special Delivery",30,{"berry":25,"violet":20},6,"",[[31,"berry","burst"],[17,"violet","burst"]]],
      ["Iced Edges",40,{"lemon":24},6,"...f... .ff.ff. f..f..f ff...ff f..ff.f .ff.ff. ...f...",[]],
      ["Mixed Trays",31,{"orange":15,"lemon":13,"mint":11},5,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[45,"orange","column"],[11,"lemon","row"]]],
      ["Closing Order",52,{"violet":25,"mint":17},6,"....... f.fff.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[23,"violet","column"],[24,"mint","row"]]]
    ]],
    ["Vanilla Landing 144","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",35,{"blue":24,"orange":18},6,"",[[21,"blue","row"],[19,"orange","column"]]],
      ["Counter Order",21,{"lemon":19,"violet":20},5,"",[]],
      ["Sugar Glass",32,{"berry":22,"blue":17},6,"....... ..fgf.. .gf.fg. .f..ff. .gf.fg. ...gf.. .......",[[24,"berry","rainbow"]]],
      ["Candy Assortment",26,{"orange":18,"lemon":17,"mint":15},5,"",[]],
      ["Iced Edges",25,{"berry":26},5,"..fff.. .f.f.f. .f...f. f.f.f.f .f...f. .f.f.f. ..fff..",[]],
      ["Mixed Trays",35,{"blue":13,"berry":16,"lemon":12},6,"....... .fgf... .f.ff.. ..fgf.. ...f... ...fgf. .......",[[16,"blue","row"],[32,"berry","column"]]],
      ["Frosted Path",21,{"lemon":23},5,"....... .f...f. ..f.f.. ..ff... ..f.f.. .f...f. .......",[]],
      ["Closing Order",35,{"lemon":27,"blue":17},6,"..ff... .f.g.f. .f...f. f.g.g.f .f...f. .f.g.ff ..fff..",[[24,"lemon","burst"]]]
    ]],
    ["Violet Meadow 145","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",21,{"lemon":24},4,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f....",[]],
      ["Candy Assortment",29,{"berry":16,"violet":18,"orange":16},6,"",[]],
      ["Counter Order",24,{"lemon":19,"mint":21},5,"",[]],
      ["Iced Edges",22,{"violet":26},5,"..fff.. ..f.f.. ....... ..fff.. ....f.. ..f.f.. ..f.f..",[[24,"violet","rainbow"]]],
      ["Special Delivery",32,{"orange":25,"mint":16},6,"",[[24,"orange","burst"]]],
      ["Sugar Glass",29,{"lemon":18,"orange":13},6,"....... ..f.fff .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[32,"lemon","row"],[16,"orange","column"]]],
      ["Mixed Trays",31,{"violet":13,"berry":13,"lemon":12},5,"...f... ..ff... ..fff.. .ffgff. ..fff.. ...f... ...f...",[[25,"violet","burst"],[24,"berry","burst"]]],
      ["Closing Order",34,{"blue":26,"mint":21},6,"....f.. ..fgf.. .gf.fg. .....f. .gf.fg. ..fgf.. .......",[[24,"blue","rainbow"]]]
    ]],
    ["Wafer Landing 146","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",31,{"mint":20,"violet":17},6,"",[[31,"mint","burst"],[17,"violet","burst"]]],
      ["Iced Edges",27,{"orange":21},6,"....... ....... ff.f..f f..f..f ff.f.ff .....f. .......",[[31,"orange","burst"],[24,"mint","burst"]]],
      ["Candy Assortment",28,{"orange":15,"berry":15,"lemon":12},6,"",[]],
      ["Frosted Path",23,{"berry":21},5,"....... ....... f..f.ff f..f..f ff.f.ff .f..... .......",[]],
      ["Counter Order",18,{"violet":23,"lemon":21},4,"",[]],
      ["Mixed Trays",36,{"blue":14,"mint":12,"orange":14},6,".f...f. .ff.ff. .f...f. .gfgfg. .f..... .ff.ff. .f...f.",[[31,"blue","burst"],[17,"mint","burst"]]],
      ["Sugar Glass",45,{"berry":18,"mint":17},6,"....... fffgfff .f.f.f. ...g... .f.f.f. fffgfff .......",[]],
      ["Closing Order",35,{"lemon":26,"violet":18},6,"..fff.. .f.g.f. .f...f. f.g.g.. .f...f. .f.g.ff ..fff..",[[24,"lemon","burst"]]]
    ]],
    ["Walnut Promenade 147","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",21,{"orange":23,"mint":21},5,"",[]],
      ["Frosted Path",17,{"berry":19},4,"....... ...fff. .....f. .fff.f. ....... ff..... .......",[]],
      ["Candy Assortment",27,{"berry":19,"orange":13,"blue":13},6,"",[]],
      ["Sugar Glass",28,{"lemon":20,"mint":14},6,"....... .fgfgf. .f...f. .f.g... .f...f. .fgfgff .......",[[31,"lemon","column"],[32,"mint","rainbow"]]],
      ["Special Delivery",29,{"violet":22,"blue":17},6,"",[[25,"violet","burst"],[23,"blue","burst"]]],
      ["Iced Edges",46,{"mint":25},6,".f...f. ..f.f.. .f.f.f. ...ff.. .f.f.f. ..f.f.. .f...f.",[]],
      ["Mixed Trays",43,{"blue":18,"orange":16,"lemon":10},6,"....... fffgfff .f.f... ...g... .f.f.ff fffgfff .......",[[25,"blue","row"],[24,"orange","burst"]]],
      ["Closing Order",30,{"lemon":24,"orange":17},6,"...f... .fgfgf. .f...f. .f.g.f. .....f. .fgfgf. .......",[[24,"lemon","burst"]]]
    ]],
    ["Willow Landing 148","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",25,{"mint":21,"berry":19},6,"",[[25,"mint","burst"],[23,"berry","burst"]]],
      ["Counter Order",23,{"berry":21,"violet":22},5,"",[]],
      ["Sugar Glass",28,{"orange":19,"lemon":15},6,"....f.. f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[23,"orange","burst"],[24,"lemon","burst"]]],
      ["Candy Assortment",27,{"orange":16,"mint":15,"violet":13},5,"",[]],
      ["Iced Edges",22,{"mint":22},5,".f...f. ..f.f.. .f.f.f. ..fff.. ff.f.f. ..f.... .f...f.",[]],
      ["Mixed Trays",33,{"orange":18,"lemon":16,"mint":15},6,"...f... ..g.g.. .fffff. fg.f.gf .fg.ff. ..f.g.. ...f...",[[23,"orange","row"],[16,"lemon","rainbow"]]],
      ["Frosted Path",33,{"orange":21},5,"....... ....... ff.f.ff f.....f ff.f.ff ...f... .......",[]],
      ["Closing Order",30,{"violet":26,"mint":21},5,"...f... ..g.g.. .ff.ff. fg.f.gf .fg.ff. ..ffg.. .......",[[31,"violet","row"],[24,"mint","column"]]]
    ]],
    ["Winter Promenade 149","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",17,{"berry":22},4,"....... ...ff.. .f...f. .f...f. .ff..f. ..fff.. .......",[]],
      ["Candy Assortment",26,{"violet":17,"mint":13,"lemon":14},5,"",[]],
      ["Counter Order",23,{"berry":22,"lemon":22},5,"",[]],
      ["Iced Edges",34,{"violet":24},6,"..f.f.. ..f.f.. ..f.f.. ..fff.. ..f.f.. ..f.f.. ..f.f..",[[31,"violet","row"],[24,"blue","column"]]],
      ["Special Delivery",31,{"orange":25,"mint":21},6,"",[[18,"orange","row"],[30,"mint","column"]]],
      ["Sugar Glass",32,{"orange":19,"blue":14},6,"....... ..fgf.. .gf.fgf .f..... .gf.fg. ..fgf.. .......",[]],
      ["Mixed Trays",36,{"orange":17,"lemon":12,"violet":13},6,"....... ...f... ..fff.. .ffgfff f.fff.. ...f... .......",[[24,"orange","rainbow"]]],
      ["Closing Order",31,{"violet":27,"lemon":18},5,"f.....f ....... ...gf.. ..ggg.. ...g... ....... f.....f",[[24,"violet","burst"]]]
    ]],
    ["Zest Meadow 150","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",27,{"violet":24,"orange":21},5,"",[]],
      ["Sugar Glass",34,{"orange":22,"blue":13},6,"....... ...f... ..fff.. fffgf.f ..fff.. ...ff.. .......",[]],
      ["Special Delivery",24,{"berry":21,"mint":18},6,"",[[23,"berry","burst"],[24,"mint","burst"]]],
      ["Frosted Path",28,{"lemon":24},5,"....... ..ff... .f...f. .f...f. .f...f. ..fff.. ...f...",[]],
      ["Mixed Trays",35,{"mint":14,"lemon":12,"orange":13},5,"...f... ...f... ..fff.. .ffgff. ..f.f.. ...f... ...f...",[[17,"mint","column"],[24,"lemon","burst"]]],
      ["Iced Edges",24,{"violet":22},6,"..fff.. ..f.f.. ....... ..ffff. ....... ..f.f.. ...ff..",[[31,"violet","column"],[24,"mint","burst"]]],
      ["Candy Assortment",25,{"berry":16,"lemon":18,"violet":13},5,"",[]],
      ["Closing Order",33,{"berry":27,"violet":21},6,"....... ..gfg.. .ff.ff. .g...g. ..f.ff. ..gfg.. ..f....",[[18,"berry","column"],[30,"violet","row"]]]
    ]],
    ["Amber Tasting Court 151","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",23,{"mint":23,"berry":19},5,"",[]],
      ["Frosted Path",18,{"violet":23},4,"....... ....... ff.f.ff f..ff.f ff.f..f ....... .......",[]],
      ["Candy Assortment",27,{"berry":16,"orange":13,"lemon":15},5,"",[]],
      ["Sugar Glass",32,{"mint":21,"lemon":14},6,"......f ....... ...g... ..ggg.. ...gf.. ....... f.....f",[[31,"mint","burst"],[17,"lemon","burst"]]],
      ["Special Delivery",27,{"orange":21,"violet":16},6,"",[[30,"orange","row"],[18,"violet","column"]]],
      ["Iced Edges",28,{"violet":21},6,".f...f. ..f.f.. .f.f.f. ..fff.. .f.f.f. ..f.f.. .f...f.",[[23,"violet","row"],[24,"lemon","burst"]]],
      ["Mixed Trays",32,{"violet":16,"berry":12,"orange":10},5,"..fff.. .f.gff. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[[31,"violet","burst"],[17,"berry","burst"]]],
      ["Closing Order",31,{"lemon":26,"berry":21},6,"....... .ff.... .g.f... .ffg.f. ...f.g. ....ff. .......",[[23,"lemon","row"],[30,"berry","rainbow"]]]
    ]],
    ["Apricot Orchard Court 152","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",20,{"mint":22,"orange":19},5,"",[[24,"mint","burst"]]],
      ["Counter Order",26,{"berry":23,"mint":21},5,"",[]],
      ["Sugar Glass",43,{"orange":21,"lemon":15},6,"....... .fgfg.. .f...ff .f.g.f. .f...f. .fgfgf. .......",[]],
      ["Candy Assortment",28,{"lemon":19,"mint":16,"orange":12},6,"",[]],
      ["Iced Edges",44,{"violet":24},6,".f...f. ..f.f.. .f.f.f. ..fff.. .f.f.f. ..f.f.. ff...f.",[]],
      ["Mixed Trays",32,{"violet":17,"mint":14,"lemon":12},5,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[31,"violet","burst"],[17,"mint","burst"]]],
      ["Frosted Path",22,{"orange":23},5,"....... ...fff. ......f .fff.ff ....... ff..... .......",[]],
      ["Closing Order",30,{"blue":26,"mint":20},6,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. .......",[[17,"blue","burst"],[24,"mint","burst"]]]
    ]],
    ["Berry Quay 153","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",22,{"orange":22},5,"....... ....... ff.f.ff ff.f..f .f.f.ff ....... .......",[]],
      ["Candy Assortment",26,{"orange":17,"mint":13,"lemon":13},5,"",[]],
      ["Counter Order",24,{"mint":21,"orange":22},5,"",[]],
      ["Iced Edges",22,{"lemon":21},5,".f...f. ....f.. .f.f.f. ..fff.. .f.f.f. ..f.f.. .f..ff.",[]],
      ["Special Delivery",26,{"mint":25,"berry":19},6,"",[[23,"mint","row"],[24,"berry","burst"]]],
      ["Sugar Glass",28,{"lemon":19,"mint":14},5,"....... ..ff... ...ff.. fffgfff ..fff.. ...f... .......",[]],
      ["Mixed Trays",35,{"orange":13,"violet":13,"lemon":14},5,"....... .fffff. .g...g. .f.g.f. .g...g. .ffffff .......",[[24,"orange","rainbow"]]],
      ["Closing Order",29,{"mint":25,"violet":17},6,"....... ...f... ..ffff. .ffgfff ..fff.. ...f... .......",[[17,"mint","row"],[24,"violet","column"]]]
    ]],
    ["Buttercup Orchard Court 154","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",20,{"lemon":23,"berry":18},5,"",[]],
      ["Sugar Glass",26,{"lemon":21,"orange":15},5,"....... fffgfff .f.f.f. ...g... .f.f.f. fffgff. .......",[]],
      ["Special Delivery",32,{"violet":24,"orange":20},6,"",[[31,"violet","burst"],[17,"orange","burst"]]],
      ["Frosted Path",21,{"violet":22},5,"....... ....... ff.f.ff f.ff..f ff.f.ff ....... .......",[]],
      ["Mixed Trays",36,{"lemon":14,"orange":13,"mint":14},6,"...f... ..fgf.. .gf.fg. ...f..f .gf.gf. ..fgf.. ...f...",[[32,"lemon","row"],[16,"orange","column"]]],
      ["Iced Edges",22,{"lemon":22},5,"f.....f .f...f. ..f.... ....... ..f.ff. .f...f. f.....f",[]],
      ["Candy Assortment",31,{"orange":18,"mint":13,"berry":16},6,"",[]],
      ["Closing Order",41,{"mint":27,"blue":22},6,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[24,"mint","rainbow"]]]
    ]],
    ["Cane Quay 155","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",23,{"orange":23,"mint":16},6,"",[[31,"orange","column"],[30,"mint","rainbow"]]],
      ["Iced Edges",41,{"berry":21},5,"....ff. f.f.f.f ..f.f.. ....... ..f.f.. f.f.f.f .f...f.",[]],
      ["Candy Assortment",28,{"mint":17,"blue":14,"violet":12},6,"",[]],
      ["Frosted Path",20,{"lemon":20},5,"....... ....... ffffff. ....... fffffff ....f.. .......",[]],
      ["Counter Order",16,{"mint":22,"violet":20},4,"",[]],
      ["Mixed Trays",34,{"orange":17,"violet":16,"lemon":12},6,"....... .f.ffff .g...g. .f.g.f. .g...g. .fffff. .......",[[31,"orange","burst"],[24,"violet","burst"]]],
      ["Sugar Glass",32,{"lemon":19,"blue":15},6,"f.....f ....... ...g... ..ggg.. ...g... ....... ......f",[[18,"lemon","column"],[30,"blue","row"]]],
      ["Closing Order",36,{"berry":23,"lemon":19},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f.....f",[[31,"berry","row"],[24,"lemon","column"]]]
    ]],
    ["Cherry Tasting Court 156","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",24,{"blue":20,"lemon":19},6,"",[[23,"blue","column"],[24,"lemon","row"]]],
      ["Counter Order",22,{"lemon":24,"violet":20},5,"",[]],
      ["Sugar Glass",34,{"mint":19,"orange":13},5,"...f... .ff.ff. f..g..f fg...gf ff.g..f .ff..f. ...f...",[[24,"mint","burst"]]],
      ["Candy Assortment",28,{"violet":17,"lemon":17,"mint":14},5,"",[]],
      ["Iced Edges",35,{"berry":23},6,"....... f.f.fff .f.f.f. ..fff.. ...f.f. f.f.f.f .......",[]],
      ["Mixed Trays",35,{"orange":17,"lemon":13,"mint":13},5,"...f... ..f.g.. .fg..f. fg.f.gf .ff.ff. ..g.g.. ...ff..",[[17,"orange","row"],[24,"lemon","column"]]],
      ["Frosted Path",21,{"violet":24},5,"....f.. ..f.f.. .ff.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Closing Order",30,{"blue":22,"mint":20},6,"....... fffgfff .f.f.f. ...gf.. .f.f.f. fffgf.f .......",[[25,"blue","row"],[18,"mint","rainbow"]]]
    ]],
    ["Cinnamon Quay 157","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",20,{"orange":22},5,"....... .f...f. ..f.... ...f... ..f.f.. .f...f. .f.....",[]],
      ["Candy Assortment",31,{"lemon":17,"berry":13,"mint":16},6,"",[]],
      ["Counter Order",21,{"lemon":24,"berry":17},5,"",[]],
      ["Iced Edges",29,{"mint":25},5,".f...f. f.f.f.f ..f.f.. ..f.... ..f.f.. f.f.f.f .f...f.",[]],
      ["Special Delivery",22,{"violet":23,"blue":17},6,"",[[25,"violet","row"],[24,"blue","burst"]]],
      ["Sugar Glass",41,{"berry":18,"orange":15},6,"....... .fgf... .f.f... ..fgf.. ...f.f. ...fg.. .....f.",[]],
      ["Mixed Trays",33,{"violet":18,"lemon":16,"berry":12},5,".f...f. .ff.fff .f...f. .g.gfg. .f...f. .ff.ff. .f...f.",[[24,"violet","burst"]]],
      ["Closing Order",33,{"blue":23,"violet":17},6,"....... ffgfgf. .f...f. ...g.f. .f...f. .fgfgf. .......",[[23,"blue","column"],[24,"violet","row"]]]
    ]],
    ["Citrus Tasting Court 158","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",21,{"lemon":23,"berry":19},5,"",[]],
      ["Sugar Glass",32,{"lemon":20,"blue":13},6,"...f... ...f... ..fff.. .ffgff. ..fff.. ....... ...f...",[]],
      ["Special Delivery",33,{"blue":22,"lemon":21},6,"",[[24,"blue","rainbow"]]],
      ["Frosted Path",21,{"violet":24},5,"....... .f..... fffffff ....... fffffff ....... .......",[]],
      ["Mixed Trays",33,{"berry":13,"lemon":12,"mint":14},5,"....... .ff.fff .g...g. .f.g.f. .g...g. .fffff. .......",[[17,"berry","row"],[24,"lemon","column"]]],
      ["Iced Edges",22,{"mint":22},5,"....... ....... ff.f.ff f..f.ff ff.f.ff ....... .......",[]],
      ["Candy Assortment",27,{"violet":17,"blue":18,"berry":15},6,"",[]],
      ["Closing Order",29,{"lemon":22,"violet":18},5,"...f... ...ff.. ..fff.. ..fgff. ..fff.. ...f... ...f...",[[31,"lemon","column"],[30,"violet","rainbow"]]]
    ]],
    ["Clover Orchard Court 159","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",22,{"lemon":23,"berry":20},5,"",[[25,"lemon","burst"],[23,"berry","burst"]]],
      ["Iced Edges",23,{"lemon":25},5,"f.....f .f...f. ..f.... ....... ..f.f.. .f...f. ff....f",[[24,"lemon","rainbow"]]],
      ["Candy Assortment",26,{"orange":17,"violet":18,"berry":16},5,"",[]],
      ["Frosted Path",18,{"mint":21},4,"..fff.. ..f.f.. ...f... ..fff.. ....... ..f.f.. ..ff...",[]],
      ["Counter Order",20,{"mint":24,"violet":22},4,"",[]],
      ["Mixed Trays",35,{"orange":13,"blue":12,"mint":14},6,"...ff.. ..fgf.. .fg.fg. f..f... .gf.fg. ..fgf.. ...f...",[[17,"orange","column"],[24,"blue","burst"]]],
      ["Sugar Glass",27,{"mint":19,"lemon":18},6,"...f... ...f... ..fff.. .ffgff. ..ffff. ...f... ...f...",[[17,"mint","column"],[18,"lemon","rainbow"]]],
      ["Closing Order",31,{"lemon":24,"mint":19},5,"....... .fgfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. .......",[[24,"lemon","rainbow"]]]
    ]],
    ["Cocoa Tasting Court 160","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",27,{"mint":23,"lemon":20},5,"",[]],
      ["Frosted Path",23,{"berry":23},5,"....... ff..... ....... .fff.ff ....... ...fff. .......",[]],
      ["Candy Assortment",29,{"lemon":15,"orange":14,"blue":13},6,"",[]],
      ["Sugar Glass",28,{"blue":18,"lemon":13},6,"...f... ..fg... .gf.gf. f..f..f .gf.fg. ..fgf.. ...f...",[]],
      ["Special Delivery",34,{"mint":24,"lemon":19},6,"",[[24,"mint","rainbow"]]],
      ["Iced Edges",25,{"orange":25},5,"....... ....... fffffff ....... .ffffff .f..... .......",[[24,"orange","burst"]]],
      ["Mixed Trays",34,{"berry":14,"violet":17,"mint":13},5,".f....f ....... ...g... ..ggg.. ...g... ....... f.....f",[[24,"berry","burst"]]],
      ["Closing Order",35,{"orange":26,"lemon":19},6,"...f... ....... ..fff.. .ffgff. ..fff.. ...f... ...f...",[[17,"orange","column"],[16,"lemon","rainbow"]]]
    ]],
    ["Cream Orchard Court 161","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",23,{"orange":23},5,"....... .f...f. ....f.. ...f... ..f.f.. .ff..f. .......",[]],
      ["Candy Assortment",27,{"mint":16,"lemon":13,"violet":13},5,"",[]],
      ["Counter Order",23,{"berry":22,"lemon":20},5,"",[]],
      ["Iced Edges",25,{"orange":22},5,"..fff.. ..fff.. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Special Delivery",30,{"lemon":22,"violet":20},6,"",[[32,"lemon","row"],[16,"violet","column"]]],
      ["Sugar Glass",41,{"berry":23,"orange":13},6,"...f... ..f.g.. .fgfff. fg.f.gf .ff.ff. ..g.g.. .......",[]],
      ["Mixed Trays",36,{"lemon":13,"blue":14,"orange":11},6,".....f. .fffff. .g...g. .f.g.f. .g...g. .ffff.. .......",[[24,"lemon","burst"]]],
      ["Closing Order",31,{"berry":23,"violet":17},6,"....... ...f... f.fff.. fffgfff ..fff.. ...f... .......",[[23,"berry","burst"],[25,"violet","burst"]]]
    ]],
    ["Fig Quay 162","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",26,{"berry":23,"violet":22},5,"",[]],
      ["Sugar Glass",29,{"lemon":20,"violet":14},6,"....... ...fgf. ...f.f. ..fgf.. .f.f... ..gf... .......",[]],
      ["Special Delivery",24,{"violet":25,"berry":17},5,"",[[24,"violet","burst"]]],
      ["Frosted Path",19,{"berry":24},4,"...f.f. ...f.f. .....f. ...f.f. ...f... .f.f... .f.....",[]],
      ["Mixed Trays",33,{"berry":17,"violet":14,"lemon":13},5,"....... f.f.f.f .g.f.g. ..fgf.. .g...gf f.f.f.f .......",[[17,"berry","burst"],[31,"violet","burst"]]],
      ["Iced Edges",32,{"violet":22},6,"f.....f ....... ...f... ..fff.. ..ff... ....... f......",[[25,"violet","burst"],[24,"mint","burst"]]],
      ["Candy Assortment",28,{"violet":19,"mint":15,"orange":16},6,"",[]],
      ["Closing Order",31,{"berry":26,"violet":19},5,"....... f.f.f.f fg.f.g. ..fgf.. .g.f.g. f.f...f .......",[[24,"berry","rainbow"]]]
    ]],
    ["Ginger Orchard Court 163","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",21,{"berry":22,"violet":21},5,"",[[31,"berry","burst"],[24,"violet","burst"]]],
      ["Iced Edges",34,{"mint":24},6,"f.....f .f...f. ..f.f.. ....... ..f.f.. .f...f. f.....f",[]],
      ["Candy Assortment",30,{"blue":19,"lemon":17,"orange":14},6,"",[]],
      ["Frosted Path",32,{"violet":22},5,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f....",[]],
      ["Counter Order",25,{"orange":24,"lemon":20},5,"",[]],
      ["Mixed Trays",37,{"mint":17,"orange":12,"violet":10},6,"...ff.. ...f... ..fff.. ..fgff. ..fff.. ...f... ...f...",[[24,"mint","rainbow"]]],
      ["Sugar Glass",28,{"orange":21,"lemon":14},5,"f.....f ....... ...g... ..gggf. ...g... ....... ......f",[]],
      ["Closing Order",31,{"berry":24,"lemon":20},6,"...f... ..fgf.. .fg.fg. f.ff..f .gf.fg. ...gf.. ...f...",[[21,"berry","row"],[19,"lemon","column"]]]
    ]],
    ["Golden Quay 164","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",16,{"violet":23,"mint":19},4,"",[]],
      ["Frosted Path",30,{"lemon":20},5,"....... ..fff.. .f...f. .f...f. .f...f. ..ffff. .......",[]],
      ["Candy Assortment",29,{"lemon":16,"violet":17,"orange":15},5,"",[]],
      ["Sugar Glass",31,{"berry":19,"orange":13},6,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[]],
      ["Special Delivery",18,{"orange":22,"violet":16},5,"",[[25,"orange","column"],[24,"violet","row"]]],
      ["Iced Edges",46,{"lemon":21},6,"ff....f .f...f. ....f.. ....... ..f.f.. .f...f. f.....f",[]],
      ["Mixed Trays",46,{"orange":13,"mint":16,"berry":14},6,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ...gf.. .......",[[24,"orange","rainbow"]]],
      ["Closing Order",31,{"mint":24,"berry":19},5,"...f... ...f... ..fff.. .ffgf.. ..ffff. ...f... ...f...",[[32,"mint","row"],[16,"berry","column"]]]
    ]],
    ["Grape Tasting Court 165","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",25,{"violet":20,"mint":19},6,"",[[24,"violet","rainbow"]]],
      ["Counter Order",19,{"berry":22,"lemon":17},5,"",[]],
      ["Sugar Glass",47,{"mint":18,"lemon":14},6,"....... f...f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f ....f..",[]],
      ["Candy Assortment",31,{"lemon":18,"orange":16,"violet":13},6,"",[]],
      ["Iced Edges",28,{"blue":22},6,"....... ....... ff.f.ff f..f..f ff.f.ff ....... .......",[[31,"blue","row"],[24,"berry","column"]]],
      ["Mixed Trays",33,{"mint":13,"berry":15,"blue":14},6,"....... ..ffff. .gf..g. .f.g.f. .g...g. .fffff. .......",[[30,"mint","column"],[18,"berry","row"]]],
      ["Frosted Path",26,{"orange":24},5,"f...... ff..... ....... .f.f.ff ....... ...fff. .......",[]],
      ["Closing Order",28,{"mint":24,"berry":17},5,"....... .f.fff. .gf..g. .f.g.f. .g...g. .fffff. .......",[[24,"mint","burst"]]]
    ]],
    ["Guava Quay 166","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",16,{"lemon":20,"berry":18},4,"",[]],
      ["Sugar Glass",32,{"berry":19,"blue":18},6,".f..... ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[]],
      ["Special Delivery",29,{"violet":21,"orange":17},6,"",[[24,"violet","burst"]]],
      ["Frosted Path",21,{"mint":24},5,"....... .f...f. ..f.f.. ...f... ..fff.. .f..... .......",[]],
      ["Mixed Trays",35,{"mint":15,"violet":13,"blue":11},6,"...f.f. .f..ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[25,"mint","row"],[24,"violet","burst"]]],
      ["Iced Edges",25,{"orange":21},6,"....... ......f .f.f.ff f..f..f ff.f.ff ....... .......",[[23,"orange","row"],[16,"lemon","rainbow"]]],
      ["Candy Assortment",26,{"mint":16,"orange":14,"lemon":15},5,"",[]],
      ["Closing Order",32,{"violet":25,"lemon":22},6,".....f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[21,"violet","row"],[19,"lemon","column"]]]
    ]],
    ["Honey Tasting Court 167","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",28,{"violet":21,"orange":19},6,"",[[27,"violet","row"],[29,"orange","column"]]],
      ["Iced Edges",28,{"lemon":24},5,".....f. ..f.f.. .f.f.f. ..fff.. .f.f.f. ..f.f.. ff...f.",[]],
      ["Candy Assortment",29,{"violet":19,"berry":16,"mint":11},6,"",[]],
      ["Frosted Path",21,{"violet":23},5,"....... ff...f. ..f.... ...f... ..f.f.. .f...f. .......",[]],
      ["Counter Order",21,{"violet":24,"mint":19},5,"",[]],
      ["Mixed Trays",36,{"orange":14,"lemon":17,"violet":13},6,"....f.. .fffff. .g...g. .f.g.f. .g...g. .fff.f. .......",[[25,"orange","row"],[18,"lemon","rainbow"]]],
      ["Sugar Glass",39,{"lemon":18,"blue":14},6,"...f... ..f.g.. .fg.ff. fg.f.gf .ff.fff ..g.g.. ...f...",[[24,"lemon","rainbow"]]],
      ["Closing Order",42,{"lemon":26,"mint":22},6,"...f... ..fgf.. .fg.fg. f..f..f .gf.fgf ..fgf.. ...f...",[[21,"lemon","row"],[19,"mint","column"]]]
    ]],
    ["Juniper Orchard Court 168","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",20,{"orange":19,"berry":18},5,"",[]],
      ["Frosted Path",20,{"berry":19},5,"....... ....... ff.f.ff f..f..f ff.f..f ......f .......",[]],
      ["Candy Assortment",27,{"blue":14,"mint":15,"berry":12},6,"",[]],
      ["Sugar Glass",48,{"mint":21,"blue":18},6,".f...f. fff.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[24,"mint","burst"]]],
      ["Special Delivery",18,{"mint":23,"lemon":16},5,"",[[23,"mint","row"],[24,"lemon","burst"]]],
      ["Iced Edges",45,{"lemon":22},6,".f...f. ..f.f.. .f.f... ..fff.. .f.f.f. ..f.f.. .f...f.",[[18,"lemon","column"],[30,"violet","row"]]],
      ["Mixed Trays",45,{"violet":17,"mint":16,"lemon":13},6,"...f... ..fgf.. .fg.fg. f..f..f .gff.g. ..fgf.. ...f...",[[17,"violet","column"],[18,"mint","rainbow"]]],
      ["Closing Order",32,{"violet":23,"blue":22},6,"...f.f. .ff.f.. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[24,"violet","rainbow"]]]
    ]],
    ["Lavender Tasting Court 169","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",36,{"blue":25,"mint":18},6,"",[[25,"blue","row"],[32,"mint","rainbow"]]],
      ["Counter Order",24,{"berry":24,"mint":21},5,"",[]],
      ["Sugar Glass",36,{"orange":21,"violet":13},6,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f.f.",[]],
      ["Candy Assortment",31,{"orange":14,"lemon":15,"blue":14},6,"",[]],
      ["Iced Edges",35,{"orange":25},6,"....... ....... ff.ffff f..f..f f..f.ff ....... .......",[]],
      ["Mixed Trays",31,{"lemon":14,"orange":12,"violet":12},5,"....... ..g.g.. .ff.ff. .g...g. .ff.ff. ..gfgf. .......",[[24,"lemon","rainbow"]]],
      ["Frosted Path",23,{"mint":23},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f..... .......",[]],
      ["Closing Order",33,{"berry":26,"mint":21},6,"f.....f ....... ...g... ..ggg.. ...g... ....... .f....f",[[23,"berry","row"],[30,"mint","rainbow"]]]
    ]],
    ["Lemon Orchard Court 170","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",21,{"violet":23},5,"...f... ..fff.. .f...f. .f..... .f...f. ..fff.. .......",[]],
      ["Candy Assortment",30,{"lemon":17,"berry":15,"violet":13},6,"",[]],
      ["Counter Order",21,{"berry":20,"orange":22},5,"",[]],
      ["Iced Edges",38,{"blue":26},6,".f...f. f.f.f.f ..f.f.. ....... f.f.... f.f.f.f .f...f.",[]],
      ["Special Delivery",28,{"lemon":20,"blue":20},6,"",[[45,"lemon","column"],[9,"blue","row"]]],
      ["Sugar Glass",29,{"mint":19,"lemon":17},6,"..f.... .fgfgf. .f...f. .f.g.f. .....f. .fgfgf. .......",[]],
      ["Mixed Trays",35,{"violet":15,"lemon":14,"blue":14},6,"....... .fffff. .gf..g. .f.g.f. .g...g. .ffff.. .......",[[23,"violet","row"],[16,"lemon","rainbow"]]],
      ["Closing Order",31,{"mint":23,"blue":20},6,"....... f.f.f.f .g.f.gf ..fgf.. .g.f.g. f.f.f.f .......",[[17,"mint","column"],[24,"blue","burst"]]]
    ]],
    ["Lilac Quay 171","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",28,{"mint":24,"blue":16},6,"",[[17,"mint","burst"],[31,"blue","burst"]]],
      ["Iced Edges",41,{"violet":25},6,"f.....f .....f. .ff.f.. ....... ..f.f.. .f...f. f.....f",[]],
      ["Candy Assortment",31,{"lemon":16,"blue":13,"orange":15},6,"",[]],
      ["Frosted Path",20,{"berry":19},5,"....... .f...f. ..f.f.. ...f... ..f.... .f...f. .......",[]],
      ["Counter Order",19,{"lemon":25,"mint":21},4,"",[]],
      ["Mixed Trays",33,{"violet":13,"orange":15,"mint":12},5,"...f... ...f... ..ffff. .ffgff. ..fff.. ...f... .......",[[32,"violet","row"],[16,"orange","column"]]],
      ["Sugar Glass",35,{"berry":22,"orange":14},6,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.fff.. .......",[]],
      ["Closing Order",30,{"mint":22,"orange":17},5,"....... .ffff.. .g...g. .f.g.f. .g...g. .fffff. ..f....",[[31,"mint","burst"],[24,"orange","burst"]]]
    ]],
    ["Lime Orchard Court 172","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",20,{"violet":20,"mint":21},4,"",[]],
      ["Frosted Path",24,{"violet":21},5,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..fff.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",29,{"violet":17,"lemon":18,"berry":12},6,"",[]],
      ["Sugar Glass",25,{"lemon":23,"berry":18},5,"....... ...f... ..fff.. fffgfff ..ffff. ...f... .......",[]],
      ["Special Delivery",17,{"orange":23,"berry":16},5,"",[[25,"orange","column"],[24,"berry","row"]]],
      ["Iced Edges",26,{"berry":21},6,"...f... f.f.ff. f..f..f ff...ff f..f..f .ff.ff. ...f...",[[25,"berry","burst"],[23,"blue","burst"]]],
      ["Mixed Trays",35,{"lemon":15,"violet":14,"orange":10},5,".f...f. .ff.ff. .f...f. .gfgfg. .....f. .ff.ff. .ff..f.",[[17,"lemon","column"],[16,"violet","rainbow"]]],
      ["Closing Order",31,{"blue":22,"violet":20},6,"....... ...fgf. ...f.f. ..fgf.. .f.f... ffgf... .......",[[25,"blue","column"],[24,"violet","row"]]]
    ]],
    ["Maple Quay 173","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",28,{"violet":23,"orange":16},6,"",[[31,"violet","row"],[24,"orange","column"]]],
      ["Counter Order",25,{"berry":24,"lemon":19},5,"",[]],
      ["Sugar Glass",32,{"berry":23,"violet":15},6,"....f.. f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[24,"berry","rainbow"]]],
      ["Candy Assortment",27,{"mint":19,"lemon":13,"berry":11},6,"",[]],
      ["Iced Edges",34,{"blue":22},6,"ff....f .f..... ..f.f.. ....... ..f.f.. .f...f. f.....f",[[23,"blue","burst"],[24,"berry","burst"]]],
      ["Mixed Trays",35,{"violet":16,"mint":14,"orange":15},5,"f.....f ....... ...gf.. ..ggg.. ...g... ....... f.....f",[[25,"violet","burst"],[23,"mint","burst"]]],
      ["Frosted Path",20,{"violet":19},4,"....... .f...f. ....f.. ..ff... ..f.f.. .f...f. .......",[]],
      ["Closing Order",38,{"mint":27,"lemon":22},6,"......f ....... ...g... .fggg.. ...g... ....... f.....f",[[32,"mint","column"],[16,"lemon","row"]]]
    ]],
    ["Melon Tasting Court 174","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",22,{"violet":24},5,"...f... ..fff.. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",29,{"orange":17,"berry":14,"violet":15},5,"",[]],
      ["Counter Order",21,{"berry":20,"mint":21},5,"",[]],
      ["Iced Edges",29,{"berry":21},6,"f.....f .....f. .ff.f.. ....... ..f.f.. .f...f. f.....f",[]],
      ["Special Delivery",29,{"blue":20,"lemon":17},6,"",[[24,"blue","burst"]]],
      ["Sugar Glass",28,{"violet":18,"lemon":17},5,"...f... .ff.ff. ...g..f fgf..gf f..g..f .ff.ff. ...f...",[]],
      ["Mixed Trays",35,{"orange":13,"mint":14,"berry":15},5,".f..ff. .ff.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[27,"orange","row"],[29,"mint","column"]]],
      ["Closing Order",31,{"berry":26,"mint":21},6,"....... fffgfff ...f.f. ...gf.. .f.f.f. fffgfff .......",[[31,"berry","burst"],[24,"mint","burst"]]]
    ]],
    ["Mint Quay 175","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",16,{"lemon":22,"violet":17},4,"",[]],
      ["Sugar Glass",52,{"violet":22,"berry":18},6,"....... ..gfg.. .ff..f. .g...g. .ff.ff. ..gfg.. ...f...",[]],
      ["Special Delivery",30,{"blue":24,"lemon":20},6,"",[[24,"blue","rainbow"]]],
      ["Frosted Path",23,{"lemon":19},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Mixed Trays",33,{"berry":13,"violet":17,"orange":13},6,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. .......",[[24,"berry","rainbow"]]],
      ["Iced Edges",38,{"lemon":26},6,"f.....f .f...f. ..f.f.. ....... ..f.f.. ff...f. f.....f",[]],
      ["Candy Assortment",27,{"berry":17,"blue":16,"mint":13},6,"",[]],
      ["Closing Order",30,{"orange":23,"lemon":18},5,"....... ...fgf. ...f.f. ..fgf.. .f.f... .fgf... .......",[[24,"orange","rainbow"]]]
    ]],
    ["Mulberry Tasting Court 176","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",22,{"berry":22,"mint":18},5,"",[]],
      ["Frosted Path",19,{"berry":19},5,"....... ..fff.. .f...f. .f...f. .f..... ..fff.. .......",[]],
      ["Candy Assortment",30,{"berry":14,"violet":15,"lemon":15},6,"",[]],
      ["Sugar Glass",38,{"mint":21,"violet":18},6,"..ff... ...gf.. .gf.fg. f..f..f .gf.gf. ..fgf.. ...f...",[]],
      ["Special Delivery",29,{"lemon":20,"violet":18},6,"",[[24,"lemon","burst"]]],
      ["Iced Edges",47,{"mint":24},6,"ff....f .....f. ..f.f.. ....... ..f.f.. .f...f. f.....f",[]],
      ["Mixed Trays",33,{"lemon":15,"blue":15,"violet":12},6,"....... ...f... ..fff.. fffgfff ..fff.. ...f... ...f...",[[25,"lemon","row"],[18,"blue","rainbow"]]],
      ["Closing Order",29,{"violet":24,"blue":20},6,"....... .fgf... .f.f... ..fgf.. ...f.ff ....gf. .......",[[27,"violet","row"],[29,"blue","column"]]]
    ]],
    ["Nectar Orchard Court 177","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",21,{"mint":20,"lemon":20},6,"",[[23,"mint","row"],[16,"lemon","rainbow"]]],
      ["Counter Order",26,{"lemon":24,"berry":19},5,"",[]],
      ["Sugar Glass",33,{"blue":21,"orange":13},6,"...f... .ff.ff. f.fg..f fg...gf f..g..f .ff.ff. ...f...",[]],
      ["Candy Assortment",28,{"mint":16,"lemon":14,"violet":15},6,"",[]],
      ["Iced Edges",35,{"mint":24},6,"..fff.. ...f.f. .f...f. f.f.fff .f...f. .f.f.f. ..fff..",[[21,"mint","row"],[33,"orange","column"]]],
      ["Mixed Trays",37,{"mint":15,"violet":15,"orange":10},6,"....... f.f.f.f .g.f.gf ..fgf.. .g.f.g. f.f.f.f .......",[[31,"mint","column"],[32,"violet","rainbow"]]],
      ["Frosted Path",21,{"berry":24},4,"..fff.. ..f.f.. ....... ..f.f.. ....... ..fff.. ..fff..",[]],
      ["Closing Order",31,{"lemon":25,"violet":21},5,"...f... ..fgf.. .gf.gf. f..f..f .gf.fg. ..fgf.. ...ff..",[[24,"lemon","rainbow"]]]
    ]],
    ["Orange Tasting Court 178","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",18,{"mint":24},4,"....... ....... ff.f.ff f..f..f ff.f.ff ...f... .......",[]],
      ["Candy Assortment",30,{"lemon":15,"violet":15,"blue":15},6,"",[]],
      ["Counter Order",21,{"orange":23,"berry":20},5,"",[]],
      ["Iced Edges",24,{"violet":22},5,"f.....f .f...f. ..f.f.. ....... ..f.f.. .f...f. f.....f",[]],
      ["Special Delivery",17,{"mint":21,"orange":16},5,"",[[23,"mint","column"],[24,"orange","row"]]],
      ["Sugar Glass",30,{"lemon":22,"orange":15},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f.....f",[]],
      ["Mixed Trays",48,{"berry":15,"orange":13,"mint":15},6,"...f... ..g.f.. .fffgf. fg.f.gf .ff.ff. ..g.g.. ...f...",[[24,"berry","burst"]]],
      ["Closing Order",28,{"orange":26,"mint":19},5,"....... fffgfff .f.f.ff ...g... .f.f.f. f.fgfff .......",[[30,"orange","column"],[18,"mint","row"]]]
    ]],
    ["Orchid Orchard Court 179","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",20,{"orange":23,"lemon":19},5,"",[]],
      ["Sugar Glass",41,{"orange":23,"lemon":17},6,"...f... ..fgf.. .gf.fg. ff....f .gf.gf. ..fgf.. ...f...",[[31,"orange","column"],[24,"lemon","burst"]]],
      ["Special Delivery",25,{"orange":21,"berry":21},6,"",[[31,"orange","column"],[24,"berry","burst"]]],
      ["Frosted Path",20,{"berry":20},5,"....... ...ff.. .f...f. .f...f. .ff..f. ..fff.. .......",[]],
      ["Mixed Trays",36,{"orange":16,"blue":14,"violet":10},6,"....... f.f...f .g.f.g. ..fgf.. .g.ffg. f.f.f.f .......",[[17,"orange","column"],[16,"blue","rainbow"]]],
      ["Iced Edges",23,{"lemon":21},5,".f...f. ..f.f.. .f.f... ..fff.. .f.f.f. ..f.ff. .f...f.",[]],
      ["Candy Assortment",26,{"lemon":15,"berry":16,"mint":16},5,"",[]],
      ["Closing Order",30,{"orange":23,"blue":21},6,"..fff.. .f.g.f. .f..... f.g.g.f .f...f. .f.g.f. ..fff..",[[31,"orange","column"],[30,"blue","rainbow"]]]
    ]],
    ["Peach Quay 180","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",21,{"mint":21,"lemon":18},5,"",[[23,"mint","row"],[24,"lemon","burst"]]],
      ["Iced Edges",30,{"berry":25},6,".f...f. f.f.f.f ..f.f.. ....... ..f.f.. f.f.f.f ff...f.",[[31,"berry","burst"],[17,"mint","burst"]]],
      ["Candy Assortment",26,{"berry":17,"lemon":14,"mint":14},5,"",[]],
      ["Frosted Path",19,{"lemon":21},4,"....... ..fff.. .f...f. .f...f. .....f. ..ffff. .......",[]],
      ["Counter Order",22,{"violet":22,"mint":19},5,"",[]],
      ["Mixed Trays",32,{"violet":14,"berry":15,"orange":12},5,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. ff...f.",[[23,"violet","row"],[24,"berry","burst"]]],
      ["Sugar Glass",30,{"violet":19,"mint":18},6,"....... .fgfgf. .ff..f. ...g.f. .f...f. .fgfgf. .......",[]],
      ["Closing Order",28,{"lemon":25,"mint":17},5,"..f.... .ffff.. .g...g. .f.g.f. .g...g. .fffff. .......",[[23,"lemon","row"],[24,"mint","burst"]]]
    ]],
    ["Pear Orchard Court 181","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",22,{"orange":23,"blue":18},6,"",[[17,"orange","column"],[16,"blue","rainbow"]]],
      ["Counter Order",20,{"lemon":20,"orange":20},5,"",[]],
      ["Sugar Glass",34,{"lemon":19,"orange":18},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[]],
      ["Candy Assortment",27,{"orange":14,"violet":18,"blue":12},6,"",[]],
      ["Iced Edges",49,{"berry":24},6,".f...f. ..f.f.. .f.f.ff ..fff.. .f.f.f. ..f.f.. .f...f.",[]],
      ["Mixed Trays",48,{"lemon":13,"violet":14,"berry":14},6,"....... ...fgf. ...f.f. ..fgf.. .f.f... .fgf... .......",[[24,"lemon","rainbow"]]],
      ["Frosted Path",20,{"mint":21},4,"...f... ...fff. .....f. ...f.f. ...f... ...f... .f.....",[]],
      ["Closing Order",32,{"mint":26,"violet":20},6,"....... .fffff. .g...g. .f.g... .g...g. .fffff. ...f...",[[45,"mint","column"],[11,"violet","row"]]]
    ]],
    ["Plum Quay 182","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",20,{"berry":22},5,"....... .f...f. ....f.. ...f... ..f.f.. .f...f. .....f.",[]],
      ["Candy Assortment",29,{"berry":14,"orange":17,"blue":14},6,"",[]],
      ["Counter Order",23,{"mint":23,"berry":21},5,"",[]],
      ["Iced Edges",24,{"violet":22},5,"..fff.. .f.fff. .f...f. f.f.f.f .f...f. .f.f.f. ..fff..",[[31,"violet","column"],[30,"mint","rainbow"]]],
      ["Special Delivery",27,{"lemon":21,"blue":16},6,"",[[24,"lemon","rainbow"]]],
      ["Sugar Glass",33,{"mint":18,"violet":14},6,"f.....f ....... ...g... ..ggg.. ...g... ...f... f.....f",[[23,"mint","burst"],[24,"violet","burst"]]],
      ["Mixed Trays",41,{"blue":15,"mint":16,"lemon":11},6,"f.....f ....... ...g... ..ggg.. ..fg... ....... f.....f",[[25,"blue","column"],[24,"mint","row"]]],
      ["Closing Order",32,{"mint":26,"lemon":17},6,"....... ..ffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[3,"mint","column"],[37,"lemon","row"]]]
    ]],
    ["Poppy Tasting Court 183","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",23,{"orange":21,"lemon":21},5,"",[]],
      ["Sugar Glass",30,{"mint":21,"blue":18},6,"....... .fgfgf. .f..f.. .f.g.f. .f...f. .fgfgf. .......",[]],
      ["Special Delivery",28,{"blue":22,"violet":19},6,"",[[17,"blue","burst"],[31,"violet","burst"]]],
      ["Frosted Path",29,{"mint":22},5,"....... ..f.... fffffff ....... ffff.ff ....... .......",[]],
      ["Mixed Trays",34,{"violet":18,"mint":12,"blue":13},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f......",[[24,"violet","rainbow"]]],
      ["Iced Edges",24,{"lemon":24},5,"....... f...... f..f.ff f..f..f ff.f.ff ....... .......",[]],
      ["Candy Assortment",31,{"orange":17,"lemon":14,"mint":14},6,"",[]],
      ["Closing Order",38,{"blue":22,"berry":21},6,"....... ...f... ..fff.. f.fgfff .ffff.. ...f... .......",[[24,"blue","rainbow"]]]
    ]],
    ["Quince Quay 184","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",27,{"blue":25,"berry":16},6,"",[[17,"blue","burst"],[24,"berry","burst"]]],
      ["Iced Edges",25,{"orange":21},5,"f.....f .....ff ..f.f.. ....... ..f.f.. .f...f. f.....f",[[3,"orange","column"],[37,"mint","row"]]],
      ["Candy Assortment",28,{"berry":19,"violet":14,"mint":14},6,"",[]],
      ["Frosted Path",18,{"violet":19},5,"....... ..fff.. .f...f. .....f. .f...f. ..fff.. .......",[]],
      ["Counter Order",24,{"mint":24,"orange":17},5,"",[]],
      ["Mixed Trays",36,{"lemon":17,"violet":16,"blue":13},6,"f.....f ....... ...g... ..ggg.. ...gf.. ....... f......",[[25,"lemon","row"],[18,"violet","rainbow"]]],
      ["Sugar Glass",30,{"blue":21,"mint":16},6,".f...f. ..g.g.. .f.f.ff ..fgf.. .f.f.f. ..g.g.. .f...f.",[[25,"blue","row"],[18,"mint","rainbow"]]],
      ["Closing Order",32,{"blue":27,"berry":18},6,"....... ...gf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[[25,"blue","column"],[24,"berry","row"]]]
    ]],
    ["Raspberry Tasting Court 185","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",25,{"violet":21,"berry":22},5,"",[]],
      ["Frosted Path",18,{"berry":23},5,"..fff.. ..f.f.. ....... ..fff.. ....... ..f.... .ffff..",[]],
      ["Candy Assortment",31,{"mint":18,"orange":14,"blue":14},6,"",[]],
      ["Sugar Glass",37,{"violet":23,"lemon":17},6,"....... ...fgf. .....f. ..fgff. .f.f... .fgf... .......",[]],
      ["Special Delivery",29,{"berry":23,"violet":18},6,"",[[24,"berry","rainbow"]]],
      ["Iced Edges",38,{"orange":26},6,"...f... .ff.ff. ...f..f ff..fff f..f..f .ff.ff. ...f...",[]],
      ["Mixed Trays",34,{"orange":13,"violet":13,"lemon":12},5,"..f.... ...gf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[[17,"orange","column"],[16,"violet","rainbow"]]],
      ["Closing Order",37,{"berry":27,"blue":19},6,"....... ..f.f.f .g.f.g. ..fgf.. .g.ffg. f.f.f.f .......",[[27,"berry","row"],[15,"blue","column"]]]
    ]],
    ["Rose Orchard Court 186","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",21,{"lemon":21},5,"..f.f.. ..f.... ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",28,{"violet":16,"blue":15,"mint":15},6,"",[]],
      ["Counter Order",26,{"violet":24,"lemon":21},5,"",[]],
      ["Iced Edges",30,{"mint":22},6,"..fff.. .f.f.f. .f...f. f.f.fff .f...f. .f.f... ..fff..",[]],
      ["Special Delivery",33,{"berry":25,"lemon":17},6,"",[[24,"berry","rainbow"]]],
      ["Sugar Glass",25,{"mint":18,"lemon":15},5,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. .ffgf.. .......",[[21,"mint","row"],[33,"lemon","column"]]],
      ["Mixed Trays",37,{"berry":15,"orange":14,"mint":12},6,"...f... ..g.f.. .ff.gf. fg.f.gf .ff.ff. ..g.g.. ...f...",[[25,"berry","row"],[32,"orange","rainbow"]]],
      ["Closing Order",30,{"orange":25,"mint":19},6,"....... fff.... .g..... .ffgff. ...f.g. ....ff. .......",[[25,"orange","burst"],[23,"mint","burst"]]]
    ]],
    ["Saffron Tasting Court 187","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",23,{"berry":24,"mint":19},5,"",[]],
      ["Sugar Glass",24,{"berry":23,"lemon":16},5,"....... .ffffff .g...g. .f.g.f. .g...g. .fffff. .......",[[16,"berry","column"],[32,"lemon","row"]]],
      ["Special Delivery",18,{"orange":23,"violet":17},5,"",[[25,"orange","row"],[24,"violet","burst"]]],
      ["Frosted Path",24,{"berry":22},5,"....... ..f.f.. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Mixed Trays",37,{"lemon":16,"violet":16,"orange":13},6,"......f ....... ...g... ..ggg.. ...g... ......f f.....f",[[23,"lemon","burst"],[25,"violet","burst"]]],
      ["Iced Edges",29,{"blue":24},6,"..fff.. ..f.... ....... .ffff.. ....... ..f.f.. ..fff..",[[23,"blue","column"],[24,"berry","row"]]],
      ["Candy Assortment",28,{"berry":19,"blue":13,"mint":15},6,"",[]],
      ["Closing Order",54,{"mint":27,"violet":22},6,"....... fffgfff .f.f.f. ...g... ...f.f. fffgfff .......",[[24,"mint","burst"]]]
    ]],
    ["Sherbet Orchard Court 188","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",21,{"berry":25,"orange":21},5,"",[[31,"berry","burst"],[24,"orange","burst"]]],
      ["Iced Edges",41,{"lemon":25},6,".....ff ....... ...f... ..fff.. ...f... ....... f.....f",[]],
      ["Candy Assortment",27,{"violet":15,"blue":13,"mint":15},6,"",[]],
      ["Frosted Path",18,{"orange":19},5,"....... .f...f. ..f.f.. ..ff... ....f.. .f...f. .......",[]],
      ["Counter Order",18,{"mint":23,"lemon":19},4,"",[]],
      ["Mixed Trays",35,{"mint":14,"orange":13,"berry":10},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[24,"mint","rainbow"]]],
      ["Sugar Glass",40,{"violet":19,"mint":17},6,"....... fffgfff .f.f.f. ...g... .f...f. fffgfff .......",[]],
      ["Closing Order",38,{"violet":27,"mint":17},5,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.ff ...ff..",[[24,"violet","burst"]]]
    ]],
    ["Sparkling Quay 189","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",17,{"mint":21,"lemon":22},4,"",[]],
      ["Frosted Path",29,{"mint":22},5,"..f.f.. ..f.f.. ..f.f.. .ff.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",26,{"berry":15,"violet":13,"lemon":16},5,"",[]],
      ["Sugar Glass",24,{"violet":18,"mint":15},5,"....... fffgfff .f.f.f. ..fg... .f.f.f. f.fgfff .......",[[25,"violet","burst"],[23,"mint","burst"]]],
      ["Special Delivery",29,{"blue":22,"violet":16},6,"",[[17,"blue","column"],[16,"violet","rainbow"]]],
      ["Iced Edges",26,{"violet":26},6,"..ff... ..f.f.. ....... ..fff.. ....... ..f.ff. ..fff..",[[25,"violet","column"],[24,"orange","row"]]],
      ["Mixed Trays",35,{"violet":15,"orange":17,"mint":15},5,"f.....f f...... ...g... ..ggg.. ...g... ....... f.....f",[[24,"violet","rainbow"]]],
      ["Closing Order",48,{"lemon":26,"berry":20},6,"...f... ..g.f.. .ff.gf. fg.f.gf .ff.fff ..g.g.. ...f...",[[24,"lemon","rainbow"]]]
    ]],
    ["Strawberry Orchard Court 190","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",32,{"berry":22,"mint":18},6,"",[[25,"berry","burst"],[24,"mint","burst"]]],
      ["Counter Order",20,{"mint":24,"berry":18},5,"",[]],
      ["Sugar Glass",26,{"violet":20,"lemon":16},5,"....... .ff.... .g.f... .ffgff. .....g. ....fff .......",[]],
      ["Candy Assortment",28,{"mint":19,"orange":14,"blue":14},6,"",[]],
      ["Iced Edges",29,{"orange":21},5,".f...f. f.....f .ff.ff. ....f.. .ff..f. f.....f .f...f.",[]],
      ["Mixed Trays",35,{"orange":15,"violet":13,"mint":12},6,"...f... ...f... ..fff.. .ffgfff ..f.f.. ...f... ...f...",[[31,"orange","column"],[30,"violet","rainbow"]]],
      ["Frosted Path",30,{"orange":24},5,"....... .f...f. ....f.. ...f... ..f.f.. ff...f. .......",[]],
      ["Closing Order",31,{"lemon":22,"mint":19},6,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff..f. ...ff..",[[23,"lemon","row"],[24,"mint","burst"]]]
    ]],
    ["Sugar Quay 191","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",23,{"orange":23,"lemon":18},5,"",[]],
      ["Sugar Glass",40,{"orange":20,"lemon":13},6,"....... f.f.f.f .g.f.gf ..fgf.. .g.f.g. f.f.f.f .......",[]],
      ["Special Delivery",24,{"lemon":23,"orange":18},6,"",[[25,"lemon","column"],[24,"orange","row"]]],
      ["Frosted Path",24,{"mint":23},5,"....... ....... .f.f.ff f..f..f ff.f.ff ....... .......",[]],
      ["Mixed Trays",42,{"orange":15,"blue":16,"mint":13},6,"...f... ..f.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[18,"orange","column"],[30,"blue","row"]]],
      ["Iced Edges",39,{"orange":24},6,"..fff.. .f.f.f. .f..... f.f.fff .f...f. .f.f.f. ..fff..",[]],
      ["Candy Assortment",29,{"orange":14,"blue":13,"lemon":13},6,"",[]],
      ["Closing Order",30,{"violet":23,"lemon":20},6,"...f... .ff.ff. f..g..f fg...g. f..g..f .ff.ff. ...ff..",[[25,"violet","row"],[18,"lemon","rainbow"]]]
    ]],
    ["Tangerine Tasting Court 192","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",32,{"blue":24,"violet":20},6,"",[[23,"blue","burst"],[25,"violet","burst"]]],
      ["Iced Edges",23,{"orange":24},5,".ff.... ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",28,{"violet":16,"orange":16,"berry":16},5,"",[]],
      ["Frosted Path",21,{"berry":23},4,"..fff.. ..f.f.. ....... ..ffff. ....... ..f.f.. ..f.f..",[]],
      ["Counter Order",21,{"mint":20,"lemon":20},5,"",[]],
      ["Mixed Trays",32,{"orange":17,"mint":17,"lemon":13},5,"f...... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[31,"orange","column"],[24,"mint","burst"]]],
      ["Sugar Glass",30,{"mint":21,"violet":13},6,"...f... ..fgf.. .gfffg. f..f..f .fg.fg. ..fgf.. ...f...",[]],
      ["Closing Order",30,{"orange":26,"violet":20},6,"....... ....f.. ..ff.g. .ffgff. .g.f... .ff.... .......",[[31,"orange","burst"],[24,"violet","burst"]]]
    ]],
    ["Toffee Quay 193","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",20,{"mint":21,"lemon":17},4,"",[]],
      ["Frosted Path",23,{"lemon":23},5,"....... ....... ff.f.ff f..f..f ff.f.ff ....... .......",[]],
      ["Candy Assortment",29,{"mint":14,"lemon":16,"berry":13},6,"",[]],
      ["Sugar Glass",25,{"orange":19,"berry":18},5,"....... ..gfg.. .ff.ff. .g...gf .ff..f. ..gfg.. .......",[]],
      ["Special Delivery",23,{"violet":22,"mint":16},6,"",[[17,"violet","row"],[24,"mint","column"]]],
      ["Iced Edges",41,{"blue":22},6,"....... .ff.ff. f..f..f ff...ff f..f.ff .ff.ff. ...f...",[]],
      ["Mixed Trays",37,{"mint":16,"berry":17,"lemon":15},6,"....... ...fgf. .....f. ..fgff. .f.f... .fgf... .......",[[25,"mint","burst"],[24,"berry","burst"]]],
      ["Closing Order",27,{"berry":27,"mint":19},5,"....... .ffff.. .g...g. .f.g.f. .g...g. .fffff. ....f..",[[23,"berry","burst"],[25,"mint","burst"]]]
    ]],
    ["Vanilla Tasting Court 194","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",32,{"orange":21,"lemon":21},6,"",[[17,"orange","row"],[24,"lemon","column"]]],
      ["Counter Order",23,{"lemon":24,"violet":22},5,"",[]],
      ["Sugar Glass",35,{"blue":18,"violet":16},6,"..fff.. ff.g.f. .f...f. ..g.g.f .f...f. .f.g.f. ..fff..",[[23,"blue","column"],[24,"violet","row"]]],
      ["Candy Assortment",27,{"violet":14,"lemon":14,"berry":15},6,"",[]],
      ["Iced Edges",30,{"mint":24},6,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ....f.. ..fff..",[[23,"mint","burst"],[25,"orange","burst"]]],
      ["Mixed Trays",37,{"blue":15,"berry":17,"orange":14},6,"....... ....ff. ...ffg. .ffg.f. .g.f... .ff.... .......",[[31,"blue","burst"],[24,"berry","burst"]]],
      ["Frosted Path",25,{"berry":24},5,"..fff.. ..f.f.. ....... ..f.ff. ....... ..f.f.. ..fff..",[]],
      ["Closing Order",32,{"berry":26,"mint":19},6,"....... ..gfg.. .ff.f.f .g...g. .ff.ff. ..gfg.. .......",[[24,"berry","burst"]]]
    ]],
    ["Violet Orchard Court 195","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",19,{"violet":23},4,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..fff.. ..f.f..",[]],
      ["Candy Assortment",29,{"orange":16,"lemon":13,"violet":11},5,"",[]],
      ["Counter Order",22,{"violet":22,"berry":20},5,"",[]],
      ["Iced Edges",25,{"mint":22},6,"f.....f .f...f. ..f.f.. ....... ..f.f.. ff...f. f......",[[17,"mint","column"],[18,"berry","rainbow"]]],
      ["Special Delivery",31,{"orange":25,"berry":18},6,"",[[30,"orange","column"],[18,"berry","row"]]],
      ["Sugar Glass",24,{"berry":19,"orange":14},5,".f..... .ff.ff. .g...g. .f.g.f. .g...g. .fffff. .......",[]],
      ["Mixed Trays",34,{"mint":17,"violet":17,"blue":10},6,"...f... ..fgf.. .gf..g. f..f..f .gf.gf. ..fgf.. ...f...",[[31,"mint","column"],[30,"violet","rainbow"]]],
      ["Closing Order",30,{"mint":25,"berry":20},5,"ff...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[31,"mint","column"],[30,"berry","rainbow"]]]
    ]],
    ["Wafer Tasting Court 196","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",33,{"berry":25,"lemon":21},6,"",[[23,"berry","row"],[16,"lemon","rainbow"]]],
      ["Iced Edges",30,{"blue":24},6,"...f... .ff..f. ff.f..f ff...ff f..f..f .ff.ff. ...f...",[[17,"blue","burst"],[24,"berry","burst"]]],
      ["Candy Assortment",29,{"orange":14,"mint":15,"blue":14},6,"",[]],
      ["Frosted Path",21,{"lemon":22},5,"....... ..ff... .f...f. .f...f. .ff..f. ..fff.. .......",[]],
      ["Counter Order",27,{"violet":23,"lemon":20},5,"",[]],
      ["Mixed Trays",33,{"lemon":16,"orange":17,"berry":11},5,"...f... ...f... ..fff.. .ffgff. ...ff.. ...f... ...f...",[[31,"lemon","column"],[32,"orange","rainbow"]]],
      ["Sugar Glass",35,{"blue":23,"lemon":15},6,"....... .fgfgf. ff...f. .f.g.f. .f...f. .fgfgf. .......",[]],
      ["Closing Order",28,{"mint":25,"orange":18},5,"...f... .ff.fff f..g..f fg...g. f..g..f .ff.ff. ...f...",[[25,"mint","burst"],[23,"orange","burst"]]]
    ]],
    ["Walnut Orchard Court 197","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",22,{"violet":19,"berry":17},5,"",[]],
      ["Frosted Path",17,{"berry":23},4,"...f... .....f. .....f. ...f.f. ...f... .f.f... .f.....",[]],
      ["Candy Assortment",29,{"orange":19,"lemon":15,"mint":16},5,"",[]],
      ["Sugar Glass",27,{"violet":21,"berry":17},5,"....... ...fgf. ..ff.f. ..fgf.. .f.f... .fgf... .......",[]],
      ["Special Delivery",35,{"orange":21,"lemon":17},6,"",[[16,"orange","column"],[32,"lemon","row"]]],
      ["Iced Edges",29,{"violet":23},6,"..fff.. .f.f.f. .f...f. f.f.f.f .f...f. ff.f.f. ..fff..",[[16,"violet","row"],[32,"blue","column"]]],
      ["Mixed Trays",33,{"mint":15,"berry":12,"violet":13},5,"...f... .ff.ff. f..g..f fg...gf f..g..f .ffff.. ...f...",[[23,"mint","row"],[16,"berry","rainbow"]]],
      ["Closing Order",30,{"violet":26,"mint":17},5,"...f... .ff.ff. ...g..f fg...gf f..g.ff .ff.ff. ...f...",[[25,"violet","row"],[32,"mint","rainbow"]]]
    ]],
    ["Willow Quay 198","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",34,{"lemon":24,"orange":21},6,"",[[24,"lemon","rainbow"]]],
      ["Counter Order",20,{"berry":23,"mint":18},5,"",[]],
      ["Sugar Glass",26,{"berry":22,"orange":18},5,"....... ..fgf.. .g..fg. .f...f. .gf.fg. ..fgf.. .......",[]],
      ["Candy Assortment",30,{"orange":17,"mint":17,"berry":11},6,"",[]],
      ["Iced Edges",25,{"berry":21},6,".f...f. .ff.f.. .f.f.f. ..fff.. .f.f.f. ..f.f.. .....f.",[[24,"berry","rainbow"]]],
      ["Mixed Trays",35,{"violet":14,"blue":17,"mint":14},6,"f.....f ....... ...g... .fggg.. ...g... ....... ......f",[[17,"violet","column"],[16,"blue","rainbow"]]],
      ["Frosted Path",24,{"berry":22},5,"..fff.. ..f.f.. ....... ..ff... ....... ..f.f.. ..fff..",[]],
      ["Closing Order",30,{"blue":23,"mint":17},6,"....... ...fgf. ...f.f. ..fgf.. ff.f... .fgf... .......",[[17,"blue","burst"],[31,"mint","burst"]]]
    ]],
    ["Winter Orchard Court 199","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",24,{"violet":20},5,"....... ....... ff.f.ff f.....f ff.f.ff ....... .......",[]],
      ["Candy Assortment",26,{"violet":18,"mint":15,"berry":12},5,"",[]],
      ["Counter Order",23,{"berry":23,"lemon":19},5,"",[]],
      ["Iced Edges",40,{"orange":24},6,"....... ....... f..f.ff f..f..f ffff.ff ....... .......",[]],
      ["Special Delivery",19,{"mint":23,"berry":16},5,"",[[23,"mint","row"],[24,"berry","burst"]]],
      ["Sugar Glass",28,{"orange":22,"lemon":14},5,"..f.... ..gfg.. ..f.ff. .g...g. .ff.ff. ..gfg.. .......",[[24,"orange","burst"]]],
      ["Mixed Trays",40,{"blue":14,"lemon":15,"violet":12},6,"..fff.. ff.g.f. .f...f. f.g.g.f .....f. .f.g.f. ..fff..",[[30,"blue","row"],[18,"lemon","column"]]],
      ["Closing Order",42,{"orange":26,"lemon":22},6,"....... ..gfg.. .ff.fff .g...g. .ff.ff. ..g.g.. .......",[[24,"orange","burst"]]]
    ]],
    ["Zest Quay 200","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",23,{"mint":23,"lemon":22},5,"",[]],
      ["Sugar Glass",40,{"violet":19,"blue":15},6,"...f... fffgfff .f.f.f. ...g... ...f.f. fffgfff .......",[]],
      ["Special Delivery",37,{"berry":24,"violet":16},6,"",[[32,"berry","row"],[16,"violet","column"]]],
      ["Frosted Path",20,{"berry":19},5,"....... .....f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Mixed Trays",38,{"orange":13,"lemon":15,"berry":12},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.ff ..g.g.. .f...f.",[[17,"orange","burst"],[24,"lemon","burst"]]],
      ["Iced Edges",40,{"berry":25},6,"..fff.. ..f.f.. ....... ..fff.. ....... ..f.f.. ..fff..",[[18,"berry","row"],[30,"violet","column"]]],
      ["Candy Assortment",26,{"lemon":15,"violet":18,"berry":15},5,"",[]],
      ["Closing Order",30,{"berry":26,"mint":17},5,"....... ...ff.. ..fff.. fffgfff ..fff.. ...f... .......",[[23,"berry","row"],[30,"mint","rainbow"]]]
    ]],
    ["Amber Arcade 201","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",23,{"lemon":23,"mint":18},5,"",[]],
      ["Frosted Path",18,{"violet":19},4,"..fff.. ..f.f.. ....... ..fff.. ....... ..f.ff. ..fff..",[]],
      ["Candy Assortment",28,{"violet":16,"blue":14,"lemon":13},6,"",[]],
      ["Sugar Glass",29,{"mint":18,"orange":18},6,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[24,"mint","rainbow"]]],
      ["Special Delivery",29,{"mint":23,"berry":16},6,"",[[24,"mint","rainbow"]]],
      ["Iced Edges",43,{"orange":26},6,".f...ff f.....f .ff.ff. ....... .ff.ff. f.....f .f...f.",[]],
      ["Mixed Trays",35,{"lemon":15,"berry":12,"orange":12},6,"....... ..gfg.. .ff.ff. .g...g. .ff..f. ..gfg.. .......",[[24,"lemon","rainbow"]]],
      ["Closing Order",32,{"lemon":22,"blue":18},6,"....... .fgfgf. .f...f. .f.g.f. .f...f. .fgfgf. .......",[[25,"lemon","column"],[24,"blue","row"]]]
    ]],
    ["Apricot Canal Steps 202","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",28,{"lemon":25,"blue":17},6,"",[[17,"lemon","column"],[24,"blue","burst"]]],
      ["Counter Order",23,{"orange":22,"berry":17},5,"",[]],
      ["Sugar Glass",27,{"lemon":21,"orange":16},6,"....... ..gfg.. .ff.ff. .gf..g. .ff.ff. ..gfg.. .......",[[23,"lemon","row"],[24,"orange","burst"]]],
      ["Candy Assortment",27,{"berry":19,"violet":17,"orange":11},6,"",[]],
      ["Iced Edges",32,{"berry":25},6,"....... ....... ff.f.ff f..f..f ff.f.f. ...f... .......",[]],
      ["Mixed Trays",36,{"mint":16,"berry":15,"orange":11},6,"...f... ...ff.. ..fff.. ..fgff. ..fff.. ...f... ...f...",[[17,"mint","burst"],[31,"berry","burst"]]],
      ["Frosted Path",35,{"violet":19},5,"..ffff. ..f.f.. ....... ..fff.. ....... ....f.. ..fff..",[]],
      ["Closing Order",30,{"berry":24,"lemon":21},6,"....... ..fgf.. .gf.fg. .f....f .gf.fg. ..fgf.. .......",[[25,"berry","burst"],[24,"lemon","burst"]]]
    ]],
    ["Berry Arcade 203","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",21,{"violet":20},5,"..f.f.. ....f.. ..f.f.. ..f.ff. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",30,{"orange":14,"blue":16,"lemon":12},6,"",[]],
      ["Counter Order",26,{"berry":24,"orange":22},5,"",[]],
      ["Iced Edges",31,{"blue":24},6,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[[25,"blue","burst"],[23,"lemon","burst"]]],
      ["Special Delivery",20,{"orange":21,"violet":17},5,"",[[24,"orange","rainbow"]]],
      ["Sugar Glass",27,{"orange":21,"lemon":17},5,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[31,"orange","column"],[30,"lemon","rainbow"]]],
      ["Mixed Trays",32,{"orange":16,"mint":14,"violet":12},5,".f...f. .ff.ff. .....ff .gfgfg. .f...f. .ff.ff. .f...f.",[[17,"orange","burst"],[31,"mint","burst"]]],
      ["Closing Order",33,{"orange":22,"blue":21},6,"...ff.. ..g.g.. .ff.ff. fg.f.gf .fg.f.. ..f.g.. ...f...",[[24,"orange","burst"]]]
    ]],
    ["Buttercup Arbor 204","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",19,{"violet":20,"orange":19},5,"",[]],
      ["Sugar Glass",39,{"mint":18,"violet":13},6,"....... ..f.f.f .g.f.g. .ffgf.. .g.f.g. f.f.f.f .......",[]],
      ["Special Delivery",31,{"orange":25,"mint":16},6,"",[[24,"orange","rainbow"]]],
      ["Frosted Path",19,{"violet":19},5,"....... .ff..f. ..f.f.. ...f... ..f.... .f...f. .......",[]],
      ["Mixed Trays",42,{"lemon":13,"orange":13,"violet":12},6,"f.....f f...... ...g... ..ggg.. ...g... ....... f.....f",[[24,"lemon","rainbow"]]],
      ["Iced Edges",37,{"berry":25},6,".f...f. f.....f fff.ff. ....... .ff.ff. f.....f .f...f.",[[25,"berry","burst"],[23,"blue","burst"]]],
      ["Candy Assortment",31,{"berry":14,"blue":16,"lemon":15},6,"",[]],
      ["Closing Order",33,{"lemon":25,"blue":22},6,"....... .fff.f. .g.f.g. .f.g.f. .g...g. .fffff. .......",[[25,"lemon","burst"],[23,"blue","burst"]]]
    ]],
    ["Cane Arcade 205","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",26,{"orange":24,"lemon":20},6,"",[[23,"orange","row"],[16,"lemon","rainbow"]]],
      ["Iced Edges",55,{"orange":24},6,"....... f.f.f.f .f...f. ..fff.. .f.f.f. f.f.f.f ......f",[]],
      ["Candy Assortment",31,{"mint":17,"violet":15,"orange":15},6,"",[]],
      ["Frosted Path",20,{"berry":22},5,"....... ....... fffffff ....... fffffff ....... .......",[]],
      ["Counter Order",24,{"lemon":23,"orange":19},5,"",[]],
      ["Mixed Trays",33,{"orange":14,"lemon":14,"mint":12},5,"...f... ..fgf.. fg..gf. f..f..f .gf.fg. ..fgf.. ...f...",[[25,"orange","burst"],[24,"lemon","burst"]]],
      ["Sugar Glass",30,{"orange":22,"blue":13},6,"ff..... ....... ...g... ..ggg.. ...g... ....... f.....f",[]],
      ["Closing Order",27,{"mint":23,"lemon":21},5,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ..ff...",[[23,"mint","row"],[24,"lemon","burst"]]]
    ]],
    ["Cherry Arbor 206","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",33,{"berry":25,"lemon":16},6,"",[[31,"berry","burst"],[17,"lemon","burst"]]],
      ["Counter Order",21,{"mint":19,"lemon":19},5,"",[]],
      ["Sugar Glass",29,{"orange":20,"berry":16},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f.....f",[]],
      ["Candy Assortment",34,{"orange":19,"mint":15,"blue":15},6,"",[]],
      ["Iced Edges",35,{"violet":23},6,"...f... .ff.ff. f.ff..f .f...ff f..f..f .ff.ff. ...f...",[]],
      ["Mixed Trays",35,{"blue":14,"berry":15,"mint":10},6,"...f... ..fgf.. fgf..g. f..f..f .gf.gf. ..fgf.. ...f...",[[25,"blue","burst"],[24,"berry","burst"]]],
      ["Frosted Path",25,{"lemon":20},5,"....... ......f ff.f.ff f..f..f ff.f.ff ....... .......",[]],
      ["Closing Order",39,{"mint":23,"orange":22},6,"..f.... f.f...f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[17,"mint","burst"],[31,"orange","burst"]]]
    ]],
    ["Cinnamon Canal Steps 207","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",26,{"violet":24},5,"...f... .f.f... .f..... ...f... ...f... ...f.f. .....f.",[]],
      ["Candy Assortment",28,{"mint":16,"berry":14,"lemon":11},6,"",[]],
      ["Counter Order",24,{"orange":24,"berry":20},5,"",[]],
      ["Iced Edges",24,{"mint":21},5,".f...f. ..f.f.. .f.f.f. ..fff.. .f.f.f. ..f.f.. .f...f.",[]],
      ["Special Delivery",30,{"mint":22,"blue":20},6,"",[[18,"mint","column"],[30,"blue","row"]]],
      ["Sugar Glass",26,{"violet":21,"berry":16},5,"...ff.. .ff.ff. f..g..f fg...gf f..g..f .ff.f.. ...f...",[]],
      ["Mixed Trays",55,{"orange":13,"mint":14,"violet":15},6,"f...... ....... ...g... ..ggg.. ...g... ....... f....ff",[[24,"orange","burst"]]],
      ["Closing Order",46,{"blue":23,"violet":19},6,"......f ....... ...g... ..ggg.. ...g... ....... f.....f",[[21,"blue","row"],[19,"violet","column"]]]
    ]],
    ["Citrus Arbor 208","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",24,{"violet":25,"lemon":21},5,"",[]],
      ["Sugar Glass",26,{"violet":23,"orange":15},5,"....... ..gfg.. fff.ff. .g...g. .ff.ff. ..gfg.. .......",[[24,"violet","burst"]]],
      ["Special Delivery",24,{"mint":21,"berry":19},6,"",[[23,"mint","burst"],[24,"berry","burst"]]],
      ["Frosted Path",21,{"berry":22},5,"....... ....... ffff.ff ....... fffffff ....... .......",[]],
      ["Mixed Trays",50,{"violet":17,"berry":12,"orange":15},6,"...f.f. .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[24,"violet","burst"]]],
      ["Iced Edges",23,{"berry":24},5,"f.....f .f...ff ..f.... ....... ..f.f.. .f...f. f.....f",[]],
      ["Candy Assortment",29,{"lemon":16,"violet":15,"mint":15},6,"",[]],
      ["Closing Order",54,{"violet":26,"lemon":21},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.ff ..fff..",[[24,"violet","burst"]]]
    ]],
    ["Clover Canal Steps 209","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",27,{"blue":21,"mint":20},6,"",[[24,"blue","rainbow"]]],
      ["Iced Edges",34,{"lemon":26},6,"....... f.f.f.f .f.f.ff ..fff.. .f.f.f. f.f...f .......",[]],
      ["Candy Assortment",29,{"blue":14,"mint":13,"violet":11},6,"",[]],
      ["Frosted Path",23,{"berry":21},5,"..fff.. ....f.. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Counter Order",18,{"lemon":22,"violet":20},4,"",[]],
      ["Mixed Trays",36,{"blue":15,"orange":13,"lemon":12},6,".f...f. ..g.g.. ..ff.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[23,"blue","burst"],[25,"orange","burst"]]],
      ["Sugar Glass",32,{"violet":20,"lemon":13},5,"..fff.. .f.g.f. .f...f. f.gfg.f .f...f. .f.g.f. ..fff..",[]],
      ["Closing Order",32,{"blue":23,"berry":22},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...ff .f.g.f. ..fff..",[[17,"blue","column"],[24,"berry","burst"]]]
    ]],
    ["Cocoa Arcade 210","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",25,{"berry":21,"mint":20},5,"",[]],
      ["Frosted Path",19,{"berry":22},5,"....... ....... ff...ff f..f.ff ff.f.ff ....... .......",[]],
      ["Candy Assortment",30,{"blue":16,"lemon":13,"orange":11},6,"",[]],
      ["Sugar Glass",40,{"blue":22,"mint":14},6,"....... .fgfgf. .f...f. ff.g.f. .f...f. .fgfgf. .......",[]],
      ["Special Delivery",26,{"lemon":20,"violet":21},6,"",[[31,"lemon","row"],[24,"violet","column"]]],
      ["Iced Edges",21,{"violet":24},5,"....... ....... ff.f.ff f..f..f .f.f.ff ....... .......",[]],
      ["Mixed Trays",36,{"berry":16,"mint":12,"blue":13},6,"....... ...f... ..fff.. fffg.ff ..fff.. ...f... .......",[[24,"berry","rainbow"]]],
      ["Closing Order",37,{"blue":26,"violet":22},6,"....... .ff.ff. f..g..f fg...gf f.fg..f .ff.ff. ...f...",[[16,"blue","column"],[32,"violet","row"]]]
    ]],
    ["Cream Canal Steps 211","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",21,{"lemon":24},5,".ff.f.. ..f.f.. ..f.... ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",27,{"orange":14,"mint":13,"violet":13},5,"",[]],
      ["Counter Order",19,{"lemon":19,"orange":19},5,"",[]],
      ["Iced Edges",34,{"mint":26},6,"...ff.. ..f.f.. ....... ..fff.. ....... ..fff.. ..fff..",[]],
      ["Special Delivery",26,{"lemon":20,"violet":19},6,"",[[25,"lemon","burst"],[23,"violet","burst"]]],
      ["Sugar Glass",28,{"lemon":22,"orange":13},5,"....... ..fgf.. .gf.fg. .f..ff. .gf.fg. ..fgf.. .......",[[32,"lemon","row"],[16,"orange","column"]]],
      ["Mixed Trays",34,{"mint":14,"violet":17,"lemon":12},5,"....... .ffff.. .g...g. .f.g.f. .g...g. .fffff. .......",[[3,"mint","column"],[37,"violet","row"]]],
      ["Closing Order",29,{"orange":25,"mint":21},5,".f...f. .fffff. .f...f. .gfgfg. .f...f. .ff..f. .f...f.",[[17,"orange","column"],[18,"mint","rainbow"]]]
    ]],
    ["Fig Arcade 212","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",27,{"violet":24,"lemon":17},5,"",[]],
      ["Sugar Glass",26,{"violet":21,"orange":17},5,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f.....",[[30,"violet","row"],[18,"orange","column"]]],
      ["Special Delivery",29,{"mint":22,"lemon":16},6,"",[[17,"mint","column"],[18,"lemon","rainbow"]]],
      ["Frosted Path",19,{"lemon":21},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .....f. .......",[]],
      ["Mixed Trays",34,{"berry":18,"mint":15,"blue":11},6,"f....ff ....... ...g... ..ggg.. ...g... ....... ......f",[[3,"berry","column"],[39,"mint","row"]]],
      ["Iced Edges",47,{"berry":22},6,"f.....f .f...f. ..f.f.. ....... ..f.f.. .f...f. f.....f",[]],
      ["Candy Assortment",30,{"lemon":16,"mint":16,"berry":16},6,"",[]],
      ["Closing Order",33,{"berry":26,"lemon":21},6,"....... .fgfgf. .f...f. .f.g.f. .f...f. .fgfgf. .......",[[17,"berry","column"],[24,"lemon","burst"]]]
    ]],
    ["Ginger Arbor 213","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",29,{"mint":24,"orange":16},6,"",[[24,"mint","burst"]]],
      ["Iced Edges",42,{"berry":22},6,"....... f.f.f.f .f.f.f. ..fff.. ...f.f. f.f.f.f f......",[]],
      ["Candy Assortment",29,{"violet":18,"mint":13,"lemon":14},6,"",[]],
      ["Frosted Path",21,{"mint":24},5,"...f... ...f.f. ....f.. ...f.f. ...f... .f.f... .f.....",[]],
      ["Counter Order",25,{"berry":25,"mint":21},5,"",[]],
      ["Mixed Trays",41,{"violet":17,"orange":12,"mint":14},6,"....... .fgfg.. .ff..f. .g...g. .ff.ff. ..gfg.. .......",[[32,"violet","column"],[16,"orange","row"]]],
      ["Sugar Glass",26,{"lemon":22,"orange":15},5,"...f... ..fgf.. .fg.fg. f..f... fgf.fg. ..fgf.. ...f...",[]],
      ["Closing Order",27,{"violet":24,"lemon":22},5,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ...ff..",[[31,"violet","burst"],[17,"lemon","burst"]]]
    ]],
    ["Golden Arcade 214","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",22,{"lemon":21,"mint":21},5,"",[]],
      ["Frosted Path",21,{"violet":19},4,"....... .fff... ....... ff.fff. ...f... .....ff .......",[]],
      ["Candy Assortment",30,{"berry":15,"violet":15,"lemon":12},6,"",[]],
      ["Sugar Glass",47,{"lemon":23,"violet":14},6,"..fff.. .f.g.f. .f..ff. f.g.g.f .f...f. .f.g.f. ..fff..",[]],
      ["Special Delivery",28,{"mint":24,"lemon":19},6,"",[[17,"mint","column"],[18,"lemon","rainbow"]]],
      ["Iced Edges",38,{"berry":25},6,".f...f. f.f.f.f ..f.f.. ....... ..f.f.. f.f.f.f .f...f.",[[23,"berry","column"],[24,"lemon","row"]]],
      ["Mixed Trays",40,{"blue":15,"violet":15,"lemon":15},6,"....... .fgfgf. .f...f. ...g.f. .f...ff .fgfgf. .......",[[16,"blue","row"],[32,"violet","column"]]],
      ["Closing Order",35,{"violet":26,"berry":20},6,"....... ffgf... .f.f... ..fgf.. ...f.f. ...fgf. .......",[[17,"violet","burst"],[31,"berry","burst"]]]
    ]],
    ["Grape Arbor 215","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",19,{"orange":23,"berry":16},5,"",[[25,"orange","burst"],[24,"berry","burst"]]],
      ["Counter Order",26,{"violet":22,"berry":18},5,"",[]],
      ["Sugar Glass",35,{"orange":21,"lemon":13},6,".f...f. .fg.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[]],
      ["Candy Assortment",31,{"mint":16,"lemon":14,"orange":15},6,"",[]],
      ["Iced Edges",40,{"violet":23},6,".....f. ..f.f.. .f.f.f. ..fff.. .f.f.f. ..f.f.. .f...f.",[]],
      ["Mixed Trays",36,{"blue":16,"lemon":15,"mint":14},6,"....... .fgfgf. .f...f. .f.g.f. .f...f. .fgfgff .......",[[30,"blue","row"],[18,"lemon","column"]]],
      ["Frosted Path",26,{"orange":20},5,"....... .....ff ....... ff.fff. .....f. .fff... .......",[]],
      ["Closing Order",33,{"lemon":23,"violet":17},6,"....... .ff.... .g.f... .f.gff. ...f.g. ....ff. .......",[[3,"lemon","column"],[37,"violet","row"]]]
    ]],
    ["Guava Canal Steps 216","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",21,{"violet":19,"lemon":18},5,"",[]],
      ["Sugar Glass",28,{"blue":23,"berry":18},6,"....... .fffff. fg...g. .f.g.f. .g...g. .fffff. .......",[]],
      ["Special Delivery",31,{"orange":23,"lemon":20},6,"",[[25,"orange","row"],[18,"lemon","rainbow"]]],
      ["Frosted Path",22,{"berry":21},5,"....... ff...f. ..f.f.. ...f... ..f.f.. .f..... .......",[]],
      ["Mixed Trays",32,{"violet":14,"mint":17,"berry":15},5,".f...f. .f..ff. .f...f. .gfgfg. .f...f. .fffff. .f...f.",[[24,"violet","rainbow"]]],
      ["Iced Edges",45,{"violet":24},6,"..ff... .f.f.f. .f...f. f.f.f.f .f...f. .f.f.f. ..fff..",[[23,"violet","column"],[24,"mint","row"]]],
      ["Candy Assortment",29,{"berry":17,"lemon":16,"blue":14},6,"",[]],
      ["Closing Order",31,{"blue":22,"lemon":20},6,"...f... ...f... ..fff.. .ffgff. ..fff.. ...f... ...f...",[[17,"blue","column"],[24,"lemon","burst"]]]
    ]],
    ["Honey Arbor 217","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",29,{"mint":23,"orange":20},6,"",[[17,"mint","burst"],[31,"orange","burst"]]],
      ["Iced Edges",33,{"mint":25},6,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",27,{"blue":14,"orange":18,"violet":13},6,"",[]],
      ["Frosted Path",21,{"mint":22},5,"...f... ...f.f. .....f. ...f.f. ...f... .f.f... .......",[]],
      ["Counter Order",21,{"orange":19,"violet":17},5,"",[]],
      ["Mixed Trays",40,{"berry":15,"mint":15,"blue":12},6,"....... ....... ..fff.. fffgfff ..fff.. ...f... .......",[[30,"berry","column"],[18,"mint","row"]]],
      ["Sugar Glass",26,{"mint":18,"berry":16},6,"....... .fgf... .f.f... ..fgf.. ...f.f. ...fgf. ...f...",[]],
      ["Closing Order",29,{"lemon":23,"mint":19},6,"f...... ....... ...g... ..gggf. ...g... ....... f.....f",[[23,"lemon","row"],[30,"mint","rainbow"]]]
    ]],
    ["Juniper Canal Steps 218","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",24,{"orange":22,"lemon":21},5,"",[]],
      ["Frosted Path",24,{"violet":24},5,"...ff.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",25,{"lemon":17,"mint":15,"violet":12},5,"",[]],
      ["Sugar Glass",33,{"orange":18,"blue":18},6,"...f... .ffgf.. .gf.fg. ...f..f .gf.gf. ..fgf.. ...f...",[]],
      ["Special Delivery",27,{"mint":23,"blue":16},6,"",[[27,"mint","row"],[15,"blue","column"]]],
      ["Iced Edges",47,{"violet":24},6,"..fff.. ..f.f.. ..f.... ..fff.. ....... ..f.f.. ..fff..",[[23,"violet","burst"],[24,"berry","burst"]]],
      ["Mixed Trays",34,{"mint":17,"berry":15,"lemon":13},6,"....... .....f. ...f.g. .ffgff. .g.f... fff.... .......",[[23,"mint","burst"],[25,"berry","burst"]]],
      ["Closing Order",29,{"lemon":22,"berry":21},5,"....... ..f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[17,"lemon","column"],[16,"berry","rainbow"]]]
    ]],
    ["Lavender Arcade 219","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",29,{"orange":24,"violet":16},6,"",[[18,"orange","column"],[30,"violet","row"]]],
      ["Counter Order",22,{"orange":20,"lemon":22},5,"",[]],
      ["Sugar Glass",28,{"mint":21,"orange":18},5,"....... ...f... ...ff.. fffgfff ..fff.. ...f... .......",[]],
      ["Candy Assortment",27,{"berry":14,"lemon":15,"violet":15},5,"",[]],
      ["Iced Edges",31,{"orange":25},6,".....ff ....... ...f... ..fff.. ...f... ....... f.....f",[]],
      ["Mixed Trays",35,{"berry":15,"lemon":14,"violet":15},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f... ..g.g.. .ff..f.",[[32,"berry","column"],[16,"lemon","row"]]],
      ["Frosted Path",20,{"berry":19},5,"..ff... ..f.f.. ....... ..fff.. ....... ..fff.. ..fff..",[]],
      ["Closing Order",32,{"mint":27,"lemon":19},6,".f...f. ..g.gf. .f.f.f. ..fgf.. ...f.f. ..g.g.. .f...f.",[[16,"mint","column"],[32,"lemon","row"]]]
    ]],
    ["Lemon Canal Steps 220","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",24,{"orange":24},5,"....... ....... fff.fff .f..... fffffff ....... .......",[]],
      ["Candy Assortment",29,{"mint":18,"orange":17,"violet":13},6,"",[]],
      ["Counter Order",17,{"violet":24,"berry":17},4,"",[]],
      ["Iced Edges",25,{"berry":21},6,"...f... .ff.ff. f..f..f ff...ff ...f..f .ff.ff. ...f...",[[25,"berry","row"],[24,"orange","burst"]]],
      ["Special Delivery",28,{"violet":23,"mint":16},6,"",[[31,"violet","burst"],[17,"mint","burst"]]],
      ["Sugar Glass",30,{"blue":20,"berry":17},6,"....... .fgfgf. .f...f. .f.g.ff .f...f. .fgfgf. .......",[]],
      ["Mixed Trays",44,{"orange":16,"violet":15,"berry":14},6,"....... ..gfg.. .ff.ff. .gf..g. .ff.ff. ..gfg.. .......",[[45,"orange","column"],[9,"violet","row"]]],
      ["Closing Order",28,{"berry":26,"violet":18},5,"....... ..gfg.. .ff..f. .g...gf .ff.ff. ..gfg.. .......",[[23,"berry","burst"],[25,"violet","burst"]]]
    ]],
    ["Lilac Arcade 221","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",23,{"orange":24,"mint":18},5,"",[[30,"orange","column"],[18,"mint","row"]]],
      ["Iced Edges",43,{"blue":26},6,"f.....f ....... ...f... ..fff.. ...f... ....... f....ff",[]],
      ["Candy Assortment",29,{"mint":19,"violet":17,"lemon":12},5,"",[]],
      ["Frosted Path",22,{"berry":22},5,"....... ....f.. fffffff ....... fff.fff ....... .......",[]],
      ["Counter Order",20,{"orange":21,"berry":19},5,"",[]],
      ["Mixed Trays",37,{"berry":14,"blue":13,"orange":12},6,"....... f.f.f.f .g.f.g. ..fg... .g.f.g. f.f.f.f .......",[[24,"berry","burst"]]],
      ["Sugar Glass",28,{"mint":23,"lemon":14},6,"...f... .ff.ff. f..g..f fg...gf f..g... .ff.ff. ...f...",[]],
      ["Closing Order",33,{"lemon":24,"mint":21},6,"....... .fgfgf. .....f. ff.g.f. .f...f. .fgfgf. .......",[[17,"lemon","column"],[24,"mint","burst"]]]
    ]],
    ["Lime Arbor 222","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",25,{"violet":20,"orange":20},5,"",[]],
      ["Frosted Path",26,{"mint":21},5,"....... ff..... ....... .f.f.ff ....... ...fff. .......",[]],
      ["Candy Assortment",28,{"blue":17,"mint":13,"lemon":11},6,"",[]],
      ["Sugar Glass",33,{"lemon":20,"orange":14},6,"....... .ff.ff. .g...g. .f.gff. .g...g. .fffff. .......",[]],
      ["Special Delivery",21,{"mint":25,"blue":18},6,"",[[25,"mint","row"],[24,"blue","burst"]]],
      ["Iced Edges",30,{"berry":24},5,"f.....f ....... ...f... ..fff.. ....f.. ....... f.....f",[]],
      ["Mixed Trays",37,{"mint":18,"blue":12,"lemon":12},6,"...f... ...f... ..fff.. .ffgff. ..fff.. ...f... ...f...",[[24,"mint","burst"]]],
      ["Closing Order",34,{"blue":23,"lemon":18},6,"f.....f ....... ...g... ..ggg.. ...g... ....... ff.....",[[31,"blue","row"],[24,"lemon","column"]]]
    ]],
    ["Maple Arcade 223","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",23,{"lemon":24,"berry":20},5,"",[[17,"lemon","burst"],[31,"berry","burst"]]],
      ["Counter Order",22,{"mint":23,"berry":22},5,"",[]],
      ["Sugar Glass",46,{"blue":20,"mint":14},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. ff...f.",[[31,"blue","row"],[24,"mint","column"]]],
      ["Candy Assortment",29,{"mint":19,"violet":17,"berry":15},6,"",[]],
      ["Iced Edges",24,{"orange":26},5,"f.....f .f...f. ..f.f.. ....... ..f.f.. .....f. f.....f",[]],
      ["Mixed Trays",31,{"violet":13,"orange":15,"berry":10},5,"....... f.f.f.f .g.f.g. .ffgf.. .g.f.g. f.f.f.f .......",[[23,"violet","column"],[24,"orange","row"]]],
      ["Frosted Path",30,{"orange":22},5,"....... ...fff. ....... .ffffff ....... ff..... .......",[]],
      ["Closing Order",31,{"lemon":24,"violet":21},6,"...f... ..fgf.. .gfffg. f..f..f .fg.fg. ..fgf.. ...f...",[[23,"lemon","burst"],[24,"violet","burst"]]]
    ]],
    ["Melon Arbor 224","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",28,{"orange":23},5,"....... ..fff.. .f...f. .f...f. .f...f. ..ff.f. .......",[]],
      ["Candy Assortment",28,{"mint":15,"orange":16,"lemon":12},5,"",[]],
      ["Counter Order",23,{"violet":24,"orange":22},5,"",[]],
      ["Iced Edges",26,{"violet":22},5,"....... f.f.f.f .fff.f. ..ff... .f.f.f. f.f.f.f .......",[]],
      ["Special Delivery",22,{"violet":25,"orange":19},6,"",[[25,"violet","row"],[24,"orange","burst"]]],
      ["Sugar Glass",26,{"lemon":18,"orange":16},5,"....... ...f... ..f.f.. fffgfff .ffff.. ...f... .......",[[24,"lemon","burst"]]],
      ["Mixed Trays",44,{"mint":15,"blue":13,"violet":14},6,"....... f.f.f.f fg.f.g. ..fgf.. .g.f.g. f.f...f .......",[[18,"mint","row"],[30,"blue","column"]]],
      ["Closing Order",33,{"lemon":26,"violet":22},6,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. .f.....",[[24,"lemon","burst"]]]
    ]],
    ["Mint Canal Steps 225","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",28,{"lemon":24,"orange":19},5,"",[]],
      ["Sugar Glass",27,{"berry":20,"lemon":13},6,"....... .fgfgf. .f...f. .f.g.f. .....f. .fgfgf. .......",[[24,"berry","rainbow"]]],
      ["Special Delivery",24,{"mint":24,"violet":17},6,"",[[25,"mint","row"],[18,"violet","rainbow"]]],
      ["Frosted Path",21,{"mint":20},5,"...f... .fff... ....... ff.f.f. ....... .....ff .......",[]],
      ["Mixed Trays",33,{"violet":16,"mint":15,"berry":12},5,"....... ...f... ..f.f.. fffgfff ..fff.. ...f... .......",[[24,"violet","burst"]]],
      ["Iced Edges",31,{"violet":21},6,"...f... .ff.ff. f..ff.f ff...ff f..f..f .ff.ff. .......",[]],
      ["Candy Assortment",27,{"lemon":15,"orange":14,"mint":14},6,"",[]],
      ["Closing Order",30,{"lemon":27,"mint":22},5,"..fff.. .f.g.ff .f...f. f.g.g.. .f...f. .f.g.f. ..fff..",[[25,"lemon","burst"],[24,"mint","burst"]]]
    ]],
    ["Mulberry Arbor 226","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",22,{"lemon":24,"violet":17},5,"",[]],
      ["Frosted Path",39,{"lemon":19},5,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",27,{"violet":18,"mint":13,"lemon":13},6,"",[]],
      ["Sugar Glass",34,{"lemon":22,"blue":14},6,"....... fffgfff .f.f.f. ...g... .f.f.f. .ffgfff ....f..",[[24,"lemon","burst"]]],
      ["Special Delivery",22,{"orange":20,"lemon":19},6,"",[[17,"orange","column"],[24,"lemon","burst"]]],
      ["Iced Edges",22,{"lemon":23},5,"......f ....... ...f... ..fff.. ...f... f...... f.....f",[[30,"lemon","row"],[18,"orange","column"]]],
      ["Mixed Trays",41,{"lemon":14,"berry":14,"orange":14},6,"....... fffgfff .f.f.f. .f.g... .f.f.f. fffgfff .......",[[17,"lemon","burst"],[24,"berry","burst"]]],
      ["Closing Order",37,{"berry":25,"blue":22},6,"....... ..gf... .f.f... ..fgf.. ...f.ff ...fgf. .......",[[24,"berry","rainbow"]]]
    ]],
    ["Nectar Canal Steps 227","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",26,{"violet":21,"mint":16},6,"",[[25,"violet","row"],[18,"mint","rainbow"]]],
      ["Counter Order",24,{"orange":23,"violet":22},5,"",[]],
      ["Sugar Glass",28,{"violet":22,"mint":15},5,"....... fffgfff .f.f.f. ...g... ff.f.f. fffgfff .......",[]],
      ["Candy Assortment",28,{"berry":16,"violet":16,"orange":14},6,"",[]],
      ["Iced Edges",26,{"berry":26},6,".ff.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[[23,"berry","row"],[24,"blue","burst"]]],
      ["Mixed Trays",37,{"lemon":15,"berry":13,"mint":10},6,"....... .fgfgf. .f...f. .f.g.f. .f...f. .fg.gf. .......",[[24,"lemon","rainbow"]]],
      ["Frosted Path",21,{"mint":20},5,"....... ....... fffffff ....... f.fffff f...... .......",[]],
      ["Closing Order",45,{"orange":25,"blue":22},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. .ffff..",[[21,"orange","row"],[33,"blue","column"]]]
    ]],
    ["Orange Arcade 228","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",24,{"orange":21},5,"....... ....... ff.f.ff f..ff.f ff.f.ff ....... .......",[]],
      ["Candy Assortment",27,{"lemon":17,"berry":17,"violet":12},5,"",[]],
      ["Counter Order",26,{"lemon":25,"violet":22},5,"",[]],
      ["Iced Edges",21,{"lemon":25},5,"....... ....... ff.f.ff f..f.ff ff.f.f. ....... .......",[[45,"lemon","column"],[11,"violet","row"]]],
      ["Special Delivery",30,{"berry":25,"mint":21},6,"",[[24,"berry","burst"]]],
      ["Sugar Glass",39,{"lemon":23,"violet":14},6,"f.....f ....... ...g... ..ggg.. ...g... ....... ......f",[]],
      ["Mixed Trays",34,{"lemon":13,"mint":17,"orange":15},5,"....... ....ff. ...f.g. .ffgff. .g.f... ff..... .......",[[24,"lemon","rainbow"]]],
      ["Closing Order",37,{"mint":25,"orange":21},6,"...f... ..g.g.. .ff.fff fg.f.gf .fg.ff. ..f.g.. ...f...",[[30,"mint","column"],[18,"orange","row"]]]
    ]],
    ["Orchid Canal Steps 229","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",19,{"lemon":20,"mint":21},4,"",[]],
      ["Sugar Glass",26,{"berry":20,"mint":18},5,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..ff...",[[31,"berry","column"],[32,"mint","rainbow"]]],
      ["Special Delivery",36,{"blue":22,"mint":17},6,"",[[18,"blue","column"],[30,"mint","row"]]],
      ["Frosted Path",20,{"berry":23},4,"....... ....... ff.f.ff f..f..f ff.f.ff ....... .......",[]],
      ["Mixed Trays",49,{"berry":18,"mint":12,"violet":13},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f....ff",[[23,"berry","column"],[24,"mint","row"]]],
      ["Iced Edges",35,{"blue":21},6,"f.....f .f...f. ..f.f.. ....... ..f.f.. .f...f. f.....f",[]],
      ["Candy Assortment",31,{"violet":14,"lemon":15,"mint":14},6,"",[]],
      ["Closing Order",28,{"lemon":26,"violet":17},5,"....... ..ffgf. .....f. ..fgf.. .f.f... .fgf... .......",[[24,"lemon","rainbow"]]]
    ]],
    ["Peach Arcade 230","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",27,{"mint":23,"berry":17},6,"",[[31,"mint","burst"],[17,"berry","burst"]]],
      ["Iced Edges",31,{"blue":24},6,"f....ff ....... ...f... ..fff.. ...f... ....... f.....f",[[3,"blue","column"],[39,"lemon","row"]]],
      ["Candy Assortment",28,{"mint":16,"orange":17,"lemon":16},5,"",[]],
      ["Frosted Path",26,{"violet":24},5,"....... ....... fffffff ....... fffffff ...f... .......",[]],
      ["Counter Order",27,{"orange":25,"lemon":20},5,"",[]],
      ["Mixed Trays",35,{"lemon":16,"berry":14,"mint":10},6,"....... .fffff. .g...g. .f.g.f. fg...g. .f.fff. .......",[[25,"lemon","burst"],[23,"berry","burst"]]],
      ["Sugar Glass",26,{"lemon":19,"orange":13},6,"....... ....ff. ...f.g. .ffgf.. fg.f... .ff.... .......",[]],
      ["Closing Order",36,{"blue":26,"violet":22},6,"....... ...fgf. ...f.f. ..fgf.. .f.f... .fgff.. .......",[[23,"blue","column"],[24,"violet","row"]]]
    ]],
    ["Pear Arbor 231","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",21,{"violet":21,"lemon":20},5,"",[[23,"violet","row"],[24,"lemon","burst"]]],
      ["Counter Order",24,{"berry":24,"violet":22},5,"",[]],
      ["Sugar Glass",29,{"lemon":19,"blue":13},6,".f...f. ..g.g.. .f.fff. ..fgf.. .f...f. ..g.g.. .f...f.",[[23,"lemon","row"],[24,"blue","burst"]]],
      ["Candy Assortment",27,{"berry":14,"lemon":17,"mint":11},6,"",[]],
      ["Iced Edges",34,{"berry":26},6,"f.....f .f...f. .ff.f.. ....... ..f.f.. .f..... f.....f",[]],
      ["Mixed Trays",33,{"mint":17,"violet":13,"orange":12},6,".....f. ....ff. .....g. .ffgff. .g.f... .ff.... .......",[[25,"mint","row"],[24,"violet","burst"]]],
      ["Frosted Path",22,{"lemon":20},5,"....... .f..... ff.f.ff f..f..f ff.f.ff ....... .......",[]],
      ["Closing Order",33,{"mint":24,"lemon":20},6,".....f. ....ff. ...f.g. .ffgff. .g.f... .f..... .......",[[45,"mint","column"],[9,"lemon","row"]]]
    ]],
    ["Plum Arcade 232","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",21,{"violet":23},5,"..f.f.. ..f.f.. ....f.. ..f.f.. ..fff.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",28,{"blue":15,"lemon":15,"berry":11},6,"",[]],
      ["Counter Order",23,{"orange":24,"lemon":19},5,"",[]],
      ["Iced Edges",35,{"violet":21},6,"...f... .ff.ff. f..f..f ff...ff f..f..f ..f.fff ...f...",[]],
      ["Special Delivery",24,{"violet":24,"orange":17},6,"",[[23,"violet","row"],[30,"orange","rainbow"]]],
      ["Sugar Glass",33,{"blue":20,"orange":16},6,"....... ..g.g.. .fffff. .g...g. .ff.ff. ..gfg.. .......",[]],
      ["Mixed Trays",43,{"orange":13,"mint":17,"berry":11},6,"....... ..gfg.. .ff.ff. .g...gf .ff.ff. ..gfg.. .......",[[31,"orange","row"],[24,"mint","column"]]],
      ["Closing Order",33,{"lemon":22,"violet":18},6,"...f... ..fgf.. .gf.fg. f..f..f .gf.gf. ..fgf.. ...f...",[[31,"lemon","burst"],[17,"violet","burst"]]]
    ]],
    ["Poppy Arbor 233","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",25,{"violet":21,"mint":19},5,"",[]],
      ["Sugar Glass",26,{"lemon":19,"orange":16},6,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. ..g.g.. ...f...",[[23,"lemon","row"],[30,"orange","rainbow"]]],
      ["Special Delivery",33,{"violet":24,"blue":18},6,"",[[24,"violet","burst"]]],
      ["Frosted Path",17,{"mint":22},5,"....... ....... fffffff ....... .ffffff ......f .......",[]],
      ["Mixed Trays",36,{"mint":14,"lemon":14,"blue":15},6,"..ff... ...f... ..fff.. .ffgff. ..fff.. ...f... ...f...",[[31,"mint","column"],[24,"lemon","burst"]]],
      ["Iced Edges",24,{"mint":22},5,".f...f. f.f.fff ..f.f.. ....... ..f.f.. ..f.f.f .f...f.",[]],
      ["Candy Assortment",28,{"orange":14,"violet":13,"lemon":15},5,"",[]],
      ["Closing Order",35,{"blue":24,"orange":18},6,".f...f. .f..ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[24,"blue","rainbow"]]]
    ]],
    ["Quince Canal Steps 234","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",21,{"mint":24,"orange":17},5,"",[[24,"mint","rainbow"]]],
      ["Iced Edges",27,{"orange":23},5,"f.....f ....... ...f... ..fff.. ...f... ....... f.....f",[]],
      ["Candy Assortment",30,{"orange":17,"blue":14,"violet":14},6,"",[]],
      ["Frosted Path",20,{"lemon":24},5,"....... ..fff.. .f...f. .f..... ff...f. ..fff.. .......",[]],
      ["Counter Order",25,{"mint":22,"violet":21},5,"",[]],
      ["Mixed Trays",35,{"violet":16,"orange":16,"lemon":14},5,"f.....f ....... ...g... ..ggg.. ...gf.. ....... f......",[[30,"violet","row"],[18,"orange","column"]]],
      ["Sugar Glass",28,{"berry":20,"orange":18},6,"....... ....ff. ...f.g. ..fgff. .g.f... fff.... .......",[[24,"berry","rainbow"]]],
      ["Closing Order",32,{"violet":23,"blue":22},6,"...f... ....... ..fff.. .ffgff. ..fff.. ...f... ...f...",[[25,"violet","burst"],[24,"blue","burst"]]]
    ]],
    ["Raspberry Arbor 235","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",16,{"violet":21,"mint":22},4,"",[]],
      ["Frosted Path",26,{"lemon":19},5,".f..... .f.f... ....... ff.fff. ....... .....ff .......",[]],
      ["Candy Assortment",27,{"lemon":17,"mint":18,"blue":11},6,"",[]],
      ["Sugar Glass",28,{"blue":21,"mint":16},6,"...f... ..fgf.. .g..fg. f..f..f .gf.gf. ..fgf.. ...f...",[[31,"blue","column"],[24,"mint","burst"]]],
      ["Special Delivery",25,{"mint":24,"lemon":20},5,"",[[23,"mint","burst"],[25,"lemon","burst"]]],
      ["Iced Edges",25,{"berry":21},5,".f...f. ..f.f.. .f.f.f. ..fff.. .f.f.f. ..f.f.. ....ff.",[[17,"berry","row"],[24,"violet","column"]]],
      ["Mixed Trays",36,{"mint":15,"orange":17,"lemon":14},6,".....f. ...fgf. ...f.f. ..fgf.. .f.f... .fgf... .......",[[17,"mint","burst"],[31,"orange","burst"]]],
      ["Closing Order",31,{"berry":27,"orange":21},6,"....... .ff.... .g.f... fffgff. ...f.g. .....f. .......",[[3,"berry","column"],[37,"orange","row"]]]
    ]],
    ["Rose Canal Steps 236","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",21,{"mint":23},4,"....... ....... fffffff f...... ffff.ff ....... .......",[]],
      ["Candy Assortment",31,{"violet":17,"orange":17,"lemon":16},6,"",[]],
      ["Counter Order",26,{"lemon":23,"mint":22},5,"",[]],
      ["Iced Edges",25,{"violet":24},5,"..fff.. ..f.f.. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Special Delivery",33,{"berry":24,"violet":16},6,"",[[24,"berry","rainbow"]]],
      ["Sugar Glass",44,{"lemon":23,"violet":14},6,"....... .fgf... .f.f... ..fgf.. ...f.f. ...fgf. .......",[]],
      ["Mixed Trays",37,{"mint":13,"lemon":14,"violet":12},6,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. .....f.",[[24,"mint","burst"]]],
      ["Closing Order",31,{"orange":23,"lemon":17},6,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[25,"orange","burst"],[24,"lemon","burst"]]]
    ]],
    ["Saffron Arcade 237","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",21,{"orange":21,"violet":19},5,"",[]],
      ["Sugar Glass",29,{"berry":21,"mint":17},6,"....... fffgfff .f.f.f. ...g... ff.f.f. fffgfff .......",[[23,"berry","row"],[24,"mint","burst"]]],
      ["Special Delivery",28,{"orange":21,"berry":19},6,"",[[24,"orange","burst"]]],
      ["Frosted Path",23,{"berry":24},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Mixed Trays",35,{"lemon":17,"violet":17,"mint":14},6,"...f... .ff.ff. ff.g..f fg...gf f..g..f .ff.ff. .......",[[25,"lemon","row"],[24,"violet","burst"]]],
      ["Iced Edges",34,{"lemon":25},6,"..fff.. ..f.f.. ....... ..f.ff. ....... ..f.f.. ..fff..",[[25,"lemon","column"],[24,"orange","row"]]],
      ["Candy Assortment",28,{"mint":15,"lemon":15,"blue":11},6,"",[]],
      ["Closing Order",47,{"violet":23,"mint":18},5,"......f ....... ...g... ..ggg.. ...g... ...f... f.....f",[[17,"violet","burst"],[31,"mint","burst"]]]
    ]],
    ["Sherbet Canal Steps 238","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",30,{"lemon":24,"mint":18},6,"",[[17,"lemon","row"],[24,"mint","column"]]],
      ["Iced Edges",34,{"violet":25},6,"...f... .ff.ff. f..f..f ff...ff f..f..f .ff.ff. ...f...",[[18,"violet","column"],[30,"berry","row"]]],
      ["Candy Assortment",27,{"mint":18,"lemon":16,"orange":14},6,"",[]],
      ["Frosted Path",31,{"berry":22},5,"....... .....ff ....... ff.fff. ....... .fff... .......",[]],
      ["Counter Order",20,{"violet":20,"lemon":20},4,"",[]],
      ["Mixed Trays",37,{"blue":16,"mint":17,"violet":11},6,"....... .ff.... .g.f... .f.gff. ...f.g. ....ff. .......",[[45,"blue","column"],[11,"mint","row"]]],
      ["Sugar Glass",52,{"violet":18,"blue":14},6,"....... .fgfgf. .f...f. .f.g.f. .f...f. .fgfgf. ...f...",[]],
      ["Closing Order",37,{"berry":25,"lemon":21},6,"....... ..gfg.. .ff.ff. .g...g. ..f.ff. ..gfg.. .......",[[24,"berry","rainbow"]]]
    ]],
    ["Sparkling Arcade 239","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",20,{"mint":22,"lemon":17},4,"",[]],
      ["Frosted Path",24,{"mint":21},5,"....... .f...f. ..f.f.. ...f... ..f.... .f...f. .....f.",[]],
      ["Candy Assortment",30,{"berry":14,"lemon":15,"orange":15},6,"",[]],
      ["Sugar Glass",25,{"violet":20,"lemon":14},5,"f.....f ...f... ...g... ..ggg.. ...g... ....... ......f",[[17,"violet","burst"],[31,"lemon","burst"]]],
      ["Special Delivery",21,{"lemon":23,"berry":18},5,"",[[24,"lemon","rainbow"]]],
      ["Iced Edges",22,{"lemon":22},5,"....... f.f.f.f .f.f.f. ..ffff. .f.f.f. f.f.f.f .......",[]],
      ["Mixed Trays",34,{"lemon":16,"blue":14,"violet":13},6,"..f.... ..gfg.. .ff.ff. .g...g. .ff.f.. ..gfg.. .......",[[32,"lemon","column"],[16,"blue","row"]]],
      ["Closing Order",31,{"lemon":23,"violet":19},5,"....... ..fgf.. .gf.fg. .f...f. fgf.fg. ..fgf.. .......",[[31,"lemon","column"],[32,"violet","rainbow"]]]
    ]],
    ["Strawberry Arbor 240","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",29,{"mint":21,"orange":21},6,"",[[17,"mint","burst"],[31,"orange","burst"]]],
      ["Counter Order",20,{"mint":20,"orange":17},5,"",[]],
      ["Sugar Glass",38,{"violet":23,"blue":17},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.ff ..fff..",[]],
      ["Candy Assortment",28,{"orange":16,"violet":15,"berry":16},5,"",[]],
      ["Iced Edges",41,{"lemon":26},6,"f.....f f...... ...f... ..f.f.. ...f... ....... f.....f",[]],
      ["Mixed Trays",41,{"lemon":13,"violet":16,"blue":12},6,"....... .ff.ff. f..g.ff fg...gf f..g..f .ff.ff. ...f...",[[23,"lemon","burst"],[25,"violet","burst"]]],
      ["Frosted Path",19,{"violet":19},4,"..fff.. ..fff.. ....... ..fff.. ....... ..f.f.. ..ff...",[]],
      ["Closing Order",31,{"orange":27,"berry":18},5,"....... ...ff.. ..fff.. fffgfff ..ff... ...f... .......",[[24,"orange","burst"]]]
    ]],
    ["Sugar Arcade 241","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",21,{"orange":20,"berry":18},5,"",[]],
      ["Sugar Glass",47,{"lemon":18,"berry":13},6,"...f... ..fgf.. .fg.fg. f..f..f .g..fg. ..fgf.. ..ff...",[]],
      ["Special Delivery",24,{"orange":23,"mint":16},6,"",[[17,"orange","row"],[24,"mint","column"]]],
      ["Frosted Path",22,{"mint":23},5,".....f. ...f.f. ....... .f.f... .f..... .fff... ...f...",[]],
      ["Mixed Trays",33,{"orange":13,"mint":13,"violet":14},5,"f.....f ...f... ...g... ..ggg.. ...g... ....... f.....f",[[24,"orange","burst"]]],
      ["Iced Edges",22,{"berry":23},5,"....... .....f. fffffff ....... fffffff ....... .......",[]],
      ["Candy Assortment",31,{"mint":15,"berry":16,"violet":14},6,"",[]],
      ["Closing Order",29,{"berry":22,"blue":18},6,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fg... .......",[[24,"berry","burst"]]]
    ]],
    ["Tangerine Arbor 242","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",28,{"berry":24,"lemon":16},6,"",[[23,"berry","column"],[24,"lemon","row"]]],
      ["Iced Edges",38,{"berry":26},6,"...f... .ff.ff. f..f..f ff...ff f..ff.. .ff.ff. ...f...",[]],
      ["Candy Assortment",31,{"blue":17,"orange":18,"mint":11},6,"",[]],
      ["Frosted Path",19,{"orange":19},5,"....... ..fff.. .f...f. .f..... .ff..f. ..fff.. .......",[]],
      ["Counter Order",22,{"orange":20,"lemon":21},5,"",[]],
      ["Mixed Trays",37,{"blue":16,"lemon":15,"violet":13},6,"....... .ff.... .g.f... .ffg.f. ...f.gf ....ff. .......",[[24,"blue","burst"]]],
      ["Sugar Glass",32,{"blue":22,"berry":16},6,"...ff.. .ff.ff. f..g..f fg...gf f..g..f .ff..f. ...f...",[]],
      ["Closing Order",36,{"violet":25,"berry":19},6,"....... .fff.f. .g...g. .f.g.f. .g...gf .fffff. .......",[[24,"violet","burst"]]]
    ]],
    ["Toffee Canal Steps 243","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",22,{"mint":21,"violet":17},5,"",[]],
      ["Frosted Path",20,{"mint":19},5,"....... .fff... ....... ff.fff. ....... .....ff .......",[]],
      ["Candy Assortment",30,{"blue":17,"violet":14,"mint":12},6,"",[]],
      ["Sugar Glass",29,{"mint":18,"lemon":13},6,".f...f. .ff.fff .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[31,"mint","column"],[24,"lemon","burst"]]],
      ["Special Delivery",32,{"orange":25,"blue":16},6,"",[[21,"orange","row"],[19,"blue","column"]]],
      ["Iced Edges",34,{"violet":21},6,"f.....f ....... ...ff.. ..fff.. ...f... ....... ......f",[[24,"violet","rainbow"]]],
      ["Mixed Trays",32,{"berry":16,"mint":17,"orange":14},5,"....... ...fgf. ...f.f. ..fgf.. .f.f... .fgf... ..f....",[[23,"berry","column"],[24,"mint","row"]]],
      ["Closing Order",28,{"violet":27,"lemon":22},5,"....... ..gfg.. .ff.ff. .g...gf .ff.ff. ..gfg.. .......",[[17,"violet","burst"],[24,"lemon","burst"]]]
    ]],
    ["Vanilla Arbor 244","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",20,{"mint":22,"lemon":18},5,"",[[17,"mint","row"],[24,"lemon","column"]]],
      ["Counter Order",26,{"lemon":22,"mint":21},5,"",[]],
      ["Sugar Glass",48,{"berry":18,"lemon":17},6,"...f... ...f... ..fff.. .ffgff. ..fff.. ...f... ...f...",[]],
      ["Candy Assortment",27,{"orange":17,"violet":17,"berry":11},6,"",[]],
      ["Iced Edges",24,{"berry":22},5,".f...f. f.....f .ff.ff. ....... .ff.ff. f.....f .f.....",[[25,"berry","burst"],[23,"mint","burst"]]],
      ["Mixed Trays",36,{"violet":16,"blue":16,"mint":12},6,"...f... ..g.g.. .ff..ff fg.f.gf .fg.ff. ..f.g.. ...f...",[[23,"violet","row"],[16,"blue","rainbow"]]],
      ["Frosted Path",18,{"lemon":22},4,"....... .f...f. ..f.... ...ff.. ..f.f.. .f...f. .......",[]],
      ["Closing Order",41,{"mint":27,"orange":20},6,"...f... ..f.g.. .fg.ff. .g.f.gf .ff.fff ..g.g.. ...f...",[[17,"mint","burst"],[24,"orange","burst"]]]
    ]],
    ["Violet Canal Steps 245","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",21,{"berry":21},5,"....... .f...f. ..f.f.. ...f... ....f.. .f..ff. .......",[]],
      ["Candy Assortment",30,{"orange":18,"blue":14,"violet":16},6,"",[]],
      ["Counter Order",26,{"violet":19,"orange":22},5,"",[]],
      ["Iced Edges",36,{"mint":22},6,".f...f. f.f.f.f ..f.f.. ..f.... ..f.f.. f.f.f.f .f...f.",[]],
      ["Special Delivery",21,{"orange":22,"lemon":21},5,"",[[30,"orange","row"],[18,"lemon","column"]]],
      ["Sugar Glass",49,{"lemon":18,"blue":16},6,"....... ..gfg.. .ff.ff. .g...gf .ff.ff. ..gfg.. .......",[]],
      ["Mixed Trays",35,{"mint":14,"violet":16,"berry":10},6,"..ff... .ffg.f. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[[25,"mint","burst"],[24,"violet","burst"]]],
      ["Closing Order",33,{"mint":27,"orange":20},6,"f....f. ....... ...g... ..ggg.. ...g... ....... f.....f",[[31,"mint","column"],[30,"orange","rainbow"]]]
    ]],
    ["Wafer Arcade 246","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",25,{"blue":20,"lemon":18},6,"",[[24,"blue","rainbow"]]],
      ["Iced Edges",30,{"berry":23},5,"..fff.. .f.f.f. .f...f. f.f.f.f .f.f.f. .f.f.f. ..f.f..",[]],
      ["Candy Assortment",26,{"orange":16,"violet":15,"mint":12},5,"",[]],
      ["Frosted Path",21,{"berry":24},5,"...f... ...f.f. ....... ...f.f. ...f... .f.f... .f.....",[]],
      ["Counter Order",21,{"mint":24,"berry":21},5,"",[]],
      ["Mixed Trays",34,{"mint":16,"berry":12,"orange":13},5,"f.....f ....... ..fg... ..ggg.. ...g... ....... ......f",[[31,"mint","burst"],[17,"berry","burst"]]],
      ["Sugar Glass",52,{"lemon":21,"violet":18},6,"...f... ..fgf.. .gf.gf. f..f..f .gf.fg. ..fgf.. ...f...",[]],
      ["Closing Order",31,{"berry":27,"blue":17},6,".f..... .fffff. .g...g. .f.g.f. .g...g. .fff.f. .......",[[25,"berry","row"],[24,"blue","burst"]]]
    ]],
    ["Walnut Canal Steps 247","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",25,{"violet":23,"mint":21},5,"",[]],
      ["Frosted Path",18,{"orange":19},5,"....... .f...f. ..f.ff. ...f... ....f.. .f...f. .......",[]],
      ["Candy Assortment",28,{"violet":18,"berry":18,"mint":16},6,"",[]],
      ["Sugar Glass",34,{"lemon":20,"orange":17},6,"....... .fffff. .g...gf .f.g.f. .g...g. .fffff. .......",[]],
      ["Special Delivery",20,{"mint":24,"berry":20},5,"",[[23,"mint","row"],[30,"berry","rainbow"]]],
      ["Iced Edges",23,{"violet":25},5,"....... ....... ff.f.ff f.ff..f ff.f.ff ....... .......",[]],
      ["Mixed Trays",37,{"lemon":15,"orange":14,"violet":11},6,"...f... ..fgf.. .gf.fg. f..ff.f .fg.fg. ..fgf.. ...f...",[[23,"lemon","burst"],[24,"orange","burst"]]],
      ["Closing Order",41,{"orange":25,"mint":19},6,"...f... ..g.g.. .ff.ff. fg...gf .ff.gf. ..gff.. ...f...",[[31,"orange","row"],[24,"mint","column"]]]
    ]],
    ["Willow Arcade 248","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",21,{"berry":22,"violet":17},5,"",[[24,"berry","burst"]]],
      ["Counter Order",25,{"mint":23,"orange":22},5,"",[]],
      ["Sugar Glass",39,{"berry":21,"blue":14},6,"..fff.. .f.g.f. .f...f. ..g.g.f .f..ff. .f.g.f. ..fff..",[[17,"berry","column"],[18,"blue","rainbow"]]],
      ["Candy Assortment",31,{"orange":17,"berry":18,"lemon":11},6,"",[]],
      ["Iced Edges",24,{"lemon":21},5,"f.....f .f...f. ....f.. ....... ..f.f.. .f...f. ff....f",[]],
      ["Mixed Trays",37,{"lemon":18,"mint":17,"violet":11},6,"....... ..fgf.. .gf.fg. .f...f. .gfffg. ..fgf.. .......",[[23,"lemon","column"],[24,"mint","row"]]],
      ["Frosted Path",21,{"berry":21},4,"....f.. ..fff.. .f..... .f...f. .f...f. ..fff.. .......",[]],
      ["Closing Order",31,{"lemon":22,"orange":17},5,"....... ff.gfff .f.f.f. ...g... .f.f.f. fffgfff .......",[[16,"lemon","column"],[32,"orange","row"]]]
    ]],
    ["Winter Arbor 249","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",24,{"berry":23},5,"....... f...... fff.fff ....... fffffff ....... .......",[]],
      ["Candy Assortment",29,{"lemon":15,"orange":16,"blue":13},6,"",[]],
      ["Counter Order",28,{"orange":23,"lemon":22},5,"",[]],
      ["Iced Edges",25,{"orange":24},6,"f.....f ....... ....... ..fff.. ...f... ...f... f.....f",[[24,"orange","rainbow"]]],
      ["Special Delivery",27,{"lemon":23,"orange":17},6,"",[[31,"lemon","row"],[24,"orange","column"]]],
      ["Sugar Glass",31,{"lemon":22,"orange":17},6,"....... ...f... ..ff... fffgfff ..fff.. ...f... ...f...",[]],
      ["Mixed Trays",35,{"lemon":17,"mint":15,"orange":14},5,"....... ...fgff ...f.f. ..fgf.. ...f... .fgf... .......",[[17,"lemon","column"],[16,"mint","rainbow"]]],
      ["Closing Order",28,{"orange":23,"mint":17},5,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. fff...f .......",[[23,"orange","column"],[24,"mint","row"]]]
    ]],
    ["Zest Arcade 250","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",22,{"violet":24,"orange":20},5,"",[]],
      ["Sugar Glass",33,{"mint":18,"orange":18},6,"....... ..fgf.. .gf.fg. .f..... .gf.fg. ..fgf.. .......",[]],
      ["Special Delivery",22,{"berry":21,"orange":16},6,"",[[23,"berry","burst"],[24,"orange","burst"]]],
      ["Frosted Path",23,{"mint":24},5,"....... .fff... ..f.... ff.ff.. ....... .....ff .......",[]],
      ["Mixed Trays",32,{"lemon":13,"orange":12,"mint":12},5,"...f... ..g.g.. .ff.ff. fg.f.gf .fg.ff. ..f.gf. ...f...",[[24,"lemon","rainbow"]]],
      ["Iced Edges",26,{"berry":21},6,"..fff.. ..f.ff. ....... ...ff.. ....... ..f.f.. ..fff..",[[31,"berry","column"],[30,"lemon","rainbow"]]],
      ["Candy Assortment",29,{"violet":14,"orange":18,"mint":12},6,"",[]],
      ["Closing Order",41,{"berry":22,"mint":21},5,"f.....f ....... ...g... ..ggg.. ...g... f...... f.....f",[[30,"berry","row"],[18,"mint","column"]]]
    ]],
    ["Amber Glasshouse 251","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",26,{"berry":24,"violet":20},5,"",[]],
      ["Frosted Path",20,{"lemon":24},4,"..ffff. ..f.... ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Candy Assortment",25,{"violet":15,"berry":13,"lemon":14},5,"",[]],
      ["Sugar Glass",27,{"mint":21,"orange":14},6,"....... ...f... ..fff.. fffgfff ..f.f.. ...f... .......",[]],
      ["Special Delivery",29,{"blue":25,"mint":18},6,"",[[31,"blue","burst"],[17,"mint","burst"]]],
      ["Iced Edges",41,{"mint":26},6,"f.....f .f...f. .ff.f.. ....... ..f.f.. .f...f. f.....f",[[17,"mint","burst"],[24,"orange","burst"]]],
      ["Mixed Trays",31,{"berry":16,"orange":12,"violet":14},5,"...f... ..fgf.. .gf.fg. ff.f..f .gf.gf. ..fgf.. ...f...",[[24,"berry","burst"]]],
      ["Closing Order",31,{"lemon":25,"violet":18},5,"....... fffgfff .f.f.f. .f.g... .f.f.f. fffgfff .......",[[24,"lemon","rainbow"]]]
    ]],
    ["Apricot Ferry Court 252","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",31,{"lemon":22,"blue":18},6,"",[[32,"lemon","column"],[16,"blue","row"]]],
      ["Counter Order",20,{"violet":21,"lemon":18},5,"",[]],
      ["Sugar Glass",37,{"violet":23,"mint":14},6,"....... .fffff. .g...g. .f.g.f. fg...g. .fffff. .......",[[23,"violet","burst"],[25,"mint","burst"]]],
      ["Candy Assortment",29,{"blue":15,"mint":13,"orange":15},6,"",[]],
      ["Iced Edges",29,{"berry":24},6,"f.....f ....... ...f... ..fff.. ..ff... ....... f.....f",[[31,"berry","burst"],[17,"violet","burst"]]],
      ["Mixed Trays",33,{"berry":13,"mint":15,"violet":11},5,"....... fffgfff .f.f.f. ...gf.. .f.f.f. fffgfff .......",[[24,"berry","burst"]]],
      ["Frosted Path",28,{"orange":23},5,"..fff.. ..f.f.. ....... .ffff.. ....... ..f.f.. ..fff..",[]],
      ["Closing Order",32,{"blue":23,"orange":20},6,"....... ffgfgf. .f...f. .f.g.f. .f..... .fgfgf. .......",[[25,"blue","burst"],[24,"orange","burst"]]]
    ]],
    ["Berry Glasshouse 253","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",19,{"orange":20},5,".....f. ...fff. ...f... ...f... .f..... .f.f... ...f...",[]],
      ["Candy Assortment",28,{"lemon":17,"berry":18,"orange":11},5,"",[]],
      ["Counter Order",19,{"mint":23,"violet":18},4,"",[]],
      ["Iced Edges",30,{"blue":22},6,".f...f. f.....f .ff.ff. ....... .ff.ff. f.....f .f...f.",[[18,"blue","column"],[30,"berry","row"]]],
      ["Special Delivery",34,{"violet":21,"lemon":21},6,"",[[24,"violet","rainbow"]]],
      ["Sugar Glass",33,{"orange":20,"berry":15},6,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.gf f.f.f.f .......",[]],
      ["Mixed Trays",35,{"violet":14,"orange":12,"lemon":14},6,"....... ...f... ..fff.. fffgf.f ..fff.. ...ff.. .......",[[30,"violet","column"],[18,"orange","row"]]],
      ["Closing Order",33,{"mint":27,"orange":18},5,"...f... ..fgf.. .gf.fg. f..f..f .gf.gf. ..fg... ..ff...",[[31,"mint","burst"],[17,"orange","burst"]]]
    ]],
    ["Buttercup Ferry Court 254","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",22,{"violet":24,"orange":19},5,"",[]],
      ["Sugar Glass",27,{"violet":19,"mint":17},5,"...f.f. .ff.ff. f..g... fg...gf f..g..f .ff.ff. ...f...",[[24,"violet","burst"]]],
      ["Special Delivery",27,{"berry":23,"mint":17},6,"",[[25,"berry","burst"],[24,"mint","burst"]]],
      ["Frosted Path",18,{"mint":21},4,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ....f.. ..f.f.. ..f.ff.",[]],
      ["Mixed Trays",33,{"blue":15,"mint":13,"lemon":11},6,"....... ...f... .ffff.. fffgfff ...ff.. ...f... .......",[[24,"blue","burst"]]],
      ["Iced Edges",32,{"violet":23},5,"f.....f .f...f. ..f.f.. ....... ..f.f.. .f...f. f.....f",[]],
      ["Candy Assortment",28,{"berry":15,"mint":14,"violet":12},5,"",[]],
      ["Closing Order",31,{"berry":26,"mint":17},5,"f...... ....... ...g... ..ggg.. ...g... ....... f.....f",[[16,"berry","column"],[32,"mint","row"]]]
    ]],
    ["Cane Lantern Hall 255","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",30,{"orange":25,"lemon":20},6,"",[[17,"orange","burst"],[31,"lemon","burst"]]],
      ["Iced Edges",47,{"violet":24},6,".f...f. f.....f .ff.ff. ....... .ff.ff. f.....f .f...ff",[]],
      ["Candy Assortment",29,{"lemon":17,"blue":17,"berry":15},6,"",[]],
      ["Frosted Path",20,{"mint":21},5,"....... .ff.... ..f.... ff.fff. ....... .....ff .......",[]],
      ["Counter Order",24,{"orange":22,"violet":22},5,"",[]],
      ["Mixed Trays",34,{"mint":13,"orange":17,"berry":10},6,"....... .ff.... .g.f... .ffgff. ...f.g. ...fff. .......",[[31,"mint","burst"],[24,"orange","burst"]]],
      ["Sugar Glass",51,{"mint":22,"lemon":13},6,".f...f. ..g.g.. .f...f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[]],
      ["Closing Order",29,{"mint":24,"berry":19},5,"...f... ...f... ..fff.. ..fgff. .ffff.. ...f... ...f...",[[17,"mint","column"],[16,"berry","rainbow"]]]
    ]],
    ["Cherry Ferry Court 256","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",27,{"blue":23,"berry":16},6,"",[[25,"blue","row"],[24,"berry","burst"]]],
      ["Counter Order",28,{"berry":23,"violet":21},5,"",[]],
      ["Sugar Glass",42,{"violet":23,"berry":16},6,"..fff.. ff.g.f. .f..... f.g.g.f .f...f. .f.g.f. ..fff..",[]],
      ["Candy Assortment",27,{"lemon":16,"violet":18,"blue":13},6,"",[]],
      ["Iced Edges",34,{"blue":21},6,".f...f. f.f.f.f ..f.f.. ....f.. ....f.. f.f.f.f .f...f.",[]],
      ["Mixed Trays",41,{"berry":17,"violet":17,"mint":15},6,"...f... .ff.ff. f.fg..f fg...gf f..g..f .f..ff. ...f...",[[25,"berry","burst"],[23,"violet","burst"]]],
      ["Frosted Path",20,{"mint":19},5,"...f... .f.f... .f..... .fff... ...f... ...f.f. .....f.",[]],
      ["Closing Order",28,{"violet":27,"mint":21},5,"....... ...fgf. ..ff... ..fgf.. .f.f... .fgf... .......",[[27,"violet","row"],[15,"mint","column"]]]
    ]],
    ["Cinnamon Lantern Hall 257","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",21,{"violet":20},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f..ff. .......",[]],
      ["Candy Assortment",27,{"blue":14,"mint":18,"berry":11},6,"",[]],
      ["Counter Order",17,{"lemon":19,"mint":20},4,"",[]],
      ["Iced Edges",32,{"orange":24},6,"f...... f.f.f.f .f.f.f. ...ff.. .f.f.f. f.f.f.f .......",[]],
      ["Special Delivery",23,{"mint":20,"berry":16},6,"",[[23,"mint","row"],[16,"berry","rainbow"]]],
      ["Sugar Glass",25,{"lemon":21,"berry":18},5,"..ffff. .f.g.f. .....f. f.g.g.f .f...f. .f.g.f. ..fff..",[]],
      ["Mixed Trays",34,{"berry":18,"orange":14,"violet":11},5,"..fff.. .f.g.f. .f...f. ..g.g.f .f..ff. .f.g.f. ..fff..",[[16,"berry","row"],[32,"orange","column"]]],
      ["Closing Order",32,{"orange":27,"lemon":21},6,"....... ...fff. ...f.g. .f.gff. .g.f... .ff.... .......",[[31,"orange","burst"],[24,"lemon","burst"]]]
    ]],
    ["Citrus Glasshouse 258","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",21,{"violet":19,"lemon":22},5,"",[]],
      ["Sugar Glass",32,{"orange":23,"mint":16},6,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[21,"orange","row"],[33,"mint","column"]]],
      ["Special Delivery",26,{"violet":23,"orange":20},6,"",[[23,"violet","burst"],[25,"orange","burst"]]],
      ["Frosted Path",25,{"berry":19},5,"....... ..fff.. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Mixed Trays",38,{"blue":13,"berry":13,"lemon":15},6,"...f... ..g.g.. .ff.ff. fg.f.gf .ff.g.. ..g.f.. ...f...",[[25,"blue","burst"],[23,"berry","burst"]]],
      ["Iced Edges",36,{"blue":24},6,"....... ....... ff...ff f..f..f ff.f.ff .f..... .......",[]],
      ["Candy Assortment",25,{"orange":19,"berry":17,"lemon":16},5,"",[]],
      ["Closing Order",33,{"berry":26,"lemon":18},6,"......f f...... ...g... ..ggg.. ...g... ....... f.....f",[[25,"berry","column"],[24,"lemon","row"]]]
    ]],
    ["Clover Lantern Hall 259","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",27,{"berry":22,"violet":18},6,"",[[24,"berry","burst"]]],
      ["Iced Edges",42,{"berry":23},6,".f...f. f.f.f.f ..f.... ....... ..f.ff. f.f.f.f .f...f.",[]],
      ["Candy Assortment",26,{"berry":15,"lemon":16,"violet":16},5,"",[]],
      ["Frosted Path",20,{"orange":19},5,"....... ....... ff.f.f. f..f..f ff.f.ff ...f... .......",[]],
      ["Counter Order",20,{"berry":19,"orange":17},5,"",[]],
      ["Mixed Trays",33,{"lemon":18,"violet":13,"blue":12},6,"....... ffffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[17,"lemon","row"],[24,"violet","column"]]],
      ["Sugar Glass",27,{"blue":19,"mint":14},6,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgff. .......",[[17,"blue","column"],[18,"mint","rainbow"]]],
      ["Closing Order",39,{"orange":27,"blue":22},6,"....... fffgfff .f.f.f. ...g... ..ff.f. fffgfff .......",[[18,"orange","column"],[30,"blue","row"]]]
    ]],
    ["Cocoa Glasshouse 260","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",25,{"berry":25,"lemon":19},5,"",[]],
      ["Frosted Path",37,{"orange":20},5,"....... ff...f. ..f.f.. ...f... ....f.. .f...f. .......",[]],
      ["Candy Assortment",27,{"mint":16,"blue":17,"berry":15},6,"",[]],
      ["Sugar Glass",29,{"blue":19,"orange":14},6,"......f ....... ..fg... ..ggg.. ...g... ....... f.....f",[]],
      ["Special Delivery",26,{"berry":24,"violet":19},6,"",[[31,"berry","column"],[32,"violet","rainbow"]]],
      ["Iced Edges",25,{"lemon":23},5,".f...f. f.....f ..f.ff. ....... .ff.ff. ff....f .f...f.",[]],
      ["Mixed Trays",34,{"orange":14,"lemon":17,"blue":10},6,"...f... .ff.ff. f..g..f fgf..gf f..g..f .ff.ff. ...f...",[[24,"orange","rainbow"]]],
      ["Closing Order",35,{"orange":22,"violet":19},6,"....... ..g.g.. .ff.ff. .g...g. .ff.fff ..gfg.. .......",[[25,"orange","burst"],[23,"violet","burst"]]]
    ]],
    ["Cream Ferry Court 261","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",24,{"berry":24},5,".f..... .f..... ...f... ...f.f. .....f. ...f.f. ...f...",[]],
      ["Candy Assortment",26,{"orange":14,"berry":14,"mint":15},5,"",[]],
      ["Counter Order",20,{"mint":19,"berry":20},5,"",[]],
      ["Iced Edges",35,{"mint":22},6,"...f... .ff.ff. f.ff..f ff...ff f..f..f .ff.ff. ...f...",[]],
      ["Special Delivery",32,{"violet":22,"blue":18},6,"",[[24,"violet","rainbow"]]],
      ["Sugar Glass",49,{"mint":21,"blue":18},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. ff...f.",[[45,"mint","column"],[11,"blue","row"]]],
      ["Mixed Trays",33,{"orange":17,"lemon":14,"violet":12},5,".f...f. ..g.g.. .f.f... ..fgf.. .f.f.ff ..g.g.. .f...f.",[[23,"orange","row"],[30,"lemon","rainbow"]]],
      ["Closing Order",41,{"violet":24,"mint":19},6,"...f... ..g.g.. .ff.ff. fg.f.gf .fg.ff. ..f.g.. ...f...",[[30,"violet","column"],[18,"mint","row"]]]
    ]],
    ["Fig Glasshouse 262","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",19,{"berry":20,"lemon":17},4,"",[]],
      ["Sugar Glass",26,{"berry":18,"mint":13},6,".f...f. .ff.f.. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[25,"berry","burst"],[24,"mint","burst"]]],
      ["Special Delivery",18,{"violet":21,"berry":18},5,"",[[25,"violet","row"],[24,"berry","burst"]]],
      ["Frosted Path",35,{"violet":21},5,".ff.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Mixed Trays",34,{"mint":16,"berry":13,"violet":13},5,"....... .fffff. .g...g. .f.g.f. .g...g. .ff.ff. ....f..",[[25,"mint","row"],[24,"berry","burst"]]],
      ["Iced Edges",27,{"blue":21},6,"....... ....... fffffff .f..... ffff.ff ....... .......",[]],
      ["Candy Assortment",25,{"violet":16,"lemon":18,"orange":14},5,"",[]],
      ["Closing Order",28,{"violet":26,"lemon":20},5,"....... fffgfff .f.f.f. ...g... .f...ff fffgfff .......",[[24,"violet","burst"]]]
    ]],
    ["Ginger Ferry Court 263","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",21,{"blue":21,"mint":19},6,"",[[25,"blue","column"],[24,"mint","row"]]],
      ["Iced Edges",40,{"blue":23},6,".f...f. f.f.f.f f.f.f.. ....... ..f.f.. f.f.f.f .f...f.",[]],
      ["Candy Assortment",30,{"violet":17,"lemon":15,"blue":15},6,"",[]],
      ["Frosted Path",20,{"orange":21},5,"..f.ff. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Counter Order",24,{"violet":21,"lemon":19},5,"",[]],
      ["Mixed Trays",37,{"berry":15,"orange":16,"lemon":14},6,"...f... ..gfg.. .ff.ff. .g...g. .f..ff. ..gfg.. .......",[[25,"berry","row"],[24,"orange","burst"]]],
      ["Sugar Glass",36,{"violet":18,"blue":18},6,"....... ..gfg.. f.f.ff. .g...g. .ff.ff. ..gfg.. .......",[]],
      ["Closing Order",35,{"violet":26,"orange":22},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f.....f",[[16,"violet","column"],[32,"orange","row"]]]
    ]],
    ["Golden Lantern Hall 264","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",20,{"berry":20,"lemon":20},4,"",[]],
      ["Frosted Path",19,{"lemon":22},4,"....... .f...f. ..f.f.. ...f... ....f.. ff...f. .......",[]],
      ["Candy Assortment",29,{"berry":18,"orange":16,"mint":14},6,"",[]],
      ["Sugar Glass",24,{"mint":23,"lemon":15},5,"....... .fffff. .g...g. .f.g.f. .g...g. .ffffff .......",[]],
      ["Special Delivery",24,{"lemon":22,"mint":18},6,"",[[24,"lemon","rainbow"]]],
      ["Iced Edges",40,{"lemon":22},5,".f...f. f.....f .ff.ff. ....... .ff.ff. ......f .f...f.",[[24,"lemon","rainbow"]]],
      ["Mixed Trays",36,{"lemon":14,"orange":14,"berry":10},6,"....... ...f... ..fff.. fffgfff .ffff.. ...f... .......",[[23,"lemon","burst"],[25,"orange","burst"]]],
      ["Closing Order",27,{"berry":22,"lemon":19},5,"..f.... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[[31,"berry","burst"],[17,"lemon","burst"]]]
    ]],
    ["Grape Ferry Court 265","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",25,{"blue":25,"orange":21},6,"",[[23,"blue","row"],[30,"orange","rainbow"]]],
      ["Counter Order",21,{"lemon":20,"berry":19},5,"",[]],
      ["Sugar Glass",38,{"orange":20,"blue":16},6,"...f... .ff..f. f..g..f fg...gf f..g..f fff.ff. ...f...",[]],
      ["Candy Assortment",29,{"mint":18,"berry":18,"violet":11},5,"",[]],
      ["Iced Edges",27,{"mint":24},6,"....... f.f.f.f .f.f.ff ..fff.. .f.f.f. f.f.f.f .......",[[25,"mint","burst"],[24,"berry","burst"]]],
      ["Mixed Trays",41,{"lemon":17,"orange":14,"blue":15},6,"..fff.. .ffg.f. .....f. f.g.g.f .f...f. .f.g.f. ..fff..",[[25,"lemon","burst"],[24,"orange","burst"]]],
      ["Frosted Path",18,{"mint":22},5,"....... f...... ff.ffff ....... fffffff ....... .......",[]],
      ["Closing Order",31,{"violet":26,"mint":21},5,"....... fffgfff .f.f.f. ...g... .f.f.f. fffgfff .....f.",[[24,"violet","rainbow"]]]
    ]],
    ["Guava Lantern Hall 266","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",20,{"mint":22,"berry":18},5,"",[]],
      ["Sugar Glass",34,{"lemon":20,"violet":17},6,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. .......",[]],
      ["Special Delivery",22,{"mint":22,"blue":16},6,"",[[25,"mint","row"],[24,"blue","burst"]]],
      ["Frosted Path",20,{"lemon":21},4,"..f.f.. ..f.f.. ..f.f.. .ff.... ..f.f.. ..f.f.. ..f.f..",[]],
      ["Mixed Trays",35,{"mint":14,"orange":16,"violet":14},5,".f.f... .ff.ff. f..g..f .g...gf f..g..f .ff.ff. ...f...",[[24,"mint","burst"]]],
      ["Iced Edges",30,{"mint":23},5,"....... f.f.f.f .f.f.f. ..fff.. .f.f.f. f.f.f.f ..f....",[]],
      ["Candy Assortment",30,{"blue":19,"mint":14,"berry":15},6,"",[]],
      ["Closing Order",30,{"lemon":25,"blue":17},6,"f...... ....... ...g... ..ggg.. ..fg... ....... f.....f",[[17,"lemon","burst"],[24,"blue","burst"]]]
    ]],
    ["Honey Glasshouse 267","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",21,{"violet":21,"mint":21},5,"",[[25,"violet","burst"],[24,"mint","burst"]]],
      ["Iced Edges",49,{"orange":21},6,"f.....f .f...f. ..f.f.. ....... ..f.f.. .f...f. ff....f",[]],
      ["Candy Assortment",31,{"berry":15,"lemon":18,"orange":16},6,"",[]],
      ["Frosted Path",22,{"orange":22},5,"....... .fff... ....... ff..fff ....... .....ff .......",[]],
      ["Counter Order",23,{"berry":21,"violet":21},5,"",[]],
      ["Mixed Trays",41,{"violet":13,"mint":16,"orange":12},6,"....... ..fgf.. .gfffg. .f...f. .gf.fg. ..fgf.. .......",[[24,"violet","burst"]]],
      ["Sugar Glass",26,{"mint":18,"violet":17},5,"...f... ...f... ..fff.. ..fgff. .ffff.. ...f... ...f...",[]],
      ["Closing Order",48,{"orange":27,"blue":21},6,"f.....f ....... ...g... ..ggg.. ...g... ....... .....ff",[[24,"orange","rainbow"]]]
    ]],
    ["Juniper Lantern Hall 268","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",23,{"mint":24,"orange":19},5,"",[]],
      ["Frosted Path",28,{"lemon":24},5,"....... ....... ff.f.ff f.ff..f ff.f.ff ....... .......",[]],
      ["Candy Assortment",30,{"lemon":14,"blue":17,"orange":16},6,"",[]],
      ["Sugar Glass",25,{"lemon":23,"orange":17},5,"...f... ..fgf.. .gffgf. f..f..f .gf.fg. ..fgf.. ...f...",[]],
      ["Special Delivery",23,{"lemon":22,"berry":16},6,"",[[24,"lemon","burst"]]],
      ["Iced Edges",22,{"lemon":24},5,"....... ....... fffffff ....... .ffffff .f..... .......",[]],
      ["Mixed Trays",35,{"blue":17,"violet":13,"lemon":13},6,"....f.. .fgfgf. .f...f. .f.g.f. .f...f. .fgfgf. .......",[[24,"blue","rainbow"]]],
      ["Closing Order",27,{"mint":24,"violet":20},5,"....... .fgfgf. .f...f. .f.g.f. .f..... .fgfgf. .......",[[23,"mint","burst"],[24,"violet","burst"]]]
    ]],
    ["Lavender Glasshouse 269","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",22,{"lemon":20,"berry":21},6,"",[[17,"lemon","column"],[18,"berry","rainbow"]]],
      ["Counter Order",26,{"violet":25,"berry":19},5,"",[]],
      ["Sugar Glass",32,{"violet":18,"mint":14},6,"...f... ..fgf.. .gf.gf. f..f... .gf.fg. ..fgf.. ...f...",[[18,"violet","row"],[30,"mint","column"]]],
      ["Candy Assortment",27,{"mint":19,"berry":17,"lemon":13},5,"",[]],
      ["Iced Edges",41,{"lemon":25},6,"f.....f .f...f. ....f.. ....... ..f.f.. .f...f. f....ff",[]],
      ["Mixed Trays",34,{"violet":16,"mint":16,"lemon":15},6,"....... .ffgf.. .gf.fg. .f...f. .gf..g. ..fgf.. .......",[[27,"violet","row"],[29,"mint","column"]]],
      ["Frosted Path",22,{"orange":21},5,"....... ....... ffff.ff f..f..f ff...ff ....... .......",[]],
      ["Closing Order",30,{"mint":22,"berry":22},6,"....... ..gfg.. .ff.ff. .g...gf .ff.ff. ..gfg.. .......",[[25,"mint","row"],[24,"berry","burst"]]]
    ]],
    ["Lemon Ferry Court 270","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",18,{"berry":19},4,"....... ..fff.. .f...f. .f...f. .f...f. .f.ff.. .......",[]],
      ["Candy Assortment",25,{"violet":15,"lemon":15,"mint":13},5,"",[]],
      ["Counter Order",26,{"mint":25,"lemon":18},5,"",[]],
      ["Iced Edges",32,{"lemon":22},6,"..ff... ..f.f.. ....... ..ffff. ....... ..f.f.. ..fff..",[]],
      ["Special Delivery",19,{"berry":21,"mint":19},5,"",[[25,"berry","column"],[24,"mint","row"]]],
      ["Sugar Glass",28,{"violet":19,"blue":14},6,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. .......",[[17,"violet","burst"],[24,"blue","burst"]]],
      ["Mixed Trays",36,{"orange":13,"mint":16,"lemon":13},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f......",[[24,"orange","rainbow"]]],
      ["Closing Order",40,{"mint":24,"berry":19},6,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.fff .f...f.",[[17,"mint","column"],[18,"berry","rainbow"]]]
    ]],
    ["Lilac Glasshouse 271","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",28,{"blue":21,"lemon":19},6,"",[[25,"blue","burst"],[23,"lemon","burst"]]],
      ["Iced Edges",32,{"violet":23},5,"f.....f .f...f. ..f.f.. ....... ..fff.. .f...f. f.....f",[[23,"violet","column"],[24,"berry","row"]]],
      ["Candy Assortment",28,{"mint":17,"lemon":13,"violet":12},5,"",[]],
      ["Frosted Path",20,{"violet":24},5,"....... .....ff ....... ff.fff. ....... ..ff... ..f....",[]],
      ["Counter Order",24,{"mint":23,"orange":19},5,"",[]],
      ["Mixed Trays",43,{"violet":14,"mint":12,"lemon":12},6,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. .f.....",[[24,"violet","rainbow"]]],
      ["Sugar Glass",29,{"berry":20,"blue":15},6,"..fff.. .f.g.f. ....ff. f.g.g.f .f...f. .f.g.f. ..fff..",[[30,"berry","row"],[18,"blue","column"]]],
      ["Closing Order",43,{"violet":27,"mint":17},6,"ff...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[31,"violet","column"],[24,"mint","burst"]]]
    ]],
    ["Lime Ferry Court 272","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",26,{"berry":24,"lemon":18},5,"",[]],
      ["Frosted Path",19,{"violet":24},4,"....... ....... ff.f.ff f..ff.. ff.f.ff ....... .......",[]],
      ["Candy Assortment",28,{"blue":17,"mint":13,"orange":13},6,"",[]],
      ["Sugar Glass",30,{"orange":18,"violet":14},6,".f...f. ..g.g.. .f.f.f. ..fg... .f.f.ff ..g.g.. .f...f.",[]],
      ["Special Delivery",23,{"violet":21,"lemon":18},6,"",[[31,"violet","column"],[32,"lemon","rainbow"]]],
      ["Iced Edges",24,{"blue":21},6,".f...f. f.f.f.f ..f.f.. ....... ..f.... f.f.f.f .f...f.",[[31,"blue","column"],[30,"lemon","rainbow"]]],
      ["Mixed Trays",39,{"berry":15,"mint":12,"blue":10},6,"f.....f ....... ...g... ..ggg.. ...g... ...f... f.....f",[[32,"berry","row"],[16,"mint","column"]]],
      ["Closing Order",37,{"berry":25,"blue":21},6,"...f... .ff.ff. f..g..f fg...g. f..g..f fff.ff. ...f...",[[31,"berry","row"],[24,"blue","column"]]]
    ]],
    ["Maple Lantern Hall 273","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",26,{"berry":21,"blue":20},6,"",[[23,"berry","burst"],[24,"blue","burst"]]],
      ["Counter Order",23,{"violet":26,"berry":19},5,"",[]],
      ["Sugar Glass",50,{"orange":23,"blue":15},6,".f...f. ..g.g.. ...f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[24,"orange","burst"]]],
      ["Candy Assortment",25,{"mint":18,"orange":13,"violet":14},5,"",[]],
      ["Iced Edges",40,{"blue":24},6,".f...f. ..f.f.. .f.f.f. ..fff.. .fff.f. ..f.f.. .....f.",[]],
      ["Mixed Trays",37,{"orange":16,"lemon":13,"blue":13},6,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[[24,"orange","burst"]]],
      ["Frosted Path",21,{"berry":23},5,"..fff.. ..f.f.. ....... ..fff.. ..f.... ....f.. ..fff..",[]],
      ["Closing Order",53,{"lemon":25,"violet":22},6,"....... ..gfgf. .f...f. .f.g.f. .f...f. .fgfgf. ....f..",[[23,"lemon","column"],[24,"violet","row"]]]
    ]],
    ["Melon Ferry Court 274","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",25,{"lemon":25},5,"....... ....... ff.f.ff f..f..f ff.f.ff ....... .......",[]],
      ["Candy Assortment",31,{"lemon":18,"mint":17,"orange":12},6,"",[]],
      ["Counter Order",20,{"violet":20,"mint":17},5,"",[]],
      ["Iced Edges",35,{"lemon":22},6,"f.....f .....f. ..f.f.. ....... ..f.f.. .f...f. f....ff",[]],
      ["Special Delivery",19,{"mint":20,"violet":17},5,"",[[31,"mint","column"],[24,"violet","burst"]]],
      ["Sugar Glass",30,{"lemon":18,"berry":17},6,"....... ..fgf.. .gfffg. .....f. .gf.fg. ..fgf.. .......",[[31,"lemon","column"],[30,"berry","rainbow"]]],
      ["Mixed Trays",34,{"orange":14,"mint":13,"violet":13},6,"...f... ...f... ..fff.. f.fgfff ..fff.. ...f... .......",[[24,"orange","rainbow"]]],
      ["Closing Order",30,{"orange":22,"violet":19},6,"....... ..gfg.. f.f.ff. .g...g. .ff.ff. ..gfg.. .......",[[31,"orange","burst"],[24,"violet","burst"]]]
    ]],
    ["Mint Lantern Hall 275","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",19,{"lemon":22,"violet":22},4,"",[]],
      ["Sugar Glass",49,{"violet":21,"lemon":13},6,".f..... ..g.g.. .f.f.f. ..fgf.. ff.f.f. ..g.g.. .f...f.",[]],
      ["Special Delivery",28,{"mint":24,"violet":18},6,"",[[31,"mint","burst"],[17,"violet","burst"]]],
      ["Frosted Path",23,{"orange":19},5,"..ff... .f.f... .f..... .f.f... ...f... ...f.f. .......",[]],
      ["Mixed Trays",34,{"lemon":14,"mint":16,"violet":11},6,"....... ...ff.. ..fff.. fffgfff ..ff... ...f... .......",[[24,"lemon","burst"]]],
      ["Iced Edges",24,{"orange":26},5,".f...f. f.....f .fffff. ....... .ff.ff. f.....f .f...f.",[]],
      ["Candy Assortment",31,{"violet":19,"blue":18,"lemon":13},6,"",[]],
      ["Closing Order",28,{"violet":27,"mint":22},5,"....... .fffff. fg...g. .f.g.f. .g...g. .fffff. .......",[[23,"violet","burst"],[25,"mint","burst"]]]
    ]],
    ["Mulberry Glasshouse 276","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",25,{"lemon":24,"berry":18},5,"",[]],
      ["Frosted Path",28,{"berry":20},5,"....... ....... fffffff ..f.... fffffff ....... .......",[]],
      ["Candy Assortment",30,{"violet":16,"lemon":17,"orange":13},6,"",[]],
      ["Sugar Glass",34,{"blue":19,"lemon":18},6,"...f... .ff.g.. .fg.ff. fg.f.gf .ff.f.. ..g.g.. ...f...",[[23,"blue","burst"],[25,"lemon","burst"]]],
      ["Special Delivery",18,{"berry":21,"orange":16},5,"",[[27,"berry","row"],[29,"orange","column"]]],
      ["Iced Edges",35,{"lemon":25},6,"....... f.f.f.f .f.f.f. ..fff.. .f.f.f. f.f.f.f .......",[]],
      ["Mixed Trays",36,{"orange":15,"blue":14,"berry":12},6,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. .f.f...",[[17,"orange","row"],[24,"blue","column"]]],
      ["Closing Order",45,{"violet":26,"mint":17},6,"....... ..fgf.. .gf.fg. .f...f. .g..fg. ..fgf.. ...f...",[[25,"violet","column"],[24,"mint","row"]]]
    ]],
    ["Nectar Lantern Hall 277","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",26,{"blue":24,"berry":19},6,"",[[27,"blue","row"],[15,"berry","column"]]],
      ["Counter Order",23,{"lemon":23,"mint":21},5,"",[]],
      ["Sugar Glass",27,{"berry":19,"violet":16},5,"....... f.f.f.f .g.f.g. ..fgff. .g.f.g. f.f.f.f .......",[]],
      ["Candy Assortment",31,{"berry":14,"lemon":15,"mint":12},6,"",[]],
      ["Iced Edges",41,{"orange":25},6,"..fff.. ..f.ff. ....... ..fff.. ....... ..f.... ..fff..",[[31,"orange","burst"],[17,"lemon","burst"]]],
      ["Mixed Trays",36,{"mint":18,"violet":15,"lemon":12},6,"f...... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f...f.f .......",[[31,"mint","column"],[32,"violet","rainbow"]]],
      ["Frosted Path",18,{"mint":21},4,"....... ff..... ....... .fff..f ....... ...fff. .......",[]],
      ["Closing Order",30,{"blue":25,"mint":19},6,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[31,"blue","column"],[30,"mint","rainbow"]]]
    ]],
    ["Orange Glasshouse 278","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",19,{"violet":20},5,"...f... ..fff.. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",28,{"lemon":18,"violet":16,"blue":16},6,"",[]],
      ["Counter Order",26,{"orange":21,"mint":19},5,"",[]],
      ["Iced Edges",23,{"violet":21},5,"....... ....... fffffff ....... ffff.ff ....... .......",[[31,"violet","column"],[24,"lemon","burst"]]],
      ["Special Delivery",27,{"blue":23,"violet":19},6,"",[[17,"blue","burst"],[24,"violet","burst"]]],
      ["Sugar Glass",51,{"berry":20,"violet":18},6,"....... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[24,"berry","burst"]]],
      ["Mixed Trays",32,{"mint":14,"lemon":15,"berry":10},5,"....... ..gfgf. .f...f. .f.g.f. .f...f. .fgfgf. .......",[[18,"mint","row"],[30,"lemon","column"]]],
      ["Closing Order",29,{"violet":25,"berry":21},5,"f.....f ......f ...g... ..ggg.. ...g... ....... f.....f",[[25,"violet","burst"],[23,"berry","burst"]]]
    ]],
    ["Orchid Ferry Court 279","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",26,{"lemon":24,"orange":20},5,"",[]],
      ["Sugar Glass",52,{"orange":18,"berry":16},6,"....... fffgfff .f.f.f. ...g... ff.f.f. fffgfff .......",[]],
      ["Special Delivery",25,{"orange":25,"violet":20},5,"",[[23,"orange","burst"],[25,"violet","burst"]]],
      ["Frosted Path",19,{"violet":20},5,"....... .f...f. ..f.... ...f... ..f.f.. .f...f. .......",[]],
      ["Mixed Trays",37,{"lemon":15,"violet":17,"blue":15},6,"....... f.f.f.f .gff.g. ..fgf.. .g...g. f.f.f.f .......",[[24,"lemon","burst"]]],
      ["Iced Edges",37,{"blue":22},6,"...f... .ff.ff. f..f..f ff.f..f f..f..f .ff.ff. ...f...",[]],
      ["Candy Assortment",28,{"mint":14,"berry":14,"violet":14},5,"",[]],
      ["Closing Order",44,{"mint":26,"blue":17},6,"f.....f ....... ...g... ..ggg.. ..fg... ....... f.....f",[[17,"mint","burst"],[24,"blue","burst"]]]
    ]],
    ["Peach Glasshouse 280","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",30,{"berry":20,"violet":18},6,"",[[18,"berry","column"],[30,"violet","row"]]],
      ["Iced Edges",27,{"lemon":23},5,".f...f. f.f.f.f ..f.f.. ....... ..f.f.. f.f.f.f .ff..f.",[]],
      ["Candy Assortment",30,{"berry":15,"mint":16,"lemon":13},6,"",[]],
      ["Frosted Path",21,{"lemon":21},5,"..fff.. ..f.f.. ....... ..fff.. ...f... ..f.f.. ..fff..",[]],
      ["Counter Order",20,{"berry":22,"lemon":18},5,"",[]],
      ["Mixed Trays",36,{"orange":18,"mint":12,"lemon":14},6,"...f... ...f... ..fff.. .ffgff. ...ff.. ...f... ...f...",[[31,"orange","column"],[24,"mint","burst"]]],
      ["Sugar Glass",24,{"violet":21,"berry":14},5,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. ..f.ff. .f...f.",[]],
      ["Closing Order",28,{"mint":24,"berry":20},5,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. fff.f.. .f...f.",[[25,"mint","column"],[24,"berry","row"]]]
    ]],
    ["Pear Ferry Court 281","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",29,{"blue":24,"mint":20},6,"",[[24,"blue","burst"]]],
      ["Counter Order",18,{"lemon":21,"violet":17},4,"",[]],
      ["Sugar Glass",25,{"berry":22,"lemon":14},5,"....... fffgfff .f.f.f. ...g... .f.f... fffgfff .....f.",[[45,"berry","column"],[9,"lemon","row"]]],
      ["Candy Assortment",27,{"blue":16,"mint":13,"violet":11},6,"",[]],
      ["Iced Edges",21,{"berry":24},5,"....... ....... fffffff ....... fff.fff ....... .......",[]],
      ["Mixed Trays",34,{"berry":17,"violet":17,"mint":15},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[45,"berry","column"],[9,"violet","row"]]],
      ["Frosted Path",24,{"lemon":23},5,"..f.ff. ..f.f.. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Closing Order",32,{"violet":26,"berry":21},6,"....... .fgf... .f.f... ..fgf.. ...f... ...fgf. .......",[[24,"violet","burst"]]]
    ]],
    ["Plum Lantern Hall 282","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",21,{"berry":21},4,"....... .....f. fffffff ....... f.fffff ....... .......",[]],
      ["Candy Assortment",31,{"berry":18,"blue":17,"mint":16},6,"",[]],
      ["Counter Order",22,{"berry":20,"lemon":22},5,"",[]],
      ["Iced Edges",31,{"lemon":21},6,".f...f. .ff.f.. .f.f.f. ...ff.. .f.f.f. ..f.f.. .f...f.",[]],
      ["Special Delivery",25,{"violet":24,"lemon":21},6,"",[[31,"violet","column"],[32,"lemon","rainbow"]]],
      ["Sugar Glass",33,{"orange":18,"violet":16},6,"....... ...f... .ffff.. ff.gfff ..fff.. ...f... .......",[[3,"orange","column"],[37,"violet","row"]]],
      ["Mixed Trays",38,{"blue":18,"mint":16,"orange":14},6,"...f... ..fgf.. .gf.fgf f..f..f .gf.gf. ..fgf.. ...f...",[[27,"blue","row"],[29,"mint","column"]]],
      ["Closing Order",30,{"lemon":22,"orange":22},5,"...f... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. .......",[[17,"lemon","burst"],[24,"orange","burst"]]]
    ]],
    ["Poppy Ferry Court 283","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",17,{"berry":23,"violet":18},4,"",[]],
      ["Sugar Glass",37,{"blue":21,"violet":16},6,"....... ..fgf.. .gf.fg. .....f. .gf.fg. ..fgf.. ....f..",[]],
      ["Special Delivery",19,{"mint":24,"berry":17},5,"",[[25,"mint","row"],[18,"berry","rainbow"]]],
      ["Frosted Path",30,{"mint":23},5,"....... .f...f. ..f.... ...f... ..f.f.. .f...f. .f.....",[]],
      ["Mixed Trays",35,{"berry":17,"violet":16,"blue":14},6,"...f.f. .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[24,"berry","rainbow"]]],
      ["Iced Edges",37,{"orange":25},5,".f...f. f.....f .ff.ff. ....... .ff.ff. f.....f .....f.",[]],
      ["Candy Assortment",27,{"blue":16,"orange":17,"violet":16},6,"",[]],
      ["Closing Order",31,{"orange":26,"violet":19},5,"..fff.. .f.g.f. .f...f. ..g.g.f .f...f. .f.g.f. ..fff..",[[31,"orange","burst"],[17,"violet","burst"]]]
    ]],
    ["Quince Lantern Hall 284","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",21,{"berry":23,"violet":16},6,"",[[31,"berry","column"],[24,"violet","burst"]]],
      ["Iced Edges",21,{"mint":23},5,"f.....f ...f... ...f... ..fff.. ...f... ....... f.....f",[]],
      ["Candy Assortment",28,{"berry":14,"lemon":14,"mint":15},5,"",[]],
      ["Frosted Path",24,{"violet":24},5,"....... .f...f. ..f.f.. ...ff.. ..f.f.. .....f. .......",[]],
      ["Counter Order",24,{"lemon":25,"violet":17},5,"",[]],
      ["Mixed Trays",34,{"lemon":17,"violet":13,"berry":13},5,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[18,"lemon","row"],[30,"violet","column"]]],
      ["Sugar Glass",50,{"orange":22,"mint":17},6,"...f... ..fgf.. .gf.fgf f..f..f .fg.fg. ...gf.. ...f...",[]],
      ["Closing Order",27,{"lemon":23,"orange":21},5,"....... f.fgfff .f.f.f. ...g... .f.f.f. fffgfff ...f...",[[25,"lemon","burst"],[23,"orange","burst"]]]
    ]],
    ["Raspberry Glasshouse 285","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",24,{"orange":24,"violet":22},5,"",[]],
      ["Frosted Path",23,{"berry":20},5,".f..... .f.ff.. ...f... ...f.f. ....... ...f.f. ...f...",[]],
      ["Candy Assortment",30,{"blue":17,"mint":16,"violet":11},6,"",[]],
      ["Sugar Glass",26,{"mint":22,"lemon":18},5,"...f... .ff.ff. f..g..f fgf..g. f..g..f .ff.ff. ...f...",[[31,"mint","burst"],[24,"lemon","burst"]]],
      ["Special Delivery",22,{"lemon":22,"violet":20},5,"",[[24,"lemon","rainbow"]]],
      ["Iced Edges",24,{"lemon":23},6,"...f... .ff.ff. f..f..f ff...ff f..f..f .ff.ff. ...f...",[[23,"lemon","row"],[30,"orange","rainbow"]]],
      ["Mixed Trays",33,{"lemon":15,"violet":12,"berry":13},5,"....... .fff.f. .g...g. .f.g.f. .g...g. .fffff. ..f....",[[31,"lemon","row"],[24,"violet","column"]]],
      ["Closing Order",30,{"orange":23,"violet":18},6,"....... .fffff. .g...g. .f.g... .g...g. .fffff. .......",[[23,"orange","row"],[24,"violet","burst"]]]
    ]],
    ["Rose Lantern Hall 286","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",24,{"orange":19},5,"....... ..fff.. .f...f. .f...f. .ff..f. ..fff.. .......",[]],
      ["Candy Assortment",30,{"blue":15,"lemon":17,"mint":14},6,"",[]],
      ["Counter Order",24,{"mint":24,"violet":19},5,"",[]],
      ["Iced Edges",37,{"violet":25},6,".f...f. f.f.f.f ..f.f.. ....... ..f.f.. f.f.f.f .....f.",[]],
      ["Special Delivery",20,{"mint":23,"lemon":21},5,"",[[31,"mint","row"],[24,"lemon","column"]]],
      ["Sugar Glass",26,{"violet":21,"orange":14},5,"..f.... ...gf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[]],
      ["Mixed Trays",37,{"blue":18,"lemon":17,"orange":14},6,"...f... ...f... .f.ff.. .ffgff. ..fff.. ...f... ...f...",[[25,"blue","burst"],[24,"lemon","burst"]]],
      ["Closing Order",27,{"lemon":22,"berry":22},5,"....... ..ffgf. ...f.f. ..fgf.. .f.f... ..gf... .......",[[17,"lemon","column"],[16,"berry","rainbow"]]]
    ]],
    ["Saffron Glasshouse 287","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",27,{"mint":24,"orange":22},5,"",[]],
      ["Sugar Glass",49,{"lemon":20,"orange":16},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f.....f",[]],
      ["Special Delivery",30,{"violet":24,"lemon":19},6,"",[[31,"violet","row"],[24,"lemon","column"]]],
      ["Frosted Path",21,{"lemon":23},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Mixed Trays",36,{"orange":18,"violet":16,"mint":10},6,"...f... ..fgf.. .gf.fg. f..f..f .fg.fg. ..fgf.. ...ff..",[[31,"orange","column"],[32,"violet","rainbow"]]],
      ["Iced Edges",29,{"lemon":22},6,".f...f. f.....f .ff..f. ....... .ff.ff. f.....f ff...f.",[]],
      ["Candy Assortment",28,{"lemon":14,"violet":17,"blue":14},6,"",[]],
      ["Closing Order",36,{"lemon":23,"violet":18},6,"..f.f.. .f.g.f. .ff..f. f.g.g.f .f...f. .f.g.f. ..fff..",[[27,"lemon","row"],[15,"violet","column"]]]
    ]],
    ["Sherbet Ferry Court 288","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",22,{"orange":21,"violet":20},6,"",[[31,"orange","burst"],[24,"violet","burst"]]],
      ["Iced Edges",24,{"berry":23},5,"..fff.. .f.f.f. .f...f. f.f.f.f .f...f. .f.f.f. ..fff..",[]],
      ["Candy Assortment",27,{"berry":16,"lemon":13,"mint":12},6,"",[]],
      ["Frosted Path",19,{"orange":22},5,"....... ....... fffffff ....... f.fffff ....... .......",[]],
      ["Counter Order",24,{"mint":25,"berry":20},5,"",[]],
      ["Mixed Trays",38,{"lemon":18,"orange":12,"blue":15},6,"...f... ..fgf.. .g..fg. ff.f..f .fg.fg. ..fgf.. ...f...",[[23,"lemon","burst"],[24,"orange","burst"]]],
      ["Sugar Glass",30,{"berry":21,"violet":17},6,"....... .fgfgf. .f...f. .f.g.f. .ff..f. .fg.gf. .......",[]],
      ["Closing Order",29,{"mint":25,"berry":22},6,"f.....f ....... ...g... ..ggg.. ...gf.. ....... f......",[[31,"mint","column"],[24,"berry","burst"]]]
    ]],
    ["Sparkling Glasshouse 289","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",20,{"mint":24,"lemon":22},4,"",[]],
      ["Frosted Path",20,{"mint":22},5,"....... ..fff.. .ff..f. .f...f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",28,{"berry":20,"mint":18,"blue":14},6,"",[]],
      ["Sugar Glass",28,{"blue":18,"mint":18},6,"..ff... ...f... ..fff.. .ffgff. ..ff... ...f... ...f...",[]],
      ["Special Delivery",30,{"berry":24,"lemon":20},6,"",[[24,"berry","rainbow"]]],
      ["Iced Edges",24,{"berry":21},5,"....... ....... ff.f.ff f..f..f ff...ff ....... .......",[]],
      ["Mixed Trays",34,{"mint":17,"berry":12,"orange":15},5,"....... ...f... ...ff.. fffgfff ..fff.. ...f... ...f...",[[24,"mint","rainbow"]]],
      ["Closing Order",32,{"lemon":23,"orange":19},6,"....... .fff.f. .g...g. .f.g.f. .g...g. .fffff. .......",[[18,"lemon","column"],[30,"orange","row"]]]
    ]],
    ["Strawberry Ferry Court 290","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",19,{"violet":22,"orange":16},5,"",[[24,"violet","burst"]]],
      ["Counter Order",29,{"lemon":24,"violet":21},5,"",[]],
      ["Sugar Glass",42,{"blue":20,"berry":15},6,"ff...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.f.. .f...f.",[]],
      ["Candy Assortment",26,{"berry":15,"lemon":15,"mint":11},5,"",[]],
      ["Iced Edges",32,{"lemon":21},6,".f...f. ..f.f.. .f.f.f. ..fff.. .f...f. ..fff.. .f...f.",[]],
      ["Mixed Trays",52,{"lemon":14,"blue":14,"violet":10},6,"....... .fgfgff .f...f. .f.g.f. .f..... .fgfgf. .......",[[27,"lemon","row"],[29,"blue","column"]]],
      ["Frosted Path",21,{"mint":24},4,"....... ..fff.. .f...f. .....f. .f.f.f. ..fff.. .......",[]],
      ["Closing Order",34,{"lemon":24,"blue":18},6,"....... fffgfff .f.f... ...g... .f.f.f. fffgfff .......",[[17,"lemon","row"],[24,"blue","column"]]]
    ]],
    ["Sugar Lantern Hall 291","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",20,{"orange":23,"mint":17},5,"",[]],
      ["Sugar Glass",28,{"violet":22,"lemon":14},6,"....... ..fgf.. .gf.fg. .ff.... .gf.fg. ..fgf.. .......",[]],
      ["Special Delivery",30,{"berry":20,"orange":20},6,"",[[3,"berry","column"],[37,"orange","row"]]],
      ["Frosted Path",21,{"orange":24},5,"..f.f.. ..f.ff. ..f.f.. ..f.f.. ..f.... ..f.f.. ..f.f..",[]],
      ["Mixed Trays",36,{"mint":16,"blue":17,"violet":12},6,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. .....f.",[[24,"mint","rainbow"]]],
      ["Iced Edges",25,{"lemon":26},5,"...f... .ff.f.. f..f..f ff...ff f..f..f fff.ff. ...f...",[]],
      ["Candy Assortment",30,{"violet":14,"orange":16,"berry":12},6,"",[]],
      ["Closing Order",30,{"mint":24,"orange":19},5,"...f... ..g.f.. .ff.gf. fg.f.gf .ff.ff. ..g.g.. ...f...",[[25,"mint","row"],[24,"orange","burst"]]]
    ]],
    ["Tangerine Ferry Court 292","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",24,{"mint":22,"lemon":16},6,"",[[25,"mint","burst"],[24,"lemon","burst"]]],
      ["Iced Edges",41,{"lemon":26},6,".f...f. f.....f .ff.ff. ....... fff.ff. f.....f .f...f.",[]],
      ["Candy Assortment",28,{"violet":15,"blue":17,"orange":16},6,"",[]],
      ["Frosted Path",26,{"berry":24},5,".....f. ...f.f. ...f... .f.f... .f..... .f.f... .......",[]],
      ["Counter Order",21,{"mint":22,"violet":18},5,"",[]],
      ["Mixed Trays",37,{"orange":18,"berry":15,"lemon":15},6,"...f... .ff.ff. f..g..f fg...gf f..gf.f .ff.ff. ...f...",[[23,"orange","row"],[30,"berry","rainbow"]]],
      ["Sugar Glass",34,{"orange":18,"blue":16},6,"....... f.fff.f .g.f.g. ..fgf.. .g.f.g. ..f.f.f .......",[]],
      ["Closing Order",32,{"blue":25,"lemon":19},6,".f...f. ..g.g.. .f.f.f. ...gf.. .f.f.f. ..g.g.. .f..ff.",[[23,"blue","burst"],[25,"lemon","burst"]]]
    ]],
    ["Toffee Lantern Hall 293","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",18,{"violet":21,"berry":22},4,"",[]],
      ["Frosted Path",21,{"berry":20},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Candy Assortment",31,{"berry":18,"lemon":13,"blue":14},6,"",[]],
      ["Sugar Glass",26,{"lemon":22,"violet":18},5,"...f... ..fg... .gf.fg. f..ff.f .fg.fg. ..fgf.. ...f...",[]],
      ["Special Delivery",17,{"orange":20,"violet":16},5,"",[[23,"orange","row"],[30,"violet","rainbow"]]],
      ["Iced Edges",35,{"orange":23},6,"f.....f ....... ...f... ..f.f.. ...f... ....... ff....f",[[17,"orange","row"],[24,"berry","column"]]],
      ["Mixed Trays",54,{"orange":15,"mint":14,"blue":14},6,"......f ....... ..fg... ..ggg.. ...g... ....... f.....f",[[23,"orange","burst"],[25,"mint","burst"]]],
      ["Closing Order",27,{"violet":23,"lemon":20},5,"f.....f ....... ...g... ..ggg.. ...g... ......f f.....f",[[31,"violet","column"],[24,"lemon","burst"]]]
    ]],
    ["Vanilla Glasshouse 294","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",26,{"blue":21,"orange":16},6,"",[[32,"blue","row"],[16,"orange","column"]]],
      ["Counter Order",22,{"lemon":21,"mint":17},5,"",[]],
      ["Sugar Glass",32,{"violet":19,"mint":15},6,"f...... ...f... ...g... ..ggg.. ...g... ....... f.....f",[]],
      ["Candy Assortment",27,{"berry":15,"blue":16,"violet":12},6,"",[]],
      ["Iced Edges",46,{"lemon":25},6,"f.....f ff...f. ..f.... ....... ..f.f.. .f...f. f.....f",[[45,"lemon","column"],[9,"blue","row"]]],
      ["Mixed Trays",48,{"berry":18,"mint":13,"violet":10},6,"f.....f ....... ...g... ..ggg.. ...g... ....... ff....f",[[31,"berry","burst"],[17,"mint","burst"]]],
      ["Frosted Path",17,{"berry":20},5,"....... .f..... ..f.f.. ...f... ..f.f.. .f...ff .......",[]],
      ["Closing Order",31,{"blue":24,"lemon":19},6,"...f... ..ff... ..fff.. .ffgff. ..fff.. ...f... ...f...",[[23,"blue","column"],[24,"lemon","row"]]]
    ]],
    ["Violet Lantern Hall 295","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",19,{"berry":22},4,"....... .f..... ..f.f.. ...f... ..f.f.. .f..ff. .......",[]],
      ["Candy Assortment",30,{"berry":17,"violet":14,"mint":15},6,"",[]],
      ["Counter Order",22,{"lemon":21,"violet":18},5,"",[]],
      ["Iced Edges",23,{"orange":23},6,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.ff. ....f.. ..f.f..",[[31,"orange","burst"],[24,"violet","burst"]]],
      ["Special Delivery",19,{"mint":20,"lemon":18},5,"",[[31,"mint","burst"],[24,"lemon","burst"]]],
      ["Sugar Glass",34,{"orange":23,"blue":16},6,"....... .f..... .g.f... fffgff. ...f.g. ....ff. .......",[]],
      ["Mixed Trays",32,{"orange":15,"mint":15,"berry":14},5,"...ff.. .ff.ff. ...g..f fg...gf f..g..f .ff.ff. ...f...",[[17,"orange","row"],[24,"mint","column"]]],
      ["Closing Order",30,{"berry":22,"lemon":20},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. .ffff..",[[23,"berry","column"],[24,"lemon","row"]]]
    ]],
    ["Wafer Glasshouse 296","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",29,{"berry":21,"mint":19},6,"",[[24,"berry","rainbow"]]],
      ["Iced Edges",28,{"berry":23},6,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..fff.. ..f.f.. ..f.f..",[[17,"berry","burst"],[24,"lemon","burst"]]],
      ["Candy Assortment",31,{"mint":18,"berry":13,"orange":16},6,"",[]],
      ["Frosted Path",18,{"lemon":21},4,"....... ....... ff.f.ff f..f..f ffff.ff ....... .......",[]],
      ["Counter Order",25,{"orange":23,"violet":18},5,"",[]],
      ["Mixed Trays",41,{"lemon":13,"violet":14,"berry":15},6,".f..... fffgf.f .f.f.f. ...g... .f.f.f. fffgfff .......",[[24,"lemon","rainbow"]]],
      ["Sugar Glass",47,{"violet":23,"blue":14},6,"f.....f ...f... ...g... ..ggg.. ...g... ....... f.....f",[[23,"violet","column"],[24,"blue","row"]]],
      ["Closing Order",30,{"violet":24,"orange":17},5,"....... .fgfgf. .....f. .f.g.f. .f...f. .fgfgf. .....f.",[[31,"violet","burst"],[17,"orange","burst"]]]
    ]],
    ["Walnut Ferry Court 297","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",17,{"violet":22,"lemon":21},4,"",[]],
      ["Frosted Path",23,{"lemon":19},5,"....... .....ff ....... ff.fff. ....... .fff... .......",[]],
      ["Candy Assortment",29,{"violet":16,"berry":17,"blue":12},6,"",[]],
      ["Sugar Glass",34,{"violet":20,"mint":13},5,".f...f. .ff.f.. .f...f. .gfgfg. .f..ff. .ff.ff. .f...f.",[]],
      ["Special Delivery",20,{"mint":22,"violet":19},5,"",[[30,"mint","row"],[18,"violet","column"]]],
      ["Iced Edges",47,{"berry":22},6,"..fff.. .f.f.f. .f...f. f.f.f.f .f...f. ...f.f. ..fff..",[]],
      ["Mixed Trays",35,{"lemon":16,"blue":16,"violet":12},6,"f.....f ....... ...g... ..ggg.. ...gf.. ....... f.....f",[[31,"lemon","column"],[24,"blue","burst"]]],
      ["Closing Order",48,{"blue":24,"violet":21},6,"....... fffgf.f .f.f.f. ...g... .f.f.f. fffgfff .......",[[45,"blue","column"],[11,"violet","row"]]]
    ]],
    ["Willow Glasshouse 298","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",21,{"blue":21,"lemon":19},6,"",[[17,"blue","column"],[16,"lemon","rainbow"]]],
      ["Counter Order",23,{"lemon":20,"mint":19},5,"",[]],
      ["Sugar Glass",30,{"blue":23,"violet":15},6,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f...f .......",[[24,"blue","rainbow"]]],
      ["Candy Assortment",28,{"lemon":19,"mint":14,"berry":16},5,"",[]],
      ["Iced Edges",33,{"orange":22},6,".f...f. f.....f .ff.ff. ....... .ff.fff f.....f .f...f.",[]],
      ["Mixed Trays",36,{"orange":13,"blue":14,"mint":13},6,"f...... ....... ...g... .fggg.. ...g... ....... f.....f",[[31,"orange","column"],[30,"blue","rainbow"]]],
      ["Frosted Path",18,{"violet":20},4,"....... .f...f. .ff.f.. ...f... ..f.f.. .f..... .......",[]],
      ["Closing Order",30,{"berry":25,"violet":19},5,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f..ff.",[[25,"berry","row"],[32,"violet","rainbow"]]]
    ]],
    ["Winter Ferry Court 299","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",27,{"mint":21},5,"....... ..fff.. .f...f. .f...f. .f...f. .fff... .......",[]],
      ["Candy Assortment",27,{"lemon":17,"orange":14,"mint":16},5,"",[]],
      ["Counter Order",20,{"violet":22,"lemon":17},5,"",[]],
      ["Iced Edges",35,{"violet":21},6,".f...f. ..f.f.. .f.f.f. ...ff.. .f.f.f. ..f.f.. .f...f.",[]],
      ["Special Delivery",24,{"berry":20,"blue":17},6,"",[[31,"berry","column"],[24,"blue","burst"]]],
      ["Sugar Glass",31,{"blue":22,"orange":16},6,"f....f. ....... ...g... ..ggg.. ...g... ....... f.....f",[[25,"blue","burst"],[24,"orange","burst"]]],
      ["Mixed Trays",36,{"lemon":16,"blue":12,"orange":13},6,"......f ....... ...g... ..ggg.. ...g... ....... ff....f",[[31,"lemon","burst"],[17,"blue","burst"]]],
      ["Closing Order",27,{"lemon":26,"orange":20},5,"....... ffffff. .g...g. .f.g.f. .g...g. .ffff.. .......",[[24,"lemon","burst"]]]
    ]],
    ["Zest Lantern Hall 300","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",24,{"mint":25,"orange":22},5,"",[]],
      ["Sugar Glass",50,{"blue":21,"berry":17},6,".f...f. .ff.f.. .f..ff. .gfgfg. .f...f. .ff.ff. .f...f.",[[27,"blue","row"],[15,"berry","column"]]],
      ["Special Delivery",30,{"lemon":20,"mint":21},6,"",[[24,"lemon","rainbow"]]],
      ["Frosted Path",22,{"violet":24},5,"....... ....... fffffff .f..... f.fffff ....... .......",[]],
      ["Mixed Trays",36,{"mint":16,"berry":15,"blue":14},6,"....f.. ..fgf.. .gf.fg. f..f..f .gf.gf. ..fgf.. ...f...",[[31,"mint","column"],[30,"berry","rainbow"]]],
      ["Iced Edges",48,{"mint":26},6,"f.....f .f...f. ..fff.. ....... ..f.f.. .....f. f.....f",[]],
      ["Candy Assortment",25,{"violet":14,"mint":16,"lemon":15},5,"",[]],
      ["Closing Order",27,{"violet":25,"lemon":18},5,"....... .f.fff. .g...g. ff.g.f. .g...g. .fffff. .......",[[16,"violet","column"],[32,"lemon","row"]]]
    ]],
    ["Amber Landing 301","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",19,{"berry":22,"mint":18},4,"",[]],
      ["Frosted Path",25,{"lemon":22},5,".f..... .f.f... ...f... ...f.f. ...f.f. .....f. ...f...",[]],
      ["Candy Assortment",29,{"lemon":15,"berry":16,"orange":12},5,"",[]],
      ["Sugar Glass",28,{"violet":19,"berry":18},5,"...ff.. .ffg.f. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[]],
      ["Special Delivery",30,{"violet":23,"blue":21},6,"",[[23,"violet","burst"],[25,"blue","burst"]]],
      ["Iced Edges",34,{"berry":25},5,"f....ff ....... ...f... ..fff.. ...f... ....... f.....f",[]],
      ["Mixed Trays",34,{"orange":18,"berry":14,"blue":11},6,"....... ...fgf. .....f. ..fgf.. .f.f... .fgf... .......",[[17,"orange","column"],[24,"berry","burst"]]],
      ["Closing Order",27,{"mint":24,"orange":18},5,"....... ..fgf.. .gf.fg. .f...f. .gf..g. ..fgf.. ..f....",[[31,"mint","column"],[32,"orange","rainbow"]]]
    ]],
    ["Apricot Promenade 302","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",27,{"berry":22,"lemon":17},6,"",[[23,"berry","burst"],[25,"lemon","burst"]]],
      ["Counter Order",22,{"mint":24,"berry":19},5,"",[]],
      ["Sugar Glass",26,{"violet":19,"orange":16},5,"....... fffgfff .f.f.f. ...g... .f.f.f. fffg.ff ......f",[[23,"violet","burst"],[25,"orange","burst"]]],
      ["Candy Assortment",27,{"mint":19,"lemon":16,"berry":13},6,"",[]],
      ["Iced Edges",33,{"orange":23},6,"f.....f .f...f. ..f.f.. ....... ..f.... .f...f. f.....f",[]],
      ["Mixed Trays",37,{"berry":18,"lemon":16,"violet":14},6,"f.....f f...... ...g... ..ggg.. ...g... ....... f......",[[24,"berry","burst"]]],
      ["Frosted Path",29,{"mint":22},5,"..f.f.. .ff.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Closing Order",34,{"violet":26,"orange":18},6,"....... ffffff. .g...g. .f.g... .g...g. .fffff. .......",[[24,"violet","rainbow"]]]
    ]],
    ["Berry Meadow 303","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",21,{"lemon":24},4,"....... ..fff.. .f...f. .f..... .f...f. ..fff.. .......",[]],
      ["Candy Assortment",29,{"lemon":18,"mint":13,"orange":14},5,"",[]],
      ["Counter Order",20,{"lemon":21,"berry":20},4,"",[]],
      ["Iced Edges",35,{"violet":24},6,"f.....f ....... ...f... ..f.f.. ...f... ......f f.....f",[]],
      ["Special Delivery",20,{"violet":20,"lemon":18},5,"",[[31,"violet","column"],[24,"lemon","burst"]]],
      ["Sugar Glass",24,{"violet":19,"mint":15},5,"....... ...f... f..ff.. fffgfff ..fff.. ...f... .......",[[23,"violet","burst"],[25,"mint","burst"]]],
      ["Mixed Trays",34,{"mint":18,"violet":15,"blue":14},6,"...f... ..g.g.. ..f.ff. fg.f.gf .fg.ff. ..f.g.. ...ff..",[[31,"mint","burst"],[24,"violet","burst"]]],
      ["Closing Order",27,{"lemon":26,"orange":20},5,"....... ...f... ..fff.. fffgff. ..fff.. ...f... .......",[[31,"lemon","row"],[24,"orange","column"]]]
    ]],
    ["Buttercup Promenade 304","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",25,{"berry":26,"lemon":19},5,"",[]],
      ["Sugar Glass",33,{"berry":23,"lemon":13},6,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. .f.f...",[]],
      ["Special Delivery",31,{"lemon":25,"violet":20},6,"",[[24,"lemon","rainbow"]]],
      ["Frosted Path",22,{"berry":23},5,"..fff.. ..f.f.. ....... ..fff.. ....f.. ..f.f.. ..fff..",[]],
      ["Mixed Trays",35,{"berry":15,"mint":16,"violet":13},6,"....... ...f... ..fff.. fffgfff ..f.f.. ...ff.. .......",[[17,"berry","burst"],[24,"mint","burst"]]],
      ["Iced Edges",25,{"berry":25},5,".f...f. f.....f fff.ff. ....... .ff.ff. f.....f .f...f.",[[31,"berry","row"],[24,"mint","column"]]],
      ["Candy Assortment",28,{"blue":15,"violet":13,"lemon":14},6,"",[]],
      ["Closing Order",30,{"berry":26,"mint":19},5,"...f... ...f... ..fff.. .ffgf.. ..fff.. ...ff.. ...f...",[[17,"berry","column"],[24,"mint","burst"]]]
    ]],
    ["Cane Meadow 305","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",23,{"violet":25,"lemon":18},6,"",[[25,"violet","row"],[32,"lemon","rainbow"]]],
      ["Iced Edges",33,{"blue":23},6,"....... fff.f.f .f...f. ..fff.. .f.f.f. f.f.f.f .......",[]],
      ["Candy Assortment",28,{"violet":15,"lemon":18,"mint":12},6,"",[]],
      ["Frosted Path",21,{"lemon":22},4,"....... .fff... ....... .f.fff. ....... .....ff .....f.",[]],
      ["Counter Order",26,{"berry":25,"violet":20},5,"",[]],
      ["Mixed Trays",31,{"mint":15,"lemon":14,"berry":14},5,"...f... .ff.fff f..g..f fg...gf f..g..f .ff.f.. ...f...",[[23,"mint","row"],[30,"lemon","rainbow"]]],
      ["Sugar Glass",31,{"violet":20,"blue":18},6,"...f... .ff.ff. f..g... fg...gf f..g..f .ff.ff. ...f...",[]],
      ["Closing Order",29,{"orange":25,"lemon":18},5,"..fff.. .f.g.f. .f...ff f.g.g.f .f..... .f.g.f. ..fff..",[[31,"orange","column"],[30,"lemon","rainbow"]]]
    ]],
    ["Cherry Landing 306","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",20,{"lemon":20,"berry":20},5,"",[[24,"lemon","rainbow"]]],
      ["Counter Order",25,{"lemon":22,"violet":21},5,"",[]],
      ["Sugar Glass",29,{"violet":21,"berry":14},5,"......f ..f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[]],
      ["Candy Assortment",31,{"violet":15,"orange":15,"berry":13},6,"",[]],
      ["Iced Edges",35,{"mint":26},6,"....... f.f.f.f ...f.f. ..fff.. .f.f.f. f.f.f.f .......",[]],
      ["Mixed Trays",35,{"orange":15,"lemon":16,"berry":14},5,".f...f. .ff.ff. .f.f.f. .gfgfg. .f...f. .ff.ff. .f.....",[[23,"orange","column"],[24,"lemon","row"]]],
      ["Frosted Path",18,{"mint":21},4,"....... ..fff.. .f...f. .....f. .f...f. ..fff.. .......",[]],
      ["Closing Order",30,{"mint":25,"berry":17},6,"....... .fgf... .f.f... ...gf.. ...f.f. ...fgf. .......",[[23,"mint","column"],[24,"berry","row"]]]
    ]],
    ["Cinnamon Meadow 307","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",18,{"mint":20},5,"...f... ..fff.. .f...f. .f...f. .f...f. ..ff... .......",[]],
      ["Candy Assortment",28,{"mint":14,"violet":13,"lemon":15},6,"",[]],
      ["Counter Order",27,{"lemon":25,"berry":18},5,"",[]],
      ["Iced Edges",42,{"violet":24},6,"f.....f .f...f. ..f.f.. ....... ..f.f.. .f...f. f....f.",[[16,"violet","column"],[32,"berry","row"]]],
      ["Special Delivery",25,{"orange":23,"berry":18},6,"",[[24,"orange","rainbow"]]],
      ["Sugar Glass",26,{"lemon":23,"mint":16},5,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..ff...",[[24,"lemon","rainbow"]]],
      ["Mixed Trays",52,{"mint":14,"berry":17,"lemon":14},6,".f...f. .f.fff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[24,"mint","burst"]]],
      ["Closing Order",33,{"violet":24,"blue":19},6,"....... ....gf. ...f.f. ..fgf.. .fff... .fgf... .......",[[25,"violet","column"],[24,"blue","row"]]]
    ]],
    ["Citrus Landing 308","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",18,{"mint":19,"violet":17},4,"",[]],
      ["Sugar Glass",37,{"mint":20,"orange":17},6,"....... ..fgf.. .gf.fg. .....f. .gf.fg. ..fgf.. .......",[[24,"mint","burst"]]],
      ["Special Delivery",31,{"violet":24,"mint":16},6,"",[[31,"violet","column"],[30,"mint","rainbow"]]],
      ["Frosted Path",17,{"berry":20},4,"....... ....... ff.f.ff f..f..f ff.f.ff ......f .......",[]],
      ["Mixed Trays",34,{"lemon":13,"orange":12,"mint":13},6,"...ff.. .f.g.f. .f...f. f.g.g.f ff...f. .f.g.f. ..fff..",[[16,"lemon","row"],[32,"orange","column"]]],
      ["Iced Edges",41,{"orange":25},6,"f.....f .f...f. ..f.f.. ....... ..f.f.. .f...ff f.....f",[]],
      ["Candy Assortment",27,{"violet":15,"mint":16,"orange":15},5,"",[]],
      ["Closing Order",47,{"orange":22,"mint":18},6,"...f... .ff..f. f..g..f fg...gf f..g..f fff.ff. ...f...",[[24,"orange","burst"]]]
    ]],
    ["Clover Promenade 309","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",23,{"lemon":20,"mint":17},6,"",[[17,"lemon","column"],[24,"mint","burst"]]],
      ["Iced Edges",28,{"mint":25},5,"..f.f.. ..f.f.. ..f.f.. ..f.... .ff.f.. ..f.f.. ..f.f..",[[25,"mint","burst"],[23,"violet","burst"]]],
      ["Candy Assortment",29,{"orange":15,"lemon":18,"mint":14},6,"",[]],
      ["Frosted Path",21,{"berry":20},4,"....... .f...f. ..f.... ...f... ..f.f.. .f...f. .f.....",[]],
      ["Counter Order",21,{"berry":21,"violet":18},5,"",[]],
      ["Mixed Trays",33,{"mint":16,"lemon":16,"orange":15},6,"...f... ...f... ..fff.. ..fgfff ..fff.. ...f... ...f...",[[25,"mint","column"],[24,"lemon","row"]]],
      ["Sugar Glass",30,{"lemon":21,"orange":18},6,"....... ..fgff. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[]],
      ["Closing Order",32,{"violet":27,"lemon":17},6,"...f... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. .......",[[24,"violet","rainbow"]]]
    ]],
    ["Cocoa Landing 310","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",22,{"violet":19,"orange":17},5,"",[]],
      ["Frosted Path",20,{"lemon":21},4,".....f. .f...f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Candy Assortment",29,{"blue":19,"violet":17,"orange":13},6,"",[]],
      ["Sugar Glass",28,{"lemon":22,"mint":16},5,"....... ..fgf.. .gf.fg. .f...f. .gfffg. ..fgf.. .......",[]],
      ["Special Delivery",21,{"berry":25,"orange":16},5,"",[[17,"berry","column"],[16,"orange","rainbow"]]],
      ["Iced Edges",28,{"berry":23},6,".f.f... .ff..f. f..f..f ff...ff f..f..f .ff.ff. ...f...",[[25,"berry","burst"],[23,"blue","burst"]]],
      ["Mixed Trays",32,{"lemon":17,"mint":15,"berry":11},5,"...f... ..g.g.. .ff.ff. fg.f.gf .ff.gf. ..g.f.. ...f...",[[24,"lemon","rainbow"]]],
      ["Closing Order",51,{"violet":24,"blue":18},6,"f.....f ....... ...g... ..gggf. ...g... ....... ......f",[[25,"violet","burst"],[24,"blue","burst"]]]
    ]],
    ["Cream Promenade 311","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",23,{"orange":21},5,"....... ..ffff. .f..... .f...f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",29,{"berry":16,"lemon":15,"violet":16},6,"",[]],
      ["Counter Order",24,{"lemon":23,"berry":20},5,"",[]],
      ["Iced Edges",36,{"orange":25},6,"....... ....... ff.f.ff f..f..f ff.f.ff f...... .......",[]],
      ["Special Delivery",22,{"lemon":25,"berry":20},5,"",[[23,"lemon","burst"],[25,"berry","burst"]]],
      ["Sugar Glass",43,{"mint":18,"violet":18},6,"f.....f ....... ...g... ..ggg.. ...g... ...f... f.....f",[]],
      ["Mixed Trays",35,{"violet":15,"orange":14,"mint":13},5,"....... ..gfg.. fff.ff. .g...g. .ff.ff. ..gfg.. .......",[[45,"violet","column"],[9,"orange","row"]]],
      ["Closing Order",46,{"berry":27,"violet":19},6,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[[24,"berry","burst"]]]
    ]],
    ["Fig Meadow 312","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",22,{"orange":25,"violet":19},5,"",[]],
      ["Sugar Glass",34,{"violet":23,"orange":18},6,"...f... ...f... ..fff.. .ffgff. ..fff.. ...f... ..ff...",[[24,"violet","burst"]]],
      ["Special Delivery",29,{"orange":24,"berry":17},6,"",[[32,"orange","row"],[16,"berry","column"]]],
      ["Frosted Path",19,{"mint":20},5,"....... ..fff.. .f...f. .f...f. .f..... ..fff.. .......",[]],
      ["Mixed Trays",35,{"orange":16,"mint":12,"blue":14},6,".f..... .fgf... .f.f... ..fgf.. ...f.f. ...fg.. .......",[[21,"orange","row"],[19,"mint","column"]]],
      ["Iced Edges",22,{"lemon":24},5,".f...f. f.f.f.f ..f.f.. ..f.... ..f.f.. f...f.f .f...f.",[[27,"lemon","row"],[15,"orange","column"]]],
      ["Candy Assortment",25,{"violet":16,"lemon":13,"berry":12},5,"",[]],
      ["Closing Order",29,{"orange":26,"blue":20},6,"....... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[25,"orange","row"],[24,"blue","burst"]]]
    ]],
    ["Ginger Promenade 313","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",27,{"blue":23,"orange":19},6,"",[[24,"blue","rainbow"]]],
      ["Iced Edges",30,{"orange":22},6,"f.....f .f...f. ..f.f.. ....... ..f.f.. .....f. f.....f",[]],
      ["Candy Assortment",27,{"orange":17,"violet":17,"berry":15},5,"",[]],
      ["Frosted Path",21,{"lemon":23},5,"....... .....ff ....... ff.fff. ....... ..ff... .......",[]],
      ["Counter Order",23,{"mint":20,"violet":21},5,"",[]],
      ["Mixed Trays",34,{"violet":16,"lemon":16,"orange":14},5,".f...f. .f..ff. .f...f. .gfgfg. .f...f. .ff.fff .f...f.",[[31,"violet","column"],[24,"lemon","burst"]]],
      ["Sugar Glass",28,{"blue":18,"mint":18},6,"....... ..g.g.. .ff.ff. fgff.gf .ff.gf. ..g.f.. ...f...",[[25,"blue","row"],[18,"mint","rainbow"]]],
      ["Closing Order",32,{"violet":23,"mint":18},6,"....... fffgfff .f.f.f. ...g... .f.f.f. fffgfff .......",[[30,"violet","column"],[18,"mint","row"]]]
    ]],
    ["Golden Meadow 314","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",20,{"berry":21,"mint":18},4,"",[]],
      ["Frosted Path",22,{"orange":24},5,"..fff.. ..f.f.. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Candy Assortment",27,{"orange":15,"violet":13,"berry":12},5,"",[]],
      ["Sugar Glass",40,{"violet":18,"berry":13},6,".....f. fffgfff ...f.f. ...g... .f.f.f. fffgfff .......",[]],
      ["Special Delivery",29,{"violet":24,"berry":16},6,"",[[25,"violet","burst"],[24,"berry","burst"]]],
      ["Iced Edges",43,{"blue":22},6,"....... ....... ff.f.ff f..f..f ff.f..f ....... .......",[]],
      ["Mixed Trays",31,{"berry":16,"orange":13,"lemon":12},5,"...f... ..g.g.. .ff.ff. fg.f.gf .fg.ff. ..f.g.. .......",[[24,"berry","burst"]]],
      ["Closing Order",35,{"mint":23,"blue":19},6,"...f... .ff.ff. f..g..f fg...gf f..gf.f .ff.ff. ...f...",[[3,"mint","column"],[39,"blue","row"]]]
    ]],
    ["Grape Landing 315","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",23,{"orange":21,"mint":19},6,"",[[17,"orange","column"],[24,"mint","burst"]]],
      ["Counter Order",23,{"orange":19,"berry":22},5,"",[]],
      ["Sugar Glass",40,{"berry":22,"violet":16},6,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.fff .f...f.",[]],
      ["Candy Assortment",28,{"lemon":15,"mint":14,"blue":11},6,"",[]],
      ["Iced Edges",22,{"berry":22},5,"f.....f .ff..f. ..f.f.. ....... ..f.f.. .f...f. f.....f",[]],
      ["Mixed Trays",50,{"blue":15,"lemon":17,"mint":15},6,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[24,"blue","rainbow"]]],
      ["Frosted Path",27,{"violet":21},5,"....... .f...f. ..f.ff. ...f... ....f.. .f...f. .......",[]],
      ["Closing Order",39,{"orange":26,"blue":17},6,"..f.... .fgfgf. .f...f. .f.g.f. .....f. .fgfgf. .......",[[16,"orange","row"],[32,"blue","column"]]]
    ]],
    ["Guava Meadow 316","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",27,{"violet":25,"orange":19},5,"",[]],
      ["Sugar Glass",25,{"lemon":19,"violet":13},5,"....... .fgfg.. .ff.ff. .g...g. .ff..f. ..gfg.. .......",[[31,"lemon","burst"],[24,"violet","burst"]]],
      ["Special Delivery",25,{"berry":20,"orange":21},6,"",[[25,"berry","burst"],[23,"orange","burst"]]],
      ["Frosted Path",19,{"violet":22},4,"....... ..f.f.. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Mixed Trays",32,{"lemon":16,"violet":13,"orange":13},5,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[[24,"lemon","burst"]]],
      ["Iced Edges",23,{"lemon":26},5,"f.....f .f...f. ..f.... ....... ..f.f.. .ff..f. f.....f",[]],
      ["Candy Assortment",29,{"orange":17,"violet":13,"lemon":12},6,"",[]],
      ["Closing Order",38,{"berry":26,"violet":20},5,"...f... ..g.g.. .ff.f.. fg.f.gf .ff.gf. ..g.f.. ...f...",[[24,"berry","burst"]]]
    ]],
    ["Honey Landing 317","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",23,{"mint":23,"berry":16},6,"",[[31,"mint","column"],[30,"berry","rainbow"]]],
      ["Iced Edges",49,{"lemon":23},6,".f...f. ..f.f.. ff.f.f. ..fff.. .f.f... ..f.f.. .f...f.",[]],
      ["Candy Assortment",31,{"orange":19,"mint":18,"berry":16},6,"",[]],
      ["Frosted Path",19,{"lemon":19},4,"....... ..fff.. .....f. .f...f. .f...f. ..fff.. ..f....",[]],
      ["Counter Order",20,{"mint":21,"violet":17},4,"",[]],
      ["Mixed Trays",34,{"lemon":16,"orange":15,"violet":13},6,"....... ..fgf.. .gf.fg. .ff..f. .gf.fg. ..fgf.. .......",[[31,"lemon","column"],[24,"orange","burst"]]],
      ["Sugar Glass",26,{"berry":20,"orange":16},6,"....... fffgfff .f...f. ...g... .f.f.f. fffgfff ......f",[[17,"berry","burst"],[24,"orange","burst"]]],
      ["Closing Order",27,{"violet":27,"orange":22},5,"....... ...f... ..fff.. fffgfff ..fff.. ...f... .......",[[23,"violet","burst"],[25,"orange","burst"]]]
    ]],
    ["Juniper Promenade 318","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",16,{"berry":22,"mint":19},4,"",[]],
      ["Frosted Path",17,{"mint":23},4,"..fff.. ....f.. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Candy Assortment",30,{"mint":17,"violet":15,"orange":13},6,"",[]],
      ["Sugar Glass",30,{"orange":18,"lemon":13},6,"....... ...f... .ffff.. fffgfff ..fff.. ...f... .......",[[31,"orange","burst"],[24,"lemon","burst"]]],
      ["Special Delivery",23,{"mint":24,"lemon":18},6,"",[[25,"mint","row"],[18,"lemon","rainbow"]]],
      ["Iced Edges",38,{"violet":26},6,"..fff.. .f.fff. .f...f. f.f.f.f .f...f. .f.f.f. ..fff..",[]],
      ["Mixed Trays",33,{"orange":17,"mint":12,"berry":13},6,"...ff.. .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[23,"orange","row"],[30,"mint","rainbow"]]],
      ["Closing Order",29,{"lemon":24,"violet":21},5,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfgf. .......",[[24,"lemon","burst"]]]
    ]],
    ["Lavender Landing 319","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",21,{"orange":21,"lemon":20},5,"",[[27,"orange","row"],[15,"lemon","column"]]],
      ["Counter Order",22,{"mint":22,"berry":20},5,"",[]],
      ["Sugar Glass",39,{"lemon":23,"orange":15},6,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[]],
      ["Candy Assortment",30,{"lemon":15,"mint":13,"orange":16},6,"",[]],
      ["Iced Edges",22,{"orange":21},5,".f...f. f.....f .ff.ff. ....f.. .ff.ff. f.....f .f.....",[]],
      ["Mixed Trays",47,{"violet":18,"berry":12,"mint":12},5,"....... f...f.f .g.f.g. ..fgf.. .g.f.g. f.f.fff .......",[[24,"violet","burst"]]],
      ["Frosted Path",19,{"mint":19},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .....f.",[]],
      ["Closing Order",33,{"lemon":26,"orange":17},6,"....... ..gfg.. .ff.ff. .g...g. ..f.ff. ..gfg.. .......",[[23,"lemon","row"],[24,"orange","burst"]]]
    ]],
    ["Lemon Promenade 320","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",23,{"berry":24},5,"..fff.. ..f.f.. ....... ...ff.. ..f.... ..f.f.. ..fff..",[]],
      ["Candy Assortment",28,{"blue":16,"lemon":18,"berry":16},6,"",[]],
      ["Counter Order",26,{"lemon":23,"berry":22},5,"",[]],
      ["Iced Edges",25,{"mint":24},5,"f.....f .f...f. ..f.f.. ....... ..f.f.. .ff..f. f.....f",[]],
      ["Special Delivery",21,{"mint":25,"berry":16},5,"",[[30,"mint","row"],[18,"berry","column"]]],
      ["Sugar Glass",46,{"lemon":21,"orange":17},6,"....... .fffff. .g...g. ff.g.f. .g...g. .ffff.. .......",[]],
      ["Mixed Trays",34,{"orange":13,"violet":16,"lemon":11},5,"....... .fgfgf. .f..... .f.g.f. .f...f. .fgfgf. .......",[[24,"orange","burst"]]],
      ["Closing Order",28,{"berry":27,"orange":20},5,"......f ....... ...g... ..ggg.. ...g... ......f f.....f",[[25,"berry","burst"],[24,"orange","burst"]]]
    ]],
    ["Lilac Meadow 321","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",24,{"berry":23,"blue":17},6,"",[[24,"berry","rainbow"]]],
      ["Iced Edges",21,{"violet":21},5,".f...f. f.....f .ff.ff. ....... ..f.ff. f.....f .f...f.",[[23,"violet","burst"],[25,"orange","burst"]]],
      ["Candy Assortment",25,{"berry":18,"lemon":17,"violet":12},5,"",[]],
      ["Frosted Path",20,{"orange":19},5,"....... ..ff... .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Counter Order",22,{"lemon":23,"violet":21},5,"",[]],
      ["Mixed Trays",35,{"blue":18,"violet":13,"berry":14},6,".....f. ff.gfff .f.f.f. ...g... .f.f.f. fffgfff .......",[[17,"blue","burst"],[24,"violet","burst"]]],
      ["Sugar Glass",31,{"orange":21,"blue":18},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. ..f..f.",[]],
      ["Closing Order",29,{"lemon":23,"berry":17},6,"....... ...fgf. ...f.f. ...gf.. .f.f... .fgf... .......",[[23,"lemon","column"],[24,"berry","row"]]]
    ]],
    ["Lime Promenade 322","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",17,{"berry":21,"mint":17},4,"",[]],
      ["Frosted Path",20,{"berry":22},5,"....... .....ff ....... ff.fff. ...f... .ff.... .......",[]],
      ["Candy Assortment",28,{"orange":14,"lemon":14,"berry":12},6,"",[]],
      ["Sugar Glass",48,{"violet":18,"mint":13},6,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.ff..f .......",[[24,"violet","burst"]]],
      ["Special Delivery",20,{"lemon":22,"violet":16},5,"",[[23,"lemon","row"],[16,"violet","rainbow"]]],
      ["Iced Edges",32,{"mint":26},6,"...f... .ff.ff. f.ff..f ff...ff ...f..f .ff.ff. ...f...",[]],
      ["Mixed Trays",34,{"mint":17,"lemon":12,"violet":15},6,"....... ....ff. ...f.g. .ffgff. .g.f... .ff.... .......",[[25,"mint","row"],[32,"lemon","rainbow"]]],
      ["Closing Order",47,{"violet":25,"blue":22},6,"....... ..fgf.. .gf.fg. f..f..f .fgffg. ..fgf.. ...f...",[[24,"violet","burst"]]]
    ]],
    ["Maple Meadow 323","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",19,{"violet":21,"lemon":17},5,"",[[45,"violet","column"],[9,"lemon","row"]]],
      ["Counter Order",23,{"orange":25,"mint":17},5,"",[]],
      ["Sugar Glass",27,{"lemon":18,"berry":17},5,"...f... .ffgf.. .g..fg. f..f..f .fg.fg. ..fgf.. ...f...",[]],
      ["Candy Assortment",31,{"violet":14,"berry":15,"blue":14},6,"",[]],
      ["Iced Edges",26,{"berry":25},6,"....... ....... ff...ff f.ff..f ff.f.ff ....... .......",[[25,"berry","row"],[24,"lemon","burst"]]],
      ["Mixed Trays",34,{"violet":18,"mint":14,"berry":13},5,"f...... ....... ...g... ..ggg.. ...g... ....... f.....f",[[45,"violet","column"],[9,"mint","row"]]],
      ["Frosted Path",22,{"lemon":21},5,"....... ...fff. ....... .ff..ff ....... fff.... .......",[]],
      ["Closing Order",31,{"mint":23,"lemon":19},6,"....... f.f.f.f .g.f.g. ...gf.. .gff.g. f.f.f.f .......",[[27,"mint","row"],[15,"lemon","column"]]]
    ]],
    ["Melon Landing 324","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",21,{"lemon":19},4,"..f.... ..f.f.. ..fff.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",27,{"violet":19,"lemon":17,"orange":14},5,"",[]],
      ["Counter Order",24,{"lemon":22,"violet":18},5,"",[]],
      ["Iced Edges",31,{"orange":22},6,"f.....f ....... ...f... ..fff.. ...f... ....... f......",[[24,"orange","burst"]]],
      ["Special Delivery",26,{"orange":21,"blue":19},6,"",[[25,"orange","row"],[24,"blue","burst"]]],
      ["Sugar Glass",45,{"orange":20,"berry":14},6,"..f.... ..fgf.. .gf.fg. .f..... .gf.fg. ..fgf.. .......",[]],
      ["Mixed Trays",36,{"mint":14,"lemon":13,"violet":11},6,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. .......",[[24,"mint","burst"]]],
      ["Closing Order",28,{"lemon":22,"mint":17},5,"....... ffgf... .f.f... ..fgf.. .....f. ...fgf. .......",[[32,"lemon","row"],[16,"mint","column"]]]
    ]],
    ["Mint Meadow 325","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",24,{"violet":22,"berry":19},5,"",[]],
      ["Sugar Glass",45,{"lemon":18,"berry":17},6,"...f... ..fgf.. .gf.fg. f..f..f .gf.gff ...gf.. ...f...",[]],
      ["Special Delivery",18,{"orange":20,"violet":17},5,"",[[17,"orange","burst"],[24,"violet","burst"]]],
      ["Frosted Path",30,{"lemon":22},5,".f.ff.. ..f.f.. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Mixed Trays",35,{"mint":13,"orange":12,"violet":15},6,"....... ..gfg.. .f..ff. .g...g. .ff.ff. ..gfg.. .......",[[17,"mint","row"],[24,"orange","column"]]],
      ["Iced Edges",24,{"violet":23},5,"..fff.. .f.f... .f..ff. f.f.f.f .f...f. .f.f.f. ..fff..",[]],
      ["Candy Assortment",30,{"blue":16,"violet":14,"orange":15},6,"",[]],
      ["Closing Order",37,{"blue":24,"lemon":20},6,"......f ....... ...g... ..ggg.. ...g... ...f... f.....f",[[17,"blue","row"],[24,"lemon","column"]]]
    ]],
    ["Mulberry Landing 326","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",22,{"mint":25,"berry":21},5,"",[]],
      ["Frosted Path",20,{"lemon":24},4,"....... ..fff.. .f..... .ff..f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",27,{"lemon":17,"orange":16,"mint":15},6,"",[]],
      ["Sugar Glass",24,{"lemon":21,"orange":16},5,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ..ff...",[]],
      ["Special Delivery",26,{"mint":24,"lemon":19},6,"",[[25,"mint","row"],[32,"lemon","rainbow"]]],
      ["Iced Edges",25,{"orange":26},5,"..fff.. ..fff.. ....... ..fff.. ....... ..f.f.. ...ff..",[[16,"orange","row"],[32,"mint","column"]]],
      ["Mixed Trays",35,{"orange":14,"berry":16,"violet":15},5,"....... .ff.... .g.f... fffgff. ...f.g. ....ff. .......",[[25,"orange","row"],[24,"berry","burst"]]],
      ["Closing Order",28,{"lemon":24,"berry":22},5,"....... ...gf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[[31,"lemon","column"],[30,"berry","rainbow"]]]
    ]],
    ["Nectar Promenade 327","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",19,{"violet":20,"lemon":20},5,"",[[24,"violet","rainbow"]]],
      ["Counter Order",20,{"mint":20,"berry":20},4,"",[]],
      ["Sugar Glass",38,{"blue":20,"lemon":14},6,"....... ..gfg.. fff..f. .g...g. .ff.ff. ..gfg.. .......",[]],
      ["Candy Assortment",27,{"berry":15,"violet":16,"mint":16},6,"",[]],
      ["Iced Edges",25,{"berry":24},5,"...f... .ff.ff. f..f..f ff...ff f..ff.f .ff.ff. .......",[]],
      ["Mixed Trays",31,{"orange":17,"berry":15,"lemon":15},5,"..ffff. .f.g.f. .f...f. ..g.g.f .f...f. .f.g.f. ..fff..",[[24,"orange","rainbow"]]],
      ["Frosted Path",19,{"berry":24},4,"..f.f.. ..f.ff. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ....f..",[]],
      ["Closing Order",27,{"mint":27,"orange":19},5,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.. .......",[[23,"mint","burst"],[24,"orange","burst"]]]
    ]],
    ["Orange Landing 328","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",31,{"mint":20},5,"..fff.. ..f.f.. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Candy Assortment",29,{"violet":15,"berry":14,"mint":12},6,"",[]],
      ["Counter Order",23,{"lemon":23,"orange":21},5,"",[]],
      ["Iced Edges",32,{"blue":25},6,"....... ..f.... fffffff ....... ff.ffff ....... .......",[[24,"blue","burst"]]],
      ["Special Delivery",33,{"berry":25,"mint":17},6,"",[[25,"berry","burst"],[24,"mint","burst"]]],
      ["Sugar Glass",50,{"berry":20,"mint":14},6,"....... fffgff. .f.f.f. ...g... .f.f.f. fffgfff ......f",[]],
      ["Mixed Trays",33,{"mint":16,"orange":17,"lemon":12},5,"f...... ....... ...g... ..ggg.. ...g... ....... f.....f",[[31,"mint","burst"],[17,"orange","burst"]]],
      ["Closing Order",32,{"orange":24,"berry":20},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[[23,"orange","column"],[24,"berry","row"]]]
    ]],
    ["Orchid Promenade 329","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",23,{"orange":24,"lemon":21},5,"",[]],
      ["Sugar Glass",30,{"orange":18,"mint":18},6,"....... ..gfgf. .f...ff .f.g.f. .f...f. .fgfgf. .......",[]],
      ["Special Delivery",21,{"mint":23,"violet":17},5,"",[[31,"mint","column"],[32,"violet","rainbow"]]],
      ["Frosted Path",21,{"orange":19},5,"....... .f...f. ..f.ff. ...f... ..f.f.. .f..... .......",[]],
      ["Mixed Trays",37,{"lemon":15,"violet":13,"orange":13},6,"...f... .ff.ff. f..g..f fg...gf f..g..f .fffff. ...f...",[[17,"lemon","burst"],[24,"violet","burst"]]],
      ["Iced Edges",30,{"orange":23},6,".f...f. f.f.f.f .ff.f.. ....... ..f.f.. f.f.f.f .....f.",[]],
      ["Candy Assortment",25,{"berry":15,"mint":16,"violet":12},5,"",[]],
      ["Closing Order",27,{"berry":27,"orange":18},5,"....... .fgf... .f.f... ..fgf.. .....f. ...fgf. ....f..",[[16,"berry","row"],[32,"orange","column"]]]
    ]],
    ["Peach Meadow 330","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",32,{"lemon":23,"violet":19},6,"",[[24,"lemon","rainbow"]]],
      ["Iced Edges",41,{"berry":25},6,"...f... .ff.ff. f..f..f ff...ff f..f... .fffff. ...f...",[]],
      ["Candy Assortment",30,{"lemon":14,"berry":18,"violet":14},6,"",[]],
      ["Frosted Path",19,{"berry":20},5,"....... .f...f. ....f.. ...f... ..f.f.. .f...ff .......",[]],
      ["Counter Order",18,{"lemon":19,"berry":18},5,"",[]],
      ["Mixed Trays",35,{"violet":16,"mint":12,"lemon":14},5,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. ..f....",[[17,"violet","row"],[24,"mint","column"]]],
      ["Sugar Glass",26,{"berry":18,"orange":14},6,"...f... ..fgf.. .g..fg. f..f..f .fgffg. ..fgf.. ...f...",[[30,"berry","row"],[18,"orange","column"]]],
      ["Closing Order",30,{"berry":22,"mint":18},5,"...f... .f..fff f..g..f fg...gf f..g..f .ff.ff. ...f...",[[31,"berry","burst"],[24,"mint","burst"]]]
    ]],
    ["Pear Promenade 331","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",29,{"berry":24,"violet":20},6,"",[[31,"berry","burst"],[17,"violet","burst"]]],
      ["Counter Order",18,{"berry":21,"lemon":19},4,"",[]],
      ["Sugar Glass",41,{"violet":18,"blue":16},6,"f...... ....... ...g... ..ggg.. ...gf.. ....... f.....f",[[31,"violet","column"],[24,"blue","burst"]]],
      ["Candy Assortment",29,{"berry":14,"blue":14,"mint":13},6,"",[]],
      ["Iced Edges",29,{"violet":23},6,"f.....f ....... ..ff... ..fff.. ....... ....... f.....f",[[17,"violet","burst"],[24,"berry","burst"]]],
      ["Mixed Trays",35,{"mint":17,"blue":16,"berry":11},6,"...f... ..fgf.. .fgffg. f..f..f .gf.fg. ..fgf.. ...f...",[[17,"mint","column"],[24,"blue","burst"]]],
      ["Frosted Path",22,{"lemon":20},5,"...f... ff.f... .f..... .f.f... ...f... ...f.f. .....f.",[]],
      ["Closing Order",31,{"lemon":25,"berry":20},5,"....... .fffff. .g...g. .f.g.f. .g...g. .f.fff. .......",[[23,"lemon","row"],[30,"berry","rainbow"]]]
    ]],
    ["Plum Meadow 332","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",22,{"lemon":22},5,"....... .fff... ...f... ff.fff. ....... .....ff .......",[]],
      ["Candy Assortment",29,{"violet":14,"orange":13,"mint":15},6,"",[]],
      ["Counter Order",20,{"mint":22,"orange":17},5,"",[]],
      ["Iced Edges",53,{"orange":25},6,".f...f. f.f.f.f ..f.f.. ....... ..f.f.. f.f.f.f .f...f.",[]],
      ["Special Delivery",21,{"berry":23,"lemon":16},5,"",[[23,"berry","burst"],[24,"lemon","burst"]]],
      ["Sugar Glass",34,{"orange":22,"blue":17},6,"..f.... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[17,"orange","burst"],[31,"blue","burst"]]],
      ["Mixed Trays",31,{"mint":15,"violet":16,"orange":12},5,"...f... .ff.ff. f..g..f .g...gf f.fg..f .ff.ff. ...f...",[[23,"mint","row"],[24,"violet","burst"]]],
      ["Closing Order",36,{"lemon":25,"berry":21},6,"...f... ..g.g.. ..ffff. fg.f.gf .fg.ff. ..f.g.. ...f...",[[24,"lemon","burst"]]]
    ]],
    ["Poppy Landing 333","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",21,{"orange":22,"berry":19},5,"",[]],
      ["Sugar Glass",26,{"violet":18,"berry":13},5,"f.....f ......f ...g... ..ggg.. ...g... ....... f.....f",[]],
      ["Special Delivery",21,{"lemon":24,"mint":18},5,"",[[23,"lemon","column"],[24,"mint","row"]]],
      ["Frosted Path",21,{"berry":23},5,"....... ....... fffff.f ..f.... fffffff ....... .......",[]],
      ["Mixed Trays",36,{"orange":14,"violet":17,"mint":13},6,"....... .ffgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[[23,"orange","column"],[24,"violet","row"]]],
      ["Iced Edges",25,{"lemon":22},5,"f.....f ....... ...f... ..fff.. ...f... ....... ......f",[]],
      ["Candy Assortment",29,{"violet":16,"mint":16,"lemon":11},5,"",[]],
      ["Closing Order",32,{"lemon":24,"mint":21},6,"....... ...f... ..fff.. fffgfff ..ffff. ...f... .......",[[3,"lemon","column"],[37,"mint","row"]]]
    ]],
    ["Quince Meadow 334","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",29,{"orange":22,"blue":16},6,"",[[23,"orange","burst"],[25,"blue","burst"]]],
      ["Iced Edges",46,{"berry":26},6,".f...f. ..f.f.. .f.f... ..fff.. .f.f.f. ..f.f.. .f...f.",[]],
      ["Candy Assortment",28,{"berry":16,"lemon":14,"violet":16},6,"",[]],
      ["Frosted Path",21,{"lemon":20},5,"..f.f.. ..f.f.. ....f.. ..f.f.. ..f.f.. .ff.f.. ..f.f..",[]],
      ["Counter Order",21,{"violet":24,"mint":21},5,"",[]],
      ["Mixed Trays",34,{"berry":15,"lemon":17,"orange":15},5,"....... .fgf... .f.f... ...gf.. ...f.f. ...fgf. .......",[[31,"berry","column"],[30,"lemon","rainbow"]]],
      ["Sugar Glass",34,{"lemon":20,"blue":18},6,"f...... ....... ...g... ..ggg.. ...g... ....... f.....f",[]],
      ["Closing Order",31,{"orange":27,"berry":21},6,"....... .ff.... .g.f... .ffgff. ...f.g. .....f. .......",[[23,"orange","row"],[30,"berry","rainbow"]]]
    ]],
    ["Raspberry Landing 335","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",20,{"mint":20,"violet":17},5,"",[]],
      ["Frosted Path",18,{"mint":21},4,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..fff.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",29,{"mint":16,"berry":14,"orange":15},5,"",[]],
      ["Sugar Glass",31,{"mint":21,"orange":13},6,"...f... ...ff.. ..fff.. .ffgff. ..f.f.. ...f... ...f...",[]],
      ["Special Delivery",32,{"violet":25,"mint":18},6,"",[[24,"violet","rainbow"]]],
      ["Iced Edges",24,{"mint":22},5,".f...f. f.f.f.f ..f.f.. ....... ..f.f.. f.fff.f .f...f.",[[17,"mint","column"],[16,"lemon","rainbow"]]],
      ["Mixed Trays",33,{"lemon":17,"berry":17,"orange":13},5,"....... ...fgf. .....f. ..fgf.. ff.f... .fgf... .......",[[24,"lemon","burst"]]],
      ["Closing Order",29,{"berry":24,"mint":19},5,"f.....f ....... ...g... ..ggg.. ...g... ....... f....ff",[[23,"berry","row"],[16,"mint","rainbow"]]]
    ]],
    ["Rose Promenade 336","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",20,{"lemon":24},4,"....... ....... ff.f.ff ff.f..f ff.f.ff ....... .......",[]],
      ["Candy Assortment",29,{"berry":17,"orange":17,"violet":11},5,"",[]],
      ["Counter Order",22,{"orange":22,"berry":21},5,"",[]],
      ["Iced Edges",46,{"mint":26},6,"f.....f ....... ...f... ..fff.. ..f.... ....... f.....f",[[23,"mint","burst"],[24,"orange","burst"]]],
      ["Special Delivery",20,{"lemon":24,"orange":17},5,"",[[23,"lemon","column"],[24,"orange","row"]]],
      ["Sugar Glass",28,{"lemon":23,"berry":18},6,"....... ...f... ..f.f.. fffgfff ..fff.. ...f... .......",[]],
      ["Mixed Trays",32,{"berry":17,"violet":14,"orange":13},5,"....... f.f.f.f .g.f.g. ..fg... .g.f.g. f.f.f.f ......f",[[25,"berry","burst"],[24,"violet","burst"]]],
      ["Closing Order",28,{"mint":24,"berry":18},5,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f.f.",[[23,"mint","burst"],[25,"berry","burst"]]]
    ]],
    ["Saffron Landing 337","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",23,{"orange":23,"berry":19},5,"",[]],
      ["Sugar Glass",29,{"violet":22,"orange":17},6,"....... ..ff... ..fff.. fffgfff ..fff.. ...f... .......",[]],
      ["Special Delivery",26,{"orange":25,"lemon":18},6,"",[[27,"orange","row"],[29,"lemon","column"]]],
      ["Frosted Path",18,{"orange":23},5,".ff.... .f.f... ...f... ...f.f. .....f. ...f.f. ...f...",[]],
      ["Mixed Trays",31,{"berry":13,"mint":12,"lemon":13},5,"f...... ....... ...g... ..ggg.. ...g... ......f f.....f",[[17,"berry","column"],[24,"mint","burst"]]],
      ["Iced Edges",27,{"berry":22},6,"..fff.. .f.f.f. .f...f. f.f.f.. .f...f. .f.f.f. ..fff..",[[23,"berry","burst"],[24,"orange","burst"]]],
      ["Candy Assortment",29,{"orange":14,"berry":18,"mint":13},5,"",[]],
      ["Closing Order",27,{"lemon":26,"orange":19},5,"...f... ..g.g.. .ff..f. fg.f.gf .fg.ff. ..f.gf. ...f...",[[31,"lemon","burst"],[24,"orange","burst"]]]
    ]],
    ["Sherbet Promenade 338","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",36,{"violet":21,"blue":18},6,"",[[31,"violet","column"],[24,"blue","burst"]]],
      ["Iced Edges",25,{"lemon":21},6,".f..... ..f.f.. .f.f.f. ..fff.. .f.f.f. ..fff.. .f...f.",[]],
      ["Candy Assortment",30,{"lemon":18,"mint":18,"orange":15},6,"",[]],
      ["Frosted Path",23,{"lemon":24},5,"..fff.. ..fff.. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Counter Order",17,{"berry":20,"violet":22},4,"",[]],
      ["Mixed Trays",37,{"lemon":15,"mint":16,"blue":14},6,"f...... ....... ...g... ..ggg.. ...g... ....... f.....f",[[21,"lemon","row"],[19,"mint","column"]]],
      ["Sugar Glass",28,{"violet":18,"berry":13},5,"...f... fff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[]],
      ["Closing Order",36,{"lemon":25,"berry":22},6,"....... .fgfgf. .f...f. .f.g.f. .f...f. ..gfgf. .......",[[32,"lemon","row"],[16,"berry","column"]]]
    ]],
    ["Sparkling Meadow 339","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",18,{"mint":22,"berry":17},4,"",[]],
      ["Frosted Path",17,{"mint":19},5,".f..... ff.f... ...f... ...f.f. .....f. ...f.f. .......",[]],
      ["Candy Assortment",25,{"lemon":17,"berry":15,"orange":12},5,"",[]],
      ["Sugar Glass",24,{"lemon":20,"mint":18},5,"....... .ff.... .g.f... ..fgff. .f.f.g. ....ff. .......",[[23,"lemon","burst"],[25,"mint","burst"]]],
      ["Special Delivery",29,{"orange":25,"blue":20},6,"",[[17,"orange","column"],[24,"blue","burst"]]],
      ["Iced Edges",41,{"lemon":21},6,"....... f.f.f.f ...f.f. ..fff.. .f.f.f. f.f.f.f f......",[]],
      ["Mixed Trays",36,{"mint":16,"orange":12,"violet":15},6,"....... .fffff. fg...g. .f.g.f. .g...g. .f.fff. .......",[[24,"mint","burst"]]],
      ["Closing Order",40,{"violet":23,"orange":18},6,"...f... ..fgf.. .fg.fg. ...f..f .gfffg. ..fgf.. ...f...",[[24,"violet","burst"]]]
    ]],
    ["Strawberry Promenade 340","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",19,{"orange":23,"mint":20},5,"",[[23,"orange","row"],[30,"mint","rainbow"]]],
      ["Counter Order",23,{"mint":25,"violet":19},5,"",[]],
      ["Sugar Glass",30,{"violet":18,"orange":17},6,"......f ....... ...g... .fggg.. ...g... ....... f.....f",[[23,"violet","column"],[24,"orange","row"]]],
      ["Candy Assortment",30,{"blue":19,"orange":18,"lemon":14},6,"",[]],
      ["Iced Edges",29,{"blue":21},6,".f...f. f.....f .ff.ff. ....... .ff.ff. ff....f .f...f.",[]],
      ["Mixed Trays",34,{"orange":14,"berry":12,"lemon":10},5,"....... ....ff. ...f.g. .ffgff. .g.f... .f..... ..f....",[[23,"orange","row"],[16,"berry","rainbow"]]],
      ["Frosted Path",23,{"lemon":22},5,"....... .fff... ...f... ff..ff. ....... .....ff .......",[]],
      ["Closing Order",47,{"blue":24,"violet":17},6,"....... f.fff.f .g...g. ..fgf.. .g.f.g. f.f.f.f .......",[[18,"blue","row"],[30,"violet","column"]]]
    ]],
    ["Sugar Meadow 341","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",21,{"mint":23,"violet":21},5,"",[]],
      ["Sugar Glass",35,{"lemon":23,"mint":18},5,"....... fffgfff .f.f.f. ...g... .f...f. fffgfff .......",[]],
      ["Special Delivery",23,{"violet":21,"blue":17},6,"",[[17,"violet","row"],[24,"blue","column"]]],
      ["Frosted Path",25,{"orange":24},5,"....... ....... fffff.f ....... fffffff ....... .......",[]],
      ["Mixed Trays",34,{"orange":13,"berry":12,"violet":14},6,"....... f.fff.f .g.f.g. ...gf.. .g.f.g. f.f.f.f .......",[[24,"orange","burst"]]],
      ["Iced Edges",27,{"mint":22},5,"f.....f ....ff. ..f.f.. ....... ..f.f.. .f...f. f.....f",[]],
      ["Candy Assortment",30,{"berry":18,"lemon":16,"blue":15},6,"",[]],
      ["Closing Order",43,{"lemon":25,"berry":21},6,"f...... ...f... ...g... ..ggg.. ...g... ....... f.....f",[[25,"lemon","burst"],[24,"berry","burst"]]]
    ]],
    ["Tangerine Landing 342","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",28,{"orange":23,"berry":18},6,"",[[25,"orange","column"],[24,"berry","row"]]],
      ["Iced Edges",32,{"blue":25},6,"...f... .ff.ff. f..f..f .f...ff f..f..f .ff.ff. ...f...",[]],
      ["Candy Assortment",30,{"orange":16,"berry":17,"mint":11},6,"",[]],
      ["Frosted Path",22,{"orange":21},5,".....f. .f...f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Counter Order",19,{"lemon":24,"mint":20},4,"",[]],
      ["Mixed Trays",33,{"violet":14,"berry":15,"blue":13},6,".....f. ...fgf. ...f.f. ..fgf.. .f.f... .fgf... .......",[[17,"violet","column"],[24,"berry","burst"]]],
      ["Sugar Glass",40,{"lemon":22,"berry":16},6,"...f... ..fgf.. .g..fg. f..f..f .gf.gf. ..fgf.. ...f...",[]],
      ["Closing Order",34,{"mint":25,"lemon":17},6,"...f... .fg.f.. .ff.gf. fg.f.g. .ff.ff. ..g.g.. ...f...",[[24,"mint","rainbow"]]]
    ]],
    ["Toffee Meadow 343","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",23,{"mint":26,"berry":21},5,"",[]],
      ["Frosted Path",24,{"mint":23},5,"....... ..fff.. .ff..f. .f...f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",26,{"lemon":14,"orange":14,"mint":15},5,"",[]],
      ["Sugar Glass",28,{"blue":19,"berry":15},6,"....... ...ff.. ..fff.. fffgfff ..fff.. ...f... .......",[]],
      ["Special Delivery",23,{"lemon":23,"orange":18},6,"",[[25,"lemon","row"],[18,"orange","rainbow"]]],
      ["Iced Edges",26,{"mint":24},5,"..fff.. ..f.ff. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Mixed Trays",37,{"orange":13,"berry":16,"blue":13},6,"f.....f f...... ...g... ..ggg.. ...g... ....... ......f",[[24,"orange","rainbow"]]],
      ["Closing Order",29,{"orange":25,"violet":21},5,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfgf. .......",[[32,"orange","column"],[16,"violet","row"]]]
    ]],
    ["Vanilla Landing 344","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",26,{"blue":21,"mint":17},6,"",[[32,"blue","row"],[16,"mint","column"]]],
      ["Counter Order",23,{"berry":22,"violet":18},5,"",[]],
      ["Sugar Glass",32,{"violet":19,"blue":18},6,"....... fffgfff .f.f.f. ...g... .f.f.f. fffgfff .......",[]],
      ["Candy Assortment",25,{"mint":18,"violet":14,"berry":11},5,"",[]],
      ["Iced Edges",45,{"orange":23},6,".f...ff f.....f .ff.ff. ....... .ff.ff. f.....f .f...f.",[]],
      ["Mixed Trays",36,{"berry":14,"blue":12,"violet":13},6,"....... .ff.... .g.f... .ffgff. ...ffg. ....ff. .......",[[17,"berry","burst"],[24,"blue","burst"]]],
      ["Frosted Path",21,{"lemon":23},5,"....... ....... ff.f.ff f..f..f .f.f.ff ....... .......",[]],
      ["Closing Order",32,{"berry":24,"blue":19},6,"..fff.. ...g.f. .f...f. f.gfg.f .f...f. .f.g.f. ..fff..",[[24,"berry","rainbow"]]]
    ]],
    ["Violet Promenade 345","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",21,{"violet":20},5,"....... ..fff.. .ff..f. .f...f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",29,{"violet":17,"berry":14,"blue":16},6,"",[]],
      ["Counter Order",27,{"orange":24,"mint":21},5,"",[]],
      ["Iced Edges",28,{"violet":23},6,"....f.. .ff.ff. f..f..f ff...ff f..f..f .ff.ff. ...f...",[[3,"violet","column"],[37,"lemon","row"]]],
      ["Special Delivery",27,{"mint":21,"berry":18},6,"",[[17,"mint","row"],[24,"berry","column"]]],
      ["Sugar Glass",39,{"lemon":22,"berry":13},6,"....... .fff.f. .g...g. .f.g.f. .g...g. .fffff. ..f....",[[31,"lemon","row"],[24,"berry","column"]]],
      ["Mixed Trays",51,{"mint":14,"berry":15,"lemon":15},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[[24,"mint","burst"]]],
      ["Closing Order",31,{"mint":25,"berry":22},5,"....... ..fg... .gf.fg. .f...f. .gf.fgf ..fgf.. .......",[[18,"mint","row"],[30,"berry","column"]]]
    ]],
    ["Wafer Landing 346","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",32,{"orange":24,"blue":16},6,"",[[23,"orange","column"],[24,"blue","row"]]],
      ["Iced Edges",36,{"mint":26},6,".f...f. f.f.f.f ..f.f.. ....... ..f.f.. f.f...f .f...f.",[]],
      ["Candy Assortment",28,{"mint":14,"violet":18,"lemon":15},5,"",[]],
      ["Frosted Path",24,{"mint":19},5,".f..... .f.f... ...f... ...f.f. ....f.. ...f.f. ...f...",[]],
      ["Counter Order",23,{"violet":23,"berry":18},5,"",[]],
      ["Mixed Trays",35,{"lemon":13,"orange":12,"mint":15},6,"...f... ..fgf.. .gf.fg. f..f.ff .gf.gf. ..fgf.. ...f...",[[31,"lemon","column"],[30,"orange","rainbow"]]],
      ["Sugar Glass",28,{"orange":20,"berry":14},6,"....... ...gf.. .gf.fg. .f..ff. .gf.fg. ..fgf.. .......",[[32,"orange","row"],[16,"berry","column"]]],
      ["Closing Order",46,{"violet":22,"mint":17},6,"...f... ..fgf.. .gf.fg. f..f..f ..g.fg. ..fgf.. ...f...",[[31,"violet","burst"],[17,"mint","burst"]]]
    ]],
    ["Walnut Promenade 347","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",22,{"orange":24,"berry":19},5,"",[]],
      ["Frosted Path",39,{"violet":21},5,"....... ..fff.. .f...f. .f..ff. .f..... ..fff.. .......",[]],
      ["Candy Assortment",29,{"blue":17,"berry":17,"orange":13},6,"",[]],
      ["Sugar Glass",28,{"violet":23,"mint":14},5,"....... ffffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[31,"violet","row"],[24,"mint","column"]]],
      ["Special Delivery",35,{"berry":22,"violet":16},6,"",[[45,"berry","column"],[11,"violet","row"]]],
      ["Iced Edges",22,{"lemon":24},5,".f...f. ..f.f.. .f.f.f. ..fff.. .f.f.f. ..f.f.. .f...f.",[[24,"lemon","rainbow"]]],
      ["Mixed Trays",34,{"lemon":14,"orange":12,"blue":14},6,".f...f. .ff.ff. .f..... .gfgfg. .f...f. .ff.ff. .f...f.",[[24,"lemon","rainbow"]]],
      ["Closing Order",28,{"orange":22,"violet":18},5,"....... ..gfg.. .f..ff. .g...g. .ff.ff. ..gfg.. ..f....",[[24,"orange","rainbow"]]]
    ]],
    ["Willow Meadow 348","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",24,{"orange":24,"berry":18},6,"",[[25,"orange","row"],[18,"berry","rainbow"]]],
      ["Counter Order",21,{"berry":24,"orange":21},5,"",[]],
      ["Sugar Glass",25,{"mint":18,"berry":16},5,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.. ......f",[]],
      ["Candy Assortment",31,{"berry":19,"orange":18,"mint":16},6,"",[]],
      ["Iced Edges",33,{"berry":24},6,"..fff.. ..f.f.. ....... ..fff.. ....... ....f.. ..ffff.",[]],
      ["Mixed Trays",34,{"berry":14,"lemon":12,"mint":12},5,"....... .fffff. .g...g. .f.g.f. .g...g. .fff.f. .f.....",[[25,"berry","row"],[24,"lemon","burst"]]],
      ["Frosted Path",22,{"lemon":21},5,"..fff.. ..f.f.. ....... ..fff.. ...f... ..f.f.. ..ff...",[]],
      ["Closing Order",28,{"violet":24,"orange":18},5,"....... fffgfff .f.f.f. ...g... ff.f.f. fffgfff .......",[[23,"violet","row"],[30,"orange","rainbow"]]]
    ]],
    ["Winter Promenade 349","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",20,{"mint":19},5,"....... ....... ff.f.ff f..f..f ff.f..f ....... .......",[]],
      ["Candy Assortment",27,{"berry":14,"violet":18,"orange":14},5,"",[]],
      ["Counter Order",18,{"berry":19,"mint":22},4,"",[]],
      ["Iced Edges",31,{"mint":25},6,"f.....f .f...f. ..f.f.. ....... ..f.f.. .f..ff. f.....f",[]],
      ["Special Delivery",31,{"lemon":21,"violet":19},6,"",[[23,"lemon","burst"],[25,"violet","burst"]]],
      ["Sugar Glass",32,{"violet":23,"blue":17},6,".f...f. .ff.ff. .f...f. fgfgfg. .f...f. .ff..f. .f...f.",[]],
      ["Mixed Trays",39,{"berry":16,"lemon":12,"violet":12},6,"..f.... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[[24,"berry","rainbow"]]],
      ["Closing Order",33,{"lemon":22,"violet":21},6,"f.....f ......f ...g... ..ggg.. ...g... ....... f......",[[24,"lemon","rainbow"]]]
    ]],
    ["Zest Meadow 350","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",23,{"mint":25,"berry":19},5,"",[]],
      ["Sugar Glass",24,{"berry":20,"mint":18},5,"...f... ...gf.. .gf.gf. ff.f..f .gf.fg. ..fgf.. ...f...",[]],
      ["Special Delivery",24,{"berry":20,"lemon":20},6,"",[[17,"berry","column"],[24,"lemon","burst"]]],
      ["Frosted Path",19,{"orange":19},5,"..fff.. ..f.ff. ....... ..fff.. ....... ..f.... ..fff..",[]],
      ["Mixed Trays",54,{"blue":18,"mint":15,"berry":13},6,"...f... ..fg... .gf.gf. f..f..f .gf.fgf ..fgf.. ...f...",[[25,"blue","burst"],[24,"mint","burst"]]],
      ["Iced Edges",27,{"mint":22},6,"..fff.. ..f.f.. ...f... ..fff.. ....... ..f.f.. ..ff...",[]],
      ["Candy Assortment",27,{"berry":14,"orange":14,"mint":11},6,"",[]],
      ["Closing Order",31,{"mint":23,"berry":18},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f......",[[25,"mint","burst"],[23,"berry","burst"]]]
    ]],
    ["Amber Quay 351","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",19,{"violet":21,"berry":19},5,"",[]],
      ["Frosted Path",23,{"mint":20},5,"....... ....... ff.f.ff f..f.ff ff...ff ....... .......",[]],
      ["Candy Assortment",28,{"mint":15,"blue":16,"berry":16},6,"",[]],
      ["Sugar Glass",34,{"violet":18,"blue":16},6,"....... .fgfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. .......",[[24,"violet","rainbow"]]],
      ["Special Delivery",23,{"violet":21,"blue":16},6,"",[[31,"violet","column"],[24,"blue","burst"]]],
      ["Iced Edges",47,{"mint":21},6,".f...ff ..f.f.. .f.f.f. ..fff.. .f.f.f. ..f.f.. .f...f.",[]],
      ["Mixed Trays",38,{"orange":18,"berry":17,"mint":14},6,".ffff.. .f.g.f. .f...f. f.g.g.f .....f. .f.g.f. ..fff..",[[21,"orange","row"],[19,"berry","column"]]],
      ["Closing Order",31,{"mint":22,"lemon":17},6,"...f... ..fgf.. .gf.fgf f..f... .fg.fg. ..fgf.. ...f...",[[31,"mint","burst"],[17,"lemon","burst"]]]
    ]],
    ["Apricot Orchard Court 352","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",28,{"berry":25,"orange":20},6,"",[[32,"berry","row"],[16,"orange","column"]]],
      ["Counter Order",20,{"violet":23,"berry":22},4,"",[]],
      ["Sugar Glass",36,{"mint":18,"blue":15},6,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. .......",[]],
      ["Candy Assortment",30,{"orange":16,"berry":15,"violet":11},6,"",[]],
      ["Iced Edges",43,{"orange":26},6,"..fff.. ....f.. ....... ..fff.. ....... ..f.ff. ..fff..",[]],
      ["Mixed Trays",52,{"mint":13,"violet":13,"orange":12},6,"....... fffgfff .f.f.f. ...g... .f.f.f. fffgfff .......",[[23,"mint","burst"],[25,"violet","burst"]]],
      ["Frosted Path",19,{"berry":22},4,"....... ....... ffff.ff f..f..f .f.f.ff ....... .......",[]],
      ["Closing Order",27,{"berry":26,"orange":17},5,"f.....f ....... ...g... ..gggf. ...g... ....... f.....f",[[24,"berry","rainbow"]]]
    ]],
    ["Berry Quay 353","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",36,{"mint":20},5,"....... ....... fffffff ....... f.fffff ....... .......",[]],
      ["Candy Assortment",27,{"violet":18,"blue":15,"lemon":12},6,"",[]],
      ["Counter Order",24,{"violet":22,"berry":17},5,"",[]],
      ["Iced Edges",27,{"lemon":22},6,"....... ....... fffffff ....... fffffff ....... .......",[]],
      ["Special Delivery",23,{"violet":20,"blue":18},6,"",[[23,"violet","burst"],[24,"blue","burst"]]],
      ["Sugar Glass",43,{"orange":18,"lemon":18},6,"f.....f ....... ...g... ..ggg.. ...g... f...... ......f",[[27,"orange","row"],[29,"lemon","column"]]],
      ["Mixed Trays",33,{"mint":14,"berry":14,"blue":12},6,"....... f.f.f.f fg.f.g. ..fg... .g.f.g. f.f.f.f .......",[[25,"mint","burst"],[24,"berry","burst"]]],
      ["Closing Order",33,{"orange":23,"berry":22},6,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.. ......f",[[21,"orange","row"],[19,"berry","column"]]]
    ]],
    ["Buttercup Tasting Court 354","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",23,{"mint":21,"orange":20},5,"",[]],
      ["Sugar Glass",27,{"blue":18,"berry":14},6,".....f. .fffff. .g...g. .f.g.f. .g...g. .ff.ff. .......",[]],
      ["Special Delivery",35,{"mint":21,"orange":18},6,"",[[24,"mint","burst"]]],
      ["Frosted Path",25,{"orange":24},5,"....... .fff... ....... ff.ff.. ....f.. .....ff .......",[]],
      ["Mixed Trays",33,{"lemon":14,"orange":15,"violet":10},6,"..ff... ...f... ..fff.. .ffgff. ..fff.. ...f... ...f...",[[23,"lemon","burst"],[24,"orange","burst"]]],
      ["Iced Edges",45,{"violet":24},6,"..fff.. .f.f.f. .f...f. f.f.f.f .f...f. .f.f.f. ..f.f..",[]],
      ["Candy Assortment",29,{"berry":17,"mint":18,"orange":15},5,"",[]],
      ["Closing Order",32,{"blue":26,"mint":21},6,"....... .fgf... .f.f... ..fgf.. ...f.f. ...fgf. .......",[[17,"blue","burst"],[31,"mint","burst"]]]
    ]],
    ["Cane Quay 355","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",21,{"violet":20,"mint":17},5,"",[[25,"violet","burst"],[23,"mint","burst"]]],
      ["Iced Edges",33,{"mint":22},6,"....... ....... fffffff ....... fffffff ....... .......",[]],
      ["Candy Assortment",26,{"berry":15,"mint":13,"orange":15},5,"",[]],
      ["Frosted Path",21,{"orange":20},5,"...f... ...f.f. .....f. ...fff. ...f... .f..... .f.....",[]],
      ["Counter Order",21,{"violet":22,"mint":20},5,"",[]],
      ["Mixed Trays",33,{"orange":17,"mint":13,"blue":13},6,"....... .ffffff .g...g. .f.g.f. .g...g. .fffff. .......",[[17,"orange","burst"],[24,"mint","burst"]]],
      ["Sugar Glass",26,{"berry":21,"orange":17},5,"....... ...f... ..fff.. fffg.ff f.fff.. ...f... .......",[]],
      ["Closing Order",29,{"lemon":24,"mint":21},5,"..f.... .ff.... .g.f... .ffgff. ...f.g. ....ff. .......",[[32,"lemon","column"],[16,"mint","row"]]]
    ]],
    ["Cherry Tasting Court 356","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",30,{"berry":22,"lemon":19},6,"",[[18,"berry","row"],[30,"lemon","column"]]],
      ["Counter Order",19,{"violet":23,"mint":22},4,"",[]],
      ["Sugar Glass",34,{"mint":22,"violet":17},6,"....... ..fgf.. .gf.fg. .f...f. fg..fg. ..fgf.. .......",[]],
      ["Candy Assortment",28,{"mint":15,"blue":16,"lemon":14},6,"",[]],
      ["Iced Edges",40,{"mint":23},6,"f.....f .f...f. ..f.f.. ....... ..f.f.. .ff.... f.....f",[[31,"mint","column"],[24,"lemon","burst"]]],
      ["Mixed Trays",35,{"violet":17,"mint":15,"berry":14},5,"....f.. f.f...f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[27,"violet","row"],[15,"mint","column"]]],
      ["Frosted Path",19,{"orange":19},5,"....... f...... fffffff ....... fff.fff ....... .......",[]],
      ["Closing Order",31,{"orange":22,"lemon":21},6,"....... ...fgf. ...fff. ..fgf.. .f.f... .fgf... .......",[[31,"orange","column"],[24,"lemon","burst"]]]
    ]],
    ["Cinnamon Orchard Court 357","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",18,{"berry":19},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Candy Assortment",27,{"berry":15,"orange":13,"lemon":12},5,"",[]],
      ["Counter Order",26,{"berry":23,"lemon":17},5,"",[]],
      ["Iced Edges",40,{"lemon":24},6,"..f.ff. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ....f..",[]],
      ["Special Delivery",23,{"orange":22,"violet":17},6,"",[[31,"orange","burst"],[24,"violet","burst"]]],
      ["Sugar Glass",28,{"blue":20,"orange":14},6,"....... ...f... .ffff.. fffgfff ...ff.. ...f... .......",[]],
      ["Mixed Trays",55,{"mint":14,"berry":15,"blue":14},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f....ff",[[25,"mint","burst"],[24,"berry","burst"]]],
      ["Closing Order",32,{"violet":23,"orange":20},6,"....... .fgfgf. .f...f. .f.g.f. .f...f. .fg.gf. .......",[[17,"violet","column"],[24,"orange","burst"]]]
    ]],
    ["Citrus Tasting Court 358","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",26,{"orange":26,"violet":19},5,"",[]],
      ["Sugar Glass",38,{"berry":18,"blue":17},6,"....... ..fgf.. .gfffg. .f...f. .gf.fg. ..fgf.. .......",[]],
      ["Special Delivery",36,{"berry":21,"mint":21},6,"",[[16,"berry","column"],[32,"mint","row"]]],
      ["Frosted Path",25,{"berry":24},5,"..fff.. ..f.f.. ....... ..fff.. ..f.... ..f.f.. ..fff..",[]],
      ["Mixed Trays",53,{"blue":17,"berry":14,"mint":15},6,"....... fff.f.. .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[23,"blue","column"],[24,"berry","row"]]],
      ["Iced Edges",34,{"orange":21},6,".f...f. ..f.ff. .f.f.f. ..f.f.. .f.f.f. ..f.f.. .f...f.",[]],
      ["Candy Assortment",28,{"violet":17,"mint":17,"orange":14},5,"",[]],
      ["Closing Order",30,{"blue":24,"berry":22},6,"..fff.. .f.g.f. .f...f. f.g.g.f ff...f. ...g.f. ..fff..",[[31,"blue","column"],[24,"berry","burst"]]]
    ]],
    ["Clover Orchard Court 359","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",20,{"violet":25,"orange":19},5,"",[[21,"violet","row"],[19,"orange","column"]]],
      ["Iced Edges",41,{"blue":23},6,".....f. f.....f fff.ff. ....... .ff.ff. f.....f .f...f.",[]],
      ["Candy Assortment",31,{"violet":16,"berry":17,"blue":11},6,"",[]],
      ["Frosted Path",24,{"berry":24},5,".f..... .f.f... ...f... ...f.f. .....f. ..ff.f. ...f...",[]],
      ["Counter Order",21,{"orange":23,"mint":19},5,"",[]],
      ["Mixed Trays",37,{"berry":14,"lemon":16,"violet":13},6,"...f... ..fg... .gfffg. f..f..f .gf.gf. ..fgf.. ...f...",[[31,"berry","burst"],[17,"lemon","burst"]]],
      ["Sugar Glass",30,{"violet":18,"orange":18},6,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[]],
      ["Closing Order",33,{"violet":23,"lemon":21},6,"...f... .ff.ff. f..g..f fg.f.gf f..g..f .f..ff. ...f...",[[23,"violet","row"],[16,"lemon","rainbow"]]]
    ]],
    ["Cocoa Quay 360","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",19,{"lemon":19,"mint":18},5,"",[]],
      ["Frosted Path",25,{"orange":24},5,"....... .f...f. ....f.. ...f... ..f.f.. .f...f. .f.....",[]],
      ["Candy Assortment",30,{"berry":16,"mint":16,"violet":16},6,"",[]],
      ["Sugar Glass",41,{"lemon":18,"violet":16},6,"f.....f ....... ...g... ..ggg.. ...g... ....... ......f",[]],
      ["Special Delivery",18,{"mint":23,"berry":18},5,"",[[24,"mint","rainbow"]]],
      ["Iced Edges",24,{"mint":25},5,"..fff.. .f.f.f. .f...f. f.f.f.f .f...f. .f.fff. ..fff..",[[32,"mint","row"],[16,"orange","column"]]],
      ["Mixed Trays",33,{"violet":13,"berry":15,"mint":14},5,"f...... ....... ...g... ..ggg.. ...g... f...... f.....f",[[24,"violet","rainbow"]]],
      ["Closing Order",33,{"orange":25,"blue":20},6,"....... f.f.f.f .g...g. ..fgf.. .g.f.gf f.f.f.f .......",[[25,"orange","column"],[24,"blue","row"]]]
    ]],
    ["Cream Orchard Court 361","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",27,{"mint":21},5,"....... ....... fffffff ....f.. ff.ffff ....... .......",[]],
      ["Candy Assortment",30,{"lemon":18,"orange":18,"mint":11},6,"",[]],
      ["Counter Order",22,{"orange":21,"mint":20},5,"",[]],
      ["Iced Edges",25,{"violet":24},5,"..f.f.. ..f.f.. ..f.f.. .f..f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Special Delivery",34,{"violet":24,"lemon":19},6,"",[[21,"violet","row"],[19,"lemon","column"]]],
      ["Sugar Glass",29,{"violet":18,"mint":16},6,"...f... ...f... ..fff.. .ffgfff ..fff.. ....... ...f...",[]],
      ["Mixed Trays",35,{"blue":17,"mint":17,"lemon":14},6,"f.....f ...f... ...g... ..ggg.. ...g... ....... f.....f",[[18,"blue","row"],[30,"mint","column"]]],
      ["Closing Order",33,{"orange":26,"berry":20},6,"...f... ...f... ..ffff. .ffgff. ..fff.. ...f... ...f...",[[27,"orange","row"],[15,"berry","column"]]]
    ]],
    ["Fig Quay 362","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",27,{"mint":23,"violet":20},5,"",[]],
      ["Sugar Glass",48,{"berry":19,"lemon":13},6,"..ff... .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[]],
      ["Special Delivery",23,{"lemon":24,"orange":16},5,"",[[24,"lemon","burst"]]],
      ["Frosted Path",18,{"violet":22},5,"....... .fff... ....... ff.fff. ....... .....ff ......f",[]],
      ["Mixed Trays",33,{"blue":15,"violet":16,"berry":14},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...ff .f.g... ..fff..",[[31,"blue","column"],[24,"violet","burst"]]],
      ["Iced Edges",35,{"mint":21},6,"f.....f ....... ...f... ..fff.. ..ff... ....... f.....f",[]],
      ["Candy Assortment",28,{"lemon":18,"berry":18,"orange":11},5,"",[]],
      ["Closing Order",32,{"berry":27,"blue":22},6,"....... .f..... .g.f... .ffgff. ...f.g. ....ff. .......",[[25,"berry","row"],[18,"blue","rainbow"]]]
    ]],
    ["Ginger Tasting Court 363","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",22,{"orange":23,"mint":19},5,"",[[32,"orange","row"],[16,"mint","column"]]],
      ["Iced Edges",32,{"berry":25},6,".f...f. f.f.f.f ..f.... ....... ..f.f.. f.fff.f .f...f.",[]],
      ["Candy Assortment",28,{"berry":16,"violet":17,"orange":12},5,"",[]],
      ["Frosted Path",20,{"mint":22},5,"....... ....... .ffffff f...... fffffff ....... .......",[]],
      ["Counter Order",20,{"lemon":22,"orange":22},5,"",[]],
      ["Mixed Trays",35,{"orange":18,"mint":16,"berry":15},5,"...f... .ff..f. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[3,"orange","column"],[37,"mint","row"]]],
      ["Sugar Glass",37,{"mint":21,"orange":16},6,".f...f. .ff.ff. ff...f. .gfgfg. .f...f. .ff.ff. .f.....",[]],
      ["Closing Order",33,{"mint":27,"blue":20},6,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fg.f. .......",[[32,"mint","row"],[16,"blue","column"]]]
    ]],
    ["Golden Quay 364","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",16,{"berry":19,"mint":20},4,"",[]],
      ["Frosted Path",18,{"mint":21},4,"....... ....... ff.f.ff f...f.f ff.f.ff ....... .......",[]],
      ["Candy Assortment",31,{"blue":14,"violet":16,"orange":15},6,"",[]],
      ["Sugar Glass",33,{"orange":23,"blue":13},6,".....f. ..g.g.. .f.f.f. ..fgf.. .fff.f. ..g.g.. .f...f.",[]],
      ["Special Delivery",30,{"violet":22,"orange":17},6,"",[[24,"violet","burst"]]],
      ["Iced Edges",30,{"mint":22},6,"....... ..f.f.f .f.f.f. ..fff.. .f.f.f. f.f.f.f .......",[]],
      ["Mixed Trays",55,{"orange":14,"berry":16,"lemon":13},6,"..f.... .ff.... .g.f... .ffgff. ...f.g. ....ff. .......",[[17,"orange","row"],[24,"berry","column"]]],
      ["Closing Order",55,{"violet":26,"lemon":18},6,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. .......",[[45,"violet","column"],[9,"lemon","row"]]]
    ]],
    ["Grape Tasting Court 365","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",21,{"lemon":22,"orange":19},5,"",[[23,"lemon","row"],[16,"orange","rainbow"]]],
      ["Counter Order",24,{"berry":25,"violet":22},5,"",[]],
      ["Sugar Glass",25,{"berry":20,"lemon":17},5,"...f... fffgfff .f.f.f. ...g... .f.f.f. .ffgfff .......",[[23,"berry","row"],[24,"lemon","burst"]]],
      ["Candy Assortment",27,{"lemon":14,"berry":14,"orange":13},6,"",[]],
      ["Iced Edges",25,{"mint":21},5,"f.....f ......f ...f... ..fff.. ....... ....... f.....f",[]],
      ["Mixed Trays",36,{"berry":17,"blue":17,"violet":13},6,"....... ...gf.. .gf.fg. .f..ff. .gf.fg. ..fgf.. .......",[[24,"berry","burst"]]],
      ["Frosted Path",19,{"mint":19},5,"..fff.. ....f.. ....... ..fff.. ....... .ff.f.. ..fff..",[]],
      ["Closing Order",32,{"blue":23,"mint":17},6,"....... ..fgf.. .gf.fg. .f..... .gfffg. ..fgf.. .......",[[23,"blue","burst"],[24,"mint","burst"]]]
    ]],
    ["Guava Orchard Court 366","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",24,{"violet":25,"mint":19},5,"",[]],
      ["Sugar Glass",27,{"blue":21,"orange":14},6,"....... .fg.gf. .f...f. .f.g.f. .f...f. .fgfgf. ....f..",[]],
      ["Special Delivery",26,{"lemon":24,"mint":18},6,"",[[24,"lemon","rainbow"]]],
      ["Frosted Path",21,{"lemon":24},4,"....... ..f.ff. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Mixed Trays",36,{"violet":15,"orange":12,"berry":14},6,"f.....f ....... ...g... ..ggg.. ...g... ....... .f....f",[[25,"violet","column"],[24,"orange","row"]]],
      ["Iced Edges",31,{"violet":25},6,"..fff.. ..f.f.. ....... ..fff.. ....... ..f.f.. ..ff.f.",[]],
      ["Candy Assortment",25,{"orange":19,"berry":15,"violet":16},5,"",[]],
      ["Closing Order",49,{"berry":23,"mint":20},6,"....... fffgfff .f.f.f. ...g... .f.f.f. fffgfff .....f.",[[17,"berry","burst"],[24,"mint","burst"]]]
    ]],
    ["Honey Tasting Court 367","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",27,{"blue":22,"lemon":19},6,"",[[24,"blue","burst"]]],
      ["Iced Edges",24,{"lemon":26},5,".f...f. f.....f .ff.ff. ....... .ff.ff. f.....f .f...f.",[]],
      ["Candy Assortment",29,{"berry":20,"blue":17,"orange":15},6,"",[]],
      ["Frosted Path",22,{"mint":20},5,".....f. ..ff.f. ...f... .f.f... .f..... .f.f... .......",[]],
      ["Counter Order",28,{"orange":27,"violet":19},5,"",[]],
      ["Mixed Trays",33,{"mint":15,"violet":15,"berry":15},5,"....... ...fgf. ...f.f. ..fgf.. .f.f... .fgf... .......",[[23,"mint","column"],[24,"violet","row"]]],
      ["Sugar Glass",43,{"berry":23,"violet":18},6,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.gf f.f.f.f .......",[]],
      ["Closing Order",38,{"violet":23,"berry":18},5,"f.....f ....... ...g... ..ggg.. ...g... ....... f.....f",[[17,"violet","column"],[24,"berry","burst"]]]
    ]],
    ["Juniper Orchard Court 368","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",23,{"violet":26,"orange":19},5,"",[]],
      ["Frosted Path",23,{"mint":19},5,"....... ..fff.. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",27,{"violet":16,"berry":15,"orange":16},6,"",[]],
      ["Sugar Glass",33,{"berry":18,"orange":13},5,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. .fg.g.. .f...f.",[]],
      ["Special Delivery",31,{"violet":22,"berry":21},6,"",[[24,"violet","rainbow"]]],
      ["Iced Edges",33,{"violet":24},5,"f.....f ....... ...f... ..f.f.. ...f... ....... f.....f",[[45,"violet","column"],[9,"mint","row"]]],
      ["Mixed Trays",33,{"mint":16,"lemon":14,"berry":15},6,"f...... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f...f.f .......",[[24,"mint","burst"]]],
      ["Closing Order",30,{"berry":22,"mint":21},6,"....... .fffff. .g...g. .f.g.f. .g...g. .ffffff .......",[[45,"berry","column"],[9,"mint","row"]]]
    ]],
    ["Lavender Quay 369","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",28,{"orange":25,"berry":21},5,"",[[23,"orange","burst"],[25,"berry","burst"]]],
      ["Counter Order",23,{"mint":26,"lemon":18},5,"",[]],
      ["Sugar Glass",30,{"violet":20,"berry":15},6,"....... ...f... ..ffff. fffgfff ...ff.. ...f... .......",[[18,"violet","column"],[30,"berry","row"]]],
      ["Candy Assortment",27,{"berry":17,"lemon":17,"orange":13},5,"",[]],
      ["Iced Edges",49,{"orange":25},6,"f.....f .f...f. ..f.f.. ....... ..fff.. .f...f. f.....f",[]],
      ["Mixed Trays",31,{"violet":16,"lemon":14,"mint":11},5,"....... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[24,"violet","burst"]]],
      ["Frosted Path",22,{"lemon":19},5,"....... .f...f. ..f.... ...f... ..f.f.. .f...f. .......",[]],
      ["Closing Order",33,{"orange":22,"mint":19},6,"....... ...fgf. ...f.f. ...gf.. .f.f... .fgf... .......",[[17,"orange","column"],[24,"mint","burst"]]]
    ]],
    ["Lemon Orchard Court 370","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",21,{"orange":24},5,"....... .f...f. ..f.... ...f... ..f.ff. .f...f. .......",[]],
      ["Candy Assortment",29,{"violet":15,"orange":15,"berry":11},6,"",[]],
      ["Counter Order",26,{"mint":24,"violet":20},5,"",[]],
      ["Iced Edges",32,{"mint":23},6,"....... f.f.f.f .f.f.f. ..fff.. .f.f.f. f.f.f.f .......",[[30,"mint","row"],[18,"orange","column"]]],
      ["Special Delivery",22,{"mint":25,"violet":21},5,"",[[23,"mint","burst"],[25,"violet","burst"]]],
      ["Sugar Glass",29,{"lemon":19,"violet":13},6,"..fff.. .f.g.ff .f...f. f.g.g.f .....f. .f.g.f. ..fff..",[]],
      ["Mixed Trays",34,{"violet":14,"orange":14,"mint":11},6,".f...f. .ff.ff. .f...f. .gfgfg. .f.f.f. .ff.f.. .f...f.",[[31,"violet","column"],[24,"orange","burst"]]],
      ["Closing Order",53,{"orange":24,"mint":18},6,"...ff.. .f.g.f. .f...f. f.gfg.f .f...f. .f.g.f. ..fff..",[[30,"orange","row"],[18,"mint","column"]]]
    ]],
    ["Lilac Quay 371","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",33,{"mint":25,"orange":18},6,"",[[25,"mint","row"],[32,"orange","rainbow"]]],
      ["Iced Edges",35,{"lemon":26},6,"......f ....... ..ff... ..fff.. ...f... ....... f.....f",[]],
      ["Candy Assortment",29,{"blue":14,"orange":16,"lemon":14},6,"",[]],
      ["Frosted Path",21,{"mint":21},5,".ff.... .f.f... ...f... ...f.f. .....f. ...f.f. .......",[]],
      ["Counter Order",25,{"orange":25,"mint":21},5,"",[]],
      ["Mixed Trays",34,{"orange":18,"mint":13,"blue":13},6,"..f.... ..fgf.. .gf..g. .f...f. .gf.fg. ..fgf.. .......",[[21,"orange","row"],[19,"mint","column"]]],
      ["Sugar Glass",29,{"orange":21,"violet":15},6,"f.....f ....... ...g... ..ggg.. ...gf.. ....... f.....f",[[24,"orange","rainbow"]]],
      ["Closing Order",28,{"orange":24,"lemon":17},5,"f...... .ffgfff .f.f.f. ...g... .f.f.f. fffgfff .......",[[3,"orange","column"],[37,"lemon","row"]]]
    ]],
    ["Lime Tasting Court 372","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",23,{"mint":22,"violet":17},5,"",[]],
      ["Frosted Path",20,{"berry":22},4,"....... .f...f. ..f.f.. ...f... ..f.... .f...f. .......",[]],
      ["Candy Assortment",25,{"lemon":17,"berry":16,"mint":16},5,"",[]],
      ["Sugar Glass",32,{"mint":21,"violet":14},6,"...f... ..f.g.. .fg.ff. fg.ffgf ..f.ff. ..g.g.. ...f...",[]],
      ["Special Delivery",27,{"blue":21,"lemon":17},6,"",[[24,"blue","burst"]]],
      ["Iced Edges",36,{"mint":25},6,"....... ..f.f.f .f.f.ff ..fff.. .f.f.f. f.f.f.f .......",[]],
      ["Mixed Trays",52,{"violet":18,"mint":15,"berry":11},6,"....... ..fgf.. .gf.fg. .ff..f. .gf.fg. ...gf.. .......",[[24,"violet","rainbow"]]],
      ["Closing Order",32,{"blue":25,"lemon":19},6,".f...f. .ff.ff. .f...f. .gfg.g. .ff..f. .ff.ff. .f...f.",[[17,"blue","burst"],[31,"lemon","burst"]]]
    ]],
    ["Maple Quay 373","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",23,{"violet":23,"lemon":20},5,"",[[24,"violet","burst"]]],
      ["Counter Order",21,{"orange":19,"lemon":18},5,"",[]],
      ["Sugar Glass",27,{"lemon":21,"violet":13},5,"f.....f ....... ...g... ..ggg.. ...g... ....... ff.....",[]],
      ["Candy Assortment",28,{"berry":19,"violet":14,"mint":15},5,"",[]],
      ["Iced Edges",46,{"blue":22},6,"f.....f .f...f. .ff.f.. ....... ..f.f.. .....f. f.....f",[]],
      ["Mixed Trays",55,{"berry":17,"lemon":16,"mint":10},6,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f ......f",[[31,"berry","column"],[24,"lemon","burst"]]],
      ["Frosted Path",23,{"lemon":19},5,"..fff.. ..f.f.. ....... ..ffff. ....... ..f.f.. ..f.f..",[]],
      ["Closing Order",29,{"violet":25,"mint":17},5,"f.....f ....... ...g... .fggg.. ...g... ....... f......",[[18,"violet","column"],[30,"mint","row"]]]
    ]],
    ["Melon Tasting Court 374","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",18,{"lemon":21},4,"....... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Candy Assortment",25,{"berry":19,"violet":16,"orange":14},5,"",[]],
      ["Counter Order",19,{"violet":19,"lemon":19},5,"",[]],
      ["Iced Edges",25,{"orange":26},5,".f...f. f.....f .ff.ff. ....... .ff.ff. f.....f .f...f.",[]],
      ["Special Delivery",24,{"lemon":21,"mint":18},6,"",[[23,"lemon","row"],[24,"mint","burst"]]],
      ["Sugar Glass",39,{"violet":21,"lemon":14},6,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.. .......",[]],
      ["Mixed Trays",35,{"violet":16,"berry":15,"orange":13},5,"....... fffgfff .fff.f. ...g... .f.f.f. fffgfff .......",[[31,"violet","burst"],[24,"berry","burst"]]],
      ["Closing Order",31,{"orange":23,"berry":20},5,"....... ...f... ..fff.. fffgfff ..f.f.. ...f... .......",[[16,"orange","column"],[32,"berry","row"]]]
    ]],
    ["Mint Orchard Court 375","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",21,{"lemon":25,"violet":20},5,"",[]],
      ["Sugar Glass",46,{"orange":20,"lemon":13},6,"..fff.. .f.g.ff .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[]],
      ["Special Delivery",26,{"blue":25,"orange":20},6,"",[[25,"blue","burst"],[23,"orange","burst"]]],
      ["Frosted Path",20,{"lemon":23},5,"..f.... ..fff.. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Mixed Trays",37,{"berry":14,"mint":14,"violet":13},6,"....... ..fgf.. .gfffg. .f...f. .gf.fg. ..fgf.. .......",[[23,"berry","column"],[24,"mint","row"]]],
      ["Iced Edges",40,{"mint":24},6,"..f.f.. .ff.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",27,{"lemon":19,"berry":13,"orange":15},6,"",[]],
      ["Closing Order",33,{"blue":23,"orange":17},6,"...f... ...f... ..fff.. .ffgff. ..fff.. ....... ...f...",[[23,"blue","column"],[24,"orange","row"]]]
    ]],
    ["Mulberry Tasting Court 376","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",16,{"violet":24,"mint":19},4,"",[]],
      ["Frosted Path",20,{"lemon":19},4,"ff..... .f.f... ...f... ...f.f. .....f. ...f... ...f...",[]],
      ["Candy Assortment",31,{"lemon":19,"mint":18,"blue":15},6,"",[]],
      ["Sugar Glass",29,{"berry":19,"orange":18},6,"....... ...f... ..fff.. .ffgfff ..fff.f ...f... .......",[[24,"berry","burst"]]],
      ["Special Delivery",20,{"orange":20,"berry":16},5,"",[[31,"orange","column"],[24,"berry","burst"]]],
      ["Iced Edges",23,{"mint":23},5,"..fff.. ..f.f.. ....... ..fff.. ....... .ff.... ..fff..",[]],
      ["Mixed Trays",33,{"mint":17,"violet":14,"orange":14},6,"f...... ....... ...g... ..ggg.. ...g... f...... f.....f",[[25,"mint","column"],[24,"violet","row"]]],
      ["Closing Order",46,{"orange":24,"berry":20},6,".f...f. ..gfg.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[30,"orange","column"],[18,"berry","row"]]]
    ]],
    ["Nectar Orchard Court 377","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",21,{"violet":23,"mint":20},5,"",[[25,"violet","burst"],[23,"mint","burst"]]],
      ["Counter Order",23,{"mint":22,"violet":22},5,"",[]],
      ["Sugar Glass",30,{"orange":20,"lemon":15},6,"...f... ...ff.. ..fff.. .ffgff. ..fff.. ...f... ...f...",[]],
      ["Candy Assortment",29,{"orange":14,"lemon":18,"mint":12},6,"",[]],
      ["Iced Edges",25,{"lemon":21},5,".f..... f....ff .ff.ff. ....... .ff.ff. f.....f .f...f.",[[25,"lemon","burst"],[23,"violet","burst"]]],
      ["Mixed Trays",34,{"orange":17,"lemon":15,"blue":11},6,"....... ....ff. ...ffg. .ffgff. .g.f... .ff.... .......",[[31,"orange","burst"],[24,"lemon","burst"]]],
      ["Frosted Path",19,{"mint":20},5,"....... ff..... ....... ffff.ff ....... ...fff. .......",[]],
      ["Closing Order",38,{"blue":24,"orange":17},6,"...f... ..g.g.. .ff..ff fg.f.gf .ff.gf. ..g.f.. ...f...",[[24,"blue","rainbow"]]]
    ]],
    ["Orange Quay 378","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",23,{"violet":20},5,"...f... .f.f... .f..... .f.f... .f.f... ...f.f. .......",[]],
      ["Candy Assortment",27,{"berry":19,"violet":18,"lemon":15},6,"",[]],
      ["Counter Order",20,{"violet":20,"berry":18},5,"",[]],
      ["Iced Edges",35,{"lemon":26},6,"....... ...f... ff.f.f. f..f..f ff.f.ff ....... .......",[]],
      ["Special Delivery",37,{"mint":24,"blue":21},6,"",[[24,"mint","rainbow"]]],
      ["Sugar Glass",33,{"orange":23,"blue":14},6,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.f.. ..ff...",[]],
      ["Mixed Trays",33,{"mint":14,"orange":17,"berry":10},5,".f...f. ..g.g.. .f.f.f. ...gf.. .f.f.ff ..g.g.. .f...f.",[[24,"mint","burst"]]],
      ["Closing Order",30,{"blue":22,"berry":17},6,"..fff.. .f.g.f. .f...f. f.gfg.f .f...f. .f.g.f. ..f.f..",[[24,"blue","rainbow"]]]
    ]],
    ["Orchid Orchard Court 379","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",24,{"orange":23,"berry":18},5,"",[]],
      ["Sugar Glass",32,{"berry":21,"orange":17},6,"f.....f ....... ...g... ..ggg.. ...gf.. ....... f......",[]],
      ["Special Delivery",26,{"mint":22,"violet":16},6,"",[[31,"mint","burst"],[17,"violet","burst"]]],
      ["Frosted Path",20,{"berry":23},4,"....... .f...f. ....f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Mixed Trays",34,{"orange":15,"violet":16,"lemon":12},5,"f.....f ....... ...g... ..ggg.. ...g... ....... ......f",[[24,"orange","rainbow"]]],
      ["Iced Edges",27,{"berry":21},6,"f.....f ....... ....... ..fff.. ...f... ....... f.....f",[[31,"berry","column"],[32,"mint","rainbow"]]],
      ["Candy Assortment",26,{"berry":14,"violet":14,"lemon":11},5,"",[]],
      ["Closing Order",30,{"violet":22,"lemon":18},5,"....... ..gfg.. .ff.ff. .gf..g. .ff.ff. ..gfg.. .......",[[30,"violet","column"],[18,"lemon","row"]]]
    ]],
    ["Peach Quay 380","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",20,{"mint":25,"lemon":18},5,"",[[17,"mint","column"],[24,"lemon","burst"]]],
      ["Iced Edges",26,{"berry":24},5,"f.....f ....... ...f... ..fff.. ...f... ....... f.....f",[[17,"berry","row"],[24,"orange","column"]]],
      ["Candy Assortment",29,{"orange":15,"berry":17,"violet":11},6,"",[]],
      ["Frosted Path",20,{"lemon":19},4,".ff.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Counter Order",20,{"orange":20,"violet":18},5,"",[]],
      ["Mixed Trays",55,{"violet":16,"lemon":16,"mint":14},6,"....... fffgfff .f.f.f. ...g... .f.f.f. fffgfff .......",[[23,"violet","burst"],[25,"lemon","burst"]]],
      ["Sugar Glass",28,{"mint":21,"violet":13},5,"....f.. ..fgf.. .gf.fg. .f...f. .gf.fg. ..fg... .......",[]],
      ["Closing Order",29,{"violet":24,"lemon":21},5,".f...f. ..g.g.. .f.f.f. ...gf.. .f.f.f. ..g.g.. .f...f.",[[25,"violet","row"],[24,"lemon","burst"]]]
    ]],
    ["Pear Tasting Court 381","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",22,{"violet":21,"lemon":20},5,"",[[24,"violet","rainbow"]]],
      ["Counter Order",23,{"berry":23,"orange":20},5,"",[]],
      ["Sugar Glass",49,{"blue":21,"orange":18},6,"....... fffgfff ff.f.f. ...g... .f.f.f. .ffgfff .......",[[24,"blue","burst"]]],
      ["Candy Assortment",28,{"lemon":15,"orange":13,"berry":12},6,"",[]],
      ["Iced Edges",28,{"lemon":23},6,".f...f. ..f.f.. .f.f.f. ..fff.. .f.f.f. .ff.f.. .f...f.",[[25,"lemon","row"],[24,"mint","burst"]]],
      ["Mixed Trays",33,{"blue":17,"orange":14,"violet":14},6,"...f... ...f... .fff... .ffgff. ..fff.. ...f... ...f...",[[24,"blue","burst"]]],
      ["Frosted Path",22,{"lemon":20},5,"....... .f...f. ..fff.. ...f... ....f.. .f...f. .......",[]],
      ["Closing Order",31,{"violet":26,"lemon":17},5,"....... .fg.gf. .f...f. .ffg.f. .f...f. .fgfgf. .......",[[27,"violet","row"],[15,"lemon","column"]]]
    ]],
    ["Plum Quay 382","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",19,{"mint":20},5,"....... ..fff.. .f...f. .f...f. .f..ff. ..f.f.. .......",[]],
      ["Candy Assortment",30,{"orange":17,"berry":15,"violet":15},6,"",[]],
      ["Counter Order",22,{"mint":24,"lemon":22},5,"",[]],
      ["Iced Edges",22,{"lemon":23},5,".ff.f.. ..f.f.. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Special Delivery",28,{"lemon":20,"berry":19},6,"",[[31,"lemon","row"],[24,"berry","column"]]],
      ["Sugar Glass",33,{"mint":22,"blue":18},6,"...f... ..g.g.. .ff.ff. fg.f.gf .ff.gf. ..g.f.. ...f...",[]],
      ["Mixed Trays",33,{"mint":15,"orange":17,"violet":15},6,"....... f.f.f.f .gff.g. ..fgf.. .g.f.g. f...f.f .......",[[25,"mint","burst"],[24,"orange","burst"]]],
      ["Closing Order",29,{"blue":24,"lemon":22},6,"....... ffgf... .f..... ..fgf.. ...f.f. ...fgf. .......",[[17,"blue","column"],[24,"lemon","burst"]]]
    ]],
    ["Poppy Tasting Court 383","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",23,{"orange":25,"berry":20},5,"",[]],
      ["Sugar Glass",44,{"orange":18,"lemon":15},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[[30,"orange","row"],[18,"lemon","column"]]],
      ["Special Delivery",21,{"violet":20,"orange":20},5,"",[[23,"violet","burst"],[24,"orange","burst"]]],
      ["Frosted Path",30,{"berry":25},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Mixed Trays",34,{"orange":14,"mint":13,"lemon":10},6,"....... ...f... ..ff... fffgfff ..fff.. ...f... .......",[[31,"orange","row"],[24,"mint","column"]]],
      ["Iced Edges",24,{"berry":26},5,"..fff.. .f.f.f. .f...f. f.f.f.f .....f. .f.f.f. .ffff..",[]],
      ["Candy Assortment",29,{"orange":19,"blue":15,"violet":11},6,"",[]],
      ["Closing Order",30,{"berry":26,"violet":18},5,"f.....f ....... ...g... ..ggg.. ...g... ....... f....ff",[[32,"berry","row"],[16,"violet","column"]]]
    ]],
    ["Quince Orchard Court 384","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",24,{"berry":24,"violet":17},6,"",[[23,"berry","column"],[24,"violet","row"]]],
      ["Iced Edges",28,{"orange":24},6,"...f... .ff.ff. f..f..f ff...ff f..f..f .ff.f.. ...f...",[]],
      ["Candy Assortment",29,{"berry":18,"lemon":15,"violet":12},5,"",[]],
      ["Frosted Path",21,{"violet":24},5,"....... ...f... fffffff ....... fffffff ....... .......",[]],
      ["Counter Order",20,{"berry":19,"mint":19},5,"",[]],
      ["Mixed Trays",32,{"mint":18,"orange":12,"berry":13},5,"....... ..fgf.. .gf.fg. .f...f. .gfffg. ..fgf.. .......",[[27,"mint","row"],[29,"orange","column"]]],
      ["Sugar Glass",45,{"mint":18,"berry":16},6,"....... fffgfff .f...f. .f.g... .f.f.f. fffgfff .......",[]],
      ["Closing Order",29,{"violet":27,"berry":21},5,"....... fffgfff .fff.f. ...g... .f.f.f. fffgfff .......",[[25,"violet","burst"],[23,"berry","burst"]]]
    ]],
    ["Raspberry Tasting Court 385","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",22,{"violet":21,"orange":20},5,"",[]],
      ["Frosted Path",20,{"orange":21},5,"...f... ..ff... .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",31,{"violet":15,"mint":16,"blue":13},6,"",[]],
      ["Sugar Glass",29,{"lemon":18,"mint":14},6,"...f... .ff.ff. f..g..f fg...gf f..g.ff .f..ff. ...f...",[[24,"lemon","rainbow"]]],
      ["Special Delivery",28,{"lemon":21,"berry":18},6,"",[[24,"lemon","rainbow"]]],
      ["Iced Edges",41,{"blue":25},6,"f.....f .f...f. ..f.f.. ....... ..f.f.. ff...f. f......",[]],
      ["Mixed Trays",40,{"violet":14,"berry":14,"lemon":11},6,"...f... ..fg... .gf.fg. f..f..f ffg.fg. ..fgf.. ...f...",[[21,"violet","row"],[33,"berry","column"]]],
      ["Closing Order",30,{"berry":26,"lemon":21},5,"....... .ff.... .gff... .ffgff. .....g. ....ff. .......",[[32,"berry","column"],[16,"lemon","row"]]]
    ]],
    ["Rose Orchard Court 386","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",17,{"lemon":23},4,"....... ...fff. ....... .fff.ff ....... .f..... .......",[]],
      ["Candy Assortment",27,{"mint":14,"violet":13,"blue":13},6,"",[]],
      ["Counter Order",20,{"violet":20,"orange":21},5,"",[]],
      ["Iced Edges",37,{"berry":25},6,"f.....f ....... ...f... ..fff.. ...f... ....... f......",[[25,"berry","column"],[24,"blue","row"]]],
      ["Special Delivery",26,{"violet":23,"mint":16},6,"",[[25,"violet","burst"],[24,"mint","burst"]]],
      ["Sugar Glass",33,{"orange":20,"berry":17},6,"....... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. .f.f...",[]],
      ["Mixed Trays",42,{"blue":13,"violet":15,"lemon":13},6,"f...... ....... ...g... ..ggg.. ...g... ....... f.....f",[[21,"blue","row"],[33,"violet","column"]]],
      ["Closing Order",30,{"orange":25,"berry":21},5,"....... f.f.f.f .g.ffg. ...gf.. .g.f.g. f.f.f.f .......",[[23,"orange","column"],[24,"berry","row"]]]
    ]],
    ["Saffron Quay 387","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",19,{"lemon":19,"violet":21},4,"",[]],
      ["Sugar Glass",27,{"lemon":18,"violet":14},6,"....... .fffff. .gf..g. .f.g.f. .g...g. .fffff. .......",[[31,"lemon","row"],[24,"violet","column"]]],
      ["Special Delivery",24,{"blue":22,"lemon":18},6,"",[[25,"blue","burst"],[24,"lemon","burst"]]],
      ["Frosted Path",24,{"orange":22},5,"....... .f...f. ..f.f.. ...f... ..fff.. .f...f. .......",[]],
      ["Mixed Trays",31,{"orange":16,"lemon":13,"berry":11},5,"....... f.f.f.f .g..fg. ..fgf.. .g.f.g. f.f.f.f .......",[[25,"orange","burst"],[24,"lemon","burst"]]],
      ["Iced Edges",26,{"violet":22},6,".ff..f. ..f.f.. .f.f.f. ..fff.. .f.f.f. ..f.f.. .f...f.",[[23,"violet","burst"],[25,"lemon","burst"]]],
      ["Candy Assortment",31,{"berry":19,"blue":17,"lemon":16},6,"",[]],
      ["Closing Order",43,{"violet":25,"orange":19},6,"....f.. ..gfgf. .f...f. .f.g.f. .f...f. .fgfgf. .......",[[25,"violet","column"],[24,"orange","row"]]]
    ]],
    ["Sherbet Orchard Court 388","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",24,{"mint":20,"lemon":16},6,"",[[23,"mint","burst"],[25,"lemon","burst"]]],
      ["Iced Edges",42,{"violet":21},6,"f.....f ....... ...f... ..f.f.. ...f... ......f f.....f",[[24,"violet","rainbow"]]],
      ["Candy Assortment",26,{"mint":19,"lemon":16,"violet":14},5,"",[]],
      ["Frosted Path",29,{"lemon":22},5,"....... .f...f. ..f.... ...f... ..f.f.. .f...f. .......",[]],
      ["Counter Order",19,{"mint":20,"lemon":18},4,"",[]],
      ["Mixed Trays",35,{"lemon":17,"mint":17,"orange":10},5,"..fff.. ff.g.f. .f..... f.g.g.f .f...f. .f.g.f. ..fff..",[[31,"lemon","column"],[24,"mint","burst"]]],
      ["Sugar Glass",28,{"mint":19,"violet":17},5,"....... ..fgf.. .gf.fg. .f...f. fgf.fg. ..fgf.. .......",[[25,"mint","burst"],[24,"violet","burst"]]],
      ["Closing Order",31,{"orange":24,"blue":19},6,"....... ....ff. ...f.g. ..fgff. .g.f... .ff.... .......",[[31,"orange","row"],[24,"blue","column"]]]
    ]],
    ["Sparkling Quay 389","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",21,{"violet":19,"berry":21},5,"",[]],
      ["Frosted Path",18,{"orange":19},5,"..fff.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",29,{"berry":17,"mint":14,"violet":14},6,"",[]],
      ["Sugar Glass",28,{"violet":19,"blue":16},6,"....... ...f... ..fff.. fffgfff ..fff.. ...f... .......",[]],
      ["Special Delivery",28,{"orange":22,"violet":18},6,"",[[17,"orange","column"],[16,"violet","rainbow"]]],
      ["Iced Edges",30,{"berry":22},6,"f.....f .f..ff. ..f.... ....... ..f.f.. .f...f. f.....f",[]],
      ["Mixed Trays",35,{"berry":13,"orange":16,"lemon":11},5,"....... .ffff.. .g..fg. .f.g.f. .g...g. .fffff. .......",[[45,"berry","column"],[11,"orange","row"]]],
      ["Closing Order",33,{"orange":25,"blue":18},6,"f...... f.f.f.f .g...g. ..fgf.. .g.f.g. f.f.f.f .......",[[27,"orange","row"],[29,"blue","column"]]]
    ]],
    ["Strawberry Tasting Court 390","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",26,{"mint":22,"orange":18},6,"",[[24,"mint","rainbow"]]],
      ["Counter Order",24,{"mint":24,"orange":20},5,"",[]],
      ["Sugar Glass",27,{"mint":19,"orange":17},5,"....... ...fgf. .....f. ..fgf.. .f.f... .fgf... ..f....",[[17,"mint","burst"],[31,"orange","burst"]]],
      ["Candy Assortment",25,{"violet":18,"orange":17,"mint":16},5,"",[]],
      ["Iced Edges",23,{"violet":22},5,"....... ....... ffff.ff f..f..f .f.f.ff ....... .......",[[23,"violet","burst"],[25,"berry","burst"]]],
      ["Mixed Trays",33,{"orange":18,"berry":13,"lemon":12},5,"....... .fffff. .g...g. ...g.f. .g...g. .fffff. .......",[[32,"orange","column"],[16,"berry","row"]]],
      ["Frosted Path",17,{"violet":19},4,"....... ....... ff.f.ff f..f..f ff.f.ff ....... .......",[]],
      ["Closing Order",35,{"orange":26,"lemon":20},6,"f.....f ....... ..fg... ..ggg.. ...g... ....... f.....f",[[31,"orange","column"],[32,"lemon","rainbow"]]]
    ]],
    ["Sugar Quay 391","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",26,{"lemon":25,"berry":22},5,"",[]],
      ["Sugar Glass",30,{"mint":18,"blue":17},6,"f.....f ....... ..fg... ..ggg.. ...g... ....... f.....f",[]],
      ["Special Delivery",33,{"lemon":23,"mint":19},6,"",[[25,"lemon","burst"],[23,"mint","burst"]]],
      ["Frosted Path",30,{"orange":23},5,"..fff.. ..f.f.. ....... ..fff.. ....... .ff.f.. ..fff..",[]],
      ["Mixed Trays",32,{"lemon":15,"violet":17,"orange":15},5,"....... ..fgf.. .gf..g. .f...f. .gf.fg. ..fgf.. .......",[[24,"lemon","rainbow"]]],
      ["Iced Edges",43,{"berry":22},6,".f...f. ..f.f.. .f.f.f. ..fff.. .f.f... ..f.f.. .f...ff",[]],
      ["Candy Assortment",25,{"orange":15,"violet":16,"berry":16},5,"",[]],
      ["Closing Order",30,{"orange":24,"berry":19},5,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fg... .......",[[17,"orange","column"],[24,"berry","burst"]]]
    ]],
    ["Tangerine Tasting Court 392","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",21,{"lemon":22,"berry":19},5,"",[[31,"lemon","row"],[24,"berry","column"]]],
      ["Iced Edges",24,{"mint":22},5,".f...ff f.....f .ff.ff. ....... .f..ff. f.....f .f...f.",[]],
      ["Candy Assortment",31,{"orange":18,"mint":17,"violet":16},6,"",[]],
      ["Frosted Path",27,{"violet":24},5,"f...... ff..... ....... .fff.ff ....... ...fff. .......",[]],
      ["Counter Order",24,{"mint":21,"lemon":18},5,"",[]],
      ["Mixed Trays",37,{"mint":13,"berry":14,"blue":14},6,"....... .fgfgf. .f...f. .f.g.f. ff...f. .fgfgf. .......",[[17,"mint","burst"],[31,"berry","burst"]]],
      ["Sugar Glass",35,{"violet":23,"blue":18},6,"...f... ...ff.. ..fff.. .f.gff. ..fff.. ...f... ...f...",[]],
      ["Closing Order",33,{"violet":25,"berry":21},6,"....... ..gfg.. ..f.ff. .g...gf .ff.ff. ..gfg.. .......",[[25,"violet","burst"],[23,"berry","burst"]]]
    ]],
    ["Toffee Orchard Court 393","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",17,{"berry":22,"violet":20},4,"",[]],
      ["Frosted Path",21,{"berry":24},4,"....... .f...f. ..f.f.. ....... ..f.f.. .f...f. .......",[]],
      ["Candy Assortment",27,{"mint":18,"lemon":14,"berry":16},6,"",[]],
      ["Sugar Glass",29,{"mint":18,"violet":13},6,"...f... ...f... ..fff.. .f.gff. ..fff.. ...f... ...f...",[]],
      ["Special Delivery",30,{"violet":25,"berry":17},6,"",[[31,"violet","column"],[24,"berry","burst"]]],
      ["Iced Edges",34,{"lemon":26},6,"....... ....... ff.f.ff f..f..f ff.f..f .....f. .......",[]],
      ["Mixed Trays",34,{"berry":16,"mint":17,"violet":15},6,"....... .fgfg.. .ff.ff. .g...g. .f..ff. ..gfg.. .......",[[3,"berry","column"],[37,"mint","row"]]],
      ["Closing Order",51,{"blue":22,"lemon":20},6,"f.....f f...... ...g... ..ggg.. ...g... ....... f.....f",[[3,"blue","column"],[37,"lemon","row"]]]
    ]],
    ["Vanilla Tasting Court 394","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",22,{"lemon":23,"mint":21},5,"",[[24,"lemon","burst"]]],
      ["Counter Order",22,{"lemon":21,"mint":18},5,"",[]],
      ["Sugar Glass",46,{"berry":20,"mint":18},6,"....... ff.gfff .f.f.f. ...g... .f.f.f. fffgfff .......",[]],
      ["Candy Assortment",27,{"berry":15,"violet":16,"mint":14},6,"",[]],
      ["Iced Edges",40,{"blue":24},6,".f...f. f.....f .ff.f.. ....... fff.ff. f.....f .f...f.",[[45,"blue","column"],[9,"berry","row"]]],
      ["Mixed Trays",33,{"mint":16,"berry":15,"lemon":12},6,"....... fffgfff .f.f.f. ...g... .f.f.f. ff.gfff .......",[[30,"mint","column"],[18,"berry","row"]]],
      ["Frosted Path",26,{"lemon":23},5,"....... ....... .ffffff ....... fffffff ....... .......",[]],
      ["Closing Order",29,{"violet":22,"orange":21},5,"...f... ...ff.. ..fff.. .f.gff. ..fff.. ...f... ...f...",[[25,"violet","column"],[24,"orange","row"]]]
    ]],
    ["Violet Orchard Court 395","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",19,{"berry":23},5,"....... .f..... ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Candy Assortment",30,{"berry":14,"orange":18,"lemon":14},6,"",[]],
      ["Counter Order",28,{"orange":23,"mint":22},5,"",[]],
      ["Iced Edges",23,{"berry":22},5,"...f... .ff.ff. f..f..f ff...f. f..f..f .ff.fff ...f...",[[24,"berry","burst"]]],
      ["Special Delivery",21,{"orange":23,"violet":17},5,"",[[3,"orange","column"],[37,"violet","row"]]],
      ["Sugar Glass",26,{"mint":23,"lemon":17},5,".....f. ...fgf. ...f.f. ..fgf.. .f.f... .fgf... .......",[[24,"mint","burst"]]],
      ["Mixed Trays",31,{"mint":18,"violet":16,"lemon":10},5,".....f. .f.fff. .g...g. .f.g.f. .g...g. .fffff. .......",[[17,"mint","burst"],[24,"violet","burst"]]],
      ["Closing Order",35,{"mint":27,"lemon":18},5,"f.....f ....... ...g... ..ggg.. ...g... ......f f.....f",[[17,"mint","burst"],[24,"lemon","burst"]]]
    ]],
    ["Wafer Quay 396","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",32,{"mint":21,"lemon":19},6,"",[[23,"mint","burst"],[24,"lemon","burst"]]],
      ["Iced Edges",27,{"berry":24},6,".f...f. ..f.f.. .fff... ..fff.. .f.f.f. ..f.f.. .f...f.",[]],
      ["Candy Assortment",27,{"violet":15,"lemon":15,"orange":11},5,"",[]],
      ["Frosted Path",26,{"orange":24},5,"....... ...f.f. .....f. ...fff. ...f... .f.f... .f.....",[]],
      ["Counter Order",26,{"berry":26,"mint":21},5,"",[]],
      ["Mixed Trays",34,{"orange":14,"mint":13,"blue":13},6,"f...... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[23,"orange","burst"],[24,"mint","burst"]]],
      ["Sugar Glass",27,{"orange":18,"violet":16},5,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. ...f...",[]],
      ["Closing Order",44,{"lemon":26,"mint":18},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .ffg.f. ..fff..",[[24,"lemon","burst"]]]
    ]],
    ["Walnut Orchard Court 397","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",18,{"berry":25,"violet":22},4,"",[]],
      ["Frosted Path",21,{"violet":24},4,"....... .f..... ..f.f.. ...f... ..f.f.. .ff..f. .......",[]],
      ["Candy Assortment",27,{"lemon":14,"violet":17,"orange":16},5,"",[]],
      ["Sugar Glass",30,{"lemon":21,"violet":16},6,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[24,"lemon","burst"]]],
      ["Special Delivery",18,{"berry":22,"violet":17},5,"",[[25,"berry","burst"],[24,"violet","burst"]]],
      ["Iced Edges",23,{"orange":23},5,"ff...f. f.....f .f..ff. ....... .ff.ff. f.....f .f...f.",[[23,"orange","burst"],[25,"lemon","burst"]]],
      ["Mixed Trays",33,{"lemon":14,"mint":16,"violet":14},5,"..f.... ..gfg.. .ff.ff. .g...g. .ff.ff. ..g.g.. .......",[[32,"lemon","column"],[16,"mint","row"]]],
      ["Closing Order",31,{"violet":25,"orange":22},5,"....... ..fgf.. .gf.fg. .ff..f. .g..fg. ..fgf.. .......",[[32,"violet","row"],[16,"orange","column"]]]
    ]],
    ["Willow Quay 398","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",21,{"lemon":25,"orange":20},5,"",[[31,"lemon","column"],[24,"orange","burst"]]],
      ["Counter Order",22,{"mint":23,"violet":22},5,"",[]],
      ["Sugar Glass",32,{"berry":23,"lemon":18},6,".f...f. .ff.ff. .ff..f. .gfgfg. .....f. .ff.ff. .f...f.",[]],
      ["Candy Assortment",31,{"berry":14,"lemon":16,"violet":12},6,"",[]],
      ["Iced Edges",23,{"mint":23},5,".f...f. ..f.f.. .f.f.f. ..fff.. .f.f.f. ....f.. .f...f.",[[24,"mint","rainbow"]]],
      ["Mixed Trays",31,{"mint":18,"orange":15,"lemon":14},5,"....... ..gfg.. .f..ff. .g...g. .ff.ff. ..gfg.. ....f..",[[25,"mint","row"],[24,"orange","burst"]]],
      ["Frosted Path",21,{"berry":20},4,"....... ..f.f.. .f...f. .f...f. .f...f. ..fff.. ...f...",[]],
      ["Closing Order",31,{"orange":27,"lemon":20},6,"....... fffgfff .f.f.f. ...g... .f.f.f. fffgff. ......f",[[25,"orange","row"],[32,"lemon","rainbow"]]]
    ]],
    ["Winter Tasting Court 399","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",23,{"lemon":21},5,"....... .f...f. ..f.f.. ..ff... ..f.f.. .f...f. .......",[]],
      ["Candy Assortment",26,{"violet":18,"orange":18,"lemon":15},5,"",[]],
      ["Counter Order",25,{"orange":25,"berry":19},5,"",[]],
      ["Iced Edges",32,{"berry":23},5,"f.....f .f...f. ..f.f.. ....... ..f.f.. f....f. f.....f",[]],
      ["Special Delivery",22,{"mint":23,"lemon":17},5,"",[[24,"mint","burst"]]],
      ["Sugar Glass",34,{"orange":23,"lemon":16},6,"....... ...fgf. ...f.f. ..fg.f. .f.f... .fgf... .......",[[21,"orange","row"],[33,"lemon","column"]]],
      ["Mixed Trays",33,{"lemon":16,"blue":15,"orange":14},6,"f.....f ....... ...g... ..ggg.. ...g... f...... f.....f",[[23,"lemon","burst"],[25,"blue","burst"]]],
      ["Closing Order",31,{"mint":26,"orange":20},5,"....... f.f.f.. fg.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[32,"mint","row"],[16,"orange","column"]]]
    ]],
    ["Zest Quay 400","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",24,{"mint":23,"violet":17},5,"",[]],
      ["Sugar Glass",36,{"berry":23,"orange":17},6,"..fff.. .f.g.f. .....f. f.g.g.f .f...f. .f.g.f. ..fff..",[[18,"berry","row"],[30,"orange","column"]]],
      ["Special Delivery",19,{"berry":24,"lemon":21},5,"",[[31,"berry","column"],[24,"lemon","burst"]]],
      ["Frosted Path",19,{"lemon":20},5,"..fff.. ..fff.. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Mixed Trays",32,{"violet":18,"berry":12,"lemon":14},5,"...f... ..fgf.. .gf.gf. f..ff.f .gf.fg. ..fgf.. ...f...",[[25,"violet","column"],[24,"berry","row"]]],
      ["Iced Edges",36,{"blue":25},6,"....... ....... fffffff ....... ffff.ff .....f. .......",[]],
      ["Candy Assortment",30,{"violet":16,"berry":13,"orange":14},6,"",[]],
      ["Closing Order",34,{"lemon":25,"blue":18},6,"f.....f ....... ...g... ..ggg.. ...g... ....... ......f",[[24,"lemon","burst"]]]
    ]],
    ["Amber Arcade 401","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",16,{"berry":20,"lemon":19},4,"",[]],
      ["Frosted Path",25,{"violet":22},5,"....... ....... fffffff ....... fffffff ....... .......",[]],
      ["Candy Assortment",30,{"blue":19,"mint":17,"lemon":15},6,"",[]],
      ["Sugar Glass",25,{"lemon":21,"violet":17},5,"...f... ....... ..fff.. .ffgfff ..fff.. ...f... ...f...",[]],
      ["Special Delivery",26,{"lemon":25,"orange":18},5,"",[[24,"lemon","burst"]]],
      ["Iced Edges",44,{"lemon":25},6,"..fff.. ..f.f.. ....... ..ffff. ....... ..f.f.. ..fff..",[[24,"lemon","rainbow"]]],
      ["Mixed Trays",36,{"berry":18,"orange":14,"mint":10},6,"...f... .ff.ff. f..g..f fg.f.gf f..g..f .ff..f. ...f...",[[17,"berry","row"],[24,"orange","column"]]],
      ["Closing Order",33,{"orange":23,"lemon":22},6,"...f... ....f.. ..fff.. .ffgff. ..fff.. ...f... ...f...",[[17,"orange","burst"],[31,"lemon","burst"]]]
    ]],
    ["Apricot Arbor 402","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",20,{"violet":25,"mint":18},5,"",[[31,"violet","burst"],[24,"mint","burst"]]],
      ["Counter Order",24,{"mint":27,"lemon":18},5,"",[]],
      ["Sugar Glass",30,{"berry":23,"lemon":15},6,".f...f. .ff.fff .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[31,"berry","column"],[24,"lemon","burst"]]],
      ["Candy Assortment",31,{"berry":18,"orange":14,"blue":11},6,"",[]],
      ["Iced Edges",37,{"violet":26},6,".f...f. f.....f .ff.ff. .....f. .ff.ff. f.....f .f...f.",[]],
      ["Mixed Trays",32,{"mint":18,"violet":17,"berry":12},5,"....... ...f... f.fff.. fffgfff ..f.f.. ...f... .......",[[3,"mint","column"],[39,"violet","row"]]],
      ["Frosted Path",26,{"berry":21},5,"....... .....f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Closing Order",33,{"blue":25,"lemon":22},6,"...f... ...f... ..fff.. .ffgff. ..fff.. ...f... ...f...",[[24,"blue","rainbow"]]]
    ]],
    ["Berry Arcade 403","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",22,{"lemon":24},5,"..f.f.. ..f.f.. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Candy Assortment",28,{"lemon":16,"orange":18,"berry":12},5,"",[]],
      ["Counter Order",24,{"mint":25,"orange":19},5,"",[]],
      ["Iced Edges",22,{"violet":23},5,"f.....f ...f... ...f... ..fff.. ...f... ....... f.....f",[[17,"violet","column"],[24,"mint","burst"]]],
      ["Special Delivery",23,{"violet":23,"orange":21},6,"",[[17,"violet","burst"],[24,"orange","burst"]]],
      ["Sugar Glass",45,{"violet":21,"berry":16},6,"...f... ..fgf.. .fg.fg. f..f..f .gf.fg. ..fgff. ...f...",[]],
      ["Mixed Trays",33,{"mint":13,"berry":17,"lemon":10},6,"...f... .ff.ff. f..g... fg...gf f..g.ff .ff.ff. ...f...",[[17,"mint","row"],[24,"berry","column"]]],
      ["Closing Order",43,{"lemon":25,"violet":19},6,"...f... ..g.g.. .ff.ff. fg.f.g. .ff.gf. ..g.f.. ...f...",[[31,"lemon","row"],[24,"violet","column"]]]
    ]],
    ["Buttercup Arbor 404","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",20,{"mint":21,"berry":20},4,"",[]],
      ["Sugar Glass",35,{"lemon":19,"berry":18},6,"....... fffgfff ...f.f. ...g... .f.f.f. fffgfff ..f....",[[3,"lemon","column"],[37,"berry","row"]]],
      ["Special Delivery",19,{"lemon":20,"orange":19},5,"",[[24,"lemon","rainbow"]]],
      ["Frosted Path",25,{"mint":24},5,"....... .ffff.. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Mixed Trays",37,{"blue":18,"orange":14,"mint":13},6,"....... ..gfg.. .fffff. .g...g. .f..ff. ..gfg.. .......",[[25,"blue","burst"],[23,"orange","burst"]]],
      ["Iced Edges",28,{"blue":24},6,"....... ....... ff.f.ff f..f... ff.f.ff ....... .......",[[31,"blue","row"],[24,"orange","column"]]],
      ["Candy Assortment",30,{"berry":18,"blue":16,"mint":13},6,"",[]],
      ["Closing Order",29,{"mint":24,"lemon":21},5,"....... ..gfg.. .fffff. .g...g. .ff..f. ..gfg.. .......",[[25,"mint","row"],[24,"lemon","burst"]]]
    ]],
    ["Cane Canal Steps 405","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",28,{"berry":22,"orange":17},6,"",[[24,"berry","rainbow"]]],
      ["Iced Edges",22,{"orange":23},5,"...f... .ff.fff f..f..f ff...ff f..f..f .ff.ff. ...f...",[[25,"orange","row"],[18,"lemon","rainbow"]]],
      ["Candy Assortment",27,{"blue":18,"mint":15,"orange":11},6,"",[]],
      ["Frosted Path",22,{"orange":21},5,"....... .f..ff. ....f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Counter Order",25,{"violet":25,"orange":22},5,"",[]],
      ["Mixed Trays",34,{"orange":16,"berry":15,"blue":11},6,"....... .fgfgf. .f...f. .f.g.f. .f...f. .fgfgf. .......",[[24,"orange","rainbow"]]],
      ["Sugar Glass",40,{"lemon":18,"mint":13},6,".f...f. ..g.g.. ...f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[]],
      ["Closing Order",29,{"mint":25,"blue":20},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f... ..g.g.. .f...f.",[[31,"mint","burst"],[24,"blue","burst"]]]
    ]],
    ["Cherry Arbor 406","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",21,{"orange":22,"mint":16},5,"",[[17,"orange","column"],[24,"mint","burst"]]],
      ["Counter Order",31,{"violet":27,"orange":19},5,"",[]],
      ["Sugar Glass",30,{"blue":21,"violet":14},6,"....... .fgfgf. .f..... .f.g.f. .ff..f. .fgfgf. .......",[[31,"blue","burst"],[17,"violet","burst"]]],
      ["Candy Assortment",28,{"violet":16,"mint":15,"orange":12},6,"",[]],
      ["Iced Edges",25,{"berry":25},5,"f.....f ....... ...f... ..fff.. ...f... ....... ......f",[]],
      ["Mixed Trays",37,{"orange":14,"berry":17,"mint":10},6,"....... .fgfg.. ..f.ff. .g...g. .ff.ff. ..gfg.. .......",[[31,"orange","row"],[24,"berry","column"]]],
      ["Frosted Path",26,{"violet":22},5,"....... ..fff.. .f..f.. .f...f. .f...f. ..fff.. .......",[]],
      ["Closing Order",50,{"mint":23,"berry":19},6,"...f... ..fgf.. .gf.gf. f..f..f .gf.fg. ..fgf.. ...f...",[[24,"mint","burst"]]]
    ]],
    ["Cinnamon Canal Steps 407","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",26,{"berry":20},5,"....... ..fff.. .f..ff. .f..... .f...f. ..fff.. .......",[]],
      ["Candy Assortment",26,{"violet":15,"lemon":16,"mint":12},5,"",[]],
      ["Counter Order",22,{"orange":24,"lemon":18},5,"",[]],
      ["Iced Edges",31,{"violet":22},6,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..fff.. ..f.f..",[[25,"violet","burst"],[23,"blue","burst"]]],
      ["Special Delivery",36,{"orange":25,"berry":16},6,"",[[31,"orange","row"],[24,"berry","column"]]],
      ["Sugar Glass",30,{"mint":21,"berry":15},6,"....... ..g.g.. .fffff. fg.f.gf .fg.ff. ..f.g.. ...f...",[]],
      ["Mixed Trays",49,{"violet":16,"mint":15,"berry":14},6,"..ff... ..fgf.. .gf.gf. f..f..f .gf.fg. ..fgf.. ...f...",[[17,"violet","burst"],[31,"mint","burst"]]],
      ["Closing Order",30,{"violet":25,"berry":18},6,"....... .fgf... .f.f... ..fgf.. ...f.f. ...fg.. ...f...",[[31,"violet","column"],[24,"berry","burst"]]]
    ]],
    ["Citrus Arcade 408","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",25,{"orange":25,"lemon":21},5,"",[]],
      ["Sugar Glass",35,{"lemon":19,"mint":17},6,"...f... ..g.f.. .ff.gf. fg.f.gf .ff.ff. ..g.g.. ...f...",[]],
      ["Special Delivery",24,{"mint":24,"violet":17},5,"",[[24,"mint","rainbow"]]],
      ["Frosted Path",20,{"orange":19},5,"....... .....ff ......f ff.fff. ....... ..ff... .......",[]],
      ["Mixed Trays",31,{"orange":13,"berry":12,"mint":12},5,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[25,"orange","row"],[18,"berry","rainbow"]]],
      ["Iced Edges",24,{"violet":23},5,"..f.f.. ..f.f.. ..f.f.. ..f.ff. ..f.f.. ..f.f.. ..f.f..",[[24,"violet","burst"]]],
      ["Candy Assortment",27,{"mint":16,"orange":14,"blue":14},6,"",[]],
      ["Closing Order",30,{"violet":24,"mint":19},5,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[[32,"violet","row"],[16,"mint","column"]]]
    ]],
    ["Clover Canal Steps 409","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",33,{"lemon":24,"blue":19},6,"",[[24,"lemon","rainbow"]]],
      ["Iced Edges",33,{"mint":24},6,"f.....f .f...f. ..f.f.. ....... ..f.... .f...f. f.....f",[]],
      ["Candy Assortment",27,{"mint":16,"lemon":14,"orange":16},5,"",[]],
      ["Frosted Path",20,{"berry":21},5,"....f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Counter Order",22,{"orange":21,"berry":18},5,"",[]],
      ["Mixed Trays",35,{"orange":16,"violet":13,"lemon":12},6,"......f ....... ...g... ..ggg.. ...g... ....... f.....f",[[31,"orange","burst"],[24,"violet","burst"]]],
      ["Sugar Glass",28,{"berry":18,"lemon":13},6,"....... .fgfgf. .f...f. .f.gff. .f...f. ..gfgf. .......",[[24,"berry","burst"]]],
      ["Closing Order",30,{"lemon":25,"violet":18},6,"...f.f. .ff.ff. f..g..f fg...g. f..g..f .ff.ff. ...f...",[[16,"lemon","column"],[32,"violet","row"]]]
    ]],
    ["Cocoa Arcade 410","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",29,{"berry":24,"orange":17},5,"",[]],
      ["Frosted Path",29,{"mint":24},5,"....... .f...f. .ff.f.. ....... ..f.f.. .f...f. .......",[]],
      ["Candy Assortment",29,{"orange":17,"lemon":13,"violet":13},6,"",[]],
      ["Sugar Glass",30,{"violet":18,"orange":17},6,"....... .fgfgf. .....ff .f.g.f. .f...f. .fgfgf. .......",[]],
      ["Special Delivery",21,{"berry":23,"violet":16},5,"",[[31,"berry","burst"],[24,"violet","burst"]]],
      ["Iced Edges",25,{"lemon":26},5,"....... ....... ff.f.ff f.ff..f f..f.ff ....... .......",[]],
      ["Mixed Trays",36,{"lemon":13,"violet":14,"orange":15},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...ff .f.g.f. ..fff..",[[23,"lemon","burst"],[24,"violet","burst"]]],
      ["Closing Order",36,{"mint":22,"violet":20},6,"....... fffgfff .f.f.f. ...g... ff.f.f. f.fgfff .......",[[45,"mint","column"],[9,"violet","row"]]]
    ]],
    ["Cream Arbor 411","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",27,{"violet":19},5,"....... ..fff.. .f.f.f. .f...f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",25,{"mint":18,"orange":13,"violet":12},5,"",[]],
      ["Counter Order",28,{"berry":24,"lemon":22},5,"",[]],
      ["Iced Edges",28,{"violet":24},5,"....... .....f. fffffff ....... fffffff ....... .......",[[18,"violet","row"],[30,"lemon","column"]]],
      ["Special Delivery",19,{"violet":25,"mint":18},5,"",[[17,"violet","burst"],[24,"mint","burst"]]],
      ["Sugar Glass",45,{"violet":21,"berry":17},6,"..fff.. ...g.f. .f...f. f.g.g.f .f..ff. .f.g.f. ..fff..",[]],
      ["Mixed Trays",34,{"lemon":17,"mint":15,"berry":12},5,"....... ..gfg.. .f..ff. .g...gf .ff.ff. ..gfg.. .......",[[25,"lemon","burst"],[23,"mint","burst"]]],
      ["Closing Order",27,{"lemon":26,"berry":22},5,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[[31,"lemon","burst"],[17,"berry","burst"]]]
    ]],
    ["Fig Arcade 412","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",23,{"orange":19,"mint":21},5,"",[]],
      ["Sugar Glass",37,{"violet":21,"berry":13},6,"....... ...fff. ...f.g. .ffgf.. .g.f... .ff.... .......",[]],
      ["Special Delivery",29,{"violet":22,"orange":17},6,"",[[31,"violet","burst"],[17,"orange","burst"]]],
      ["Frosted Path",21,{"berry":19},4,"....... ff...f. ..f.f.. ...f... ..f.f.. .....f. .......",[]],
      ["Mixed Trays",54,{"berry":13,"blue":13,"orange":15},6,"ff...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[30,"berry","column"],[18,"blue","row"]]],
      ["Iced Edges",28,{"blue":22},6,".f...f. f.f.f.. ..f.f.. ....... ..f.f.. f.f.f.f .ff..f.",[[17,"blue","column"],[24,"mint","burst"]]],
      ["Candy Assortment",26,{"violet":14,"berry":13,"orange":13},5,"",[]],
      ["Closing Order",28,{"violet":23,"lemon":18},5,".f...f. ..g.g.. ...f.f. ..fgff. .f.f.f. ..g.g.. .f...f.",[[25,"violet","row"],[24,"lemon","burst"]]]
    ]],
    ["Ginger Arbor 413","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",21,{"lemon":24,"orange":20},5,"",[[17,"lemon","row"],[24,"orange","column"]]],
      ["Iced Edges",30,{"violet":25},6,"....... f.f.f.f .f.f... ..fff.. .f.f.f. f.fff.f .......",[]],
      ["Candy Assortment",27,{"violet":17,"orange":15,"mint":14},5,"",[]],
      ["Frosted Path",21,{"violet":22},5,"....... ....... ff.f..f f..ff.f ff.f.ff ....... .......",[]],
      ["Counter Order",21,{"orange":21,"violet":21},5,"",[]],
      ["Mixed Trays",35,{"mint":13,"lemon":14,"orange":10},5,"....... ..fgf.. .gf.fg. .f...f. .gf.fgf ..fgf.. .......",[[17,"mint","column"],[24,"lemon","burst"]]],
      ["Sugar Glass",27,{"orange":18,"lemon":15},5,"..f.... ..fgf.. .gf.fg. f..f..f .gf.gf. ..fgf.. ...f...",[]],
      ["Closing Order",30,{"orange":25,"violet":18},6,"...f... ..f.g.. .fgfff. fg.f.gf .ff.ff. ..g.g.. ...f...",[[23,"orange","row"],[24,"violet","burst"]]]
    ]],
    ["Golden Canal Steps 414","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",22,{"mint":24,"orange":21},5,"",[]],
      ["Frosted Path",23,{"violet":24},5,"....... ..fff.. .f..ff. .....f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",27,{"berry":14,"orange":14,"violet":11},5,"",[]],
      ["Sugar Glass",26,{"lemon":23,"orange":15},5,"f.....f ....... ...gf.. ..ggg.. ...g... ....... ......f",[]],
      ["Special Delivery",31,{"orange":20,"berry":17},6,"",[[45,"orange","column"],[9,"berry","row"]]],
      ["Iced Edges",38,{"blue":22},6,"f.....f ....... ...f... ..fff.. ..ff... ....... f.....f",[]],
      ["Mixed Trays",31,{"lemon":14,"berry":17,"violet":13},5,".f...f. ..g.g.. .fff.f. ..fg... .f.f.f. ..g.g.. .f...f.",[[17,"lemon","burst"],[24,"berry","burst"]]],
      ["Closing Order",51,{"violet":24,"blue":22},6,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. .ffgf.. .......",[[24,"violet","burst"]]]
    ]],
    ["Grape Arbor 415","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",24,{"lemon":22,"berry":21},6,"",[[23,"lemon","row"],[30,"berry","rainbow"]]],
      ["Counter Order",21,{"lemon":24,"mint":17},5,"",[]],
      ["Sugar Glass",33,{"violet":23,"berry":17},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. .ffff..",[]],
      ["Candy Assortment",28,{"mint":16,"blue":15,"violet":14},6,"",[]],
      ["Iced Edges",35,{"mint":24},6,"...f... .ff.ff. f..f..f fff..ff f..f..f .ff.ff. ...f...",[]],
      ["Mixed Trays",36,{"blue":18,"violet":15,"mint":10},6,".f..ff. .f..ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[17,"blue","column"],[24,"violet","burst"]]],
      ["Frosted Path",24,{"orange":19},5,"....... .f...f. ....f.. ..ff... ..f.f.. .f...f. .......",[]],
      ["Closing Order",32,{"lemon":27,"violet":22},6,"...f... ...f... ..fff.. .ffgff. ...ff.. ...f... ...f...",[[25,"lemon","column"],[24,"violet","row"]]]
    ]],
    ["Guava Canal Steps 416","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",26,{"berry":22,"mint":19},5,"",[]],
      ["Sugar Glass",48,{"lemon":23,"blue":16},6,"...f... .ff.fff f..g..f fg...gf f..g..f .ff.ff. ...f...",[[25,"lemon","row"],[24,"blue","burst"]]],
      ["Special Delivery",20,{"orange":22,"lemon":20},5,"",[[25,"orange","row"],[18,"lemon","rainbow"]]],
      ["Frosted Path",24,{"berry":20},5,"..f.f.. ....f.. ..f.f.. ..f.f.. ..f.f.. .ff.f.. ..f.f..",[]],
      ["Mixed Trays",31,{"lemon":14,"orange":16,"berry":13},5,"....... ..gfg.. .ff.ff. .g...g. .f..ff. ..gfg.. .......",[[25,"lemon","row"],[32,"orange","rainbow"]]],
      ["Iced Edges",39,{"mint":22},6,".f..... f.....f .ff.ff. ....... .ff.ff. f.....f .ff..f.",[]],
      ["Candy Assortment",29,{"blue":18,"mint":18,"orange":11},6,"",[]],
      ["Closing Order",29,{"lemon":26,"orange":22},5,"....... ....ff. ...f.g. .ffgff. .g.f... .f..... .......",[[18,"lemon","column"],[30,"orange","row"]]]
    ]],
    ["Honey Arcade 417","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",20,{"mint":22,"orange":19},5,"",[[45,"mint","column"],[9,"orange","row"]]],
      ["Iced Edges",32,{"lemon":25},6,"....... ...f... ff.f.ff f..f..f ff.f.ff ....... .......",[]],
      ["Candy Assortment",29,{"orange":19,"berry":14,"violet":11},5,"",[]],
      ["Frosted Path",20,{"orange":21},5,"....... .ffff.. ....... ff.fff. ....... .....ff .......",[]],
      ["Counter Order",24,{"lemon":23,"violet":19},5,"",[]],
      ["Mixed Trays",33,{"violet":15,"orange":14,"lemon":11},5,"f.....f ....... ...gf.. ..ggg.. ...g... ....... f.....f",[[24,"violet","burst"]]],
      ["Sugar Glass",26,{"mint":23,"berry":18},5,"...f.f. .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[23,"mint","row"],[24,"berry","burst"]]],
      ["Closing Order",29,{"lemon":24,"berry":18},6,".f...f. .ff.ff. .ff..f. .gfgfg. .f...f. .ff.ff. .f.....",[[17,"lemon","column"],[18,"berry","rainbow"]]]
    ]],
    ["Juniper Canal Steps 418","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",18,{"mint":20,"violet":18},4,"",[]],
      ["Frosted Path",21,{"berry":20},4,"....... ....... fffffff ....f.. .ffffff ....... .......",[]],
      ["Candy Assortment",29,{"orange":18,"berry":16,"blue":16},6,"",[]],
      ["Sugar Glass",33,{"lemon":21,"orange":18},6,"....... ...fgf. ...f.f. ..fgf.. .f.f... .fgf... .......",[[24,"lemon","rainbow"]]],
      ["Special Delivery",25,{"violet":25,"berry":16},5,"",[[30,"violet","column"],[18,"berry","row"]]],
      ["Iced Edges",32,{"mint":22},6,"..ff... ..f.f.. ....... ..fff.. ....... ..f.f.. .ffff..",[[23,"mint","column"],[24,"lemon","row"]]],
      ["Mixed Trays",35,{"blue":17,"orange":15,"berry":14},6,".....f. ..g.g.. .f.f.f. ..fgf.. .fff.f. ..g.g.. .f...f.",[[3,"blue","column"],[39,"orange","row"]]],
      ["Closing Order",27,{"berry":26,"mint":17},5,"....... ....ff. ...f.g. .ffgff. .g.f... fff.... .......",[[25,"berry","row"],[24,"mint","burst"]]]
    ]],
    ["Lavender Arcade 419","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",24,{"lemon":23,"violet":20},6,"",[[17,"lemon","column"],[24,"violet","burst"]]],
      ["Counter Order",22,{"mint":24,"lemon":20},5,"",[]],
      ["Sugar Glass",29,{"lemon":20,"orange":13},6,"..f.... .fffff. .g...g. .f.g.f. .g...g. ..ffff. .......",[]],
      ["Candy Assortment",31,{"mint":15,"lemon":18,"violet":15},6,"",[]],
      ["Iced Edges",21,{"lemon":21},5,".....f. f.f.f.f ..f.f.. ..f.... ..f.f.. f.f.f.f .f...f.",[[23,"lemon","column"],[24,"mint","row"]]],
      ["Mixed Trays",34,{"berry":13,"violet":13,"orange":14},6,"....... f.f.f.f .g.ffg. ..fgf.. .g.f.g. f.f.f.f .......",[[31,"berry","burst"],[17,"violet","burst"]]],
      ["Frosted Path",25,{"berry":24},5,"....... .f...f. ..f.f.. ....... ..fff.. .f...f. .......",[]],
      ["Closing Order",27,{"berry":25,"orange":22},5,"....... .fgfgf. .f...f. .f.g.f. .f...f. .fgfg.. ..f....",[[24,"berry","burst"]]]
    ]],
    ["Lemon Arbor 420","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",22,{"mint":22},5,"....... ....... fffffff ....... fffffff .....f. .......",[]],
      ["Candy Assortment",28,{"berry":15,"mint":13,"violet":16},5,"",[]],
      ["Counter Order",26,{"berry":24,"violet":21},5,"",[]],
      ["Iced Edges",36,{"blue":23},6,"....... ....... ff.f..f f..f..f ff.f.ff .....f. .......",[[24,"blue","rainbow"]]],
      ["Special Delivery",26,{"blue":24,"violet":16},6,"",[[24,"blue","burst"]]],
      ["Sugar Glass",28,{"orange":23,"berry":13},5,"....... fffgfff .f.f.f. ...g... .f.f..f fffgfff .......",[]],
      ["Mixed Trays",35,{"mint":16,"orange":13,"blue":14},6,"..f.... fffgfff .f.f... ...g... .f.f.f. fffgfff .......",[[16,"mint","column"],[32,"orange","row"]]],
      ["Closing Order",37,{"mint":24,"berry":21},6,"....f.. f.f.f.f .g.f.g. ...gf.. .g.f.g. f.f.f.f .......",[[24,"mint","rainbow"]]]
    ]],
    ["Lilac Arcade 421","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",32,{"berry":20,"mint":20},6,"",[[25,"berry","column"],[24,"mint","row"]]],
      ["Iced Edges",28,{"mint":21},6,"....... f.f.f.f .f.f.f. ..fff.. .f.f.f. f.f.f.f .......",[]],
      ["Candy Assortment",28,{"lemon":16,"violet":14,"orange":16},5,"",[]],
      ["Frosted Path",26,{"violet":24},5,"..ffff. ..f.f.. ....... ..fff.. ....... ..f.f.. ..ff...",[]],
      ["Counter Order",22,{"mint":24,"violet":21},5,"",[]],
      ["Mixed Trays",36,{"violet":16,"orange":12,"blue":10},6,"....... .....f. ...f.g. .ffgff. .g.f... .ff.... .......",[[17,"violet","row"],[24,"orange","column"]]],
      ["Sugar Glass",28,{"orange":20,"lemon":17},5,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[24,"orange","rainbow"]]],
      ["Closing Order",34,{"violet":24,"lemon":22},5,"f.....f ....... ...g... ..ggg.. ...g... ....... f.....f",[[25,"violet","burst"],[23,"lemon","burst"]]]
    ]],
    ["Lime Arbor 422","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",23,{"violet":22,"orange":21},5,"",[]],
      ["Frosted Path",18,{"lemon":19},5,".f..... .f.ff.. ...f... ...f... .....f. ...f.f. ...f...",[]],
      ["Candy Assortment",30,{"lemon":15,"orange":18,"violet":15},6,"",[]],
      ["Sugar Glass",35,{"blue":21,"violet":14},6,"....... ..gfg.. .ff.ff. .gf..g. ..f.ff. ..gfg.. .......",[[23,"blue","burst"],[25,"violet","burst"]]],
      ["Special Delivery",20,{"blue":21,"orange":21},6,"",[[25,"blue","row"],[32,"orange","rainbow"]]],
      ["Iced Edges",31,{"violet":22},6,"....... f.f.f.f .f.f.f. ..fff.. .f.f.f. f.f.f.f .......",[[17,"violet","burst"],[31,"berry","burst"]]],
      ["Mixed Trays",35,{"mint":13,"violet":13,"orange":13},6,"f.....f ....... ...g... ..ggg.. ...gf.. ....... f.....f",[[17,"mint","row"],[24,"violet","column"]]],
      ["Closing Order",31,{"violet":25,"mint":22},5,"....... ..fgff. .gf.fg. .f...f. .gf..g. ..fgf.. .......",[[17,"violet","column"],[18,"mint","rainbow"]]]
    ]],
    ["Maple Canal Steps 423","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",28,{"berry":25,"blue":21},6,"",[[17,"berry","burst"],[31,"blue","burst"]]],
      ["Counter Order",25,{"lemon":24,"violet":18},5,"",[]],
      ["Sugar Glass",46,{"blue":22,"orange":15},6,".f...f. .ff.ff. .f...f. .g.gfg. .f...f. .ff.ff. .f...f.",[]],
      ["Candy Assortment",31,{"lemon":19,"violet":18,"blue":13},6,"",[]],
      ["Iced Edges",24,{"orange":21},5,"....... f.f.f.f .f.f.f. .ffff.. ...f.f. f.f.f.f .......",[]],
      ["Mixed Trays",32,{"mint":18,"berry":13,"lemon":15},5,".f...f. .ff.ff. .....f. .gfgfg. .f...f. .ff.ff. .f...f.",[[30,"mint","row"],[18,"berry","column"]]],
      ["Frosted Path",25,{"violet":19},5,"....... ..fff.. .f...f. .f...f. .f.f.f. ..fff.. .......",[]],
      ["Closing Order",33,{"berry":23,"mint":19},6,"..fff.. ...g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[[17,"berry","column"],[24,"mint","burst"]]]
    ]],
    ["Melon Arbor 424","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",25,{"berry":24},5,"....... .fff... ..f.... ff.fff. ....... .....ff .......",[]],
      ["Candy Assortment",27,{"berry":19,"lemon":17,"mint":11},5,"",[]],
      ["Counter Order",26,{"lemon":24,"mint":19},5,"",[]],
      ["Iced Edges",39,{"blue":25},6,".f...f. f.....f f.f.ff. ....... .ff.ff. f.....f .f...f.",[]],
      ["Special Delivery",21,{"mint":25,"lemon":18},5,"",[[24,"mint","burst"]]],
      ["Sugar Glass",37,{"lemon":22,"berry":18},6,"....... fffgfff .f.f.f. ...g... .f.f.f. fffgff. .......",[[45,"lemon","column"],[9,"berry","row"]]],
      ["Mixed Trays",35,{"violet":13,"mint":15,"berry":15},6,"....... ...f... ..f.f.. fffgfff ..fff.. ...f... .......",[[23,"violet","row"],[24,"mint","burst"]]],
      ["Closing Order",31,{"mint":22,"berry":18},5,"....... fffgf.f .f.f.f. ...g... .f.f.f. fffgfff .......",[[17,"mint","row"],[24,"berry","column"]]]
    ]],
    ["Mint Canal Steps 425","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",22,{"violet":22,"lemon":18},5,"",[]],
      ["Sugar Glass",30,{"violet":19,"orange":13},6,"...f... ...f... ..fff.. .ffgff. ...ff.. ...f... ...f...",[[25,"violet","column"],[24,"orange","row"]]],
      ["Special Delivery",24,{"orange":20,"mint":16},6,"",[[3,"orange","column"],[37,"mint","row"]]],
      ["Frosted Path",19,{"lemon":20},5,"....... .fff... .....f. ff..ff. ....... .....ff .......",[]],
      ["Mixed Trays",31,{"orange":18,"lemon":12,"mint":13},5,"....... .fgfgf. .f...f. .f.g.f. .f...f. .fgfgf. .......",[[25,"orange","column"],[24,"lemon","row"]]],
      ["Iced Edges",49,{"orange":22},6,"f.....f ....... ...ff.. ..ff... ...f... ....... f.....f",[[45,"orange","column"],[11,"violet","row"]]],
      ["Candy Assortment",29,{"orange":17,"mint":16,"berry":11},5,"",[]],
      ["Closing Order",33,{"blue":24,"lemon":19},6,"....... .fgf... .f.f... ..fgff. ...f.f. ...fgf. .......",[[23,"blue","burst"],[24,"lemon","burst"]]]
    ]],
    ["Mulberry Arcade 426","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",18,{"berry":21,"lemon":20},4,"",[]],
      ["Frosted Path",20,{"berry":22},4,"....... ....... fffff.f f...... fffffff ....... .......",[]],
      ["Candy Assortment",27,{"orange":16,"blue":13,"lemon":14},6,"",[]],
      ["Sugar Glass",29,{"orange":21,"violet":17},6,"....... .ffgf.. .g..fg. .f...f. .gf.fg. ..fgf.. .......",[]],
      ["Special Delivery",23,{"lemon":20,"orange":16},6,"",[[17,"lemon","column"],[16,"orange","rainbow"]]],
      ["Iced Edges",26,{"blue":21},6,"....... f.f.f.f .f.f.f. ..fff.. .fff.f. f.f.f.f .......",[[17,"blue","column"],[24,"berry","burst"]]],
      ["Mixed Trays",32,{"orange":14,"lemon":17,"mint":15},5,".f...f. .ff.ff. .f...ff .gfgfg. .f...f. .ff.ff. .f...f.",[[16,"orange","row"],[32,"lemon","column"]]],
      ["Closing Order",29,{"mint":25,"violet":22},5,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f ......f",[[17,"mint","column"],[24,"violet","burst"]]]
    ]],
    ["Nectar Canal Steps 427","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",28,{"mint":22,"orange":20},6,"",[[24,"mint","rainbow"]]],
      ["Counter Order",27,{"mint":24,"lemon":21},5,"",[]],
      ["Sugar Glass",29,{"violet":21,"orange":14},6,"....... ..gfg.. .ff.f.. .g...g. .ff.ff. ..gfgf. .......",[[25,"violet","row"],[24,"orange","burst"]]],
      ["Candy Assortment",30,{"violet":15,"mint":14,"orange":16},6,"",[]],
      ["Iced Edges",24,{"orange":21},5,"...f... .f..ff. f..f..f ff...ff f..f..f .ff.ff. ...ff..",[]],
      ["Mixed Trays",41,{"mint":13,"lemon":14,"violet":12},6,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[18,"mint","column"],[30,"lemon","row"]]],
      ["Frosted Path",24,{"violet":21},5,"....... ......f ff.f.ff f..f..f ff.f.ff ....... .......",[]],
      ["Closing Order",33,{"blue":26,"lemon":19},6,"....... ...ff.. ..fff.. fffgfff ..fff.. ...f... .......",[[17,"blue","burst"],[24,"lemon","burst"]]]
    ]],
    ["Orange Arcade 428","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",18,{"lemon":19},5,"..f.f.. ..f.f.. ....f.. ..f.f.. .ff.f.. ..f.f.. ..f.f..",[]],
      ["Candy Assortment",30,{"violet":18,"orange":13,"berry":14},6,"",[]],
      ["Counter Order",22,{"orange":26,"mint":17},5,"",[]],
      ["Iced Edges",39,{"mint":23},6,"f.....f .f...f. ....f.. ....... ..f.f.. .f...f. f.....f",[]],
      ["Special Delivery",19,{"orange":23,"lemon":17},5,"",[[24,"orange","rainbow"]]],
      ["Sugar Glass",28,{"orange":21,"berry":18},6,"....... .ff.... .g.f... fffgf.. ...f.g. ....ff. .......",[[25,"orange","burst"],[23,"berry","burst"]]],
      ["Mixed Trays",38,{"lemon":18,"violet":14,"blue":10},6,"...f... ..fgf.. .fg.fg. f..f..f .g..fg. ..fgf.. ..ff...",[[24,"lemon","rainbow"]]],
      ["Closing Order",27,{"mint":22,"lemon":19},5,"....... ....... ..fff.. fffgfff ..fff.. ...f... .......",[[3,"mint","column"],[37,"lemon","row"]]]
    ]],
    ["Orchid Arbor 429","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",19,{"violet":19,"lemon":20},4,"",[]],
      ["Sugar Glass",28,{"blue":21,"mint":17},6,"...f... ..fgf.. .gf.fg. f..f... .fg.fg. ..fgf.. ...f...",[[31,"blue","burst"],[17,"mint","burst"]]],
      ["Special Delivery",27,{"mint":20,"orange":17},6,"",[[23,"mint","burst"],[25,"orange","burst"]]],
      ["Frosted Path",33,{"berry":23},5,"....... .f...f. ..f.f.. ...f... ....f.. .f...f. .......",[]],
      ["Mixed Trays",39,{"orange":16,"blue":17,"lemon":11},6,"....... ..ffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[25,"orange","burst"],[23,"blue","burst"]]],
      ["Iced Edges",38,{"violet":25},6,"....... f.f.f.f ff.f.f. ..f.f.. .f.f.f. f.f.f.f .......",[]],
      ["Candy Assortment",28,{"orange":17,"violet":15,"berry":12},5,"",[]],
      ["Closing Order",31,{"violet":25,"mint":20},5,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. .......",[[3,"violet","column"],[37,"mint","row"]]]
    ]],
    ["Peach Arcade 430","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",17,{"orange":22,"violet":20},5,"",[[17,"orange","column"],[18,"violet","rainbow"]]],
      ["Iced Edges",39,{"violet":22},6,"..fff.. .f.f.f. .f...f. f.f.f.f .f...f. .f.f.ff ..f.f..",[[31,"violet","burst"],[17,"mint","burst"]]],
      ["Candy Assortment",26,{"lemon":16,"mint":13,"berry":14},5,"",[]],
      ["Frosted Path",20,{"berry":22},5,"....... .....f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Counter Order",26,{"violet":24,"mint":22},5,"",[]],
      ["Mixed Trays",36,{"blue":16,"orange":15,"berry":11},6,"....... .ff.... .g.f... fffgff. ...f.g. ....f.. .......",[[25,"blue","burst"],[23,"orange","burst"]]],
      ["Sugar Glass",31,{"lemon":20,"berry":15},6,"...f... .fg.f.. .ff.gf. fg...gf .ff.ff. ..g.g.. ...f...",[]],
      ["Closing Order",29,{"mint":24,"orange":21},6,"...f... ..g.g.. .f.fff. fg.f.gf .fg.ff. ..f.g.. ...f...",[[31,"mint","burst"],[24,"orange","burst"]]]
    ]],
    ["Pear Arbor 431","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",29,{"berry":22,"violet":20},6,"",[[17,"berry","column"],[18,"violet","rainbow"]]],
      ["Counter Order",25,{"mint":25,"lemon":20},5,"",[]],
      ["Sugar Glass",29,{"lemon":18,"berry":13},5,"....... ..gfg.. ..f.ff. .g...gf .ff.ff. ..gfg.. .......",[[31,"lemon","row"],[24,"berry","column"]]],
      ["Candy Assortment",30,{"violet":17,"orange":17,"berry":14},6,"",[]],
      ["Iced Edges",26,{"blue":26},6,"..ff... ..f.f.. ....... ..fff.. ....f.. ..f.f.. ..fff..",[[17,"blue","column"],[24,"lemon","burst"]]],
      ["Mixed Trays",33,{"blue":17,"lemon":15,"violet":13},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .....f.",[[25,"blue","row"],[24,"lemon","burst"]]],
      ["Frosted Path",26,{"berry":20},5,"....... ..fff.. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Closing Order",28,{"lemon":23,"mint":20},5,".f...f. ..g.g.. .f.f.f. ...gf.. .f.f.f. ..g.g.. .f...f.",[[31,"lemon","row"],[24,"mint","column"]]]
    ]],
    ["Plum Canal Steps 432","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",18,{"violet":19},5,"..f.... ..fff.. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",29,{"blue":18,"orange":13,"lemon":14},6,"",[]],
      ["Counter Order",24,{"berry":23,"lemon":21},5,"",[]],
      ["Iced Edges",24,{"mint":22},6,"....... ....... ffffff. ....... fffffff .f..... .......",[[31,"mint","column"],[30,"violet","rainbow"]]],
      ["Special Delivery",26,{"orange":21,"berry":20},6,"",[[23,"orange","burst"],[24,"berry","burst"]]],
      ["Sugar Glass",41,{"berry":19,"lemon":18},6,"....... ..gfg.. .f..ff. .g...g. .ff.ff. ..gfg.. .......",[]],
      ["Mixed Trays",35,{"orange":17,"berry":15,"mint":15},6,"f.....f ....... ...g... ..ggg.. ...gf.. ....... ......f",[[25,"orange","column"],[24,"berry","row"]]],
      ["Closing Order",32,{"orange":24,"violet":22},6,"....... ...f... ..fff.f fffgfff ..ff... ...f... .......",[[17,"orange","row"],[24,"violet","column"]]]
    ]],
    ["Poppy Arbor 433","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",23,{"orange":22,"berry":18},5,"",[]],
      ["Sugar Glass",26,{"lemon":20,"orange":16},5,"...f... ...f... ..fff.. .ffgff. ..ffff. ...f... ...f...",[[21,"lemon","row"],[19,"orange","column"]]],
      ["Special Delivery",31,{"orange":22,"violet":21},6,"",[[16,"orange","row"],[32,"violet","column"]]],
      ["Frosted Path",19,{"orange":21},5,"....... .f..... ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Mixed Trays",34,{"orange":14,"violet":17,"lemon":10},6,"....... .ff.... .g..... .ffgff. ...f.g. ....ff. .....f.",[[17,"orange","burst"],[24,"violet","burst"]]],
      ["Iced Edges",25,{"berry":21},5,"....... ....... fffffff ....... fffffff ....... .......",[[17,"berry","burst"],[31,"orange","burst"]]],
      ["Candy Assortment",31,{"blue":18,"orange":13,"mint":13},6,"",[]],
      ["Closing Order",32,{"mint":27,"blue":21},6,"....... .fgfgf. .f..... ff.g.f. .f...f. .fgfgf. .......",[[21,"mint","row"],[33,"blue","column"]]]
    ]],
    ["Quince Canal Steps 434","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",21,{"violet":21,"berry":21},5,"",[[25,"violet","column"],[24,"berry","row"]]],
      ["Iced Edges",33,{"berry":25},6,"....... ....... fffffff ...f... fffffff ....... .......",[]],
      ["Candy Assortment",28,{"mint":16,"berry":16,"orange":11},5,"",[]],
      ["Frosted Path",24,{"lemon":21},5,"...f... .f.f... .f..... .f.f... ...f... ...f.ff .....f.",[]],
      ["Counter Order",19,{"mint":23,"violet":17},4,"",[]],
      ["Mixed Trays",42,{"blue":14,"orange":15,"mint":14},6,".f...f. .ff.ff. .f..... .gfgfg. .f...f. .ff.fff .f...f.",[[31,"blue","burst"],[17,"orange","burst"]]],
      ["Sugar Glass",42,{"orange":22,"violet":15},6,"..fff.. .f.g.ff .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[]],
      ["Closing Order",31,{"blue":26,"mint":20},6,"f.....f ....... ...g... ..ggg.. ...g... ...f... f.....f",[[24,"blue","rainbow"]]]
    ]],
    ["Raspberry Arcade 435","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",24,{"lemon":22,"berry":21},5,"",[]],
      ["Frosted Path",18,{"berry":21},5,".....f. ...f.f. ...f... .f.f... .f..... ...f... ...f...",[]],
      ["Candy Assortment",31,{"berry":16,"lemon":13,"violet":16},6,"",[]],
      ["Sugar Glass",32,{"lemon":21,"orange":14},5,"....... ...f... ..fff.. fffgf.f ..fff.. ...f... .......",[]],
      ["Special Delivery",18,{"berry":20,"violet":21},5,"",[[17,"berry","column"],[24,"violet","burst"]]],
      ["Iced Edges",26,{"violet":25},5,"....ff. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Mixed Trays",36,{"lemon":14,"blue":13,"violet":10},6,"....... ...f... ..fff.. fffgfff ..f.ff. ...f... .......",[[17,"lemon","row"],[24,"blue","column"]]],
      ["Closing Order",47,{"blue":25,"berry":19},6,"f...... ....... ...gf.. ..ggg.. ...g... ....... f.....f",[[24,"blue","rainbow"]]]
    ]],
    ["Rose Canal Steps 436","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",19,{"lemon":23},5,"....... .f...f. .ff.f.. ...f... ..f.... .f...f. .......",[]],
      ["Candy Assortment",30,{"violet":16,"mint":16,"blue":13},6,"",[]],
      ["Counter Order",21,{"berry":25,"orange":17},5,"",[]],
      ["Iced Edges",45,{"violet":25},6,"f.....f .....f. ..f.f.. ....... ..f.f.. .f...f. f.....f",[[24,"violet","rainbow"]]],
      ["Special Delivery",21,{"violet":24,"lemon":16},5,"",[[31,"violet","column"],[30,"lemon","rainbow"]]],
      ["Sugar Glass",32,{"orange":21,"blue":15},6,"..fff.. .f.g.f. .....f. f.g.g.f .f...f. .f.g.ff ..fff..",[[17,"orange","burst"],[31,"blue","burst"]]],
      ["Mixed Trays",33,{"orange":16,"mint":13,"lemon":15},5,".f..... .ff.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[23,"orange","column"],[24,"mint","row"]]],
      ["Closing Order",43,{"berry":22,"violet":21},6,".f...f. ..g.g.. ...f.f. ..fgf.. .f.f.f. ..g.gf. .f...f.",[[24,"berry","burst"]]]
    ]],
    ["Saffron Arcade 437","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",20,{"mint":19,"lemon":18},5,"",[]],
      ["Sugar Glass",27,{"lemon":21,"mint":13},5,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. ..g.g.. .......",[]],
      ["Special Delivery",17,{"lemon":20,"violet":18},5,"",[[17,"lemon","row"],[24,"violet","column"]]],
      ["Frosted Path",27,{"violet":24},5,"..fff.. ..f.f.. ....... ..ffff. ....... ..f.f.. ..fff..",[]],
      ["Mixed Trays",32,{"berry":18,"mint":12,"orange":14},5,"....... .f.fff. .g...g. .f.g.f. .g...g. .fffff. ..f....",[[24,"berry","rainbow"]]],
      ["Iced Edges",34,{"violet":25},6,"f.....f .f...f. ..f.f.. ....... ..f.f.. .f...f. f......",[]],
      ["Candy Assortment",27,{"violet":16,"lemon":14,"blue":11},6,"",[]],
      ["Closing Order",32,{"blue":26,"berry":18},6,"....... ...f... ..fff.f fffgfff ..fff.. ...f... .......",[[45,"blue","column"],[11,"berry","row"]]]
    ]],
    ["Sherbet Arbor 438","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",26,{"lemon":23,"mint":17},6,"",[[31,"lemon","column"],[30,"mint","rainbow"]]],
      ["Iced Edges",25,{"violet":25},5,"f.....f ....... ...f... ...ff.. ..ff... ....... f.....f",[[24,"violet","rainbow"]]],
      ["Candy Assortment",27,{"mint":17,"blue":16,"lemon":16},6,"",[]],
      ["Frosted Path",18,{"mint":20},5,"....... .f..... ..f.f.. ...f... ..f.f.. .f..ff. .......",[]],
      ["Counter Order",27,{"lemon":26,"violet":22},5,"",[]],
      ["Mixed Trays",33,{"lemon":16,"violet":16,"orange":14},5,"ff....f ....... ...g... ..ggg.. ...g... ....... ......f",[[31,"lemon","row"],[24,"violet","column"]]],
      ["Sugar Glass",32,{"mint":23,"orange":14},6,".f...f. fff.ff. .f...f. .gfgfg. .f..... .ff.ff. .f...f.",[[31,"mint","column"],[32,"orange","rainbow"]]],
      ["Closing Order",54,{"lemon":27,"blue":20},6,"...ff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.ff ..fff..",[[21,"lemon","row"],[33,"blue","column"]]]
    ]],
    ["Sparkling Arcade 439","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",26,{"mint":25,"lemon":21},5,"",[]],
      ["Frosted Path",24,{"mint":22},5,"....... ..fff.. .f...f. .f...f. .f...ff ..fff.. .......",[]],
      ["Candy Assortment",26,{"orange":18,"lemon":18,"violet":12},5,"",[]],
      ["Sugar Glass",26,{"mint":19,"orange":16},5,"......f ....... ...g... ..ggg.. ...g... ......f f.....f",[[30,"mint","column"],[18,"orange","row"]]],
      ["Special Delivery",19,{"violet":21,"mint":16},5,"",[[23,"violet","column"],[24,"mint","row"]]],
      ["Iced Edges",30,{"berry":23},6,"..f.... ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.ff. ..f.f..",[]],
      ["Mixed Trays",35,{"mint":14,"lemon":13,"berry":15},5,"f.....f ...f... ...g... ..ggg.. ...g... ....... f......",[[21,"mint","row"],[33,"lemon","column"]]],
      ["Closing Order",30,{"lemon":23,"orange":22},5,"...f... .ff.g.. .fg.ff. fg.f.gf ..f.ff. ..g.g.. ...f...",[[16,"lemon","column"],[32,"orange","row"]]]
    ]],
    ["Strawberry Arbor 440","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",25,{"violet":23,"blue":18},6,"",[[25,"violet","column"],[24,"blue","row"]]],
      ["Counter Order",23,{"violet":21,"orange":22},5,"",[]],
      ["Sugar Glass",28,{"orange":21,"berry":16},5,".f...f. ..g.g.. .f.f... ..fgf.. .f.f.f. ..g.g.. .f...f.",[[31,"orange","row"],[24,"berry","column"]]],
      ["Candy Assortment",27,{"berry":15,"orange":16,"blue":15},6,"",[]],
      ["Iced Edges",30,{"lemon":23},6,"....... ...f... ff.f.ff f..f..f .f.f.ff ....... .......",[]],
      ["Mixed Trays",31,{"lemon":15,"violet":14,"mint":14},5,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[24,"lemon","rainbow"]]],
      ["Frosted Path",18,{"berry":24},4,"....... .f..... ..f.f.. ...f... .ff.f.. .f...f. .......",[]],
      ["Closing Order",31,{"violet":26,"orange":20},5,"....... ..fgf.. .gf.fg. .f...ff .gf.fg. ..fgf.. .......",[[31,"violet","burst"],[17,"orange","burst"]]]
    ]],
    ["Sugar Canal Steps 441","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",23,{"mint":20,"lemon":22},5,"",[]],
      ["Sugar Glass",26,{"violet":18,"lemon":13},6,"...ff.. ..g.g.. .ff.ff. fg...gf .fg.ff. ..f.g.. ...f...",[[23,"violet","row"],[24,"lemon","burst"]]],
      ["Special Delivery",31,{"mint":23,"violet":20},6,"",[[31,"mint","row"],[24,"violet","column"]]],
      ["Frosted Path",19,{"violet":20},4,"....... .f...f. .ff.f.. ...f... ..f.f.. .....f. .......",[]],
      ["Mixed Trays",34,{"violet":13,"berry":12,"mint":13},5,"....... .fffff. .g...g. .f.g.f. .g...g. .ffff.. ....f..",[[16,"violet","column"],[32,"berry","row"]]],
      ["Iced Edges",22,{"violet":21},5,".f...f. ....f.. .f.f.f. ..fff.. .f.f.f. ..f.f.. .ff..f.",[[31,"violet","row"],[24,"berry","column"]]],
      ["Candy Assortment",30,{"violet":19,"lemon":13,"mint":16},6,"",[]],
      ["Closing Order",29,{"lemon":24,"violet":22},5,"...f... ..fgf.. .gf.fg. f..f..f .gf.gf. ..fgf.. ...f...",[[31,"lemon","burst"],[17,"violet","burst"]]]
    ]],
    ["Tangerine Arbor 442","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",25,{"berry":20,"lemon":18},6,"",[[45,"berry","column"],[11,"lemon","row"]]],
      ["Iced Edges",34,{"lemon":22},6,"f...... ....... ...f... ..fff.. ...f... ....... f.....f",[]],
      ["Candy Assortment",29,{"berry":18,"mint":15,"orange":13},5,"",[]],
      ["Frosted Path",33,{"berry":22},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Counter Order",23,{"violet":23,"mint":20},5,"",[]],
      ["Mixed Trays",34,{"violet":18,"lemon":12,"berry":10},6,"...f... .fgfgf. .f...f. .f.g.f. .f...f. .fgfgf. .......",[[23,"violet","burst"],[24,"lemon","burst"]]],
      ["Sugar Glass",26,{"lemon":18,"violet":16},5,"....... fff.f.f .g.f.g. ..fgf.. .g.f.g. f...f.f .......",[]],
      ["Closing Order",31,{"berry":25,"orange":17},5,"....... fffgfff .f...f. ...g... .fff.f. fffgfff .......",[[25,"berry","burst"],[23,"orange","burst"]]]
    ]],
    ["Toffee Canal Steps 443","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",21,{"orange":23,"violet":20},5,"",[]],
      ["Frosted Path",20,{"mint":20},5,"..f.f.. ..f.f.. .ff.f.. ..f.f.. ..f.f.. ..f.f.. ..f....",[]],
      ["Candy Assortment",28,{"lemon":17,"orange":18,"berry":13},5,"",[]],
      ["Sugar Glass",28,{"violet":18,"lemon":17},6,"f.....f ...f... ...g... ..ggg.. ...g... ....... f.....f",[[31,"violet","burst"],[24,"lemon","burst"]]],
      ["Special Delivery",22,{"lemon":26,"orange":18},5,"",[[24,"lemon","burst"]]],
      ["Iced Edges",30,{"lemon":23},6,"....f.. f.f...f .f.f.f. ..fff.. .f.f.f. f.f.f.f .......",[]],
      ["Mixed Trays",38,{"orange":13,"violet":13,"lemon":10},6,"...f... ..g.... .ff.gff fg.f.gf .ff.ff. ..g.g.. ...f...",[[3,"orange","column"],[39,"violet","row"]]],
      ["Closing Order",32,{"violet":27,"berry":21},6,"f...... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f...f .......",[[25,"violet","burst"],[24,"berry","burst"]]]
    ]],
    ["Vanilla Arcade 444","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",22,{"berry":22,"violet":19},6,"",[[23,"berry","row"],[24,"violet","burst"]]],
      ["Counter Order",17,{"lemon":23,"berry":17},4,"",[]],
      ["Sugar Glass",27,{"berry":21,"violet":14},5,"..fff.. .f.gff. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[]],
      ["Candy Assortment",28,{"mint":17,"violet":18,"orange":15},5,"",[]],
      ["Iced Edges",34,{"mint":23},6,"...f... .ff.ff. f..f..f .f..fff f..f..f .ff.ff. ...f...",[]],
      ["Mixed Trays",31,{"mint":13,"lemon":12,"berry":12},5,"f.....f ....... ...g... ..ggg.. ...g... ....... ......f",[[24,"mint","burst"]]],
      ["Frosted Path",17,{"lemon":19},4,"..f.f.. .ff.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Closing Order",29,{"orange":26,"berry":20},5,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. .f.....",[[17,"orange","row"],[24,"berry","column"]]]
    ]],
    ["Violet Canal Steps 445","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",34,{"berry":24},5,"....... .f...f. ..f.f.. ...f... .ff.... .f...f. .......",[]],
      ["Candy Assortment",30,{"blue":15,"mint":15,"orange":13},6,"",[]],
      ["Counter Order",20,{"mint":21,"berry":22},4,"",[]],
      ["Iced Edges",28,{"lemon":26},5,"....... fff.f.f .f.f.f. ..fff.. ...f.f. f.f.f.f .......",[]],
      ["Special Delivery",27,{"berry":25,"lemon":16},6,"",[[24,"berry","burst"]]],
      ["Sugar Glass",32,{"orange":19,"violet":16},6,"..f.... ..gfg.. .ff.ff. .g...g. ..f.ff. ..gfg.. .......",[]],
      ["Mixed Trays",36,{"violet":14,"orange":13,"blue":10},6,"....... ...f... ..fff.. fffgfff ..fff.. ...f... .......",[[24,"violet","burst"]]],
      ["Closing Order",37,{"berry":24,"blue":17},6,"...f... .ff.ff. f..g..f fg...gf f..g.ff .ff.ff. ...f...",[[23,"berry","row"],[24,"blue","burst"]]]
    ]],
    ["Wafer Arcade 446","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",32,{"lemon":24,"orange":16},6,"",[[24,"lemon","rainbow"]]],
      ["Iced Edges",37,{"blue":25},6,"f....ff ....... ...f... ..fff.. ...f... ....... ......f",[]],
      ["Candy Assortment",29,{"blue":14,"orange":13,"lemon":12},6,"",[]],
      ["Frosted Path",27,{"mint":20},5,"....... ..f.... ffff.ff ....... fffffff ....... .......",[]],
      ["Counter Order",28,{"berry":26,"violet":22},5,"",[]],
      ["Mixed Trays",35,{"berry":14,"blue":12,"lemon":10},6,"....... ...f... ..fff.f ff.gfff ..fff.. ...f... .......",[[3,"berry","column"],[37,"blue","row"]]],
      ["Sugar Glass",30,{"violet":19,"berry":18},6,"....... .ff.... fg.f... .ffgff. ...f.g. ....ff. .......",[]],
      ["Closing Order",27,{"orange":24,"mint":21},5,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. ..f.fff .......",[[31,"orange","column"],[32,"mint","rainbow"]]]
    ]],
    ["Walnut Arbor 447","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",20,{"berry":21,"lemon":17},4,"",[]],
      ["Frosted Path",19,{"violet":22},4,"....... ....... fffffff ....... fffffff ....... .......",[]],
      ["Candy Assortment",27,{"berry":14,"violet":14,"mint":16},5,"",[]],
      ["Sugar Glass",30,{"berry":20,"blue":16},6,"f...... f...... ...g... ..ggg.. ...g... ....... f.....f",[[23,"berry","row"],[16,"blue","rainbow"]]],
      ["Special Delivery",29,{"blue":24,"lemon":21},6,"",[[24,"blue","rainbow"]]],
      ["Iced Edges",23,{"berry":21},5,"....... ....... fffffff ....f.. ffff.ff ....... .......",[]],
      ["Mixed Trays",31,{"violet":15,"berry":14,"lemon":13},5,"f.....f ....... ...g... ..ggg.. ..fg... ....... f.....f",[[17,"violet","column"],[24,"berry","burst"]]],
      ["Closing Order",44,{"blue":23,"mint":22},6,"...f... ..fgf.. .fg.fg. f..ff.f .gf.fg. ..fgf.. ...f...",[[21,"blue","row"],[19,"mint","column"]]]
    ]],
    ["Willow Arcade 448","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",27,{"blue":21,"violet":18},6,"",[[18,"blue","row"],[30,"violet","column"]]],
      ["Counter Order",24,{"violet":25,"mint":22},5,"",[]],
      ["Sugar Glass",46,{"violet":18,"berry":16},6,".ff.f.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[]],
      ["Candy Assortment",29,{"mint":16,"orange":17,"lemon":13},5,"",[]],
      ["Iced Edges",40,{"mint":21},6,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. .ff.f.. ..f.f..",[[23,"mint","burst"],[25,"violet","burst"]]],
      ["Mixed Trays",35,{"lemon":13,"orange":14,"berry":14},5,"...f... ..fgf.. ..g.fg. f..f..f fgf.fg. ..fgf.. ...f...",[[23,"lemon","column"],[24,"orange","row"]]],
      ["Frosted Path",19,{"violet":19},5,"....... .....f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Closing Order",30,{"mint":24,"berry":20},5,"....... .fff.f. .g...g. .f.g.f. fg...g. .fffff. .......",[[24,"mint","rainbow"]]]
    ]],
    ["Winter Arbor 449","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",27,{"mint":19},5,"....... .fff... ....... ff.fff. f...... .....ff .......",[]],
      ["Candy Assortment",28,{"violet":15,"orange":15,"blue":12},6,"",[]],
      ["Counter Order",25,{"orange":26,"mint":21},5,"",[]],
      ["Iced Edges",26,{"violet":22},5,"....... ....... ff.f.f. f..f..f ff.f.ff ......f .......",[[17,"violet","row"],[24,"mint","column"]]],
      ["Special Delivery",24,{"blue":21,"lemon":20},6,"",[[23,"blue","row"],[16,"lemon","rainbow"]]],
      ["Sugar Glass",38,{"lemon":21,"berry":17},6,"...f... ..fgf.. .gf.fg. f..f..f .fg.fgf ..fgf.. ...f...",[]],
      ["Mixed Trays",53,{"berry":13,"violet":13,"lemon":14},6,"....... ..gfg.. .ff.ff. fg...g. .ff.ff. ..gfg.. .......",[[24,"berry","burst"]]],
      ["Closing Order",50,{"mint":24,"violet":17},6,"f.....f ....... ...g... ..gggf. ...g... ....... f.....f",[[25,"mint","row"],[24,"violet","burst"]]]
    ]],
    ["Zest Canal Steps 450","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",20,{"lemon":23,"mint":21},4,"",[]],
      ["Sugar Glass",26,{"mint":18,"berry":13},5,"....... ....ff. ...f.g. .ffgff. .g..... .ff.... .f.....",[[30,"mint","column"],[18,"berry","row"]]],
      ["Special Delivery",23,{"lemon":22,"berry":16},6,"",[[25,"lemon","burst"],[24,"berry","burst"]]],
      ["Frosted Path",20,{"berry":23},4,"..fff.. ..f.f.. ....... ..fff.. ....... ..f.ff. ..fff..",[]],
      ["Mixed Trays",34,{"berry":13,"mint":13,"lemon":14},5,"....... ..fgf.. fgf.fg. .f...f. .gf.fg. ..fgf.. .......",[[17,"berry","column"],[16,"mint","rainbow"]]],
      ["Iced Edges",29,{"mint":21},6,"..fff.. .f.f.f. .f...ff ..f.f.f .f...f. .f.f.f. ..fff..",[]],
      ["Candy Assortment",29,{"blue":16,"orange":14,"lemon":16},6,"",[]],
      ["Closing Order",34,{"blue":22,"berry":17},6,"...f... .ff.ff. f..g..f fg...gf f..g... .ff.ff. ...f...",[[23,"blue","burst"],[25,"berry","burst"]]]
    ]],
    ["Amber Glasshouse 451","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",18,{"lemon":21,"violet":18},4,"",[]],
      ["Frosted Path",23,{"lemon":19},5,"....... .f...f. ..f.f.. ..ff... ..f.f.. .....f. .......",[]],
      ["Candy Assortment",27,{"blue":16,"lemon":15,"violet":16},6,"",[]],
      ["Sugar Glass",28,{"lemon":18,"violet":14},5,"...ff.. .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[]],
      ["Special Delivery",19,{"lemon":24,"orange":19},5,"",[[17,"lemon","column"],[24,"orange","burst"]]],
      ["Iced Edges",40,{"berry":22},6,"..fff.. .f.f.f. .f...f. f.f.f.f ff...f. .f.f.f. ..ff...",[]],
      ["Mixed Trays",35,{"berry":14,"violet":13,"lemon":15},5,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[[24,"berry","rainbow"]]],
      ["Closing Order",38,{"violet":25,"blue":21},6,"...f... ..g.g.. .ff.ff. fg.f.gf .fg.ff. ..f.g.. ...f...",[[45,"violet","column"],[9,"blue","row"]]]
    ]],
    ["Apricot Ferry Court 452","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",21,{"lemon":20,"mint":18},5,"",[[23,"lemon","row"],[24,"mint","burst"]]],
      ["Counter Order",20,{"mint":21,"berry":17},5,"",[]],
      ["Sugar Glass",36,{"violet":23,"berry":17},6,"....... .fgfgf. .f...f. .f.g.f. ....ff. .fgfgf. .......",[]],
      ["Candy Assortment",29,{"mint":14,"blue":16,"berry":11},6,"",[]],
      ["Iced Edges",35,{"mint":26},6,"f.....f .f...f. ..f.... ....... ..fff.. .f...f. f.....f",[]],
      ["Mixed Trays",33,{"lemon":15,"berry":16,"orange":14},5,"....... .fff.f. .g...g. .f.g.f. .g...g. .fffff. ....f..",[[45,"lemon","column"],[9,"berry","row"]]],
      ["Frosted Path",24,{"mint":21},5,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Closing Order",41,{"mint":25,"orange":17},6,"....... .fgfgf. .f...f. .f.g... .f...f. .fgfgf. .......",[[23,"mint","column"],[24,"orange","row"]]]
    ]],
    ["Berry Lantern Hall 453","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",19,{"violet":24},5,"....... ....... f.fffff ....... fffffff ....... .......",[]],
      ["Candy Assortment",30,{"violet":15,"lemon":14,"blue":15},6,"",[]],
      ["Counter Order",17,{"berry":19,"mint":21},4,"",[]],
      ["Iced Edges",33,{"blue":22},6,"f.....f .f...f. ..f.f.. ....... ..f.... .f...f. ff....f",[]],
      ["Special Delivery",28,{"violet":22,"orange":19},6,"",[[24,"violet","rainbow"]]],
      ["Sugar Glass",26,{"berry":23,"lemon":17},5,"....... ...fgf. ...f.f. ...gf.. .f.f... .fgf... .f.....",[]],
      ["Mixed Trays",31,{"berry":18,"mint":15,"orange":12},5,"...f... ..fgf.. .gf.fg. f..f.ff .fg.fg. ..fgf.. ...f...",[[31,"berry","burst"],[17,"mint","burst"]]],
      ["Closing Order",46,{"violet":25,"berry":22},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.gff. ..ff...",[[32,"violet","row"],[16,"berry","column"]]]
    ]],
    ["Buttercup Ferry Court 454","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",27,{"lemon":24,"mint":22},5,"",[]],
      ["Sugar Glass",27,{"blue":20,"violet":14},6,"....... .fgfgf. .f...f. .f.g.f. .ff..f. .fgfgf. .......",[[24,"blue","rainbow"]]],
      ["Special Delivery",27,{"orange":23,"mint":20},6,"",[[25,"orange","row"],[24,"mint","burst"]]],
      ["Frosted Path",22,{"lemon":23},5,"..fff.. ..f.f.. ....... ..fff.. ....f.. ..f.f.. ..ff...",[]],
      ["Mixed Trays",35,{"lemon":17,"orange":16,"berry":15},6,"....... .fgfgf. .f...f. .f.g.f. ff...f. .fgfgf. .......",[[23,"lemon","column"],[24,"orange","row"]]],
      ["Iced Edges",41,{"blue":23},6,"....... f.f.f.f .f.f.f. ..fff.. .f.f.f. f.f.f.f ....f..",[[25,"blue","burst"],[24,"violet","burst"]]],
      ["Candy Assortment",25,{"mint":17,"violet":16,"lemon":11},5,"",[]],
      ["Closing Order",33,{"violet":25,"orange":18},6,"....... ...f... ..fff.. .ffgff. ..fff.. ...f... ...f...",[[24,"violet","rainbow"]]]
    ]],
    ["Cane Lantern Hall 455","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",28,{"mint":24,"berry":17},6,"",[[17,"mint","burst"],[31,"berry","burst"]]],
      ["Iced Edges",25,{"orange":25},5,"f.....f .f...f. ..f.f.. ..f.... ....f.. .f...f. f.....f",[]],
      ["Candy Assortment",30,{"lemon":18,"violet":14,"orange":12},6,"",[]],
      ["Frosted Path",21,{"berry":22},5,"....... .f..... ..f.f.. ...f... ..f.f.. .f...f. .....f.",[]],
      ["Counter Order",22,{"lemon":22,"violet":17},5,"",[]],
      ["Mixed Trays",33,{"lemon":17,"mint":14,"violet":10},5,"....... .fffff. .g...gf .f.g.f. .g...g. .fffff. .......",[[17,"lemon","row"],[24,"mint","column"]]],
      ["Sugar Glass",32,{"orange":20,"berry":15},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f.....f",[]],
      ["Closing Order",27,{"mint":23,"orange":21},5,"...f... ..fgf.. .fg.fg. ...f..f .gf.fg. ..fgf.. ...f...",[[17,"mint","column"],[24,"orange","burst"]]]
    ]],
    ["Cherry Glasshouse 456","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",23,{"orange":25,"violet":19},5,"",[[24,"orange","burst"]]],
      ["Counter Order",28,{"orange":26,"lemon":21},5,"",[]],
      ["Sugar Glass",29,{"lemon":23,"blue":14},6,"f.....f ....... ...g... ..ggg.. ...g... ...f... f.....f",[[25,"lemon","row"],[32,"blue","rainbow"]]],
      ["Candy Assortment",29,{"mint":18,"lemon":15,"berry":14},5,"",[]],
      ["Iced Edges",29,{"berry":21},6,"....... f.f.f.f .f.f... ..fff.. .f.f.f. f.f.f.f .......",[[24,"berry","burst"]]],
      ["Mixed Trays",44,{"berry":17,"blue":12,"lemon":12},6,"....... .fgfgf. .f...f. .f.g.f. .f..... .fgfgf. .....f.",[[23,"berry","column"],[24,"blue","row"]]],
      ["Frosted Path",21,{"berry":19},4,"....... ..fff.. .f..ff. .f...f. .f..... ..fff.. .......",[]],
      ["Closing Order",32,{"orange":23,"berry":22},6,"...f... ..fgf.. .gf.fg. ...f..f .gf.gf. ..fgf.. ...f...",[[31,"orange","burst"],[17,"berry","burst"]]]
    ]],
    ["Cinnamon Lantern Hall 457","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",20,{"orange":20},5,"....... .....ff ....... ff.ffff ....... .fff... .......",[]],
      ["Candy Assortment",29,{"orange":15,"lemon":17,"berry":15},6,"",[]],
      ["Counter Order",20,{"lemon":22,"violet":19},4,"",[]],
      ["Iced Edges",38,{"mint":23},5,"..fff.. .f.f.f. .f...f. f.f.f.f .f...f. .f.f.f. ..fff..",[]],
      ["Special Delivery",27,{"violet":24,"orange":16},6,"",[[17,"violet","burst"],[31,"orange","burst"]]],
      ["Sugar Glass",42,{"blue":22,"violet":14},6,"...f... .ff.ff. f.fg... fg...gf f..g..f .ff.ff. ...f...",[]],
      ["Mixed Trays",39,{"orange":15,"blue":14,"lemon":11},6,"...f... ...f... ..ff... fffgfff ..fff.. ...f... .......",[[24,"orange","burst"]]],
      ["Closing Order",34,{"violet":26,"mint":21},6,"....... f.f.f.. .g.f.g. .ffgf.. .g.f.g. f.f.f.f .......",[[17,"violet","column"],[16,"mint","rainbow"]]]
    ]],
    ["Citrus Glasshouse 458","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",24,{"berry":24,"mint":18},5,"",[]],
      ["Sugar Glass",33,{"orange":21,"berry":18},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[]],
      ["Special Delivery",22,{"orange":20,"mint":19},5,"",[[45,"orange","column"],[9,"mint","row"]]],
      ["Frosted Path",23,{"orange":19},5,"....... ....f.. fffffff ....... fffffff ....... .......",[]],
      ["Mixed Trays",38,{"orange":16,"mint":17,"lemon":14},5,"....f.. f.f.f.f .g.f.g. ..fg... .g.f.g. f.f.f.f .......",[[25,"orange","column"],[24,"mint","row"]]],
      ["Iced Edges",26,{"violet":22},6,"...f... .ff.ff. f..f..f ff...ff f..f..f .ff.ff. ...f...",[[30,"violet","column"],[18,"orange","row"]]],
      ["Candy Assortment",28,{"berry":16,"orange":16,"blue":14},6,"",[]],
      ["Closing Order",32,{"violet":24,"mint":19},6,"....... .f..... .g.f... fffgff. ...f.g. ....ff. .......",[[17,"violet","burst"],[24,"mint","burst"]]]
    ]],
    ["Clover Ferry Court 459","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",18,{"lemon":24,"orange":17},5,"",[[23,"lemon","row"],[24,"orange","burst"]]],
      ["Iced Edges",24,{"violet":22},5,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.... ..f.f.. ..f.f..",[]],
      ["Candy Assortment",30,{"lemon":17,"violet":13,"orange":11},6,"",[]],
      ["Frosted Path",17,{"mint":19},4,"....... ..ffff. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Counter Order",30,{"lemon":27,"violet":22},5,"",[]],
      ["Mixed Trays",35,{"orange":14,"violet":15,"berry":12},5,"...f... ...f... ..fff.. .ffgff. ..ff... ...f... ..ff...",[[17,"orange","column"],[24,"violet","burst"]]],
      ["Sugar Glass",43,{"orange":18,"mint":13},6,"....... .fffff. .g...g. .f.gff. .g...g. .ffff.. .......",[]],
      ["Closing Order",55,{"blue":22,"lemon":17},6,"....... .fffff. .g..fg. .f.g.f. .g...g. .fff.f. .......",[[24,"blue","burst"]]]
    ]],
    ["Cocoa Glasshouse 460","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",18,{"violet":21,"berry":18},4,"",[]],
      ["Frosted Path",25,{"violet":21},5,"....... .f...f. ..f.f.. ...f... ..fff.. .f...f. .......",[]],
      ["Candy Assortment",31,{"orange":15,"mint":16,"violet":16},6,"",[]],
      ["Sugar Glass",26,{"violet":20,"blue":16},6,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. .......",[[25,"violet","row"],[24,"blue","burst"]]],
      ["Special Delivery",23,{"lemon":21,"mint":19},6,"",[[25,"lemon","row"],[32,"mint","rainbow"]]],
      ["Iced Edges",36,{"violet":26},6,"...f... .ff.ff. f..f..f ff...ff f..f.ff .ff.ff. ...f...",[]],
      ["Mixed Trays",33,{"blue":15,"mint":15,"berry":10},6,"...f... ..ff... ..fff.. .ffgff. ..ff... ...f... ...f...",[[17,"blue","column"],[24,"mint","burst"]]],
      ["Closing Order",37,{"violet":24,"orange":22},6,"....... ..fgf.. .gf.fg. .f...ff .gf.fg. ..fgf.. .......",[[24,"violet","rainbow"]]]
    ]],
    ["Cream Ferry Court 461","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",20,{"lemon":20},5,"..fff.. .ff.f.. ....... ..fff.. ....... ..f.f.. ..f.f..",[]],
      ["Candy Assortment",25,{"lemon":18,"orange":17,"berry":13},5,"",[]],
      ["Counter Order",22,{"mint":22,"berry":22},5,"",[]],
      ["Iced Edges",32,{"mint":21},6,"f.....f .....f. ..f.f.. ....... ..f.ff. .f...f. f.....f",[]],
      ["Special Delivery",20,{"lemon":23,"violet":20},5,"",[[25,"lemon","burst"],[24,"violet","burst"]]],
      ["Sugar Glass",24,{"violet":20,"lemon":16},5,"...f... ..fgf.. .gf.fgf f..f..f .gf.gf. ..fgf.. ...f...",[[25,"violet","burst"],[24,"lemon","burst"]]],
      ["Mixed Trays",34,{"berry":13,"lemon":12,"violet":15},6,".f...f. ..g.g.. .f.f... ..fgf.. .f.f.f. ..g.g.. .f...f.",[[25,"berry","row"],[24,"lemon","burst"]]],
      ["Closing Order",29,{"orange":25,"mint":19},5,".f...f. ..f.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[21,"orange","row"],[19,"mint","column"]]]
    ]],
    ["Fig Lantern Hall 462","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",23,{"orange":21,"mint":22},5,"",[]],
      ["Sugar Glass",28,{"lemon":19,"orange":16},5,"...f... ..gfg.. .ff.ff. .g.f.gf .ff.gf. ..g.f.. ...f...",[[24,"lemon","burst"]]],
      ["Special Delivery",26,{"orange":21,"mint":17},6,"",[[17,"orange","burst"],[24,"mint","burst"]]],
      ["Frosted Path",28,{"mint":21},5,"....... ..fff.. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Mixed Trays",34,{"berry":14,"lemon":13,"orange":10},5,".f...f. .ff.ff. ff..... .gfgfg. .f...f. .ff.ff. .f...f.",[[31,"berry","column"],[32,"lemon","rainbow"]]],
      ["Iced Edges",34,{"lemon":24},6,"....... ......f ffff.ff ....... fffffff ....... .......",[]],
      ["Candy Assortment",29,{"blue":18,"lemon":17,"mint":15},6,"",[]],
      ["Closing Order",34,{"blue":24,"violet":21},6,"...f... ..g.g.. .ff.ff. fg.f.gf .fg.ff. ..f.g.. ...f...",[[45,"blue","column"],[9,"violet","row"]]]
    ]],
    ["Ginger Ferry Court 463","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",17,{"violet":25,"berry":17},5,"",[[17,"violet","column"],[18,"berry","rainbow"]]],
      ["Iced Edges",30,{"blue":26},6,"f.....f f...... ...f... ..fff.. ...f... ....... f.....f",[]],
      ["Candy Assortment",27,{"lemon":16,"mint":14,"violet":12},5,"",[]],
      ["Frosted Path",17,{"lemon":22},4,"....... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .....f.",[]],
      ["Counter Order",29,{"berry":26,"violet":20},5,"",[]],
      ["Mixed Trays",35,{"violet":17,"berry":16,"mint":10},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[17,"violet","row"],[24,"berry","column"]]],
      ["Sugar Glass",37,{"blue":22,"violet":15},6,"....... ..gfg.. .ff.ff. fg...g. .ff..f. ..gfg.. .......",[]],
      ["Closing Order",32,{"blue":27,"mint":19},6,"..fff.. ff.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[[17,"blue","column"],[18,"mint","rainbow"]]]
    ]],
    ["Golden Lantern Hall 464","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",23,{"berry":20,"lemon":17},5,"",[]],
      ["Frosted Path",27,{"mint":24},5,"...ff.. ..f.f.. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Candy Assortment",27,{"berry":18,"violet":16,"mint":13},5,"",[]],
      ["Sugar Glass",35,{"mint":18,"orange":13},6,"....... f...f.f .g.f.g. ..fgf.. .g.f.g. fff.f.f .......",[]],
      ["Special Delivery",18,{"violet":21,"berry":17},5,"",[[32,"violet","column"],[16,"berry","row"]]],
      ["Iced Edges",34,{"violet":24},6,"f...... f.f.f.f ...f.f. ..fff.. .f.f.f. f.f.f.f .......",[]],
      ["Mixed Trays",31,{"violet":18,"orange":13,"berry":13},5,"....... f.f...f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[24,"violet","rainbow"]]],
      ["Closing Order",27,{"mint":22,"lemon":20},5,"...f... ...f... ..fff.. .ffgff. ..f.ff. ...f... ...f...",[[31,"mint","burst"],[17,"lemon","burst"]]]
    ]],
    ["Grape Glasshouse 465","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",24,{"blue":22,"lemon":20},6,"",[[24,"blue","burst"]]],
      ["Counter Order",24,{"mint":22,"orange":20},5,"",[]],
      ["Sugar Glass",27,{"lemon":20,"berry":16},5,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...ff",[]],
      ["Candy Assortment",28,{"violet":18,"berry":17,"mint":12},5,"",[]],
      ["Iced Edges",26,{"violet":23},6,"....... ....... fffffff ....... fff.fff ....... .......",[]],
      ["Mixed Trays",35,{"mint":17,"violet":14,"lemon":14},6,"....... fffgfff .f.f.f. ...g... .f.f.f. fffgfff .......",[[3,"mint","column"],[39,"violet","row"]]],
      ["Frosted Path",34,{"orange":19},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .....f.",[]],
      ["Closing Order",33,{"mint":23,"blue":17},6,"....... ...f... ..fff.. fffgfff ..fff.. ....... .......",[[17,"mint","burst"],[24,"blue","burst"]]]
    ]],
    ["Guava Lantern Hall 466","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",23,{"berry":21,"mint":18},5,"",[]],
      ["Sugar Glass",39,{"berry":19,"mint":18},6,"...f... ....g.. .fg.ff. fg.f.gf .ff.ff. ..g.g.. ..ff...",[]],
      ["Special Delivery",26,{"orange":21,"blue":18},6,"",[[17,"orange","row"],[24,"blue","column"]]],
      ["Frosted Path",21,{"orange":21},5,".....f. ...f... ...f.f. .f.f... .f..... .f.f... ...f...",[]],
      ["Mixed Trays",31,{"violet":13,"orange":16,"lemon":12},5,"...f... .ff.f.. f..g..f fg...gf f..g.ff .ff.ff. ...f...",[[16,"violet","column"],[32,"orange","row"]]],
      ["Iced Edges",32,{"lemon":21},6,"..fff.. .f.f.f. .ff..f. f.f.f.f .f...f. .f.f.f. ..ff...",[[24,"lemon","rainbow"]]],
      ["Candy Assortment",26,{"berry":15,"violet":13,"mint":16},5,"",[]],
      ["Closing Order",34,{"mint":25,"berry":20},6,".f...f. .ff.ff. .f...f. .gfgfg. .f...ff .ff.ff. .f...f.",[[31,"mint","column"],[32,"berry","rainbow"]]]
    ]],
    ["Honey Glasshouse 467","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",22,{"lemon":22,"berry":21},5,"",[[32,"lemon","column"],[16,"berry","row"]]],
      ["Iced Edges",44,{"blue":22},6,"f.....f .f...f. ..f.f.. ....... ..f.f.. .f...f. ff....f",[]],
      ["Candy Assortment",27,{"berry":15,"orange":14,"lemon":13},5,"",[]],
      ["Frosted Path",18,{"lemon":22},4,"....... .f...ff ....f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Counter Order",20,{"berry":19,"violet":18},5,"",[]],
      ["Mixed Trays",34,{"berry":14,"lemon":15,"violet":13},5,"f.....f f...... ...g... ..ggg.. ...g... ....... f......",[[17,"berry","burst"],[24,"lemon","burst"]]],
      ["Sugar Glass",37,{"berry":23,"mint":16},6,".f...f. .fg.g.. .f.f.f. ..fgf.. .f...f. ..g.g.. .f...f.",[[3,"berry","column"],[39,"mint","row"]]],
      ["Closing Order",40,{"blue":23,"mint":22},6,"....... fffgfff .f.f.f. ...g... .f.f.f. fffgfff .....f.",[[25,"blue","burst"],[23,"mint","burst"]]]
    ]],
    ["Juniper Ferry Court 468","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",20,{"violet":22,"mint":22},4,"",[]],
      ["Frosted Path",21,{"mint":21},5,"....... ff..... ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Candy Assortment",28,{"berry":18,"orange":17,"mint":13},5,"",[]],
      ["Sugar Glass",50,{"mint":21,"blue":14},6,"..fff.. .f.g.f. .f..... f.g.g.f .f...f. .f.g.f. ..ffff.",[]],
      ["Special Delivery",19,{"berry":22,"orange":17},5,"",[[25,"berry","burst"],[24,"orange","burst"]]],
      ["Iced Edges",49,{"mint":23},6,"f.....f ....... ...f... ..ffff. ...f... ....... f.....f",[]],
      ["Mixed Trays",31,{"violet":14,"orange":12,"lemon":15},5,".f...f. ..g.g.. .f.f.f. ..fgf.. .fff.f. ..g.g.. .f...f.",[[3,"violet","column"],[39,"orange","row"]]],
      ["Closing Order",41,{"violet":27,"mint":21},6,"....... ..gfg.. .ff.ff. .g...gf .ff.ff. ..gfg.. .......",[[24,"violet","burst"]]]
    ]],
    ["Lavender Glasshouse 469","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",19,{"orange":21,"violet":18},6,"",[[23,"orange","burst"],[24,"violet","burst"]]],
      ["Counter Order",19,{"violet":24,"berry":22},4,"",[]],
      ["Sugar Glass",28,{"berry":23,"mint":14},5,"..ff... ..g.g.. .ff.ff. fg.f.gf .ff.gf. ..g.f.. ...f...",[]],
      ["Candy Assortment",28,{"mint":19,"violet":13,"lemon":16},5,"",[]],
      ["Iced Edges",37,{"orange":25},6,"....... ....... fff.fff ....... fffffff ....... .......",[]],
      ["Mixed Trays",33,{"lemon":14,"violet":14,"mint":14},5,"......f ......f ...g... ..ggg.. ...g... ....... f.....f",[[25,"lemon","burst"],[23,"violet","burst"]]],
      ["Frosted Path",20,{"violet":22},5,"..fff.. ..f.f.. ...f... ..fff.. ....... ..f.f.. ..f.f..",[]],
      ["Closing Order",27,{"violet":27,"berry":18},5,"....... ....ff. ...f.g. .f.gff. .gff... .ff.... .......",[[31,"violet","row"],[24,"berry","column"]]]
    ]],
    ["Lemon Ferry Court 470","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",25,{"berry":21},5,"..fff.. ..f.f.. ....... ...ff.. ....f.. ..f.f.. ..fff..",[]],
      ["Candy Assortment",29,{"lemon":16,"violet":14,"mint":11},5,"",[]],
      ["Counter Order",18,{"berry":23,"violet":20},4,"",[]],
      ["Iced Edges",33,{"lemon":22},6,"..f.f.. ..f.f.. .ff.f.. ..f.f.. ....f.. ..f.f.. ..f.f..",[]],
      ["Special Delivery",28,{"orange":21,"lemon":19},6,"",[[31,"orange","row"],[24,"lemon","column"]]],
      ["Sugar Glass",45,{"berry":20,"lemon":15},6,"....... .fffff. .g...gf .f.g.f. .g...g. .fffff. .......",[[24,"berry","burst"]]],
      ["Mixed Trays",33,{"orange":15,"violet":15,"mint":15},5,"....... ..f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f f......",[[25,"orange","burst"],[24,"violet","burst"]]],
      ["Closing Order",34,{"violet":26,"blue":19},6,".f...f. .ff.ff. .f...f. .gfg.g. .f...f. .ff.ff. .f...f.",[[25,"violet","column"],[24,"blue","row"]]]
    ]],
    ["Lilac Lantern Hall 471","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",18,{"lemon":20,"mint":16},5,"",[[25,"lemon","row"],[18,"mint","rainbow"]]],
      ["Iced Edges",44,{"mint":23},6,".f...f. f.....f .ff.ff. ....... .ff.ff. f...f.f .f...f.",[]],
      ["Candy Assortment",29,{"lemon":18,"berry":16,"violet":14},5,"",[]],
      ["Frosted Path",20,{"mint":24},5,"....... ......f fffffff ....... fffffff ....... .......",[]],
      ["Counter Order",20,{"violet":22,"berry":18},4,"",[]],
      ["Mixed Trays",37,{"lemon":13,"orange":16,"mint":12},6,".f...f. .ff.ff. .f...f. .gfgfg. .f..ff. .ff.ff. .f...f.",[[17,"lemon","column"],[24,"orange","burst"]]],
      ["Sugar Glass",40,{"mint":20,"lemon":17},6,"..f.... fffgfff .f.f.f. ...g... .f.f.f. fffgfff .......",[]],
      ["Closing Order",29,{"mint":24,"lemon":20},5,"...f... ..g.f.. .ff.gf. fg.f.gf .f..ff. ..gfg.. ...f...",[[17,"mint","burst"],[24,"lemon","burst"]]]
    ]],
    ["Lime Ferry Court 472","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",24,{"mint":24,"violet":22},5,"",[]],
      ["Frosted Path",20,{"violet":21},5,"..fff.. ..f.f.. ....... ..fff.. ....... ..f.f.. ..f.f..",[]],
      ["Candy Assortment",30,{"berry":18,"blue":13,"mint":11},6,"",[]],
      ["Sugar Glass",29,{"lemon":22,"mint":16},6,"..fff.. .f.g... .ff..f. f.g.g.f .f...f. .f.g.f. ..fff..",[[17,"lemon","column"],[16,"mint","rainbow"]]],
      ["Special Delivery",23,{"lemon":24,"mint":21},5,"",[[24,"lemon","burst"]]],
      ["Iced Edges",40,{"violet":22},6,"....... f.f.f.f .f.f.f. ..fff.. .f.f.f. f.f...f ......f",[[23,"violet","burst"],[24,"blue","burst"]]],
      ["Mixed Trays",37,{"violet":17,"blue":14,"mint":15},6,".f...f. .ff.ff. .f...f. .gfg.g. .f...f. .ff.ff. .f...f.",[[24,"violet","rainbow"]]],
      ["Closing Order",40,{"lemon":23,"berry":19},6,"...f... .ff.ff. f..g..f .g...gf f..g..f .ff.ff. ..ff...",[[31,"lemon","row"],[24,"berry","column"]]]
    ]],
    ["Maple Lantern Hall 473","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",30,{"berry":23,"violet":18},6,"",[[45,"berry","column"],[9,"violet","row"]]],
      ["Counter Order",19,{"berry":21,"violet":17},5,"",[]],
      ["Sugar Glass",40,{"blue":21,"mint":13},6,"...f... ..f.g.. .fg.ff. fg.f.gf .ff.ff. ..g.g.. ...f...",[]],
      ["Candy Assortment",27,{"lemon":19,"violet":14,"mint":11},5,"",[]],
      ["Iced Edges",28,{"violet":21},6,".f...f. ..f.f.. ...f.f. ..fff.. .f.f.f. ..f.f.. .f...f.",[[25,"violet","row"],[24,"mint","burst"]]],
      ["Mixed Trays",35,{"berry":14,"mint":13,"orange":14},5,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.ff. .....ff",[[17,"berry","column"],[24,"mint","burst"]]],
      ["Frosted Path",21,{"orange":24},5,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..fff..",[]],
      ["Closing Order",37,{"orange":26,"violet":22},6,"....... ...fgf. ...f.f. ..fgf.. .f.ff.. .fgf... .......",[[25,"orange","column"],[24,"violet","row"]]]
    ]],
    ["Melon Glasshouse 474","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",18,{"violet":20},4,"....... ....... ff.f.ff f..f..f ff.f.ff f...... .......",[]],
      ["Candy Assortment",31,{"lemon":15,"violet":14,"mint":16},6,"",[]],
      ["Counter Order",18,{"mint":19,"lemon":20},4,"",[]],
      ["Iced Edges",23,{"violet":24},5,"...f... .ff.ff. f..f..f ff...ff ff.f..f .ff.ff. ...f...",[]],
      ["Special Delivery",30,{"blue":23,"mint":21},6,"",[[30,"blue","column"],[18,"mint","row"]]],
      ["Sugar Glass",28,{"mint":19,"berry":13},5,"....... ..gfg.. .ff.ff. .g...g. fff.ff. ..g.g.. .......",[]],
      ["Mixed Trays",35,{"orange":16,"lemon":12,"violet":13},5,"......f ....... ...g... ..ggg.. ...g... ....... f.....f",[[24,"orange","burst"]]],
      ["Closing Order",33,{"violet":22,"berry":20},6,"...f... .ff.ff. f..g..f fg...g. f..g.ff .ff.ff. ...f...",[[23,"violet","row"],[24,"berry","burst"]]]
    ]],
    ["Mint Lantern Hall 475","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",20,{"mint":24,"orange":18},5,"",[]],
      ["Sugar Glass",36,{"berry":23,"blue":15},6,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[]],
      ["Special Delivery",32,{"lemon":22,"blue":18},6,"",[[30,"lemon","row"],[18,"blue","column"]]],
      ["Frosted Path",18,{"lemon":20},5,"..f.... ..fff.. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Mixed Trays",33,{"mint":13,"lemon":14,"orange":11},5,"...f... fff.ff. f..g..f fg...gf f..g..f .ff.f.. ...f...",[[25,"mint","burst"],[23,"lemon","burst"]]],
      ["Iced Edges",38,{"lemon":21},6,"f.....f ....... ...f... ..fff.. ...f... ....... f.....f",[]],
      ["Candy Assortment",25,{"berry":16,"lemon":13,"orange":15},5,"",[]],
      ["Closing Order",28,{"mint":23,"lemon":20},5,"...f... ..f.... ..fff.. .ffgff. ..fff.. ...f... ...f...",[[25,"mint","burst"],[24,"lemon","burst"]]]
    ]],
    ["Mulberry Glasshouse 476","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",23,{"berry":25,"orange":22},5,"",[]],
      ["Frosted Path",22,{"mint":24},5,"...f.f. ...f.f. .....f. ...f.f. ...f... .f.f... .......",[]],
      ["Candy Assortment",25,{"lemon":18,"orange":16,"berry":16},5,"",[]],
      ["Sugar Glass",31,{"orange":21,"mint":16},6,"....... .ff.... .g.f... .ffgf.. ...f.g. ...fff. .......",[]],
      ["Special Delivery",22,{"mint":21,"berry":19},6,"",[[17,"mint","column"],[18,"berry","rainbow"]]],
      ["Iced Edges",25,{"blue":23},6,"....... f.f.f.f .f.f.f. ..ffff. .f...f. f.f.f.f .......",[[31,"blue","column"],[32,"violet","rainbow"]]],
      ["Mixed Trays",35,{"lemon":15,"mint":17,"orange":14},6,"..f.... .fffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[25,"lemon","row"],[24,"mint","burst"]]],
      ["Closing Order",31,{"orange":25,"berry":20},6,"....... .fffff. .g...g. .f.g.f. .g...gf .ffff.. .......",[[24,"orange","burst"]]]
    ]],
    ["Nectar Ferry Court 477","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",21,{"berry":20,"lemon":19},5,"",[[24,"berry","rainbow"]]],
      ["Counter Order",25,{"berry":19,"mint":21},5,"",[]],
      ["Sugar Glass",35,{"orange":20,"blue":14},6,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ..ff...",[[23,"orange","burst"],[25,"blue","burst"]]],
      ["Candy Assortment",31,{"mint":19,"violet":16,"berry":15},6,"",[]],
      ["Iced Edges",23,{"violet":26},5,".f...f. f.f.f.f ..f.ff. ....... ..f.f.. f.f...f .f...f.",[[31,"violet","column"],[24,"orange","burst"]]],
      ["Mixed Trays",32,{"mint":18,"violet":15,"lemon":15},5,"....... ..gfg.. ff..ff. .g...g. .ff.ff. ..gfg.. .......",[[45,"mint","column"],[11,"violet","row"]]],
      ["Frosted Path",17,{"lemon":21},4,"....... ....... ff.f.ff f..f..f ff...ff ......f .......",[]],
      ["Closing Order",32,{"blue":25,"orange":20},6,"....... .fgf... .f.f... ..fgf.. ...f.f. ...fgff .......",[[23,"blue","burst"],[24,"orange","burst"]]]
    ]],
    ["Orange Glasshouse 478","market","Fill the market trays and open the frosted paths.", [
      ["Frosted Path",21,{"mint":22},5,"....... ...ff.. .f...f. .f...f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",25,{"berry":14,"mint":14,"orange":16},5,"",[]],
      ["Counter Order",18,{"violet":24,"berry":19},4,"",[]],
      ["Iced Edges",40,{"violet":25},6,"f.....f ....... ...f... ..fff.. ..ff... ....... f.....f",[]],
      ["Special Delivery",31,{"blue":25,"lemon":17},6,"",[[17,"blue","column"],[24,"lemon","burst"]]],
      ["Sugar Glass",29,{"lemon":21,"violet":13},6,"..f.... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. .......",[]],
      ["Mixed Trays",45,{"lemon":17,"violet":16,"mint":14},6,"f.....f ....... ...g... ..ggg.. ...g... ....... f......",[[27,"lemon","row"],[15,"violet","column"]]],
      ["Closing Order",29,{"lemon":26,"orange":22},5,"....... fffgfff .fff.f. ...g... .f.f.f. ff.gfff .......",[[23,"lemon","row"],[16,"orange","rainbow"]]]
    ]],
    ["Orchid Ferry Court 479","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",20,{"mint":23,"berry":19},4,"",[]],
      ["Sugar Glass",38,{"violet":20,"berry":14},5,"ff....f ....... ...g... ..ggg.. ...g... ....... f.....f",[]],
      ["Special Delivery",30,{"violet":21,"lemon":20},6,"",[[3,"violet","column"],[37,"lemon","row"]]],
      ["Frosted Path",21,{"orange":23},5,"....... ....f.. fffffff ....... fffffff ....... .......",[]],
      ["Mixed Trays",44,{"violet":14,"blue":14,"orange":12},6,"....... ..g.g.. .ff.ff. fg.ffgf .fg.ff. ..f.g.. ...f...",[[30,"violet","column"],[18,"blue","row"]]],
      ["Iced Edges",27,{"orange":21},6,"..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[[23,"orange","burst"],[25,"berry","burst"]]],
      ["Candy Assortment",29,{"violet":15,"berry":15,"mint":12},6,"",[]],
      ["Closing Order",27,{"violet":24,"lemon":19},5,"....... .ffff.. .g...g. .f.g.f. .g...g. .fffff. ....f..",[[16,"violet","column"],[32,"lemon","row"]]]
    ]],
    ["Peach Lantern Hall 480","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",27,{"violet":25,"lemon":20},6,"",[[17,"violet","column"],[16,"lemon","rainbow"]]],
      ["Iced Edges",23,{"violet":22},5,"f.....f .f..ff. ..f.f.. ....... ..f.f.. .f...f. ......f",[]],
      ["Candy Assortment",31,{"lemon":17,"blue":14,"mint":16},6,"",[]],
      ["Frosted Path",17,{"violet":23},4,"..f.f.. ..f.f.. ..f.... ..f.f.. ..f.f.. ..f.f.. ..f.ff.",[]],
      ["Counter Order",21,{"mint":22,"berry":17},5,"",[]],
      ["Mixed Trays",37,{"lemon":15,"orange":17,"berry":11},6,"....... ..gfg.. fff.ff. .g...g. .f..ff. ..gfg.. .......",[[23,"lemon","row"],[16,"orange","rainbow"]]],
      ["Sugar Glass",28,{"lemon":18,"violet":17},5,"....... ..fgf.. .g.ffg. .f...f. .gf.fg. ..fgf.. .......",[]],
      ["Closing Order",27,{"berry":24,"violet":18},5,"....... ..fgf.. .gf.fg. .f..... .gf.fg. ..fgf.. .......",[[23,"berry","column"],[24,"violet","row"]]]
    ]],
    ["Pear Ferry Court 481","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",18,{"lemon":21,"berry":16},5,"",[[31,"lemon","column"],[24,"berry","burst"]]],
      ["Counter Order",26,{"orange":25,"mint":19},5,"",[]],
      ["Sugar Glass",27,{"orange":19,"mint":16},5,"....... .fgfgf. .....f. .f.g.f. .f...f. .fgfgf. .......",[]],
      ["Candy Assortment",31,{"blue":18,"violet":13,"lemon":12},6,"",[]],
      ["Iced Edges",21,{"lemon":22},5,"....... ....... fffffff ...f... fffffff ....... .......",[[30,"lemon","row"],[18,"violet","column"]]],
      ["Mixed Trays",31,{"berry":13,"orange":17,"lemon":15},5,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.fff .......",[[21,"berry","row"],[33,"orange","column"]]],
      ["Frosted Path",20,{"berry":24},4,".....f. ...f.f. ...f... ...f... .f..... .fff... ...f...",[]],
      ["Closing Order",50,{"blue":26,"violet":18},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .ff..f.",[[18,"blue","column"],[30,"violet","row"]]]
    ]],
    ["Plum Lantern Hall 482","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Frosted Path",21,{"mint":22},5,"....... ..fff.. .f...f. .f..ff. .....f. ..fff.. .......",[]],
      ["Candy Assortment",31,{"mint":14,"violet":17,"blue":15},6,"",[]],
      ["Counter Order",17,{"berry":19,"violet":17},4,"",[]],
      ["Iced Edges",29,{"blue":24},6,"....... ....... ff.f.ff f..f... ff.f.ff ......f .......",[]],
      ["Special Delivery",30,{"orange":24,"berry":18},6,"",[[24,"orange","burst"]]],
      ["Sugar Glass",26,{"orange":18,"mint":18},6,"....... .fffff. .g...g. .f.g.f. .gf..g. .fffff. .......",[[24,"orange","rainbow"]]],
      ["Mixed Trays",33,{"orange":15,"mint":14,"berry":14},6,"....... ...fgf. ...f.ff ..fgf.. .f.f... ..gf... .......",[[18,"orange","row"],[30,"mint","column"]]],
      ["Closing Order",46,{"berry":27,"blue":17},6,"f.....f ......f ...g... ..ggg.. ...g... ....... f.....f",[[31,"berry","burst"],[24,"blue","burst"]]]
    ]],
    ["Poppy Glasshouse 483","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",26,{"orange":23,"lemon":17},5,"",[]],
      ["Sugar Glass",28,{"berry":22,"violet":15},5,"....... ..gfg.. .ff.ff. .g...gf .f..ff. ..gfg.. .......",[[24,"berry","burst"]]],
      ["Special Delivery",28,{"orange":21,"mint":16},6,"",[[24,"orange","rainbow"]]],
      ["Frosted Path",18,{"violet":23},5,"....... ..fff.. .f...f. .f...f. .f...f. ..f.f.. ....f..",[]],
      ["Mixed Trays",48,{"blue":17,"orange":12,"berry":12},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[17,"blue","row"],[24,"orange","column"]]],
      ["Iced Edges",39,{"mint":24},6,"ff....f ....... ....... ..fff.. ...f... ....... f.....f",[]],
      ["Candy Assortment",30,{"mint":14,"lemon":16,"berry":15},6,"",[]],
      ["Closing Order",51,{"berry":25,"blue":19},6,"....... fffgfff .f.f... .f.g... .f.f.f. fffgfff .......",[[25,"berry","burst"],[23,"blue","burst"]]]
    ]],
    ["Quince Lantern Hall 484","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",26,{"mint":24,"blue":20},6,"",[[31,"mint","burst"],[24,"blue","burst"]]],
      ["Iced Edges",43,{"blue":25},6,"f.....f .f...f. ..f.f.. ....... .ff.f.. .f...f. ......f",[]],
      ["Candy Assortment",31,{"berry":17,"orange":15,"lemon":12},6,"",[]],
      ["Frosted Path",19,{"mint":22},5,"....... .....f. ..f.f.. ...ff.. ..f.f.. .f...f. .......",[]],
      ["Counter Order",23,{"violet":25,"orange":21},5,"",[]],
      ["Mixed Trays",37,{"mint":17,"berry":15,"violet":10},6,".f...f. ..g.g.. .f.fff. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[17,"mint","burst"],[24,"berry","burst"]]],
      ["Sugar Glass",38,{"blue":18,"lemon":13},6,"....... ..gfg.. .ff.ff. .g...g. .ff.f.. ..gfg.. .......",[[24,"blue","burst"]]],
      ["Closing Order",30,{"orange":24,"lemon":17},5,"....... .ff.ff. .g...g. .f.g.f. .g...gf .fffff. .......",[[16,"orange","column"],[32,"lemon","row"]]]
    ]],
    ["Raspberry Glasshouse 485","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",22,{"violet":19,"berry":18},5,"",[]],
      ["Frosted Path",19,{"berry":20},4,"....... .f...f. ..f.f.. ...f... ..f.ff. .f...f. .......",[]],
      ["Candy Assortment",28,{"violet":14,"lemon":17,"orange":15},5,"",[]],
      ["Sugar Glass",27,{"violet":19,"orange":13},5,"..fff.. .f.g... ff...f. f.g.g.f .f...f. .f.g.f. ..fff..",[]],
      ["Special Delivery",24,{"mint":23,"orange":19},6,"",[[25,"mint","burst"],[24,"orange","burst"]]],
      ["Iced Edges",31,{"violet":23},6,"..f.f.. ..f.... ..f.f.. ..f.f.. ..f.f.. ..f.f.. ..f.f..",[]],
      ["Mixed Trays",34,{"mint":13,"violet":16,"lemon":11},6,"...f... ..fgf.. .gf.fg. ...f..f .gf.gf. ..fgf.. ..ff...",[[32,"mint","row"],[16,"violet","column"]]],
      ["Closing Order",30,{"orange":27,"lemon":18},5,"...f... ..g.g.. .ff.ff. fg.f.gf .fg.ff. ..f.g.. .......",[[30,"orange","column"],[18,"lemon","row"]]]
    ]],
    ["Rose Ferry Court 486","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",21,{"mint":24},5,"..fff.. ..f.f.. ....... ..fff.. ....... ..f.... ..fff..",[]],
      ["Candy Assortment",28,{"lemon":15,"orange":14,"mint":12},5,"",[]],
      ["Counter Order",24,{"orange":24,"violet":18},5,"",[]],
      ["Iced Edges",35,{"orange":23},6,"....... ....... ff...ff f..f..f ff.f.ff ....... .......",[]],
      ["Special Delivery",20,{"violet":22,"mint":17},5,"",[[17,"violet","row"],[24,"mint","column"]]],
      ["Sugar Glass",43,{"blue":23,"lemon":14},6,"..f.... fffgfff .f.f.f. ...g... .f.f.f. fffgfff .......",[]],
      ["Mixed Trays",34,{"lemon":16,"orange":13,"mint":12},6,"....... ..gfg.. .ff.fff .g...g. .ff.ff. ..g.g.. .......",[[24,"lemon","burst"]]],
      ["Closing Order",43,{"blue":25,"orange":18},6,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[45,"blue","column"],[11,"orange","row"]]]
    ]],
    ["Saffron Glasshouse 487","market","Fill the market trays and open the frosted paths.", [
      ["Counter Order",23,{"mint":24,"violet":17},5,"",[]],
      ["Sugar Glass",31,{"mint":18,"lemon":13},6,"....... .fgfgf. .....f. .f.g.f. .f...f. .fgfgf. ...f...",[]],
      ["Special Delivery",17,{"orange":22,"lemon":16},5,"",[[23,"orange","row"],[24,"lemon","burst"]]],
      ["Frosted Path",23,{"mint":20},5,"....... .f...f. ..f.f.. ..ff... ..f.f.. .....f. .......",[]],
      ["Mixed Trays",48,{"lemon":17,"mint":15,"berry":13},6,"...f... ...f... ..fff.. .f.gff. ..fff.. ...f... ...ff..",[[23,"lemon","burst"],[24,"mint","burst"]]],
      ["Iced Edges",29,{"orange":21},6,"f...... .f...f. ..f.f.. ....... ..f.f.. .f...f. f.....f",[]],
      ["Candy Assortment",30,{"blue":15,"lemon":17,"orange":13},6,"",[]],
      ["Closing Order",30,{"lemon":27,"violet":20},5,".f...f. ..g.g.. .f...f. ..fgf.. .f.f.f. ..g.g.. .f...ff",[[30,"lemon","column"],[18,"violet","row"]]]
    ]],
    ["Sherbet Ferry Court 488","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",26,{"berry":20,"orange":20},6,"",[[3,"berry","column"],[39,"orange","row"]]],
      ["Iced Edges",41,{"lemon":26},6,".f...f. f.....f fff.ff. ....... ..f.ff. f.....f .f...f.",[]],
      ["Candy Assortment",29,{"orange":16,"mint":13,"violet":12},6,"",[]],
      ["Frosted Path",24,{"orange":24},5,"..f.f.. ..f.f.. ..f.f.. ..f.... ..f.f.. ..f.f.. ..f.f..",[]],
      ["Counter Order",22,{"lemon":22,"orange":17},5,"",[]],
      ["Mixed Trays",31,{"mint":17,"berry":13,"violet":13},5,"...f... ..g.f.. .ff.gf. fg.f.gf .ff..f. ..g.g.. ...f...",[[24,"mint","burst"]]],
      ["Sugar Glass",42,{"mint":19,"orange":18},6,"...f... .ff.fff f..g..f fg...gf f..g..f .ff.ff. ...f...",[]],
      ["Closing Order",49,{"lemon":26,"orange":22},6,".f...f. ..g.g.. .f.f.f. ...gf.. .f.f.f. ..gfg.. .f...f.",[[24,"lemon","burst"]]]
    ]],
    ["Sparkling Lantern Hall 489","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",21,{"mint":19,"berry":17},5,"",[]],
      ["Frosted Path",24,{"mint":22},5,"....... .f..... ff...ff f..f..f ff.f.ff ....... .......",[]],
      ["Candy Assortment",27,{"blue":17,"violet":17,"lemon":11},6,"",[]],
      ["Sugar Glass",25,{"berry":18,"violet":14},5,"f.....f ....... ...g... ..ggg.. ...g... ...f... f.....f",[[23,"berry","row"],[30,"violet","rainbow"]]],
      ["Special Delivery",31,{"lemon":24,"blue":18},6,"",[[24,"lemon","rainbow"]]],
      ["Iced Edges",31,{"orange":26},5,".f...f. f.....f fff.ff. ....... .ff.ff. f.....f .f...f.",[]],
      ["Mixed Trays",36,{"blue":13,"berry":13,"violet":11},6,"....... .fffff. .g...g. .f.g.f. .g...g. ..ffff. .......",[[24,"blue","burst"]]],
      ["Closing Order",31,{"blue":22,"lemon":17},6,"....... ..fgf.. .gf.fg. .....f. fgf.fg. ..fgf.. .......",[[31,"blue","column"],[32,"lemon","rainbow"]]]
    ]],
    ["Strawberry Ferry Court 490","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Special Delivery",28,{"berry":24,"orange":21},6,"",[[17,"berry","column"],[24,"orange","burst"]]],
      ["Counter Order",19,{"berry":22,"lemon":20},4,"",[]],
      ["Sugar Glass",28,{"orange":21,"lemon":15},5,"f.....f ....... ...g... ..ggg.. ...g... ......f ......f",[[17,"orange","burst"],[31,"lemon","burst"]]],
      ["Candy Assortment",25,{"berry":14,"mint":16,"orange":12},5,"",[]],
      ["Iced Edges",30,{"orange":24},6,"....... ....... fffffff ....... .ffffff ......f .......",[[24,"orange","rainbow"]]],
      ["Mixed Trays",33,{"orange":16,"violet":12,"berry":13},6,"....... ..gfg.. .ff.ff. .g..fg. .ff.ff. ..gfg.. .......",[[25,"orange","row"],[24,"violet","burst"]]],
      ["Frosted Path",18,{"mint":24},4,"....... .ff..f. ..f.f.. ....... ..f.f.. .f...f. .......",[]],
      ["Closing Order",29,{"violet":24,"mint":17},5,"f.....f ....... ...g... ..ggg.. ...g... f...... f.....f",[[24,"violet","rainbow"]]]
    ]],
    ["Sugar Lantern Hall 491","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",19,{"violet":23,"lemon":18},5,"",[]],
      ["Sugar Glass",46,{"orange":21,"lemon":18},6,"....... fffgfff .f.f.f. ...g... .f.f.f. fffgfff .......",[[25,"orange","burst"],[23,"lemon","burst"]]],
      ["Special Delivery",21,{"berry":24,"violet":20},5,"",[[31,"berry","row"],[24,"violet","column"]]],
      ["Frosted Path",17,{"lemon":19},4,"....... .f...f. ..f.... ...f... ..f.f.. .f...f. .......",[]],
      ["Mixed Trays",33,{"berry":18,"lemon":15,"orange":13},5,"....... .fgfgf. .f...f. .f.g.f. .f....f .fgfgf. .......",[[18,"berry","row"],[30,"lemon","column"]]],
      ["Iced Edges",43,{"lemon":25},6,".f...f. f.f.f.f ..f.f.. ....... ..f.f.. f.f.f.f .f...f.",[]],
      ["Candy Assortment",28,{"violet":16,"orange":13,"blue":13},6,"",[]],
      ["Closing Order",36,{"lemon":24,"mint":19},5,"..fff.. .f.g.f. .f...f. ffg.g.f .f...f. .f.g.f. ..fff..",[[32,"lemon","row"],[16,"mint","column"]]]
    ]],
    ["Tangerine Glasshouse 492","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",26,{"orange":22,"lemon":19},6,"",[[27,"orange","row"],[15,"lemon","column"]]],
      ["Iced Edges",51,{"lemon":23},6,"..fff.. .f.f.f. .f...f. f.f.f.f .f...f. .f.f.f. ..fff..",[]],
      ["Candy Assortment",29,{"lemon":17,"berry":15,"orange":12},6,"",[]],
      ["Frosted Path",23,{"lemon":24},5,"....... ..ff... .f...f. .f...f. .ff..f. ..fff.. .......",[]],
      ["Counter Order",24,{"lemon":24,"orange":22},5,"",[]],
      ["Mixed Trays",36,{"berry":13,"blue":16,"lemon":11},6,"...f... ...f... ..fff.. .ffgfff ..fff.. ...f... .......",[[18,"berry","row"],[30,"blue","column"]]],
      ["Sugar Glass",42,{"orange":19,"violet":13},6,"....... f.f.f.. .g.f.g. ..fgf.. .g.f.g. f.fff.f .......",[]],
      ["Closing Order",31,{"mint":24,"orange":21},5,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. .f.....",[[30,"mint","column"],[18,"orange","row"]]]
    ]],
    ["Toffee Lantern Hall 493","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",30,{"mint":27,"berry":21},5,"",[]],
      ["Frosted Path",18,{"orange":22},5,"....... ....... ff.f.ff f..ff.f ff.f.ff ....... .......",[]],
      ["Candy Assortment",26,{"violet":16,"mint":18,"orange":13},5,"",[]],
      ["Sugar Glass",27,{"berry":19,"violet":15},5,"....... ..gfg.. .f..ff. fg...g. .ff.ff. ..gfg.. .......",[]],
      ["Special Delivery",31,{"berry":24,"orange":20},6,"",[[17,"berry","column"],[24,"orange","burst"]]],
      ["Iced Edges",40,{"blue":24},6,"....... .....f. f..f.ff f..f..f ff.f.ff ....... .......",[]],
      ["Mixed Trays",32,{"berry":18,"orange":14,"lemon":11},5,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[31,"berry","column"],[32,"orange","rainbow"]]],
      ["Closing Order",39,{"orange":25,"mint":22},6,"...f... ..fgf.. .gf.fg. f.ff..f .gf.gf. ..fgf.. ...f...",[[24,"orange","burst"]]]
    ]],
    ["Vanilla Glasshouse 494","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",31,{"lemon":24,"mint":20},6,"",[[25,"lemon","row"],[18,"mint","rainbow"]]],
      ["Counter Order",27,{"orange":24,"mint":22},5,"",[]],
      ["Sugar Glass",28,{"mint":21,"violet":17},5,"....... .fgfgf. .f...f. .f.g.f. .f...f. ..gfgf. .......",[]],
      ["Candy Assortment",28,{"berry":16,"mint":15,"lemon":14},6,"",[]],
      ["Iced Edges",29,{"lemon":23},6,"....... ....... ff.f.ff f..f..f ff.ffff ....... .......",[]],
      ["Mixed Trays",48,{"violet":18,"orange":15,"blue":13},6,"...f... ...f... ..fff.. .ffgff. ..fff.. ...f... ...ff..",[[23,"violet","burst"],[24,"orange","burst"]]],
      ["Frosted Path",19,{"mint":22},4,".f..... .f...f. ..f.... ...f... ..f.f.. .f...f. .......",[]],
      ["Closing Order",53,{"blue":24,"berry":18},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[31,"blue","row"],[24,"berry","column"]]]
    ]],
    ["Violet Ferry Court 495","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",24,{"berry":23},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
      ["Candy Assortment",27,{"mint":14,"blue":14,"orange":13},6,"",[]],
      ["Counter Order",26,{"mint":25,"lemon":22},5,"",[]],
      ["Iced Edges",30,{"berry":24},6,".f...f. f.f.f.f ..f.f.. ....... ..f.f.. f...f.f .f...f.",[[17,"berry","burst"],[31,"blue","burst"]]],
      ["Special Delivery",20,{"lemon":21,"orange":19},5,"",[[24,"lemon","rainbow"]]],
      ["Sugar Glass",36,{"berry":21,"mint":15},6,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[]],
      ["Mixed Trays",36,{"orange":16,"blue":13,"violet":15},6,"....... .fgfgff .f...f. .f.g.f. .f...f. .fgfgf. .......",[[24,"orange","rainbow"]]],
      ["Closing Order",36,{"mint":27,"berry":20},6,"....... ffffff. .g...g. .f.g... .g...g. .fffff. .......",[[24,"mint","burst"]]]
    ]],
    ["Wafer Glasshouse 496","market","Fill the market trays and open the frosted paths.", [
      ["Special Delivery",18,{"lemon":22,"mint":21},5,"",[[25,"lemon","row"],[32,"mint","rainbow"]]],
      ["Iced Edges",34,{"berry":22},6,"f.....f .f..ff. ..f.f.. ....... ..f.f.. .f...f. f.....f",[]],
      ["Candy Assortment",27,{"orange":17,"lemon":17,"mint":11},6,"",[]],
      ["Frosted Path",27,{"mint":24},5,"....... .f...f. ..f.... ...f... ..f.f.. .f...f. .......",[]],
      ["Counter Order",25,{"mint":22,"lemon":18},5,"",[]],
      ["Mixed Trays",32,{"mint":17,"lemon":16,"berry":11},5,"....... ....ff. ...f.gf .ffgff. .g.f... .ff.... .......",[[23,"mint","row"],[24,"lemon","burst"]]],
      ["Sugar Glass",28,{"violet":22,"mint":17},5,"....... fffgfff ff.f.f. ...g... .f.f.f. fffgfff .......",[[31,"violet","burst"],[24,"mint","burst"]]],
      ["Closing Order",37,{"lemon":26,"mint":22},6,"....... fff.f.f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[27,"lemon","row"],[15,"mint","column"]]]
    ]],
    ["Walnut Ferry Court 497","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Counter Order",20,{"lemon":20,"berry":18},5,"",[]],
      ["Frosted Path",26,{"lemon":22},5,"....... ..ff... .f...f. .ff..f. .f...f. ..fff.. .......",[]],
      ["Candy Assortment",28,{"blue":17,"orange":14,"violet":13},6,"",[]],
      ["Sugar Glass",26,{"lemon":20,"blue":15},6,"....... ..fgf.. .gf.fg. .f...f. .g..fg. .ffgf.. .......",[[18,"lemon","row"],[30,"blue","column"]]],
      ["Special Delivery",23,{"orange":21,"berry":19},5,"",[[31,"orange","burst"],[17,"berry","burst"]]],
      ["Iced Edges",32,{"violet":21},6,".f...f. f.....f .ff.fff ....... .ff.ff. ......f .f...f.",[]],
      ["Mixed Trays",36,{"berry":18,"orange":15,"violet":12},6,"....... .fgfgf. .....f. .f.g.f. .f...f. .fgfgf. ....f..",[[23,"berry","burst"],[24,"orange","burst"]]],
      ["Closing Order",33,{"lemon":24,"mint":17},6,"...f... ...f... ..fff.. .ffgff. ...ff.. ...f... ...ff..",[[27,"lemon","row"],[29,"mint","column"]]]
    ]],
    ["Willow Lantern Hall 498","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Special Delivery",30,{"lemon":24,"orange":21},6,"",[[24,"lemon","burst"]]],
      ["Counter Order",21,{"violet":23,"berry":17},5,"",[]],
      ["Sugar Glass",33,{"mint":22,"lemon":13},6,"....... .fgfg.. .ff..f. .f.g.f. .f...f. .fgfgf. .......",[]],
      ["Candy Assortment",29,{"mint":19,"blue":17,"orange":13},6,"",[]],
      ["Iced Edges",26,{"orange":22},6,"f.....f .f...f. ..f.f.. ....... .ff.f.. .f...f. f......",[]],
      ["Mixed Trays",39,{"orange":17,"lemon":15,"mint":15},5,"......f ....... ...g... ..ggg.. ...g... ......f f.....f",[[24,"orange","burst"]]],
      ["Frosted Path",22,{"violet":22},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f..... .......",[]],
      ["Closing Order",30,{"violet":23,"orange":20},5,".f...f. .ff.ff. .f...f. .gfgfgf .f...f. .ff.ff. .f...f.",[[18,"violet","row"],[30,"orange","column"]]]
    ]],
    ["Winter Ferry Court 499","pier","Pack the dock orders and use line clears to reach the edges.", [
      ["Frosted Path",25,{"mint":22},5,"..ff.f. ..f.f.. ....... ..fff.. ....... ..f.f.. ..fff..",[]],
      ["Candy Assortment",28,{"violet":15,"orange":15,"blue":14},6,"",[]],
      ["Counter Order",23,{"orange":23,"berry":21},5,"",[]],
      ["Iced Edges",47,{"orange":26},6,"f.....f ....... ...f... ..f.f.. ...f... ....... ff....f",[]],
      ["Special Delivery",22,{"mint":21,"lemon":16},6,"",[[17,"mint","column"],[18,"lemon","rainbow"]]],
      ["Sugar Glass",30,{"violet":20,"mint":18},6,"....... ...fff. ...f.g. .ffgff. .g.f... .ff.... .......",[]],
      ["Mixed Trays",36,{"blue":16,"mint":17,"lemon":14},6,"...f... ..g.g.. .f..ff. fg.f.gf .ff.gf. ..g.f.. ...f...",[[25,"blue","burst"],[23,"mint","burst"]]],
      ["Closing Order",32,{"orange":23,"lemon":22},6,"..fff.. .f.g.f. .f...f. f.g.gff .f...f. .f.g.f. ..ff...",[[31,"orange","burst"],[17,"lemon","burst"]]]
    ]],
    ["Zest Lantern Hall 500","square","Fill the evening orders and pair specials around the sugar glass.", [
      ["Counter Order",25,{"mint":25,"berry":18},5,"",[]],
      ["Sugar Glass",27,{"mint":21,"berry":18},5,"....... ....ff. ..ff.g. .ffgff. .g.f... .ff.... .......",[]],
      ["Special Delivery",19,{"violet":21,"mint":17},5,"",[[23,"violet","column"],[24,"mint","row"]]],
      ["Frosted Path",17,{"orange":22},5,"....... ...fff. ....... ..ff.ff ....... ff..... .......",[]],
      ["Mixed Trays",36,{"lemon":18,"berry":14,"orange":10},6,".f....f ....... ...g... ..ggg.. ...g... ....... f.....f",[[25,"lemon","burst"],[24,"berry","burst"]]],
      ["Iced Edges",23,{"berry":25},5,".f...f. ..f.f.. .f.f.f. ..fff.. .f.f.f. ..f.f.. .f.....",[[24,"berry","burst"]]],
      ["Candy Assortment",27,{"violet":19,"mint":16,"lemon":15},5,"",[]],
      ["Closing Order",31,{"berry":22,"mint":22},6,"....... ...f... ..fff.. fffgfff f.f.f.. ...f... .......",[[24,"berry","rainbow"]]]
    ]]
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = districts;
  else root.BonbonExpansion = districts;
})(globalThis);
