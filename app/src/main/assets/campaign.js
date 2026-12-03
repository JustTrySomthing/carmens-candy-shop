// Districts and levels 25–1,000. These boards are fixed when the game ships.
(function (root) {
  'use strict';

  const districts = [
    ["Honeycomb Hollow", "market", "Pack picnic sweets and crack the frosting around each garden order.", [
        ["First Order",15,{"mint":18,"lemon":13},4,"",[]],
        ["Frosted Path",20,{"orange":20},5,"....... ....ff. ....f.. ...f... ..f.... .ff.... .......",[]],
        ["Candy Counter",27,{"lemon":16,"berry":16,"blue":15},6,"",[]],
        ["Glazed Windows",25,{"violet":19},5,"....... .fffff. .f.g.f. .f.g.f. .f.g.f. .fffff. .......",[[25,"violet","column"],[24,"violet","column"]]],
        ["Special Delivery",20,{"berry":17,"mint":16},5,"",[[17,"berry","column"],[16,"mint","rainbow"]]],
        ["Sugarwork",21,{"orange":18},5,"....... .f...f. ...f... .f.f.f. ...f... .f...f. .......",[[23,"orange","burst"]]],
        ["Sampler Tray",29,{"blue":21,"orange":16},6,".f...f. .ff.ff. ..fgf.. ...g... ..fgf.. .ff.ff. .f...f.",[[26,"blue","row"],[25,"orange","burst"]]],
        ["District Finale",29,{"orange":22,"lemon":18},5,"..fff.. ....... ff.g.ff f.ggg.f ff.g.ff ....... ..fff..",[[10,"orange","column"],[17,"lemon","burst"]]]
    ]],
    ["Preserve Row", "market", "Pack picnic sweets and crack the frosting around each garden order.", [
        ["Opening Tray",20,{"orange":18,"lemon":15},5,"",[]],
        ["Sugar Trail",20,{"orange":20},5,"....... ...f... ..ff... .f.f.f. ..fff.. ...f... .......",[]],
        ["Color Cart",28,{"orange":17,"violet":15,"mint":14},6,"",[]],
        ["Glasswork",25,{"lemon":21},5,"....... f...... .fgff.. .fgggff ..ffgf. ....f.f .......",[[24,"lemon","burst"],[25,"lemon","burst"]]],
        ["Double Feature",24,{"blue":17,"orange":17},6,"",[[26,"blue","row"],[38,"orange","column"]]],
        ["Frosted Border",22,{"mint":20},5,"...f... ...f.f. ....... ..fff.. ....... .f.f.f. .......",[[24,"mint","rainbow"]]],
        ["House Selection",27,{"mint":19,"orange":15},5,"...f... ..fgf.. .f.g.f. fgff.gf .f.g.f. ..fgf.. ...f...",[[28,"mint","row"],[18,"orange","column"]]],
        ["Closing Order",31,{"orange":21,"violet":18},6,"....... .fffff. ff.g.f. .f.g.f. .f.g.f. .fff.f. .......",[[23,"orange","column"],[24,"violet","column"]]]
    ]],
    ["Buttercream Gardens", "market", "Pack picnic sweets and crack the frosting around each garden order.", [
        ["Morning Batch",22,{"lemon":17,"violet":15},5,"",[]],
        ["Frosted Arches",24,{"berry":20},5,"....... .....f. ...f.f. ..ffff. .f.f... .f..... .......",[]],
        ["Sweet Sampler",22,{"mint":18,"orange":17,"lemon":13},5,"",[]],
        ["Glazed Center",25,{"mint":22},5,".....f. ff...ff .ff.ff. ..ggg.. .ff.ff. ff...ff .......",[[25,"mint","row"],[32,"mint","rainbow"]]],
        ["Rocket Order",29,{"mint":18,"lemon":19},6,"",[[23,"mint","burst"]]],
        ["Iced Corners",21,{"lemon":20},5,"....... ..f.f.. ...f... ..f.f.. ...f... .ff.f.. .......",[[22,"lemon","row"],[23,"lemon","burst"]]],
        ["Party Platters",29,{"violet":20,"mint":16},6,"....... ..f.f.. fffgfff .g...gf fffgfff ..f.f.. .......",[[24,"violet","burst"],[3,"mint","row"]]],
        ["Celebration",31,{"mint":19,"lemon":18},6,"....... .fffff. ..g.g.. ffffff. ..g.g.. .fffff. .......",[[24,"mint","burst"],[23,"lemon","burst"]]]
    ]],
    ["Vanilla Village", "market", "Pack picnic sweets and crack the frosting around each garden order.", [
        ["First Batch",15,{"mint":19,"lemon":13},4,"",[]],
        ["Frozen Tiles",24,{"berry":18},5,"....... .f...f. ...f... .f.f.f. ...f... .f...f. .......",[]],
        ["Counter Orders",29,{"lemon":18,"berry":17,"blue":13},6,"",[]],
        ["Double Glaze",25,{"violet":20},5,"....... ..fff.. .ffgff. .f.g.f. .ffgff. ..fff.. ...f...",[[22,"violet","row"],[10,"violet","column"]]],
        ["Candy Pairing",20,{"lemon":20,"violet":17},5,"",[[24,"lemon","rainbow"]]],
        ["Frosted Lanes",21,{"violet":19},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .......",[[46,"violet","column"],[16,"violet","row"]]],
        ["Four Flavors",29,{"berry":19,"blue":16},6,".....f. ...ff.. ..fggf. ..fgf.. .fggf.. ..ff... .f.....",[[25,"berry","column"],[24,"blue","column"]]],
        ["Showcase",29,{"orange":20,"lemon":20},5,"....... .f.f.f. .fgfgf. .f.f.f. .fgfgf. .f.f.f. .......",[[31,"orange","column"],[30,"lemon","rainbow"]]]
    ]],
    ["Cherry Orchard", "market", "Pack picnic sweets and crack the frosting around each garden order.", [
        ["Shop Opening",22,{"violet":17,"berry":13},5,"",[]],
        ["Ice Patterns",23,{"orange":19},5,"....... ....... .f.fff. ..f.f.. .f.f.f. ....... .......",[]],
        ["Mixed Sweets",30,{"orange":17,"violet":17,"mint":13},6,"",[]],
        ["Sugar Mosaic",34,{"berry":19},5,"..f.f.. ..fgf.. .ff.ff. ..gfg.. .ff.ff. ..fgf.. ..f.f..",[[31,"berry","burst"]]],
        ["Fireworks",22,{"orange":19,"violet":19},6,"",[[10,"orange","column"],[17,"violet","burst"]]],
        ["Iced Edges",21,{"lemon":19},5,"....... .ff.... ...f... ..fff.. ...f... ....ff. .....f.",[[24,"lemon","burst"],[27,"lemon","column"]]],
        ["Tasting Flight",27,{"berry":21,"mint":17},5,"....... ..fff.. .ffgff. .f.g.f. .ffgff. ..fff.. ..ff...",[[24,"berry","burst"],[17,"mint","burst"]]],
        ["Final Delivery",36,{"orange":21,"violet":19},6,".f...f. ..f.f.. ...g.f. .fgggf. ...g... ..f.f.. .f...f.",[[22,"orange","row"],[23,"violet","burst"]]]
    ]],
    ["Cocoa Quay", "pier", "Keep the boardwalk stocked. Save a special for frosting along the edges.", [
        ["First Order",19,{"lemon":18,"violet":14},5,"",[]],
        ["Frosted Path",21,{"mint":18},5,"....... .f..... .f..... ...f... ....ff. .....ff .......",[]],
        ["Candy Counter",22,{"berry":15,"mint":16,"orange":12},5,"",[]],
        ["Glazed Windows",25,{"lemon":20},5,"..f.f.. ..fgf.. .ff.ff. ..g.g.. .ff.ff. .f.gf.. ..f.f..",[[24,"lemon","rainbow"]]],
        ["Special Delivery",25,{"violet":19,"mint":19},6,"",[[44,"violet","column"],[18,"mint","row"]]],
        ["Sugarwork",21,{"berry":20},5,"....f.. ...f... ....... ..f.f.. ....f.. ...f... ..f.f..",[[23,"berry","column"],[24,"berry","column"]]],
        ["Sampler Tray",29,{"mint":18,"lemon":17},6,"...f... .ffgf.. .f.g.f. fgf..gf .f.g.f. ..fgf.. ...f...",[[31,"mint","column"],[30,"lemon","rainbow"]]],
        ["District Finale",37,{"orange":19,"violet":20},6,"....... fff.f.f .fgfgf. ..f.f.. .fgfgf. f...f.f .......",[[31,"orange","row"],[24,"violet","row"]]]
    ]],
    ["Sherbet Shore", "pier", "Keep the boardwalk stocked. Save a special for frosting along the edges.", [
        ["Opening Tray",15,{"lemon":19,"berry":15},4,"",[]],
        ["Sugar Trail",20,{"violet":19},5,"....... ..f.f.. .f...f. ...f... .f...f. ..f.f.. .......",[]],
        ["Color Cart",28,{"mint":15,"lemon":16,"berry":12},6,"",[]],
        ["Glasswork",25,{"violet":19},5,"....... .fffff. .f.g.f. .f.g.f. .f.g.f. .fffff. .......",[[22,"violet","row"],[23,"violet","burst"]]],
        ["Double Feature",21,{"orange":20,"lemon":19},5,"",[[24,"orange","burst"],[3,"lemon","row"]]],
        ["Frosted Border",21,{"violet":20},5,"....... ..f.f.. .f...f. ...f... .f...f. ..f.f.. .......",[[24,"violet","burst"],[31,"violet","burst"]]],
        ["House Selection",38,{"orange":18,"violet":17},6,"....... ff...ff .ff.ff. ..ggg.. .ff.ff. ff...ff .......",[[38,"orange","column"],[22,"violet","row"]]],
        ["Closing Order",29,{"berry":22,"mint":18},5,"..f.f.. ..fgf.. .ff.ff. ..g.g.. .ff.ff. ..fgf.. ..f.f..",[[24,"berry","burst"],[17,"mint","burst"]]]
    ]],
    ["Coconut Cove", "pier", "Keep the boardwalk stocked. Save a special for frosting along the edges.", [
        ["Morning Batch",20,{"violet":18,"berry":13},5,"",[]],
        ["Frosted Arches",20,{"violet":21},5,"....... .f..... .f.f... ..fff.. ..ff.f. .....f. .......",[]],
        ["Sweet Sampler",25,{"blue":16,"orange":16,"violet":13},6,"",[]],
        ["Glazed Center",25,{"lemon":22},5,"....... ...fff. ...fgf. .fgggf. .fgf... .ff.... .......",[[44,"lemon","column"],[18,"lemon","row"]]],
        ["Rocket Order",27,{"lemon":20,"berry":18},6,"",[[25,"lemon","column"],[24,"berry","column"]]],
        ["Iced Corners",27,{"violet":20,"orange":11},5,"....... .f...f. ...f... .f.f.f. ...f... ff...f. .......",[[23,"violet","row"],[16,"violet","rainbow"]]],
        ["Party Platters",33,{"orange":21,"lemon":15},5,"..f.f.. ..fgf.. .ff.ff. ..g.g.. .ff.ff. ..fgf.. ..f.ff.",[[17,"orange","burst"]]],
        ["Celebration",31,{"blue":22,"orange":17},6,".ff..f. ..f.f.. .fgfgf. ..f.f.. .fgfgf. ..f.f.. .f...f.",[[17,"blue","column"],[18,"orange","rainbow"]]]
    ]],
    ["Sundae Harbor", "pier", "Keep the boardwalk stocked. Save a special for frosting along the edges.", [
        ["First Batch",19,{"mint":18,"orange":14},5,"",[]],
        ["Frozen Tiles",21,{"lemon":21},5,"....... .f.f.f. ....... ..fff.. ....... ff.f.f. .......",[]],
        ["Counter Orders",22,{"mint":17,"orange":17,"lemon":14},5,"",[]],
        ["Double Glaze",29,{"mint":19},5,".f..... ..ff... ffggf.. ..fgf.. ..fggf. ...ff.. .....f.",[[24,"mint","burst"],[21,"mint","column"]]],
        ["Candy Pairing",24,{"berry":20,"blue":18},6,"",[[24,"berry","burst"],[23,"blue","burst"]]],
        ["Frosted Lanes",21,{"violet":20},5,"....... .f..... .f.f... .ffff.. ...f.f. .....f. .......",[[38,"violet","column"],[26,"violet","row"]]],
        ["Four Flavors",38,{"berry":19,"blue":15},6,".f..... .f.f.f. .fgfgf. .f.f.f. .fgfgf. .f.f.f. .......",[[24,"berry","rainbow"]]],
        ["Showcase",31,{"berry":19,"blue":20},6,"....... ....f.f ..ffgf. .fgggf. .fgff.. f.f.... f......",[[38,"berry","column"],[31,"blue","burst"]]]
    ]],
    ["Tangerine Wharf", "pier", "Keep the boardwalk stocked. Save a special for frosting along the edges.", [
        ["Shop Opening",15,{"violet":17,"mint":14},4,"",[]],
        ["Ice Patterns",21,{"violet":20},5,"....... ....ff. ....... ...f... ..f.... .ff.... .......",[]],
        ["Mixed Sweets",27,{"lemon":16,"berry":16,"blue":14},6,"",[]],
        ["Sugar Mosaic",25,{"berry":20},5,"....... ....ff. ...fg.. .fgggf. .fgf... .ff.... .......",[[17,"berry","row"],[24,"berry","row"]]],
        ["Fireworks",20,{"lemon":17,"violet":19},5,"",[[31,"lemon","column"],[30,"violet","rainbow"]]],
        ["Iced Edges",21,{"berry":19},5,"....... ..f.f.. ...f... ..f.f.. ...f... ....f.. .......",[[31,"berry","burst"]]],
        ["Tasting Flight",29,{"blue":18,"orange":17},6,"....... f..f... .f.g.f. ..ggg.. .f.g.f. f..f..f .......",[[38,"blue","column"],[31,"orange","burst"]]],
        ["Final Delivery",29,{"mint":21,"orange":17},5,"....f.. ..fgf.. .ff.ff. ..g.g.. .ff.ff. ..fgf.. ..f.f..",[[25,"mint","column"],[24,"orange","column"]]]
    ]],
    ["Marzipan Moonrise", "square", "Fill the evening trays and set up big clears for the final order.", [
        ["First Order",20,{"lemon":19,"violet":16},5,"",[]],
        ["Frosted Path",20,{"berry":18},5,"....... ..f.f.. .f...f. ...f... .f...f. ..fff.. .......",[]],
        ["Candy Counter",32,{"blue":18,"orange":16,"violet":15},6,"",[]],
        ["Glazed Windows",25,{"berry":20},5,".....f. ....ff. ...fgf. .fgggf. .fgf... .ff.... .......",[[24,"berry","burst"],[25,"berry","burst"]]],
        ["Special Delivery",25,{"blue":18,"orange":17},6,"",[[38,"blue","column"],[26,"orange","row"]]],
        ["Sugarwork",21,{"lemon":19},5,"....... .ff.... ..f.... ..ff... ....f.. ....ff. .......",[[24,"lemon","rainbow"]]],
        ["Sampler Tray",27,{"violet":20,"berry":17},5,"....... .fffff. ..g.gf. .fffff. ..g.g.. .fffff. .......",[[4,"violet","column"],[30,"berry","row"]]],
        ["District Finale",31,{"lemon":19,"berry":20},6,"....... .f.f.f. .fgfgf. .f.fff. .fgfgf. .f.f.f. .......",[[24,"lemon","burst"],[31,"berry","burst"]]]
    ]],
    ["Violet Lanterns", "square", "Fill the evening trays and set up big clears for the final order.", [
        ["Opening Tray",15,{"mint":17,"orange":13},5,"",[]],
        ["Sugar Trail",20,{"violet":18},5,"....... .f..... .f.f... ..fff.. ...f.ff .....f. .......",[]],
        ["Color Cart",22,{"orange":15,"lemon":14,"violet":13},5,"",[]],
        ["Glasswork",25,{"berry":21},5,".f..... .fffff. ..g.g.. .fffff. ..g.g.. .fffff. .......",[[25,"berry","row"],[32,"berry","rainbow"]]],
        ["Double Feature",31,{"blue":18,"orange":19},6,"",[[23,"blue","burst"]]],
        ["Frosted Border",21,{"violet":20},5,"....... .f...f. .ff.f.. ...f... ..f.f.. .f...f. .......",[[38,"violet","column"],[31,"violet","burst"]]],
        ["House Selection",38,{"violet":19,"mint":17},6,"....... ..f.f.. fffgfff .gf..g. fffgfff ..f.f.. .......",[[24,"violet","burst"],[45,"mint","row"]]],
        ["Closing Order",31,{"mint":20,"lemon":18},6,".f...f. ..f.f.. .fgfgf. .ff.f.. .fgfgf. ..f.f.. .f...f.",[[17,"mint","column"],[16,"lemon","rainbow"]]]
    ]],
    ["Plum Promenade", "square", "Fill the evening trays and set up big clears for the final order.", [
        ["Morning Batch",15,{"violet":16,"mint":13},4,"",[]],
        ["Frosted Arches",20,{"mint":18},5,"....... .f..... .ff.... ...f... ....ff. .....f. .......",[]],
        ["Sweet Sampler",30,{"blue":19,"orange":16,"violet":15},6,"",[]],
        ["Glazed Center",28,{"orange":20},5,"....... ..f.f.. fffgfff .g...g. fffgfff ..f.f.. .......",[[38,"orange","column"],[22,"orange","row"]]],
        ["Rocket Order",20,{"violet":20,"berry":19},5,"",[[24,"violet","rainbow"]]],
        ["Iced Corners",21,{"mint":18},5,"....... .....f. ....ff. ...f... .ff.... .f..... .......",[[44,"mint","column"],[18,"mint","row"]]],
        ["Party Platters",29,{"orange":18,"violet":16},6,".f...f. .ff.ff. ..fgf.. ...g... ..fgf.. .ff.ff. .f...f.",[[23,"orange","column"],[24,"violet","column"]]],
        ["Celebration",29,{"lemon":21,"violet":18},5,"....... f..f..f .f.g.f. ..ggg.. .f.g.f. f..f..f .......",[[10,"lemon","column"],[17,"violet","burst"]]]
    ]],
    ["Blackberry Ballroom", "square", "Fill the evening trays and set up big clears for the final order.", [
        ["First Batch",17,{"lemon":17,"violet":13},5,"",[]],
        ["Frozen Tiles",22,{"mint":21},5,"....... .f...f. .....f. ..fff.. ....... .f.f.f. .......",[]],
        ["Counter Orders",27,{"blue":17,"orange":16,"violet":14},6,"",[]],
        ["Double Glaze",25,{"mint":19},5,".f..... ..fff.. .fggf.. ..fgf.. ..fggf. ...ff.. .......",[[31,"mint","burst"]]],
        ["Candy Pairing",23,{"violet":18,"mint":18},6,"",[[10,"violet","column"],[17,"mint","burst"]]],
        ["Frosted Lanes",21,{"lemon":19},5,"....... ..ff.f. .f..... ...f... .....f. .ffff.. ..f....",[[24,"lemon","burst"],[21,"lemon","column"]]],
        ["Four Flavors",27,{"orange":19,"lemon":18},5,"....... f..f..f ..fg.f. ..ggg.. .f.g.f. f..f..f .......",[[24,"orange","burst"],[23,"lemon","burst"]]],
        ["Showcase",39,{"violet":21,"mint":19},6,"....... ..fff.. .ffgff. .f.g.ff .ffgff. ..ff... ...f...",[[25,"violet","column"],[24,"mint","column"]]]
    ]],
    ["Moonlit Arcade", "square", "Fill the evening trays and set up big clears for the final order.", [
        ["Shop Opening",21,{"orange":16,"lemon":16},5,"",[]],
        ["Ice Patterns",23,{"orange":21},5,"....... .f.fff. ....... ..fff.. ....... .f.f.f. .......",[]],
        ["Mixed Sweets",22,{"mint":15,"orange":16,"lemon":15},5,"",[]],
        ["Sugar Mosaic",25,{"mint":21},5,"..f.... ..f.f.. fffgfff .g...g. fffgfff ..f.f.. .......",[[24,"mint","rainbow"]]],
        ["Fireworks",30,{"berry":18,"blue":19},6,"",[[46,"berry","column"],[16,"blue","row"]]],
        ["Iced Edges",21,{"violet":19},5,"....... ...f... ..fff.. ff...f. ..fff.. ...f... .......",[[23,"violet","column"],[24,"violet","column"]]],
        ["Tasting Flight",29,{"lemon":19,"berry":18},6,"....... .f.f.ff .fgfgf. .f.f.f. .fgfgf. .f.f.f. .......",[[17,"lemon","column"],[18,"berry","rainbow"]]],
        ["Final Delivery",31,{"blue":20,"orange":18},6,"....... .ffff.. .ff.ff. .fgggff .ff.ff. ..fff.. .......",[[24,"blue","burst"],[23,"orange","burst"]]]
    ]],
    ["Apricot Acres", "market", "Sort orchard candies before working through the glazed centers.", [
        ["First Order",15,{"violet":19,"mint":16},4,"",[]],
        ["Frosted Path",22,{"mint":21},5,"....... .ff.... ..f.... ...f... ....f.. ....ff. .......",[]],
        ["Candy Counter",33,{"mint":15,"lemon":17,"berry":14},6,"",[]],
        ["Glazed Windows",25,{"mint":22},5,".f..... ..ff... .fggf.. ..fgf.. ..fggf. ...ff.. .....f.",[[26,"mint","row"],[25,"mint","burst"]]],
        ["Special Delivery",20,{"violet":18,"berry":17},5,"",[[24,"violet","burst"],[3,"berry","row"]]],
        ["Sugarwork",21,{"violet":19},5,"....... ...f... ..fff.. .f...f. ..fff.. ...f... .......",[[24,"violet","burst"],[17,"violet","burst"]]],
        ["Sampler Tray",31,{"blue":21,"orange":16},6,"....... ..fff.. .ffgff. .f.g.f. .ffgff. ..fff.. ...f...",[[22,"blue","row"],[10,"orange","column"]]],
        ["District Finale",29,{"berry":19,"mint":19},5,".f...f. ..f.f.. .f.g.f. ..g.g.. .f.g.f. ..f.f.. .f...f.",[[23,"berry","row"],[30,"mint","rainbow"]]]
    ]],
    ["Lemon Conservatory", "market", "Sort orchard candies before working through the glazed centers.", [
        ["Opening Tray",19,{"violet":16,"berry":16},5,"",[]],
        ["Sugar Trail",20,{"mint":21},5,"....... ....ff. ....f.. ...ff.. ..f.... .ff.... .......",[]],
        ["Color Cart",24,{"mint":15,"lemon":15,"berry":12},6,"",[]],
        ["Glasswork",25,{"berry":21},5,"....... ....ff. ...fgf. .fgggf. ffgf... .ff.... .......",[[4,"berry","column"],[30,"berry","row"]]],
        ["Double Feature",27,{"mint":18,"lemon":17},6,"",[[25,"mint","column"],[24,"lemon","column"]]],
        ["Frosted Border",27,{"lemon":21,"orange":11},5,"....... ..f.f.. .f...f. ...ff.. .f...f. ..f.f.. .......",[[25,"lemon","row"],[32,"lemon","rainbow"]]],
        ["House Selection",27,{"mint":20,"orange":17},5,"......f f.f.f.f .fgfgf. ..f.f.. .fgfgf. f.f.f.f .......",[[25,"mint","burst"]]],
        ["Closing Order",31,{"lemon":19,"berry":19},6,"..f.f.. ..fgf.. .ff.ff. ..g.g.. .fffff. ..fgf.. ..f.f..",[[22,"lemon","row"],[23,"berry","burst"]]]
    ]],
    ["Candied Fig Court", "market", "Sort orchard candies before working through the glazed centers.", [
        ["Morning Batch",21,{"berry":17,"mint":16},5,"",[]],
        ["Frosted Arches",20,{"lemon":20},5,"....... ..f.f.. ...f... ..f.ff. ...f... ..f.... .......",[]],
        ["Sweet Sampler",22,{"berry":18,"mint":17,"orange":12},5,"",[]],
        ["Glazed Center",31,{"lemon":21},5,"....... ..f.ff. fffgf.f .g...g. fffgfff ..f.f.. .......",[[24,"lemon","burst"],[45,"lemon","row"]]],
        ["Rocket Order",24,{"orange":19,"violet":18},6,"",[[24,"orange","burst"],[25,"violet","burst"]]],
        ["Iced Corners",21,{"lemon":21},5,".f..... .f...f. ...f... .f.f.f. ...f... .....f. .......",[[10,"lemon","column"],[26,"lemon","row"]]],
        ["Party Platters",36,{"violet":21,"mint":18},6,"..fff.. ..f.f.. f.fg..f f.ggg.f f..g..f ....f.. ..fff..",[[24,"violet","rainbow"]]],
        ["Celebration",33,{"berry":19,"blue":17},6,"....... f..f..f .f.g... .fggg.. .f.g.f. f..f..f .......",[[17,"berry","row"],[24,"blue","row"]]]
    ]],
    ["Peach Blossom Lane", "market", "Sort orchard candies before working through the glazed centers.", [
        ["First Batch",15,{"berry":16,"violet":15},4,"",[]],
        ["Frozen Tiles",20,{"mint":18},5,"....... ..f.f.. .f...f. ...f... .f...f. ..f.f.. .......",[]],
        ["Counter Orders",24,{"violet":18,"mint":16,"lemon":14},6,"",[]],
        ["Double Glaze",25,{"violet":21},5,".f...f. ..f.f.. ...g... .fgggf. ...g... ..f.f.. .f...f.",[[23,"violet","column"],[24,"violet","column"]]],
        ["Candy Pairing",20,{"orange":19,"lemon":18},5,"",[[25,"orange","row"],[18,"lemon","rainbow"]]],
        ["Frosted Lanes",21,{"orange":20},5,"....... ....... .f.f.f. ..f.f.. .f.f.f. ....... .......",[[25,"orange","burst"]]],
        ["Four Flavors",37,{"violet":20,"mint":15},6,".f...f. ..f.f.. .fgfgf. ..f.f.. .fgfgf. ..f.f.. .f...f.",[[26,"violet","row"],[25,"mint","burst"]]],
        ["Showcase",29,{"orange":21,"lemon":20},5,"....... f.f.f.f .fgfgf. ..f.f.. .fgfgf. f.f.f.f .......",[[24,"orange","burst"],[23,"lemon","burst"]]]
    ]],
    ["Poppyseed Park", "market", "Sort orchard candies before working through the glazed centers.", [
        ["Shop Opening",19,{"lemon":18,"violet":13},5,"",[]],
        ["Ice Patterns",21,{"berry":20},5,"....... .f.f.f. ...f... ..fff.. ....... .f.f.f. .......",[]],
        ["Mixed Sweets",29,{"violet":18,"mint":15,"lemon":15},6,"",[]],
        ["Sugar Mosaic",25,{"mint":20},5,"...f... ..fgf.. .f.g.f. fgf.fgf .f.g.f. .ffgf.. ...f...",[[24,"mint","burst"],[31,"mint","burst"]]],
        ["Fireworks",29,{"orange":20,"violet":16},6,"",[[22,"orange","row"],[10,"violet","column"]]],
        ["Iced Edges",21,{"orange":20},5,".f..... .ff.... ..f.... ...f... ....f.. ....ff. .......",[[24,"orange","rainbow"]]],
        ["Tasting Flight",27,{"lemon":19,"violet":18},5,"....... ..fff.. .ff.ff. ffgggff .ff.ff. ..fff.. .......",[[44,"lemon","column"],[18,"violet","row"]]],
        ["Final Delivery",31,{"blue":20,"orange":17},6,"....... f.f.f.f .fgfgf. ..f.f.. .fgfgf. f.f.f.f f......",[[23,"blue","row"],[16,"orange","rainbow"]]]
    ]],
    ["Blueberry Bay", "pier", "Ship the sweetest orders and clear the frosting along the docks.", [
        ["First Order",19,{"berry":18,"mint":16},5,"",[]],
        ["Frosted Path",21,{"berry":22},5,"....... ..fff.. ....f.. ..ffff. ..f.... ..fff.. .......",[]],
        ["Candy Counter",28,{"mint":17,"lemon":17,"berry":15},6,"",[]],
        ["Glazed Windows",26,{"lemon":23},5,"..fff.. f.f.f.. f..g..f f.ggg.f f..g..f ..f.f.. ..fff..",[[31,"lemon","column"],[32,"lemon","rainbow"]]],
        ["Special Delivery",22,{"mint":19,"orange":20},5,"",[[23,"mint","burst"]]],
        ["Sugarwork",22,{"violet":21},5,"....... ....... .f.f.f. ..f.f.. .f.f.f. ...f... .......",[[38,"violet","column"],[31,"violet","burst"]]],
        ["Sampler Tray",35,{"mint":17,"lemon":15,"berry":15},6,"....... ..fff.. .ff.ff. ffgggf. .ff.ff. .ffff.. .......",[[38,"mint","column"],[31,"lemon","burst"]]],
        ["District Finale",30,{"violet":20,"berry":21},5,".f...f. ..f.f.. .fgfgf. ..f.f.. .fgfgf. ..f.f.. ff...f.",[[26,"violet","row"],[25,"berry","burst"]]]
    ]],
    ["Pistachio Pier", "pier", "Ship the sweetest orders and clear the frosting along the docks.", [
        ["Opening Tray",16,{"violet":18,"mint":15},4,"",[]],
        ["Sugar Trail",21,{"lemon":21},5,"....... ....ff. ....f.. ...f... ....... .ff.... .......",[]],
        ["Color Cart",25,{"violet":16,"mint":16,"lemon":14},6,"",[]],
        ["Glasswork",26,{"lemon":21},5,"....... ....ff. ...fgf. .fggg.. .fgf... .ff.... .......",[[38,"lemon","column"],[26,"lemon","row"]]],
        ["Double Feature",26,{"violet":20,"mint":20},6,"",[[24,"violet","rainbow"]]],
        ["Frosted Border",22,{"lemon":22},5,"....... ..f..f. .f...f. .f.f.f. .f...f. ....f.. .......",[[4,"lemon","column"],[30,"lemon","row"]]],
        ["House Selection",28,{"berry":22,"mint":16},5,"....... ..f.f.f .fgfgf. ..f.f.. .fgfgf. f.f.f.f .......",[[17,"berry","row"],[24,"mint","row"]]],
        ["Closing Order",32,{"orange":23,"violet":21},6,"....... ...ff.. .ff.ff. .fgggff .ff.ff. ..fff.. .......",[[17,"orange","row"],[24,"violet","row"]]]
    ]],
    ["Toffee Tugboats", "pier", "Ship the sweetest orders and clear the frosting along the docks.", [
        ["Morning Batch",18,{"orange":17,"lemon":16},5,"",[]],
        ["Frosted Arches",21,{"lemon":20},5,"....... ....... ffff.f. .f.f.f. .f.fff. ....... .......",[]],
        ["Sweet Sampler",23,{"orange":17,"lemon":16,"violet":16},5,"",[]],
        ["Glazed Center",26,{"orange":21},5,"....... ..fff.. .ff.ff. ffgggf. fff.ff. ..fff.. .......",[[23,"orange","burst"]]],
        ["Rocket Order",23,{"blue":19,"orange":20},6,"",[[38,"blue","column"],[31,"orange","burst"]]],
        ["Iced Corners",22,{"mint":21},5,"....... ....... .f.fff. .f.f.f. .fff.f. ..f.... .......",[[24,"mint","burst"],[3,"mint","row"]]],
        ["Party Platters",35,{"mint":17,"lemon":13,"berry":13},6,".f...f. ..f.f.. ...g... .fgggf. ...g... ..fff.. .f...f.",[[22,"mint","row"],[23,"lemon","burst"]]],
        ["Celebration",32,{"orange":23,"violet":18},6,".f...f. .ff.ff. ..fgf.. ...g... ..fgff. .ff.ff. .f...f.",[[24,"orange","burst"],[31,"violet","burst"]]]
    ]],
    ["Saltwater Slip", "pier", "Ship the sweetest orders and clear the frosting along the docks.", [
        ["First Batch",19,{"orange":17,"lemon":14},5,"",[]],
        ["Frozen Tiles",22,{"lemon":19},5,"....... .f...f. ..f.f.. ...f... ..f.ff. .f...f. .......",[]],
        ["Counter Orders",32,{"orange":19,"violet":17,"mint":14},6,"",[]],
        ["Double Glaze",26,{"violet":21},5,"....... .fffff. .f.g.f. .f.g.f. .f.g.f. .fffff. .f.....",[[24,"violet","rainbow"]]],
        ["Candy Pairing",21,{"lemon":21,"violet":20},5,"",[[4,"lemon","column"],[30,"violet","row"]]],
        ["Frosted Lanes",22,{"mint":20},5,"....... ..f.f.. .f...f. ...f... .f...f. ..fff.. .......",[[23,"mint","column"],[24,"mint","column"]]],
        ["Four Flavors",30,{"blue":20,"orange":16},6,"..fff.. ....... ff.g.ff f.ggg.f ff.g.ff ....... .ffff..",[[25,"blue","row"],[32,"orange","rainbow"]]],
        ["Showcase",30,{"violet":20,"berry":20},5,"....... ....f.f ..ffgf. .fgggf. .fgff.. fff.... .......",[[25,"violet","row"],[32,"berry","rainbow"]]]
    ]],
    ["Licorice Lagoon", "pier", "Ship the sweetest orders and clear the frosting along the docks.", [
        ["Shop Opening",16,{"mint":19,"lemon":14},4,"",[]],
        ["Ice Patterns",24,{"orange":22},5,"....... ....... .f.f.f. ..f.f.. .f.f.f. ....... .......",[]],
        ["Mixed Sweets",29,{"blue":16,"orange":18,"violet":13},6,"",[]],
        ["Sugar Mosaic",26,{"mint":21},5,"....... .f.f.f. .fgfgf. .f.f.f. .fgfgf. .f.f.f. .......",[[26,"mint","row"],[25,"mint","burst"]]],
        ["Fireworks",28,{"orange":20,"violet":20},6,"",[[24,"orange","burst"],[3,"violet","row"]]],
        ["Iced Edges",22,{"lemon":22},5,"....... ....... .fff.f. .f.f.f. .f.fff. ....... .......",[[24,"lemon","burst"],[25,"lemon","burst"]]],
        ["Tasting Flight",33,{"lemon":17,"violet":15,"berry":13},5,"....... f.f.... .fgff.. .fgggf. ..ffgf. ....f.f .......",[[38,"lemon","column"],[31,"violet","burst"]]],
        ["Final Delivery",34,{"mint":20,"lemon":20},6,".f...f. ..f.f.. .f.g.f. ..g.g.. .f.g.f. ..f.f.. .f...f.",[[38,"mint","column"],[31,"lemon","burst"]]]
    ]],
    ["Sugarplum Theater", "square", "Send out the show’s candy platters in time for the curtain.", [
        ["First Order",22,{"mint":19,"orange":16},5,"",[]],
        ["Frosted Path",30,{"berry":22},5,"....... ...ff.. ..fff.. .f...f. ..ff... ...f... .......",[]],
        ["Candy Counter",23,{"berry":16,"mint":15,"orange":13},5,"",[]],
        ["Glazed Windows",26,{"lemon":21},5,"....... .fffff. ..g.g.. .fff.f. ..g.gf. .fffff. .......",[[2,"lemon","column"],[32,"lemon","row"]]],
        ["Special Delivery",24,{"violet":18,"mint":18},6,"",[[31,"violet","row"],[24,"mint","row"]]],
        ["Sugarwork",28,{"berry":19,"orange":12},5,"....... ....... .f.f.f. .fff.f. .f.fff. ....... .......",[[23,"berry","row"],[30,"berry","rainbow"]]],
        ["Sampler Tray",44,{"berry":17,"blue":14,"orange":15},6,".f...f. ..f.f.. .f.g.f. ..g.gf. .f.g.f. ....f.. .f...f.",[[38,"berry","column"],[31,"blue","burst"]]],
        ["District Finale",32,{"berry":21,"blue":19},6,".f...f. ..f.f.. .fgfgf. ..f.f.. .fgfgf. ..f.... .f..ff.",[[23,"berry","column"],[24,"blue","column"]]]
    ]],
    ["Praline Parade", "square", "Send out the show’s candy platters in time for the curtain.", [
        ["Opening Tray",19,{"violet":19,"berry":14},5,"",[]],
        ["Sugar Trail",21,{"mint":21},5,"....... ..fff.. ..ff... ..fff.. ....f.. ..fff.. .......",[]],
        ["Color Cart",30,{"orange":19,"violet":17,"mint":16},6,"",[]],
        ["Glasswork",32,{"mint":22},5,"....... f.f.... .fgff.. .fgggf. .fffgf. ....f.f .......",[[24,"mint","burst"],[3,"mint","row"]]],
        ["Double Feature",21,{"berry":20,"mint":18},5,"",[[24,"berry","burst"],[31,"mint","burst"]]],
        ["Frosted Border",22,{"lemon":20},5,"....... ....... .f.fff. ..f.f.. .f.f.f. ....... .......",[[10,"lemon","column"],[26,"lemon","row"]]],
        ["House Selection",39,{"orange":19,"violet":16},6,"....... ffffff. ..g.g.. .fffff. ..g.g.. .fffff. .......",[[24,"orange","rainbow"]]],
        ["Closing Order",30,{"orange":22,"lemon":21},5,"..f.f.. ..fgf.. .ff.ff. ..g.g.. .ff.ff. .ffgf.. ..f.f..",[[24,"orange","burst"],[31,"lemon","burst"]]]
    ]],
    ["Nougat Nightfall", "square", "Send out the show’s candy platters in time for the curtain.", [
        ["Morning Batch",16,{"lemon":17,"berry":16},4,"",[]],
        ["Frosted Arches",21,{"lemon":19},5,"....... .f.f.f. ....... ..fff.. ....... .f.f.f. .......",[]],
        ["Sweet Sampler",30,{"blue":18,"orange":18,"violet":14},6,"",[]],
        ["Glazed Center",26,{"lemon":22},5,"....... .fff... .fgg... ..fgf.. ...ggf. ...fff. .......",[[25,"lemon","column"],[24,"lemon","column"]]],
        ["Rocket Order",23,{"mint":21,"lemon":20},6,"",[[25,"mint","row"],[18,"lemon","rainbow"]]],
        ["Iced Corners",22,{"mint":22},5,"....... ....ff. ...f... ..fff.. ...f... .ff.... .......",[[31,"mint","burst"]]],
        ["Party Platters",33,{"lemon":17,"violet":16,"berry":14},5,"....... f.f.f.f .f.g.f. ..g.g.. .f.g.f. f.f.f.f .......",[[26,"lemon","row"],[25,"violet","burst"]]],
        ["Celebration",32,{"violet":23,"mint":18},6,"..fff.. ....... ff.g.ff f.ggg.f ff.g.ff ....... ..fff..",[[25,"violet","row"],[32,"mint","rainbow"]]]
    ]],
    ["Pearl Pavilion", "square", "Send out the show’s candy platters in time for the curtain.", [
        ["First Batch",20,{"berry":19,"mint":16},5,"",[]],
        ["Frozen Tiles",30,{"violet":22},5,"....... ff...f. ..f.f.. ...f... ..f.f.. .f...f. .......",[]],
        ["Counter Orders",23,{"berry":19,"mint":18,"orange":15},5,"",[]],
        ["Double Glaze",26,{"berry":22},5,"....... .fff.f. .fgfgf. .f.f.f. .fgfgf. .f.f.f. .......",[[24,"berry","burst"],[17,"berry","burst"]]],
        ["Candy Pairing",29,{"lemon":18,"berry":19},6,"",[[26,"lemon","row"],[38,"berry","column"]]],
        ["Frosted Lanes",22,{"orange":21},5,"....... ...ff.. ..f.f.. .ff.ff. ..f.f.. ...f... .......",[[24,"orange","rainbow"]]],
        ["Four Flavors",39,{"berry":20,"blue":19},6,"...f... ..fgf.. .f.g.f. fgf.fgf .f.gff. ..fgf.. ...f...",[[34,"berry","row"],[16,"blue","column"]]],
        ["Showcase",32,{"lemon":22,"berry":19},6,"....... ....f.f ..ffgf. .fgggf. .fgff.. fff.... .......",[[38,"lemon","column"],[31,"berry","burst"]]]
    ]],
    ["Twilight Tarts", "square", "Send out the show’s candy platters in time for the curtain.", [
        ["Shop Opening",19,{"lemon":19,"violet":14},5,"",[]],
        ["Ice Patterns",22,{"orange":20},5,".f..... .f..... .f.f... ..fff.. ...f.f. ....... .......",[]],
        ["Mixed Sweets",27,{"violet":16,"mint":17,"lemon":14},6,"",[]],
        ["Sugar Mosaic",26,{"orange":22},5,"....f.. ..fff.. .ff.ff. ffgggf. .f..ff. ..fff.. .......",[[23,"orange","row"],[30,"orange","rainbow"]]],
        ["Fireworks",21,{"violet":20,"berry":19},5,"",[[25,"violet","burst"]]],
        ["Iced Edges",22,{"mint":21},5,"....... ..f.ff. .f...f. .f.f.f. .f...f. ....f.. .......",[[10,"mint","column"],[17,"mint","burst"]]],
        ["Tasting Flight",35,{"berry":17,"blue":13,"orange":13},6,"...f... ..fgf.. .ffg.f. fgf.fgf ...g.f. ..fgf.. ...f...",[[22,"berry","row"],[23,"blue","burst"]]],
        ["Final Delivery",30,{"lemon":23,"violet":21},5,"....... f.f.f.f .f.g.ff ..g.g.. .f.g... f.f.f.f .......",[[23,"lemon","column"],[24,"violet","column"]]]
    ]],
    ["Gingerbread Grove", "market", "Fill the village stalls with sweets and finish the orders behind the frosting.", [
        ["First Order",16,{"lemon":20,"berry":16},4,"",[]],
        ["Frosted Path",24,{"berry":22},5,"....... ..f.f.. .f...f. ...f... .f...f. ..f.f.. .......",[]],
        ["Candy Counter",28,{"violet":17,"mint":16,"lemon":13},6,"",[]],
        ["Glazed Windows",26,{"mint":21},5,"....... .fffff. .f...f. .fgggf. .f...f. .fffff. .......",[[38,"mint","column"],[26,"mint","row"]]],
        ["Special Delivery",32,{"mint":19,"lemon":20},6,"",[[24,"mint","rainbow"]]],
        ["Sugarwork",31,{"berry":21},5,"....... ..f.f.. .f...f. ...f... .f...f. ..f.f.. .......",[[34,"berry","row"],[16,"berry","column"]]],
        ["Sampler Tray",33,{"mint":16,"orange":15,"lemon":13},5,"....... ff...ff .ff.ff. ..ggg.. .ff.ff. ff...ff .......",[[38,"mint","column"],[31,"orange","burst"]]],
        ["District Finale",32,{"blue":21,"orange":18},6,"....... .fffff. .f.g.f. .f.g.f. .f.g.f. .fffff. .......",[[24,"blue","burst"],[17,"orange","burst"]]]
    ]],
    ["Maple Mill", "market", "Fill the village stalls with sweets and finish the orders behind the frosting.", [
        ["Opening Tray",21,{"mint":20,"orange":16},5,"",[]],
        ["Sugar Trail",21,{"mint":21},5,"....... ...f.f. ...f.f. ..fff.. .f.f... .f..... .......",[]],
        ["Color Cart",23,{"mint":17,"orange":16,"lemon":14},5,"",[]],
        ["Glasswork",26,{"mint":23},5,"..f.... ..fff.. .ffgff. .f.g.f. .ffgff. ..fff.. ...f...",[[31,"mint","burst"]]],
        ["Double Feature",25,{"blue":21,"orange":20},6,"",[[38,"blue","column"],[31,"orange","burst"]]],
        ["Frosted Border",26,{"mint":21},5,"....... .f..f.. .f...f. .f.f.f. ff...f. ..f..f. .......",[[24,"mint","burst"],[3,"mint","row"]]],
        ["House Selection",30,{"lemon":20,"berry":18},6,"....... f.f.f.f .f.g.f. ..g.g.. .f.gff. f.f.f.f .......",[[24,"lemon","burst"],[31,"berry","burst"]]],
        ["Closing Order",32,{"lemon":22,"berry":20},6,"....... .fffff. .ff..f. .fgggf. .f...f. .fffff. .......",[[25,"lemon","row"],[32,"berry","rainbow"]]]
    ]],
    ["Cinnamon Commons", "market", "Fill the village stalls with sweets and finish the orders behind the frosting.", [
        ["Morning Batch",21,{"orange":19,"lemon":15},5,"",[]],
        ["Frosted Arches",21,{"lemon":19},5,"....... .f...f. ..f.f.. ...ff.. ..f.f.. .f...f. .......",[]],
        ["Sweet Sampler",25,{"violet":17,"mint":16,"lemon":14},6,"",[]],
        ["Glazed Center",26,{"mint":21},5,"....... f.f.f.f .fgfgf. ..f.f.. .fgfgf. fff.f.f .......",[[24,"mint","rainbow"]]],
        ["Rocket Order",21,{"mint":18,"orange":17},5,"",[[34,"mint","row"],[16,"orange","column"]]],
        ["Iced Corners",22,{"orange":22},5,"....... ..fff.. .f...f. ...f... .f...f. ..f.f.. .......",[[31,"orange","row"],[24,"orange","row"]]],
        ["Party Platters",35,{"berry":17,"blue":14,"orange":15},6,"....f.. ..fff.. .ff.ff. .fgggff .ff.ff. ..fff.. .......",[[10,"berry","column"],[17,"blue","burst"]]],
        ["Celebration",30,{"violet":21,"berry":21},5,"...f... ..fgf.. .f.f.f. fgg.ggf .f.f.f. ..fgf.. ..ff...",[[10,"violet","column"],[17,"berry","burst"]]]
    ]],
    ["Biscuit Boulevard", "market", "Fill the village stalls with sweets and finish the orders behind the frosting.", [
        ["First Batch",16,{"mint":18,"lemon":16},4,"",[]],
        ["Frozen Tiles",21,{"violet":20},5,"....... .....f. ....ff. ....... .ff.... .f..... .......",[]],
        ["Counter Orders",26,{"lemon":17,"berry":15,"blue":13},6,"",[]],
        ["Double Glaze",26,{"violet":21},5,"....... f.f.f.f .f.g.f. ..g.g.. .f.g... f.f.f.f .......",[[26,"violet","row"],[25,"violet","burst"]]],
        ["Candy Pairing",29,{"violet":19,"mint":20},6,"",[[24,"violet","burst"],[21,"mint","column"]]],
        ["Frosted Lanes",28,{"lemon":22,"orange":12},5,"....... ..f.f.. .....f. ...f... .f...f. ..f.f.. .......",[[24,"lemon","burst"],[17,"lemon","burst"]]],
        ["Four Flavors",28,{"berry":22,"mint":16},5,"..fff.. ..f.f.. f..g..f f.ggg.f f..g..f ..f.f.. ..f.f..",[[22,"berry","row"],[38,"mint","column"]]],
        ["Showcase",41,{"mint":22,"lemon":20},6,"....... f..f..f ...g.f. ..ggg.. .f.g.f. f..f..f .......",[[31,"mint","row"],[24,"lemon","row"]]]
    ]],
    ["Meringue Meadow", "market", "Fill the village stalls with sweets and finish the orders behind the frosting.", [
        ["Shop Opening",17,{"mint":19,"orange":14},5,"",[]],
        ["Ice Patterns",21,{"mint":19},5,"....... ..f.f.. .f..ff. ...f... .f...f. ..f.f.. .......",[]],
        ["Mixed Sweets",23,{"orange":16,"lemon":15,"violet":16},5,"",[]],
        ["Sugar Mosaic",28,{"violet":23},5,".f...f. ..f.f.. .ffg.f. ..g.g.. .f.g.f. ..f.f.. .f...f.",[[46,"violet","column"],[16,"violet","row"]]],
        ["Fireworks",24,{"lemon":18,"berry":19},6,"",[[31,"lemon","row"],[24,"berry","row"]]],
        ["Iced Edges",22,{"lemon":20},5,"....... ....... .f.f.f. ..f.ff. .f.f.f. ....... .......",[[25,"lemon","row"],[32,"lemon","rainbow"]]],
        ["Tasting Flight",42,{"orange":14,"violet":14,"mint":12},6,"....... f.f.... .fgff.. .fgggf. ..ffgf. ..f.f.f .......",[[10,"orange","column"],[17,"violet","burst"]]],
        ["Final Delivery",41,{"orange":23,"violet":21},6,"..fff.. ..f.f.. f..g.ff f.ggg.f f..g..f ..f.f.. ..fff..",[[24,"orange","burst"],[17,"violet","burst"]]]
    ]],
    ["Fudge Ferry", "pier", "Work from the center out to fill the orders for the waterfront.", [
        ["First Order",20,{"orange":17,"lemon":15},5,"",[]],
        ["Frosted Path",28,{"orange":20},5,"....... ..f.f.. .f...f. ...f... .f...f. .ff.f.. .......",[]],
        ["Candy Counter",30,{"lemon":17,"berry":16,"blue":16},6,"",[]],
        ["Glazed Windows",26,{"berry":21},5,"....... f.f.f.f .f.g.f. ..g.g.. .f.g.f. f.f.fff .......",[[24,"berry","burst"],[27,"berry","column"]]],
        ["Special Delivery",21,{"orange":19,"lemon":19},5,"",[[24,"orange","burst"],[31,"lemon","burst"]]],
        ["Sugarwork",22,{"violet":19},5,"....... ff...f. ..f.f.. ...f... ..f.f.. .f...f. .......",[[22,"violet","row"],[10,"violet","column"]]],
        ["Sampler Tray",35,{"lemon":14,"berry":15,"blue":13},6,"....... f.f.f.f .fgfgf. ..fff.. .fgfgf. f.f.f.f .......",[[38,"lemon","column"],[31,"berry","burst"]]],
        ["District Finale",30,{"orange":21,"lemon":19},5,"....... .fffff. .f.g.f. .f.g.f. .f.g.f. .fffff. .....f.",[[31,"orange","column"],[32,"lemon","rainbow"]]]
    ]],
    ["Berry Breakwater", "pier", "Work from the center out to fill the orders for the waterfront.", [
        ["Opening Tray",16,{"berry":18,"violet":14},4,"",[]],
        ["Sugar Trail",21,{"berry":19},5,"....... ..f.f.. ...f... ..f.f.. ...f... ..f.f.. .......",[]],
        ["Color Cart",32,{"berry":19,"blue":17,"orange":15},6,"",[]],
        ["Glasswork",27,{"berry":20},5,"....... ff...ff .ff.ff. ..ggg.. .ff.ff. ff...ff .......",[[31,"berry","row"],[24,"berry","row"]]],
        ["Double Feature",23,{"berry":20,"blue":20},6,"",[[25,"berry","row"],[18,"blue","rainbow"]]],
        ["Frosted Border",22,{"lemon":22},5,"....... ..fff.. ....f.. ..fff.. ..f.... ..fff.. .......",[[17,"lemon","burst"]]],
        ["House Selection",28,{"orange":22,"lemon":17},5,".f..... ..ff... .fggf.. ..fgf.. ..fggf. ...ff.. .....f.",[[26,"orange","row"],[25,"lemon","burst"]]],
        ["Closing Order",32,{"mint":23,"lemon":18},6,"....... .fffff. .f...f. .fgggf. .f...f. .fffff. .......",[[38,"mint","column"],[31,"lemon","burst"]]]
    ]],
    ["Caramel Canals", "pier", "Work from the center out to fill the orders for the waterfront.", [
        ["Morning Batch",18,{"berry":20,"mint":16},5,"",[]],
        ["Frosted Arches",21,{"violet":20},5,"....... .f...ff ...f... .f...f. ...f... .f...f. .......",[]],
        ["Sweet Sampler",23,{"orange":17,"lemon":16,"violet":14},5,"",[]],
        ["Glazed Center",26,{"berry":22},5,"...f... ..fgf.. .f.f.f. fggfggf .f.f.f. ..fg... ...f...",[[24,"berry","burst"],[23,"berry","burst"]]],
        ["Rocket Order",30,{"blue":19,"orange":19},6,"",[[22,"blue","row"],[38,"orange","column"]]],
        ["Iced Corners",24,{"violet":20},5,"....... ....ff. ....f.. ...f... ....... .ff.... .f.....",[[24,"violet","rainbow"]]],
        ["Party Platters",35,{"violet":15,"mint":16,"lemon":15},6,"...f... ..fff.. .ff..f. .fgggff .ff.ff. ..fff.. .......",[[38,"violet","column"],[31,"mint","burst"]]],
        ["Celebration",32,{"berry":20,"blue":21},6,".....f. .fffff. .f.g... .f.g.f. .f.g.f. .fffff. .......",[[23,"berry","column"],[24,"blue","column"]]]
    ]],
    ["Soda Springs", "pier", "Work from the center out to fill the orders for the waterfront.", [
        ["First Batch",20,{"orange":19,"lemon":17},5,"",[]],
        ["Frozen Tiles",23,{"mint":22},5,"....... ....... .fffff. .f.f.f. .fff.f. ....... .......",[]],
        ["Counter Orders",29,{"blue":19,"orange":17,"violet":14},6,"",[]],
        ["Double Glaze",26,{"berry":20},5,"..f.f.. ..fgf.. .ff.ff. ..g.g.. .ff.ff. ..fgf.. .ff.f..",[[17,"berry","column"],[18,"berry","rainbow"]]],
        ["Candy Pairing",21,{"mint":18,"orange":20},5,"",[[23,"mint","burst"]]],
        ["Frosted Lanes",22,{"violet":22},5,"....... .ffff.. ..f.... ..fff.. ....f.. ..fff.. .......",[[22,"violet","row"],[23,"violet","burst"]]],
        ["Four Flavors",39,{"blue":19,"orange":16},6,"....... ..fff.. .ff.ff. .fgggff .ff.ff. ..fff.. ....f..",[[24,"blue","burst"],[45,"orange","row"]]],
        ["Showcase",30,{"mint":22,"orange":20},5,".....f. .f.f.f. .fgfgf. .f.f.f. .fgfgf. .f.f.f. .......",[[24,"mint","burst"],[31,"orange","burst"]]]
    ]],
    ["Rainbow Reef", "pier", "Work from the center out to fill the orders for the waterfront.", [
        ["Shop Opening",16,{"berry":17,"violet":14},4,"",[]],
        ["Ice Patterns",23,{"lemon":20},5,"....... ..f.f.. .f...f. ...f... .f...f. ..f.f.. .......",[]],
        ["Mixed Sweets",29,{"lemon":17,"berry":17,"blue":14},6,"",[]],
        ["Sugar Mosaic",27,{"mint":22},5,"..fff.. ..f.f.. f..g..f f.ggg.f f..g..f ..f.f.. ..fff..",[[22,"mint","row"],[10,"mint","column"]]],
        ["Fireworks",29,{"berry":20,"blue":19},6,"",[[24,"berry","rainbow"]]],
        ["Iced Edges",22,{"orange":19},5,"..f.f.. ...f... ....... ..f.f.. ....... ...f... ..f.f..",[[20,"orange","row"],[30,"orange","column"]]],
        ["Tasting Flight",33,{"orange":17,"lemon":16,"violet":12},5,"...f... ..fff.. .ffgff. .f.g.f. .ffgff. ..fff.. .......",[[26,"orange","row"],[25,"lemon","burst"]]],
        ["Final Delivery",32,{"blue":20,"orange":18},6,"..f.f.. ..fgf.. .ff.ff. ..g.g.. .ff.ff. ..fgf.. ..f.f..",[[31,"blue","column"],[30,"orange","rainbow"]]]
    ]],
    ["Stardust Steps", "square", "Pair specials to clear the frosting across the rooftops.", [
        ["First Order",21,{"orange":18,"lemon":16},5,"",[]],
        ["Frosted Path",28,{"violet":23},5,"..f.... .ff.... ..f.... ...f... ....f.. ....ff. .......",[]],
        ["Candy Counter",31,{"orange":18,"violet":17,"mint":17},6,"",[]],
        ["Glazed Windows",27,{"violet":24},5,".f...f. .ff.ff. ..fgff. ...g... ..fgf.. .ff.ff. .f...f.",[[31,"violet","burst"]]],
        ["Special Delivery",22,{"berry":19,"mint":18},5,"",[[22,"berry","row"],[23,"mint","burst"]]],
        ["Sugarwork",23,{"violet":22},5,"....... ..ff... ..fff.. .f...f. ..fff.. ...f... .......",[[24,"violet","burst"],[21,"violet","column"]]],
        ["Sampler Tray",36,{"lemon":16,"berry":17,"blue":14},6,".f..ff. ..f.f.. ...g... .fgggf. ...g... ..f.f.. .f...f.",[[26,"lemon","row"],[25,"berry","burst"]]],
        ["District Finale",31,{"orange":21,"lemon":19},5,"..f.f.. ..fgf.. .ff.ff. ..g.g.. fff.ff. ..fgf.. ..f.f..",[[26,"orange","row"],[25,"lemon","burst"]]]
    ]],
    ["Honey Moon Hall", "square", "Pair specials to clear the frosting across the rooftops.", [
        ["Opening Tray",21,{"lemon":20,"violet":18},5,"",[]],
        ["Sugar Trail",22,{"berry":20},5,"....... .....f. .....f. ...f... .ff.... ff..... .......",[]],
        ["Color Cart",31,{"berry":18,"blue":17,"orange":17},6,"",[]],
        ["Glasswork",27,{"orange":21},5,".....f. ..f.f.. ...gf.. .fgggf. ...g... ..f.f.. .f...f.",[[24,"orange","rainbow"]]],
        ["Double Feature",32,{"violet":22,"mint":19},6,"",[[2,"violet","column"],[32,"mint","row"]]],
        ["Frosted Border",23,{"violet":23},5,"....... ....fff ....f.. ....... ..f.... .ff.... .......",[[25,"violet","column"],[24,"violet","column"]]],
        ["House Selection",29,{"mint":20,"orange":20},5,"...f... ..fff.. fffgff. .f.g.f. .ffg.f. ..fff.. .......",[[17,"mint","column"],[18,"orange","rainbow"]]],
        ["Closing Order",42,{"mint":21,"lemon":20},6,"....... ..f.f.. fffgfff .g...g. fffgfff ..ff... .......",[[17,"mint","row"],[24,"lemon","row"]]]
    ]],
    ["Velvet Rooftops", "square", "Pair specials to clear the frosting across the rooftops.", [
        ["Morning Batch",17,{"lemon":21,"berry":15},4,"",[]],
        ["Frosted Arches",23,{"lemon":23},5,"....... ....... f..f..f .f...f. f..f..f ....... .......",[]],
        ["Sweet Sampler",24,{"lemon":19,"violet":16,"berry":15},5,"",[]],
        ["Glazed Center",27,{"berry":21},5,"..fff.. ..f.f.. f..g..f f.ggg.f f..g..f ..f.f.. ..fff..",[[22,"berry","row"],[23,"berry","burst"]]],
        ["Rocket Order",28,{"orange":20,"violet":18},6,"",[[24,"orange","burst"],[3,"violet","row"]]],
        ["Iced Corners",23,{"lemon":23},5,"....... ..f.f.. ...f... ..f.f.. ...f... ..f.f.. .......",[[24,"lemon","burst"],[31,"lemon","burst"]]],
        ["Party Platters",36,{"blue":15,"orange":17,"violet":16},6,"....... ....ff. ...fgf. .fgggf. .fgf... .ff.... .......",[[10,"blue","column"],[17,"orange","burst"]]],
        ["Celebration",36,{"blue":23,"orange":19},6,"....... f..f..f .f.g.f. ..ggg.. .f.g.f. f..f..f .......",[[24,"blue","burst"],[23,"orange","burst"]]]
    ]],
    ["Sugarglass Spires", "square", "Pair specials to clear the frosting across the rooftops.", [
        ["First Batch",20,{"orange":20,"lemon":18},5,"",[]],
        ["Frozen Tiles",22,{"berry":21},5,"....... .....f. ...f.f. ..ffff. .f.f... .f..... .......",[]],
        ["Counter Orders",32,{"berry":19,"blue":18,"orange":14},6,"",[]],
        ["Double Glaze",27,{"berry":22},5,"..f.f.. ..fgf.. .ff.ff. ..g.g.. fff.ff. ..fgf.. ..f.f..",[[28,"berry","row"],[18,"berry","column"]]],
        ["Candy Pairing",22,{"lemon":20,"violet":18},5,"",[[25,"lemon","column"],[24,"violet","column"]]],
        ["Frosted Lanes",29,{"violet":21,"orange":13},5,"....f.. ..f.f.. .f...f. ...f... .f...f. ..f.f.. .......",[[25,"violet","row"],[18,"violet","rainbow"]]],
        ["Four Flavors",40,{"mint":21,"lemon":17},6,".f...f. .ff.ff. ..fgf.. ..fg... ..fgf.. .ff.ff. .f...f.",[[31,"mint","burst"]]],
        ["Showcase",31,{"violet":22,"berry":22},5,"..fff.. ..f.f.. ff.g..f f.ggg.f f..g..f ..f.f.. ..fff..",[[17,"violet","column"],[16,"berry","rainbow"]]]
    ]],
    ["Midnight Courtyard", "square", "Pair specials to clear the frosting across the rooftops.", [
        ["Shop Opening",23,{"berry":19,"mint":18},5,"",[]],
        ["Ice Patterns",22,{"violet":23},5,"....... .....f. .f.fff. .f.f.f. .fff.f. ....... .......",[]],
        ["Mixed Sweets",35,{"berry":19,"blue":17,"orange":17},6,"",[]],
        ["Sugar Mosaic",27,{"mint":24},5,"....... ..fff.. .ff.ff. .fgggff .ff.ff. .ffff.. .......",[[24,"mint","burst"],[3,"mint","row"]]],
        ["Fireworks",24,{"berry":20,"blue":21},6,"",[[24,"berry","burst"],[17,"blue","burst"]]],
        ["Iced Edges",23,{"berry":22},5,"....... ....... .f.fff. .f.f.f. .fff.f. ...f... .......",[[10,"berry","column"],[22,"berry","row"]]],
        ["Tasting Flight",34,{"violet":18,"berry":15,"mint":15},5,"....... .fffff. ff.g.f. .f.g.f. .f.g.f. .fffff. .......",[[26,"violet","row"],[25,"berry","burst"]]],
        ["Final Delivery",33,{"mint":21,"lemon":20},6,"..fff.. ....... ff.g.ff f.ggg.f ff.g.ff ......f ..fff..",[[10,"mint","column"],[17,"lemon","burst"]]]
    ]],
    ["Almond Atelier", "market", "Balance several candy colors as you prepare the tasting trays.", [
        ["First Order",17,{"berry":18,"violet":18},4,"",[]],
        ["Frosted Path",22,{"mint":22},5,"....... .f...f. ...f... ...f.f. ...f... .f...f. .......",[]],
        ["Candy Counter",24,{"orange":18,"lemon":18,"violet":15},5,"",[]],
        ["Glazed Windows",27,{"mint":22},5,"....... ..fff.. .ff.ff. ffgggf. .ff.ff. ..ff... .......",[[17,"mint","row"],[24,"mint","row"]]],
        ["Special Delivery",25,{"mint":21,"lemon":20},6,"",[[23,"mint","row"],[30,"lemon","rainbow"]]],
        ["Sugarwork",24,{"orange":22},5,"....... .f...f. ...f... ...f.f. ...f... .f...f. .......",[[23,"orange","burst"]]],
        ["Sampler Tray",36,{"violet":17,"mint":15,"lemon":16},6,"....... .f.f.f. .fgfgf. .f.f.f. .fgfg.. .f.f.f. .......",[[22,"violet","row"],[23,"mint","burst"]]],
        ["District Finale",39,{"orange":21,"violet":19},6,"....... f..f... .f.g.f. ..ggg.. .f.g.f. f..f..f .......",[[31,"orange","row"],[24,"violet","row"]]]
    ]],
    ["Raspberry Rosewalk", "market", "Balance several candy colors as you prepare the tasting trays.", [
        ["Opening Tray",18,{"berry":21,"mint":16},5,"",[]],
        ["Sugar Trail",25,{"lemon":23},5,"....... .f.f.f. ....... ..fff.. ...f... .f.f.f. .......",[]],
        ["Color Cart",32,{"orange":20,"violet":18,"mint":15},6,"",[]],
        ["Glasswork",27,{"violet":23},5,"....... ..fff.. .ff.ff. .fgggff .fffff. ..fff.. .......",[[24,"violet","burst"],[23,"violet","burst"]]],
        ["Double Feature",22,{"mint":22,"orange":20},5,"",[[10,"mint","column"],[26,"orange","row"]]],
        ["Frosted Border",23,{"mint":20},5,"....... .f...f. ..f.f.. ...f... ..fff.. .f...f. .......",[[24,"mint","rainbow"]]],
        ["House Selection",36,{"mint":21,"lemon":17},6,".f..... ff...ff .ff.ff. ..ggg.. .ff.ff. ff...ff .......",[[44,"mint","column"],[18,"lemon","row"]]],
        ["Closing Order",31,{"violet":24,"berry":21},5,"....... ....f.f ..ffgf. .fgggf. ffgff.. f.f.... .......",[[24,"violet","burst"],[23,"berry","burst"]]]
    ]],
    ["Clementine Crossroads", "market", "Balance several candy colors as you prepare the tasting trays.", [
        ["Morning Batch",22,{"violet":20,"berry":17},5,"",[]],
        ["Frosted Arches",22,{"mint":22},5,"....... ..ff.f. .f...f. .f.f.f. .f...f. .f..f.. .......",[]],
        ["Sweet Sampler",26,{"violet":19,"mint":16,"lemon":14},6,"",[]],
        ["Glazed Center",27,{"violet":24},5,"....... .ff.... .fgf... .fgggf. ..ffgf. ....ff. .......",[[23,"violet","row"],[30,"violet","rainbow"]]],
        ["Rocket Order",33,{"mint":20,"lemon":21},6,"",[[31,"mint","burst"]]],
        ["Iced Corners",23,{"lemon":20},5,"....... ..f.f.. ...f... ..f.f.. ...f... ..f.ff. .......",[[22,"lemon","row"],[23,"lemon","burst"]]],
        ["Party Platters",34,{"violet":17,"berry":14,"mint":13},5,"....... .ff.... .fgf... .fgggf. ...fgf. ....fff .......",[[38,"violet","column"],[31,"berry","burst"]]],
        ["Celebration",33,{"violet":24,"mint":21},6,".f...f. ..f.f.. .fgfgf. ..f.ff. .fgfgf. ..f.f.. .f...f.",[[31,"violet","column"],[30,"mint","rainbow"]]]
    ]],
    ["Taffy Terrace", "market", "Balance several candy colors as you prepare the tasting trays.", [
        ["First Batch",17,{"violet":21,"mint":15},4,"",[]],
        ["Frozen Tiles",26,{"orange":20},5,"....... .f...f. ...f... .f.f.f. ...f... .f...f. .......",[]],
        ["Counter Orders",24,{"lemon":17,"violet":16,"berry":14},5,"",[]],
        ["Double Glaze",27,{"berry":22},5,"....... .fffff. .f...f. .fgggf. .f...f. .fffff. .......",[[38,"berry","column"],[26,"berry","row"]]],
        ["Candy Pairing",32,{"lemon":19,"berry":21},6,"",[[24,"lemon","rainbow"]]],
        ["Frosted Lanes",24,{"lemon":22},5,"....... ...f... ..fff.. .f...f. ..fff.. ...f... .......",[[34,"lemon","row"],[16,"lemon","column"]]],
        ["Four Flavors",40,{"blue":20,"orange":19},6,".f...f. ..f.f.. .f.g.f. ..g.g.. .f.g.f. ..f.f.. .f...f.",[[31,"blue","row"],[24,"orange","row"]]],
        ["Showcase",33,{"blue":22,"orange":21},6,"....... f..f..f .f.g.f. ..ggg.. .f.g.f. f..f..f .......",[[38,"blue","column"],[31,"orange","burst"]]]
    ]],
    ["Crème Caramel Court", "market", "Balance several candy colors as you prepare the tasting trays.", [
        ["Shop Opening",23,{"orange":19,"lemon":16},5,"",[]],
        ["Ice Patterns",23,{"berry":23},5,"....... f...... f..f..f .f..... f..f..f ....... .......",[]],
        ["Mixed Sweets",32,{"lemon":19,"berry":17,"blue":16},6,"",[]],
        ["Sugar Mosaic",27,{"violet":23},5,"..ff... ..fgf.. .f.f.f. fgg.ggf .f...f. ..fgf.. ...f...",[[23,"violet","burst"]]],
        ["Fireworks",22,{"berry":22,"mint":20},5,"",[[38,"berry","column"],[31,"mint","burst"]]],
        ["Iced Edges",30,{"berry":20},5,"....... .f...f. ....f.. ...f... ..fff.. .f...f. .......",[[24,"berry","burst"],[21,"berry","column"]]],
        ["Tasting Flight",37,{"lemon":15,"berry":14,"blue":15},6,".....f. ff...ff .ff.ff. ..ggg.. .ff.f.. ff...ff .......",[[10,"lemon","column"],[17,"berry","burst"]]],
        ["Final Delivery",31,{"mint":22,"orange":20},5,"....... f.f.... .fgf... ffgggf. ..ffgf. ....f.f .......",[[17,"mint","row"],[24,"orange","row"]]]
    ]],
    ["Seashell Sweets", "pier", "Clear the shoreline frosting and send the last orders out with the tide.", [
        ["First Order",21,{"mint":19,"orange":18},5,"",[]],
        ["Frosted Path",25,{"lemon":21},5,"....... ....... .f.fff. .f.f.f. .fff.ff ....... .......",[]],
        ["Candy Counter",28,{"violet":19,"mint":17,"lemon":14},6,"",[]],
        ["Glazed Windows",27,{"lemon":21},5,"....... .fffff. .f.g.f. .f.g.f. ff.g.f. .fffff. .......",[[24,"lemon","rainbow"]]],
        ["Special Delivery",31,{"violet":21,"mint":19},6,"",[[4,"violet","column"],[30,"mint","row"]]],
        ["Sugarwork",23,{"berry":21},5,"....... .f.f.f. ...f... .f.f.f. ...f... .f...f. .......",[[17,"berry","row"],[24,"berry","row"]]],
        ["Sampler Tray",34,{"violet":17,"berry":17,"mint":15},5,".f...f. .ff.ff. ..fgf.. ...g... ..fgf.. .ff.ff. .f...ff",[[22,"violet","row"],[23,"berry","burst"]]],
        ["District Finale",33,{"mint":22,"lemon":21},6,"....... .f.f.f. .fgfgf. .f.f.ff .fgfgf. .f.f.f. .......",[[24,"mint","burst"],[31,"lemon","burst"]]]
    ]],
    ["Treasure Quay", "pier", "Clear the shoreline frosting and send the last orders out with the tide.", [
        ["Opening Tray",17,{"mint":19,"lemon":16},4,"",[]],
        ["Sugar Trail",24,{"mint":22},5,"....... .f.f.f. ....... ..fff.. ....... .f.f.f. .......",[]],
        ["Color Cart",24,{"berry":19,"mint":16,"orange":14},5,"",[]],
        ["Glasswork",27,{"violet":23},5,"...f... ..fgf.. .f.g.f. fgf.fgf .f.g.f. ..fgf.. ...f...",[[22,"violet","row"],[23,"violet","burst"]]],
        ["Double Feature",26,{"berry":19,"blue":20},6,"",[[24,"berry","burst"],[21,"blue","column"]]],
        ["Frosted Border",23,{"berry":22},5,"....... ...f... ..fff.. .f...f. ..fff.. ...f... .......",[[24,"berry","burst"],[17,"berry","burst"]]],
        ["House Selection",40,{"orange":20,"violet":17},6,".f..... ..ff... .fggf.. ..fgf.. ..fggf. ...ff.. .....f.",[[22,"orange","row"],[38,"violet","column"]]],
        ["Closing Order",33,{"orange":23,"violet":22},6,"....... .fffff. .f.g.f. .f.g.f. .f.g.f. .fffff. .......",[[31,"orange","column"],[32,"violet","rainbow"]]]
    ]],
    ["Snowcone Strand", "pier", "Clear the shoreline frosting and send the last orders out with the tide.", [
        ["Morning Batch",22,{"mint":21,"orange":16},5,"",[]],
        ["Frosted Arches",27,{"lemon":21},5,"....... ..f.f.. .f...f. ...f... .f...f. ..fff.. .......",[]],
        ["Sweet Sampler",29,{"orange":20,"violet":18,"mint":14},6,"",[]],
        ["Glazed Center",27,{"violet":22},5,".f...f. ..f.f.. .fgfgf. ..fff.. .fgfgf. ..f.f.. .f...f.",[[20,"violet","row"],[30,"violet","column"]]],
        ["Rocket Order",22,{"orange":21,"lemon":19},5,"",[[25,"orange","column"],[24,"lemon","column"]]],
        ["Iced Corners",23,{"berry":22},5,"....... ..f.f.. .ff..f. ...f... .f...f. ..f.f.. .......",[[23,"berry","row"],[30,"berry","rainbow"]]],
        ["Party Platters",36,{"violet":15,"mint":14,"lemon":16},6,"..f.f.. ..fgf.. .ff.ff. .fg.g.. .ff.ff. ..fgf.. ..f.f..",[[22,"violet","row"],[23,"mint","burst"]]],
        ["Celebration",31,{"lemon":24,"violet":19},5,"..fff.. ...f... ff.g.ff f.ggg.f ff.g.ff ....... ..fff..",[[10,"lemon","column"],[17,"violet","burst"]]]
    ]],
    ["Mallow Marina", "pier", "Clear the shoreline frosting and send the last orders out with the tide.", [
        ["First Batch",25,{"violet":21,"berry":17},5,"",[]],
        ["Frozen Tiles",23,{"berry":23},5,"....... ..f.... .f...f. .f.f.f. ff...f. .f..f.. .......",[]],
        ["Counter Orders",28,{"lemon":18,"berry":18,"blue":14},6,"",[]],
        ["Double Glaze",27,{"berry":21},5,"....... ....f.. fffgfff .g...g. fffgfff ..f.ff. .......",[[24,"berry","burst"],[3,"berry","row"]]],
        ["Candy Pairing",24,{"blue":21,"orange":19},6,"",[[24,"blue","burst"],[23,"orange","burst"]]],
        ["Frosted Lanes",23,{"mint":22},5,"....... .ff.... ...f... .f.f.f. ...f... .f...f. .......",[[10,"mint","column"],[26,"mint","row"]]],
        ["Four Flavors",29,{"mint":22,"orange":18},5,"....... ...f.f. ...ggf. ..fgf.. .fgg... .fff... ...f...",[[24,"mint","rainbow"]]],
        ["Showcase",41,{"orange":21,"violet":22},6,"....... .f...f. .fgfgf. .f.f.f. .fgfgf. .f.f.ff .......",[[25,"orange","column"],[24,"violet","column"]]]
    ]],
    ["Peppermint Point", "pier", "Clear the shoreline frosting and send the last orders out with the tide.", [
        ["Shop Opening",17,{"berry":21,"violet":15},4,"",[]],
        ["Ice Patterns",25,{"lemon":24},5,"....... ....... f..f..f .f...f. f..f..f ....... .......",[]],
        ["Mixed Sweets",24,{"violet":19,"berry":18,"mint":15},5,"",[]],
        ["Sugar Mosaic",29,{"violet":24},5,"...f... ..fgf.. .f.f.f. fgg.ggf .f.f.f. ..fgf.. ...f...",[[17,"violet","row"],[24,"violet","row"]]],
        ["Fireworks",24,{"violet":19,"mint":20},6,"",[[17,"violet","column"],[18,"mint","rainbow"]]],
        ["Iced Edges",23,{"orange":22},5,"....... ....... .f.fff. .f.f.f. .fff.f. ....... .......",[[25,"orange","burst"]]],
        ["Tasting Flight",36,{"lemon":15,"berry":17,"blue":16},6,"....... .fffff. .f.g.f. .f.g.f. .f.g.f. .fffff. .......",[[26,"lemon","row"],[25,"berry","burst"]]],
        ["Final Delivery",33,{"berry":21,"blue":20},6,"....... ....ff. ...fgf. .fgggf. .fgf... .ff.... .......",[[24,"berry","burst"],[25,"blue","burst"]]]
    ]],
    ["Crystal Gallery", "square", "Fill the showcase orders and close out the evening with a special combo.", [
        ["First Order",18,{"lemon":19,"violet":15},5,"",[]],
        ["Frosted Path",24,{"violet":23},5,"....... ...f... ..fff.. .f...f. .ffff.. ...f... .......",[]],
        ["Candy Counter",29,{"violet":19,"mint":18,"lemon":16},6,"",[]],
        ["Glazed Windows",27,{"berry":23},5,"....f.. .fffff. .f.g.f. .f.g.f. .f.g.f. .fffff. .......",[[24,"berry","burst"],[17,"berry","burst"]]],
        ["Special Delivery",23,{"mint":19,"orange":18},5,"",[[26,"mint","row"],[38,"orange","column"]]],
        ["Sugarwork",23,{"berry":21},5,"....... ....... .f.fff. ff.f.f. .fff.f. ....... .......",[[24,"berry","rainbow"]]],
        ["Sampler Tray",36,{"berry":16,"blue":14,"orange":13},6,"..f.... f.f.f.f .f.g.f. ..g.g.. .f.g.f. f.f.f.f .......",[[22,"berry","row"],[23,"blue","burst"]]],
        ["District Finale",31,{"violet":23,"berry":22},5,".f...f. ..f.f.. .f.g.ff ..g.g.. .f.g.f. ..f.f.. .f...f.",[[25,"violet","row"],[18,"berry","rainbow"]]]
    ]],
    ["Golden Bonbon Hall", "square", "Fill the showcase orders and close out the evening with a special combo.", [
        ["Opening Tray",21,{"orange":20,"lemon":15},5,"",[]],
        ["Sugar Trail",22,{"violet":20},5,"....... ..ffff. .f..... ...f... .....f. fffff.. .......",[]],
        ["Color Cart",35,{"lemon":19,"berry":19,"blue":17},6,"",[]],
        ["Glasswork",27,{"violet":23},5,"....... .fffff. .f.g.f. ff.g.f. .f.g.f. .fffff. .......",[[17,"violet","column"],[16,"violet","rainbow"]]],
        ["Double Feature",31,{"berry":19,"blue":18},6,"",[[31,"berry","burst"]]],
        ["Frosted Border",23,{"orange":22},5,"....... ....... f.ff..f .f...f. f..f..f ....... .......",[[38,"orange","column"],[31,"orange","burst"]]],
        ["House Selection",32,{"violet":21,"berry":19},5,"..fff.. ..f.f.. f..g..f f.ggg.f f..g..f ..f.f.. .ffff..",[[24,"violet","burst"],[21,"berry","column"]]],
        ["Closing Order",42,{"violet":23,"mint":22},6,"..f.f.. ..fgf.. .ff.fff ..g.g.. .ff.ff. ..fgf.. ..f.f..",[[22,"violet","row"],[23,"mint","burst"]]]
    ]],
    ["Aurora Avenue", "square", "Fill the showcase orders and close out the evening with a special combo.", [
        ["Morning Batch",17,{"violet":20,"mint":18},4,"",[]],
        ["Frosted Arches",23,{"violet":23},5,"....... ....... ..f.f.. .ff.ff. ..f.f.. ...f... .......",[]],
        ["Sweet Sampler",24,{"mint":18,"orange":17,"lemon":14},5,"",[]],
        ["Glazed Center",27,{"orange":24},5,"....... .fffff. .f.g.f. .f.g.f. ...g.f. .fffff. .......",[[22,"orange","row"],[38,"orange","column"]]],
        ["Rocket Order",28,{"violet":21,"mint":18},6,"",[[24,"violet","rainbow"]]],
        ["Iced Corners",23,{"berry":22},5,"..f.... ...f... ....... ..f.f.. ....... ...f... ..f.f..",[[20,"berry","row"],[30,"berry","column"]]],
        ["Party Platters",36,{"blue":18,"orange":17,"violet":15},6,"....... .f.f... .fgg... ..fgf.. ...ggf. ...fff. .......",[[22,"blue","row"],[23,"orange","burst"]]],
        ["Celebration",33,{"blue":21,"orange":20},6,".....f. ...ff.. ..fggf. ..fg... .fggf.. ..ff... .f.....",[[23,"blue","column"],[24,"orange","column"]]]
    ]],
    ["Festival of Lights", "square", "Fill the showcase orders and close out the evening with a special combo.", [
        ["First Batch",24,{"mint":21,"orange":18},5,"",[]],
        ["Frozen Tiles",22,{"orange":20},5,"....... .f...f. ..f.f.. ...f... ..f.f.. .f...f. .....f.",[]],
        ["Counter Orders",28,{"orange":17,"violet":19,"mint":17},6,"",[]],
        ["Double Glaze",27,{"mint":22},5,"....... ..f.f.. fffgfff .g...g. fffgfff ..f.f.. ....f..",[[23,"mint","burst"]]],
        ["Candy Pairing",22,{"mint":20,"orange":20},5,"",[[38,"mint","column"],[31,"orange","burst"]]],
        ["Frosted Lanes",27,{"orange":21},5,"....... .ff.... ...f... ..fff.. ...f... ....ff. ....f..",[[24,"orange","burst"],[21,"orange","column"]]],
        ["Four Flavors",31,{"mint":20,"lemon":17},6,"..fff.. ....... ff.g.ff f.ggg.f ff.g.ff ..f.... ..fff..",[[24,"mint","burst"],[25,"lemon","burst"]]],
        ["Showcase",31,{"lemon":22,"violet":22},5,"....... f.f.... .fgff.. .fgggf. ..ffgff ....f.f .......",[[24,"lemon","burst"],[25,"violet","burst"]]]
    ]],
    ["Carmen’s Grand Gala", "square", "Fill the showcase orders and close out the evening with a special combo.", [
        ["Shop Opening",21,{"mint":19,"orange":17},5,"",[]],
        ["Sugar Mosaic",27,{"mint":24},5,"....... ff...ff .ff.ff. .fggg.. .ff.ff. ff...ff .......",[[24,"mint","rainbow"]]],
        ["Tasting Flight",34,{"mint":15,"orange":16,"lemon":13},5,"....... f.f.f.f ff.g.f. ..g.g.. .f.g.f. f.f.f.f .......",[[22,"mint","row"],[23,"orange","burst"]]],
        ["500th Order",30,{"mint":23,"lemon":21},6,"..f.... .fffff. .f.g.f. .f.g.f. .f.g.f. .fffff. .......",[[31,"mint","column"],[32,"lemon","rainbow"]]]
    ]],
    ["Mintglass Gardens", "market", "Stock the garden carts. Save a special for the frosting that crosses the paths.", [
        ["First Tray",16,{"berry":18,"lemon":18},4,"",[]],
        ["Frost Lanes",30,{"mint":20},5,"....... .ff.ff. ff...f. ...f... .f...f. .ff.ff. .......",[]],
        ["The Assortment",30,{"berry":19,"mint":16,"blue":16},6,"",[]],
        ["Sugar Lattice",34,{"berry":21,"mint":13},6,"....... .f.f.f. ..g.g.. .f.f.f. ..g.g.. .f.f.f. .......",[[3,"berry","column"],[37,"mint","row"]]],
        ["Rocket Pairing",32,{"violet":22,"berry":19},6,"",[[18,"violet","row"],[30,"berry","column"]]],
        ["Crystal Edges",24,{"mint":20,"lemon":14},5,"....... fffffff .f.f.f. ...f... .f.f.f. fffffff ....f..",[[24,"mint","burst"]]],
        ["Party Order",34,{"violet":21,"orange":19},6,"....... ..g.g.. .ff.ff. .g...g. .ff.ff. ..gfg.. .......",[[24,"violet","rainbow"]]],
        ["District Showcase",32,{"blue":23,"berry":21},6,"..f.... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[[31,"blue","column"],[24,"berry","burst"]]]
    ]],
    ["Lime Blossom Court", "market", "Stock the garden carts. Save a special for the frosting that crosses the paths.", [
        ["First Batch",20,{"berry":20,"violet":15},5,"",[]],
        ["Icing Paths",26,{"mint":21},5,"...f... .f..f.. .f...f. f.....f .f...f. ..f.f.. ...f...",[]],
        ["Counter Selection",23,{"berry":18,"mint":16,"orange":14},5,"",[]],
        ["Glazed Windows",38,{"violet":18,"orange":13},6,".ff.f.. .f...f. .g.g.g. .f.f.f. .g.g.g. .f...f. ..fff..",[[16,"violet","row"],[32,"orange","column"]]],
        ["Special Shipment",20,{"orange":20,"lemon":20},5,"",[[17,"orange","column"],[24,"lemon","burst"]]],
        ["Frost Lines",33,{"violet":21,"blue":15},6,"...f... ..fff.. .f...f. ff.f..f .f...f. ..fff.. ...f...",[[24,"violet","rainbow"]]],
        ["Mixed Platters",33,{"blue":15,"orange":15,"violet":13},6,"...f... ..fff.. .g...g. ff.g.ff fg...g. ..fff.. ...f...",[[45,"blue","column"],[11,"orange","row"]]],
        ["Last Order",41,{"berry":23,"lemon":18},6,"....... fffgfff .f.f.f. ...g... f..f.f. fffgfff .......",[[17,"berry","row"],[24,"lemon","column"]]]
    ]],
    ["Basil Bonbon Lane", "market", "Stock the garden carts. Save a special for the frosting that crosses the paths.", [
        ["Opening Order",23,{"violet":18,"orange":18},5,"",[]],
        ["Iced Arches",22,{"orange":22},5,"....... .ff.ff. ...f... .f...f. ...f... .ff.ff. .......",[]],
        ["Candy Tasting",29,{"mint":19,"berry":16,"lemon":14},6,"",[]],
        ["Glazed Heart",25,{"mint":21,"lemon":12},5,"...f.f. .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[24,"mint","burst"]]],
        ["Candy Fireworks",31,{"mint":21,"violet":18},6,"",[[3,"mint","column"],[37,"violet","row"]]],
        ["Frosted Corners",37,{"berry":22,"mint":14},6,"....... .ff.ff. .f...f. ...f... .f...f. .ff.ff. .....f.",[[27,"berry","row"],[29,"mint","column"]]],
        ["Celebration Trays",44,{"mint":17,"blue":13,"berry":15},6,"...f... ffg.gf. ..f.f.. f..g..f ..f.f.. ..g.gf. ...f...",[[16,"mint","row"],[32,"blue","column"]]],
        ["Final Service",30,{"berry":24,"mint":20},5,"...f... ..gfg.. .f...f. ff.g.ff .f...f. ..gfg.. ...f...",[[17,"berry","column"],[16,"mint","rainbow"]]]
    ]],
    ["Gooseberry Green", "market", "Stock the garden carts. Save a special for the frosting that crosses the paths.", [
        ["First Tray",21,{"violet":17,"lemon":18},5,"",[]],
        ["Frost Lanes",30,{"violet":21},5,"....... .ff.f.. .f...f. ...f... .f...f. .ff.fff .......",[]],
        ["The Assortment",23,{"mint":18,"berry":18,"orange":13},5,"",[]],
        ["Sugar Lattice",32,{"orange":21,"violet":15},6,".f...f. ..f.f.. .f.f.f. ...g..f .f.f.f. ..f.f.. .f...f.",[[24,"orange","rainbow"]]],
        ["Rocket Pairing",27,{"mint":21,"lemon":20},6,"",[[23,"mint","column"],[24,"lemon","row"]]],
        ["Crystal Edges",37,{"berry":20,"mint":13},6,"....... .fffff. f.....f f.fff.f ..f...f .fffff. .......",[[32,"berry","column"],[16,"mint","row"]]],
        ["Party Order",28,{"mint":22,"berry":19},5,"....... .f.f.f. ..g.g.. .f.f.f. ..g.g.. .f.f.f. .......",[[24,"mint","burst"]]],
        ["District Showcase",40,{"violet":23,"berry":21},6,"...f... .f...f. .gf.fgf f..g..f .gf.fg. .....f. ...f...",[[17,"violet","burst"],[24,"berry","burst"]]]
    ]],
    ["Pistachio Terrace", "market", "Stock the garden carts. Save a special for the frosting that crosses the paths.", [
        ["First Batch",16,{"mint":20,"violet":16},4,"",[]],
        ["Icing Paths",25,{"berry":21},5,"...f... ..f.f.. .f...f. f.....f .f...f. ..f.f.. ..ff...",[]],
        ["Counter Selection",29,{"lemon":17,"violet":18,"orange":16},6,"",[]],
        ["Glazed Windows",38,{"orange":20,"berry":13},6,"....... .fgfgf. f.....f f.gfg.f f.....f ffgfgf. .......",[[45,"orange","column"],[9,"berry","row"]]],
        ["Special Shipment",32,{"lemon":21,"blue":19},6,"",[[23,"lemon","burst"],[25,"blue","burst"]]],
        ["Frost Lines",27,{"orange":21,"berry":14},5,"....... ..fff.. .f.f.f. .f.f.f. .f.f.f. ..fff.. .......",[[24,"orange","burst"]]],
        ["Mixed Platters",36,{"blue":17,"violet":14,"mint":12},6,"f.....f f.f.... .f...f. ..ggg.. .f...f. ..f.f.. f.....f",[[24,"blue","rainbow"]]],
        ["Last Order",32,{"mint":22,"blue":19},6,"...f... .ffff.. .g...g. ff.g.ff .g...g. ..fff.. ...f...",[[23,"mint","row"],[24,"blue","burst"]]]
    ]],
    ["Jade Jelly Walk", "market", "Stock the garden carts. Save a special for the frosting that crosses the paths.", [
        ["Opening Order",21,{"orange":19,"mint":15},5,"",[]],
        ["Iced Arches",30,{"mint":22},5,"...f... ..f.f.. .f...f. f.....f .f..... ..f.f.. ...f...",[]],
        ["Candy Tasting",23,{"mint":19,"berry":16,"violet":15},5,"",[]],
        ["Glazed Heart",38,{"lemon":20,"mint":15},6,"..fff.. .f.g.f. .f...f. f.g.g.. .f...ff .f.g.f. ..fff..",[[30,"lemon","row"],[18,"mint","column"]]],
        ["Candy Fireworks",23,{"lemon":21,"berry":20},5,"",[[30,"lemon","row"],[18,"berry","column"]]],
        ["Frosted Corners",37,{"orange":22,"berry":15},6,".....f. ..f.f.. .f.f.f. f..f..f .f.fff. ..f.f.. .f...f.",[[24,"orange","rainbow"]]],
        ["Celebration Trays",44,{"lemon":14,"orange":15,"mint":13},6,"....... fffgfff .f.f.f. ...g... .f.fff. fffgfff .......",[[45,"lemon","column"],[11,"orange","row"]]],
        ["Final Service",34,{"lemon":24,"mint":19},6,"...f... .f...f. .gf.fg. f..g..f .gf.fg. .f...f. .......",[[31,"lemon","row"],[24,"mint","column"]]]
    ]],
    ["The Sugar Trellis", "market", "Stock the garden carts. Save a special for the frosting that crosses the paths.", [
        ["First Tray",22,{"mint":19,"violet":15},5,"",[]],
        ["Frost Lanes",22,{"mint":21},5,"....... .ff.ff. ...f... .f...f. ...f... .ff.ff. ....f..",[]],
        ["The Assortment",28,{"mint":17,"berry":15,"violet":15},6,"",[]],
        ["Sugar Lattice",25,{"orange":18,"mint":12},5,"....... .ff.... .g.f... .ffgff. ...f.g. ....ff. .......",[[24,"orange","burst"]]],
        ["Rocket Pairing",24,{"mint":21,"violet":19},6,"",[[23,"mint","row"],[24,"violet","burst"]]],
        ["Crystal Edges",32,{"lemon":21,"violet":16},6,"....... ..fff.. .ff.ff. .f..ff. .ff.ff. ..fff.. .......",[[27,"lemon","row"],[15,"violet","column"]]],
        ["Party Order",36,{"mint":20,"berry":20},6,"...f... .fg.gf. ..f.f.. f..g... ..f.f.. .fg.gf. ...f...",[[32,"mint","row"],[16,"berry","column"]]],
        ["District Showcase",30,{"violet":23,"mint":20},5,"....... ..fgf.. .f.f.f. .g.g.g. .f.f.f. ..fgf.. ..f....",[[17,"violet","column"],[18,"mint","rainbow"]]]
    ]],
    ["Melon Lock", "pier", "Fill orders for the canal boats and set up line clears along the locks.", [
        ["Opening Order",22,{"violet":19,"orange":18},5,"",[]],
        ["Iced Arches",21,{"berry":20},5,"....... ..fff.. .f.f.f. .fff.f. .f.f.f. ..ff... .......",[]],
        ["Candy Tasting",23,{"mint":19,"lemon":16,"violet":16},5,"",[]],
        ["Glazed Heart",38,{"mint":18,"berry":14},6,".f...f. ..g.g.. .f.f... .ffgf.. .f.f.f. ..g.g.. .f...f.",[[24,"mint","rainbow"]]],
        ["Candy Fireworks",31,{"lemon":21,"mint":20},6,"",[[21,"lemon","row"],[19,"mint","column"]]],
        ["Frosted Corners",32,{"orange":23,"lemon":14},6,"....... ..fff.. .ff.ff. .f...f. .ff.ff. ...ff.. .......",[[16,"orange","row"],[32,"lemon","column"]]],
        ["Celebration Trays",31,{"violet":14,"lemon":14,"berry":15},5,"....... ...fgf. ...f.ff ..fgf.. .f.f... .fgf... .......",[[24,"violet","burst"]]],
        ["Final Service",32,{"orange":22,"mint":21},6,"....... ...gf.. .gf.fg. .f...f. .gf.fg. ..fgf.. ..f....",[[17,"orange","column"],[24,"mint","burst"]]]
    ]],
    ["Lemonwater Basin", "pier", "Fill orders for the canal boats and set up line clears along the locks.", [
        ["First Tray",16,{"berry":19,"violet":18},4,"",[]],
        ["Frost Lanes",22,{"lemon":20},5,"...f... ..f.f.. .f...f. f.....f .f...f. ..f.f.. ...f...",[]],
        ["The Assortment",33,{"orange":19,"violet":18,"lemon":15},6,"",[]],
        ["Sugar Lattice",29,{"mint":18,"blue":12},6,".ff..f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...f.",[[45,"mint","column"],[11,"blue","row"]]],
        ["Rocket Pairing",29,{"berry":20,"blue":19},6,"",[[25,"berry","column"],[24,"blue","row"]]],
        ["Crystal Edges",25,{"orange":21,"berry":13},5,"...f... ..fff.. .f...f. ff.f.ff .f...f. .ffff.. ...f...",[[24,"orange","burst"]]],
        ["Party Order",44,{"blue":16,"lemon":14,"orange":14},6,"....... ..fg... .gf.fg. .f...f. fgf.fg. ..fgf.. .......",[[24,"blue","rainbow"]]],
        ["District Showcase",33,{"lemon":21,"mint":19},6,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[31,"lemon","row"],[24,"mint","column"]]]
    ]],
    ["Jellyboat Landing", "pier", "Fill orders for the canal boats and set up line clears along the locks.", [
        ["First Batch",23,{"lemon":20,"violet":15},5,"",[]],
        ["Icing Paths",20,{"berry":19},5,"....... ..f.ff. ...f... .f...f. ...f... .fffff. .......",[]],
        ["Counter Selection",23,{"lemon":18,"orange":18,"berry":15},5,"",[]],
        ["Glazed Windows",38,{"orange":21,"mint":13},6,"....... fffgfff .f.f.f. ...g... .f.f... fffgfff .......",[[32,"orange","column"],[16,"mint","row"]]],
        ["Special Shipment",21,{"violet":21,"orange":19},5,"",[[25,"violet","burst"],[23,"orange","burst"]]],
        ["Frost Lines",37,{"orange":20,"lemon":16},6,"...f... .fffff. .f...f. .f.f.f. .f..... .fffff. .......",[[24,"orange","rainbow"]]],
        ["Mixed Platters",39,{"mint":21,"violet":21},6,"...f... f.f.f.f .f...f. ..fgf.. .f...f. f.f.f.f ...f...",[[45,"mint","column"],[11,"violet","row"]]],
        ["Last Order",32,{"violet":22,"berry":21},6,"..f.... ..fgf.. .f.f.f. .g.g.g. .f.f.f. ...gf.. .......",[[31,"violet","column"],[30,"berry","rainbow"]]]
    ]],
    ["Candy Kettle Quay", "pier", "Fill orders for the canal boats and set up line clears along the locks.", [
        ["Opening Order",20,{"violet":19,"lemon":17},5,"",[]],
        ["Iced Arches",24,{"mint":21},5,".....f. .ff.ff. .f...f. ...f... .f...f. .ff.ff. .......",[]],
        ["Candy Tasting",28,{"violet":18,"lemon":16,"blue":14},6,"",[]],
        ["Glazed Heart",25,{"violet":18,"lemon":15},5,"....... .f.f.f. ..g.g.. .f.fff. ..g.g.. .f.f.f. .......",[[24,"violet","burst"]]],
        ["Candy Fireworks",33,{"lemon":19,"mint":21},6,"",[[30,"lemon","row"],[18,"mint","column"]]],
        ["Frosted Corners",31,{"berry":20,"violet":14},6,"....... ..fff.. .ff.ff. .f...f. .ff.ff. ..fff.. .......",[[45,"berry","column"],[9,"violet","row"]]],
        ["Celebration Trays",44,{"violet":15,"mint":16,"berry":13},6,"....f.. ..fgf.. .gf.fg. .....f. .gf.fg. ..fgf.. .......",[[30,"violet","row"],[18,"mint","column"]]],
        ["Final Service",30,{"lemon":22,"berry":20},5,".f...f. ..f.f.. .f.f.f. f.fg..f .f.f.f. ..f.f.. .f...f.",[[25,"lemon","burst"],[24,"berry","burst"]]]
    ]],
    ["Sugarwake Steps", "pier", "Fill orders for the canal boats and set up line clears along the locks.", [
        ["First Tray",21,{"mint":19,"berry":18},5,"",[]],
        ["Frost Lanes",19,{"mint":21},5,"....... .f.f.f. .f...f. ..f.f.. .f...f. .f.f... .......",[]],
        ["The Assortment",23,{"mint":18,"violet":18,"orange":13},5,"",[]],
        ["Sugar Lattice",35,{"violet":19,"orange":13},6,"....... .fffff. .g...g. .f.g.f. .g...gf .fff.f. .......",[[24,"violet","rainbow"]]],
        ["Rocket Pairing",24,{"orange":20,"mint":18},6,"",[[25,"orange","row"],[24,"mint","burst"]]],
        ["Crystal Edges",40,{"berry":21,"blue":13},6,"f.....f ..f.f.. ...f.f. ...f... .f.f.f. ..f.f.. f....ff",[[32,"berry","row"],[16,"blue","column"]]],
        ["Party Order",31,{"berry":17,"lemon":15,"mint":13},5,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..ffff.",[[24,"berry","burst"]]],
        ["District Showcase",32,{"mint":23,"violet":20},6,"..fff.. .....f. .g.g.g. .f.f.f. .g.g.g. .f...f. ..fff..",[[17,"mint","column"],[24,"violet","burst"]]]
    ]],
    ["Apricot Anchorage", "pier", "Fill orders for the canal boats and set up line clears along the locks.", [
        ["First Batch",16,{"mint":20,"berry":15},4,"",[]],
        ["Icing Paths",20,{"berry":22},5,"...f... ..fff.. .f...f. f.....f .f...f. ..f.f.. ...f...",[]],
        ["Counter Selection",30,{"blue":19,"orange":17,"lemon":15},6,"",[]],
        ["Glazed Windows",38,{"blue":20,"mint":15},6,"...f... .fg.gf. ..f.f.. f..g..f ..f.f.. .fg.gf. ...f...",[[27,"blue","row"],[15,"mint","column"]]],
        ["Special Shipment",26,{"blue":20,"orange":18},6,"",[[27,"blue","row"],[29,"orange","column"]]],
        ["Frost Lines",24,{"mint":21,"berry":13},5,"....... .ff.... .f.f... .fffff. ...f.ff ....ff. .......",[[24,"mint","burst"]]],
        ["Mixed Platters",34,{"blue":23,"orange":20},6,"....... .fgfgf. f.....f f.gfg.f ......f .fgfgf. .......",[[24,"blue","rainbow"]]],
        ["Last Order",37,{"violet":24,"lemon":21},6,"....... .ffgf.. .f.f.f. .g.g.g. .f.f.f. ..fgf.. .......",[[25,"violet","column"],[24,"lemon","row"]]]
    ]],
    ["The Sherbet Locks", "pier", "Fill orders for the canal boats and set up line clears along the locks.", [
        ["Opening Order",27,{"mint":17,"violet":16},5,"",[]],
        ["Iced Arches",22,{"orange":22},5,"....... .fff... .f.f.f. .f.f.f. .f.f.f. ..fff.. .......",[]],
        ["Candy Tasting",23,{"violet":20,"orange":15,"lemon":13},5,"",[]],
        ["Glazed Heart",35,{"violet":18,"lemon":12},6,".f...f. ..f.... .f.f.f. f..gf.f .f.f.f. ..f.f.. .f...f.",[[18,"violet","row"],[30,"lemon","column"]]],
        ["Candy Fireworks",22,{"lemon":22,"violet":20},5,"",[[25,"lemon","column"],[24,"violet","row"]]],
        ["Frosted Corners",37,{"blue":20,"mint":16},6,".f...f. ..f.f.. .f.f.f. ..fff.. .f.f.f. ..f.f.. .....f.",[[24,"blue","rainbow"]]],
        ["Celebration Trays",34,{"blue":17,"orange":15,"lemon":14},6,"..f.... ..fgf.. .f...f. .gfgfg. .f...f. ..fgf.. .......",[[45,"blue","column"],[11,"orange","row"]]],
        ["Final Service",35,{"mint":24,"lemon":18},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.ff ...ff..",[[31,"mint","column"],[32,"lemon","rainbow"]]]
    ]],
    ["Cocoa Lantern Yard", "square", "Prepare the evening trays. Pair specials before tackling the glazed center.", [
        ["First Batch",19,{"lemon":18,"berry":17},5,"",[]],
        ["Icing Paths",27,{"mint":19},5,"...f... f.f.f.f .f...f. ..fff.. .f...f. f.f.f.f ...f...",[]],
        ["Counter Selection",29,{"mint":18,"blue":15,"violet":14},6,"",[]],
        ["Glazed Windows",25,{"lemon":19,"mint":15},5,"...f... ..fff.. .g...g. ff.g.ff .g..fg. ..fff.. ...f...",[[24,"lemon","burst"]]],
        ["Special Shipment",28,{"blue":19,"orange":20},6,"",[[23,"blue","burst"],[25,"orange","burst"]]],
        ["Frost Lines",37,{"violet":20,"mint":14},6,"....... fffffff .f.f.ff ...f... .f.f.f. fffffff .......",[[45,"violet","column"],[11,"mint","row"]]],
        ["Mixed Platters",44,{"mint":14,"berry":13,"orange":12},6,".f...f. .ff.f.. .f...f. .gfgfg. ff...f. .ff.ff. .f...f.",[[32,"mint","row"],[16,"berry","column"]]],
        ["Last Order",30,{"mint":24,"orange":18},5,"f.....f ..f.f.. .f.g.f. ...g... .f.g.f. ..f.f.. f.....f",[[31,"mint","column"],[24,"orange","burst"]]]
    ]],
    ["Mulberry Overture", "square", "Prepare the evening trays. Pair specials before tackling the glazed center.", [
        ["Opening Order",23,{"lemon":20,"mint":18},5,"",[]],
        ["Iced Arches",21,{"berry":19},5,".f..... .ff.ff. .f...f. ...f... .....f. .ff.ff. .......",[]],
        ["Candy Tasting",24,{"violet":20,"orange":17,"lemon":15},5,"",[]],
        ["Glazed Heart",37,{"mint":19,"orange":15},6,"....... ..gfg.. .ff..f. .g...g. .ff.ff. ..gfg.. .......",[[24,"mint","rainbow"]]],
        ["Candy Fireworks",32,{"berry":20,"lemon":21},6,"",[[18,"berry","column"],[30,"lemon","row"]]],
        ["Frosted Corners",37,{"lemon":23,"violet":14},6,"....... .ff.ff. .f..... ...f... ff...f. .ff.ff. .......",[[30,"lemon","column"],[18,"violet","row"]]],
        ["Celebration Trays",28,{"lemon":22,"berry":19},5,"....... ..fgf.. .f.f.f. .g.g.g. .f.f.f. ..fgf.. .......",[[24,"lemon","burst"]]],
        ["Final Service",34,{"orange":23,"lemon":21},6,".f...f. ..f.f.. f..f.f. f..g..f .f.f.f. ..f.f.. .f...f.",[[23,"orange","column"],[24,"lemon","row"]]]
    ]],
    ["Violet Balcony", "square", "Prepare the evening trays. Pair specials before tackling the glazed center.", [
        ["First Tray",16,{"violet":18,"mint":17},4,"",[]],
        ["Frost Lanes",23,{"berry":21},5,"....... .f.f.f. .f...f. ..f.f.. .f...f. .f.f.f. ...f...",[]],
        ["The Assortment",28,{"mint":17,"violet":17,"berry":13},6,"",[]],
        ["Sugar Lattice",34,{"mint":21,"violet":15},6,"....... ..fgf.. .f...f. .gfgfg. .f...f. ..fgf.. ..f....",[[3,"mint","column"],[39,"violet","row"]]],
        ["Rocket Pairing",33,{"lemon":20,"mint":20},6,"",[[25,"lemon","row"],[24,"mint","burst"]]],
        ["Crystal Edges",31,{"mint":21,"lemon":16},5,"...f... .ff.ff. f..f..f ff...ff f..f..f .ff.ff. ...f...",[[24,"mint","burst"]]],
        ["Party Order",35,{"lemon":16,"berry":16,"mint":15},6,"....... ..fgf.. .f...f. .gfgfg. ff...f. ...gf.. .......",[[24,"lemon","rainbow"]]],
        ["District Showcase",32,{"blue":22,"mint":18},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.fff. ..g.g.. .f...f.",[[25,"blue","row"],[18,"mint","rainbow"]]]
    ]],
    ["Rose Sugar Revue", "square", "Prepare the evening trays. Pair specials before tackling the glazed center.", [
        ["First Batch",18,{"violet":18,"orange":15},5,"",[]],
        ["Icing Paths",19,{"orange":21},5,"....... ..f.f.. .f...f. ....... .f..... ..f.f.. .......",[]],
        ["Counter Selection",23,{"berry":20,"violet":17,"mint":13},5,"",[]],
        ["Glazed Windows",38,{"berry":19,"lemon":14},6,"..fff.. .f.g.f. .....f. f.g.g.f .f...ff .f.g.f. ..fff..",[[30,"berry","row"],[18,"lemon","column"]]],
        ["Special Shipment",25,{"violet":21,"berry":21},5,"",[[27,"violet","row"],[29,"berry","column"]]],
        ["Frost Lines",30,{"mint":21,"berry":13},6,"...f... f.f...f .f.f.f. ..fff.. .f...f. f.f.f.f ...f...",[[24,"mint","rainbow"]]],
        ["Mixed Platters",40,{"violet":14,"berry":15,"orange":13},6,".f...f. ..g.g.. .f.f.f. ..fgf.. .f.f.f. ..g.g.. .f...ff",[[45,"violet","column"],[9,"berry","row"]]],
        ["Last Order",33,{"orange":21,"berry":21},6,"....... f.f...f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[23,"orange","burst"],[24,"berry","burst"]]]
    ]],
    ["The Nougat Arcade", "square", "Prepare the evening trays. Pair specials before tackling the glazed center.", [
        ["Opening Order",21,{"orange":21,"lemon":18},5,"",[]],
        ["Iced Arches",19,{"orange":20},5,"....... .ff.ff. .f...f. ...f... .f...f. .ff.ff. ....f..",[]],
        ["Candy Tasting",27,{"blue":18,"violet":18,"berry":15},6,"",[]],
        ["Glazed Heart",28,{"berry":21,"mint":15},5,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. ..fff..",[[24,"berry","burst"]]],
        ["Candy Fireworks",33,{"berry":21,"mint":21},6,"",[[31,"berry","row"],[24,"mint","column"]]],
        ["Frosted Corners",37,{"violet":23,"mint":13},6,"....... .ff.ff. .f...ff ...f... .f...f. .ff.ff. .......",[[27,"violet","row"],[15,"mint","column"]]],
        ["Celebration Trays",41,{"mint":20,"violet":19},6,"...f... .fg.gf. ....f.. f..g..f ..f.f.. .fg.gf. ...f...",[[30,"mint","row"],[18,"violet","column"]]],
        ["Final Service",30,{"orange":22,"violet":20},5,".f...f. ..f.f.. .f.f.f. f.fg..f .f.f.f. ..f.f.. .f...f.",[[17,"orange","column"],[24,"violet","burst"]]]
    ]],
    ["Stargazer’s Sweets", "square", "Prepare the evening trays. Pair specials before tackling the glazed center.", [
        ["First Tray",18,{"violet":18,"orange":17},5,"",[]],
        ["Frost Lanes",20,{"lemon":21},5,"...f... f.f.f.f .f...f. ..fff.. .f...f. fff.f.f .......",[]],
        ["The Assortment",23,{"berry":17,"violet":15,"orange":14},5,"",[]],
        ["Sugar Lattice",31,{"violet":21,"lemon":13},6,"f.....f ..f.f.. .f.g.f. ...g... .f.g.f. ..f.ff. f......",[[24,"violet","rainbow"]]],
        ["Rocket Pairing",26,{"mint":19,"lemon":19},6,"",[[23,"mint","burst"],[25,"lemon","burst"]]],
        ["Crystal Edges",37,{"violet":21,"berry":14},6,"f.....f ..f.f.. .f.f.f. ...f... .f.f.f. ....f.. f.....f",[[32,"violet","row"],[16,"berry","column"]]],
        ["Party Order",31,{"berry":15,"violet":13,"mint":12},5,"...f... ..fff.. .g.f.g. ff.g.ff .g...g. ..fff.. ...f...",[[24,"berry","burst"]]],
        ["District Showcase",32,{"violet":21,"orange":18},6,"..f.f.. .f.g.f. .f...f. ffg.g.f .f...f. .f.g.f. ..fff..",[[25,"violet","column"],[24,"orange","row"]]]
    ]],
    ["The Truffle Masquerade", "square", "Prepare the evening trays. Pair specials before tackling the glazed center.", [
        ["First Batch",16,{"violet":17,"berry":15},4,"",[]],
        ["Icing Paths",29,{"lemon":20},5,"....f.. ....f.. ..fff.. ..f.... ..fff.. ....f.. .......",[]],
        ["Counter Selection",28,{"blue":17,"berry":18,"orange":16},6,"",[]],
        ["Glazed Windows",33,{"orange":18,"lemon":14},6,"...f... ..gfg.. .f...f. ff.g.ff .f...f. ..gfg.. ...ff..",[[27,"orange","row"],[15,"lemon","column"]]],
        ["Special Shipment",33,{"mint":19,"orange":21},6,"",[[30,"mint","column"],[18,"orange","row"]]],
        ["Frost Lines",25,{"lemon":21,"berry":15},5,"..fff.. .f..ff. .f.f.f. .f.f.f. .f.f.f. .f...f. ..fff..",[[24,"lemon","burst"]]],
        ["Mixed Platters",44,{"mint":17,"lemon":15,"orange":12},6,"....... .fgfgf. .f...f. ff.g.f. .f...f. .fgfg.. .......",[[24,"mint","rainbow"]]],
        ["Last Order",32,{"orange":21,"blue":19},6,"...f... ..gfg.. .f...f. ff.g.ff .f...f. ..gfg.. ...f...",[[31,"orange","column"],[32,"blue","rainbow"]]]
    ]],
    ["Pear Drop Park", "market", "Pack a picnic assortment and clear the frosting tucked around the tables.", [
        ["First Tray",21,{"violet":18,"berry":16},5,"",[]],
        ["Frost Lanes",24,{"berry":23},5,"....... .ff..f. .f...f. ...f... .f...ff .ff.ff. .......",[]],
        ["The Assortment",24,{"violet":19,"orange":17,"lemon":17},5,"",[]],
        ["Sugar Lattice",39,{"lemon":22,"violet":13},6,"...f... .f...f. .gf.fg. f..g..f .gf.fg. .....f. ...f...",[[32,"lemon","column"],[16,"violet","row"]]],
        ["Rocket Pairing",21,{"berry":22,"violet":21},5,"",[[25,"berry","row"],[24,"violet","burst"]]],
        ["Crystal Edges",35,{"mint":24,"berry":17},6,"....f.. ..fff.. .....f. .fffff. .f...f. ..fff.. .......",[[24,"mint","rainbow"]]],
        ["Party Order",42,{"lemon":23,"mint":20},6,"..fff.. .f...f. .g.g.g. .f.f.f. .g.g.g. .f...f. ..fff..",[[27,"lemon","row"],[15,"mint","column"]]],
        ["District Showcase",33,{"mint":23,"violet":21},6,"...ff.. .ff.ff. f..g..f fg...gf f..g..f .ff.f.. ...f...",[[25,"mint","row"],[24,"violet","burst"]]]
    ]],
    ["Cider Candy Grove", "market", "Pack a picnic assortment and clear the frosting tucked around the tables.", [
        ["First Batch",22,{"lemon":21,"mint":19},5,"",[]],
        ["Icing Paths",27,{"orange":22},5,".f..... .ff.ff. .f...f. ...f... .f...f. .ff.ff. .......",[]],
        ["Counter Selection",30,{"berry":18,"blue":18,"violet":14},6,"",[]],
        ["Glazed Windows",26,{"lemon":22,"berry":16},5,"....... ..fgf.. .f.f.f. .g.g.g. .fff.f. ..fgf.. .......",[[24,"lemon","burst"]]],
        ["Special Shipment",34,{"mint":20,"orange":21},6,"",[[27,"mint","row"],[29,"orange","column"]]],
        ["Frost Lines",28,{"violet":23,"lemon":17},6,"....... ..fff.. .f...f. .fffff. .f...f. ..fff.. .......",[[45,"violet","column"],[11,"lemon","row"]]],
        ["Mixed Platters",45,{"mint":15,"orange":17,"berry":15},6,"f.....f ..f.f.. .f...f. ..ggg.. .f...ff ..f.f.. ......f",[[32,"mint","column"],[16,"orange","row"]]],
        ["Last Order",31,{"violet":25,"lemon":21},5,"...f... f.f.f.f .f...ff ..fgf.. .f...f. f.f.f.f ...f...",[[31,"violet","row"],[24,"lemon","column"]]]
    ]],
    ["Apple Butter Lane", "market", "Pack a picnic assortment and clear the frosting tucked around the tables.", [
        ["Opening Order",22,{"violet":21,"orange":19},5,"",[]],
        ["Iced Arches",20,{"mint":22},5,"....... ..f.f.. .f...f. ....... .f...f. ..f.... .......",[]],
        ["Candy Tasting",24,{"berry":19,"orange":18,"mint":17},5,"",[]],
        ["Glazed Heart",35,{"violet":21,"mint":16},6,"....... .f.f.f. ..g.g.. ...f.f. ..g.g.. .fff.f. .......",[[24,"violet","rainbow"]]],
        ["Candy Fireworks",25,{"blue":22,"violet":20},6,"",[[25,"blue","column"],[24,"violet","row"]]],
        ["Frosted Corners",38,{"berry":21,"lemon":16},6,"..fff.. .f..ff. .f.f.f. .f.f.f. .f.f... .f...f. ..fff..",[[16,"berry","row"],[32,"lemon","column"]]],
        ["Celebration Trays",32,{"mint":18,"berry":14,"orange":13},5,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgff. .......",[[24,"mint","burst"]]],
        ["Final Service",33,{"blue":22,"violet":19},6,"..f.f.. .f...f. .g.g.g. .f.f.f. .g.g.g. .f...f. ..fff..",[[31,"blue","column"],[32,"violet","rainbow"]]]
    ]],
    ["Quince Corner", "market", "Pack a picnic assortment and clear the frosting tucked around the tables.", [
        ["First Tray",17,{"violet":21,"mint":18},4,"",[]],
        ["Frost Lanes",20,{"lemon":20},5,"....... ..f.f.. ff...f. ....... .f...f. ..f.f.. .......",[]],
        ["The Assortment",31,{"violet":18,"orange":16,"berry":15},6,"",[]],
        ["Sugar Lattice",34,{"violet":20,"orange":16},6,"...f... ..gfg.. .f...f. ff.g.ff .f...f. ..gfg.. ...f...",[[21,"violet","row"],[19,"orange","column"]]],
        ["Rocket Pairing",30,{"orange":21,"violet":22},6,"",[[31,"orange","burst"],[17,"violet","burst"]]],
        ["Crystal Edges",25,{"violet":22,"lemon":16},5,".....f. .ff.ff. .f...f. ...f... .f...f. .ff.ff. .......",[[24,"violet","burst"]]],
        ["Party Order",42,{"lemon":24,"violet":21},6,"...f... f.f.f.f .f...f. ..fgf.. .....f. f.f.f.f ...f...",[[24,"lemon","rainbow"]]],
        ["District Showcase",33,{"blue":22,"lemon":19},6,"..fff.. .f...f. .g.g.g. .f.f.f. .gfg.g. .f...f. ..fff..",[[25,"blue","burst"],[24,"lemon","burst"]]]
    ]],
    ["Lattice Orchard", "market", "Pack a picnic assortment and clear the frosting tucked around the tables.", [
        ["First Batch",27,{"berry":20,"violet":19},5,"",[]],
        ["Icing Paths",23,{"violet":22},5,"....... .ffff.. .f.f.f. .f...f. .f.f.f. ..fff.. .......",[]],
        ["Counter Selection",24,{"berry":20,"orange":17,"mint":15},5,"",[]],
        ["Glazed Windows",33,{"berry":19,"blue":14},6,"....... .f...f. ..g.g.. .f.f.f. ..g.gf. .f.f.f. .......",[[30,"berry","row"],[18,"blue","column"]]],
        ["Special Shipment",22,{"mint":20,"berry":22},5,"",[[32,"mint","column"],[16,"berry","row"]]],
        ["Frost Lines",38,{"mint":23,"berry":16},6,"...ff.. .f...f. .f.f.f. .f.f.f. .f.f.f. .f...f. ..fff..",[[24,"mint","rainbow"]]],
        ["Mixed Platters",45,{"blue":17,"lemon":16,"orange":14},6,"...f... ..fff.. .g...g. fffg.ff .g...g. ..fff.. ...f...",[[3,"blue","column"],[37,"lemon","row"]]],
        ["Last Order",33,{"orange":25,"mint":20},6,"....... ...gf.. .f.f.f. fg.g.g. .f.f.f. ..fgf.. .......",[[17,"orange","column"],[24,"mint","burst"]]]
    ]],
    ["Ginger Snap Garden", "market", "Pack a picnic assortment and clear the frosting tucked around the tables.", [
        ["Opening Order",22,{"lemon":19,"berry":19},5,"",[]],
        ["Iced Arches",23,{"berry":21},5,"...f... ..f.f.. .f...f. f.....f .f...f. ..f.f.. ...f...",[]],
        ["Candy Tasting",31,{"orange":19,"mint":19,"violet":17},6,"",[]],
        ["Glazed Heart",26,{"lemon":20,"violet":13},5,".f...f. ..f.f.. .f.f.f. f..g..f .f.f.f. ..f.f.. .ff..f.",[[24,"lemon","burst"]]],
        ["Candy Fireworks",33,{"lemon":22,"berry":21},6,"",[[23,"lemon","row"],[24,"berry","burst"]]],
        ["Frosted Corners",38,{"violet":24,"mint":16},6,"..fff.. ff...f. .f.f.f. .f.f.f. .f.f.f. .f...f. ..fff..",[[27,"violet","row"],[15,"mint","column"]]],
        ["Celebration Trays",39,{"blue":15,"lemon":16,"mint":13},6,"....... ...fff. ...f.g. .ffgff. .g.f... .f..... .......",[[18,"blue","column"],[30,"lemon","row"]]],
        ["Final Service",31,{"berry":23,"violet":19},5,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. .......",[[25,"berry","column"],[24,"violet","row"]]]
    ]],
    ["The Harvest Table", "market", "Pack a picnic assortment and clear the frosting tucked around the tables.", [
        ["First Tray",23,{"mint":18,"berry":18},5,"",[]],
        ["Frost Lanes",26,{"berry":22},5,"....... ....... ..fff.. ..f.... ..fff.. ...ff.. ....f..",[]],
        ["The Assortment",24,{"orange":18,"berry":19,"violet":14},5,"",[]],
        ["Sugar Lattice",39,{"berry":20,"mint":14},6,"....... .f...f. .gf.fg. f..g..f .gf.fg. .f...f. ...f...",[[24,"berry","rainbow"]]],
        ["Rocket Pairing",28,{"lemon":22,"blue":20},6,"",[[27,"lemon","row"],[15,"blue","column"]]],
        ["Crystal Edges",32,{"orange":23,"mint":17},6,"....... ..fff.. .ff.ff. .f...f. ..f.fff ..fff.. .......",[[32,"orange","row"],[16,"mint","column"]]],
        ["Party Order",29,{"berry":24,"orange":21},5,"....... .fgf... .f.f... ..fgf.. ...f.f. ...fgf. .......",[[24,"berry","burst"]]],
        ["District Showcase",37,{"orange":24,"blue":22},6,"....... .f.f.f. ..g.g.. ...f.f. ..g.g.. .f.f.f. .f.....",[[31,"orange","column"],[30,"blue","rainbow"]]]
    ]],
    ["Ice Cream Jetty", "pier", "Send out the chilled orders. Work toward the edges before they become hard to reach.", [
        ["Opening Order",17,{"lemon":19,"berry":16},4,"",[]],
        ["Iced Arches",31,{"berry":20},5,"...f... f.f.f.f .f...f. ..fff.. .f...f. f.f.fff ...f...",[]],
        ["Candy Tasting",28,{"orange":19,"lemon":19,"mint":14},6,"",[]],
        ["Glazed Heart",32,{"blue":20,"berry":14},6,"...f... .f...f. fgf.fg. f..g..f .gf.fg. .f...f. ...f...",[[45,"blue","column"],[9,"berry","row"]]],
        ["Candy Fireworks",31,{"mint":20,"lemon":22},6,"",[[31,"mint","row"],[24,"lemon","column"]]],
        ["Frosted Corners",33,{"orange":23,"lemon":14},5,"f.....f ..f.f.. .f.g.f. ...g... .f.g.f. ..f.f.. f.....f",[[24,"orange","burst"]]],
        ["Celebration Trays",45,{"mint":15,"blue":15,"lemon":15},6,"...f... .fg.gf. ..f.... f..g..f ..f.f.. .fg.gf. ...f.f.",[[24,"mint","rainbow"]]],
        ["Final Service",33,{"lemon":22,"violet":20},6,"....... ffgfgf. .f...f. .f.g.f. .f...f. .fgfgf. .......",[[17,"lemon","column"],[24,"violet","burst"]]]
    ]],
    ["Blackcurrant Basin", "pier", "Send out the chilled orders. Work toward the edges before they become hard to reach.", [
        ["First Tray",22,{"violet":22,"orange":19},5,"",[]],
        ["Frost Lanes",20,{"orange":20},5,"....... .ff.ff. .f...f. ...f... .f...f. .ff..f. .......",[]],
        ["The Assortment",24,{"mint":21,"lemon":19,"berry":15},5,"",[]],
        ["Sugar Lattice",33,{"lemon":20,"blue":14},6,"....... ..fgf.. .....f. .gfgfg. .f...f. ..fgf.. ....f..",[[18,"lemon","column"],[30,"blue","row"]]],
        ["Rocket Pairing",25,{"orange":21,"lemon":21},5,"",[[17,"orange","burst"],[31,"lemon","burst"]]],
        ["Crystal Edges",33,{"lemon":22,"blue":14},6,"....... .ff.ff. .g...g. .f.g.f. .g...gf .fffff. .......",[[24,"lemon","rainbow"]]],
        ["Party Order",38,{"blue":16,"violet":16,"berry":15},6,"....... .f.f.f. ..g.g.. ff.f.f. ..g.g.. .f.f.f. .......",[[21,"blue","row"],[33,"violet","column"]]],
        ["District Showcase",37,{"lemon":24,"orange":19},6,"...f... f.f.f.f .f...f. ..fgf.. .....f. f.f.f.f ...f...",[[31,"lemon","row"],[24,"orange","column"]]]
    ]],
    ["Prism Wharf", "pier", "Send out the chilled orders. Work toward the edges before they become hard to reach.", [
        ["First Batch",19,{"lemon":20,"violet":16},5,"",[]],
        ["Icing Paths",24,{"lemon":22},5,"....... .ff.ff. .f...f. ...f... .f.f.f. .ff.ff. .......",[]],
        ["Counter Selection",28,{"orange":21,"lemon":17,"blue":15},6,"",[]],
        ["Glazed Windows",26,{"orange":22,"berry":13},5,"...f... .f...f. .gf.fg. f..g..f .gf.fg. .f...f. ...f...",[[24,"orange","burst"]]],
        ["Special Shipment",29,{"mint":21,"orange":21},6,"",[[30,"mint","column"],[18,"orange","row"]]],
        ["Frost Lines",38,{"orange":24,"mint":14},6,"...f... ..gfg.. .f...f. ff.g.ff .ff..f. ..gfg.. ...f...",[[27,"orange","row"],[29,"mint","column"]]],
        ["Mixed Platters",42,{"lemon":21,"orange":21},6,"....... ..gfg.. .ff.ff. .g...g. .ff..f. ..gfg.. .......",[[32,"lemon","column"],[16,"orange","row"]]],
        ["Last Order",31,{"lemon":23,"violet":21},5,"...f... .fgfgf. .f...f. .f.g.f. .f...f. .fgfgf. .......",[[31,"lemon","column"],[30,"violet","rainbow"]]]
    ]],
    ["Coolwater Carts", "pier", "Send out the chilled orders. Work toward the edges before they become hard to reach.", [
        ["Opening Order",21,{"violet":19,"berry":16},5,"",[]],
        ["Iced Arches",21,{"mint":23},5,"....... ..f.ff. .f...f. ...f... .f...f. .ff.fff .......",[]],
        ["Candy Tasting",24,{"orange":18,"mint":16,"violet":15},5,"",[]],
        ["Glazed Heart",38,{"orange":22,"berry":14},6,".f...f. ..g.g.. .f.f... ..fgf.. .f.f.f. ..g.gf. .f...f.",[[24,"orange","rainbow"]]],
        ["Candy Fireworks",26,{"orange":22,"blue":21},6,"",[[17,"orange","column"],[24,"blue","burst"]]],
        ["Frosted Corners",33,{"mint":21,"berry":16},6,"....... f.f...f .g.f.g. ..fgf.. .g.f.g. f.f.f.f .......",[[32,"mint","row"],[16,"berry","column"]]],
        ["Celebration Trays",32,{"mint":15,"orange":14,"lemon":14},5,"....f.. .fffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[24,"mint","burst"]]],
        ["Final Service",33,{"violet":23,"mint":21},6,".....f. .fff.f. .g...g. .f.g.f. .g...g. .fffff. .......",[[17,"violet","burst"],[24,"mint","burst"]]]
    ]],
    ["Sugar Sail Square", "pier", "Send out the chilled orders. Work toward the edges before they become hard to reach.", [
        ["First Tray",17,{"berry":21,"violet":18},4,"",[]],
        ["Frost Lanes",22,{"berry":22},5,"....... .ff.ff. ...f... .f...f. ...f... .ff.ff. .......",[]],
        ["The Assortment",31,{"blue":18,"lemon":19,"orange":14},6,"",[]],
        ["Sugar Lattice",36,{"berry":20,"violet":14},6,"....... .ff.... .g.f... .ffgff. ..ff.g. ....ff. .......",[[3,"berry","column"],[37,"violet","row"]]],
        ["Rocket Pairing",34,{"orange":23,"violet":21},6,"",[[3,"orange","column"],[39,"violet","row"]]],
        ["Crystal Edges",26,{"orange":22,"berry":16},5,"...f... f.fff.f .f...f. ..fgf.. .f...f. f.f.f.f ...f...",[[24,"orange","burst"]]],
        ["Party Order",34,{"violet":18,"lemon":14,"berry":13},6,".f...f. ....f.. .f.f.f. f..g..f .f.f.f. .ff.f.. .f...f.",[[24,"violet","rainbow"]]],
        ["District Showcase",37,{"blue":24,"violet":19},6,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[23,"blue","row"],[24,"violet","burst"]]]
    ]],
    ["Tangerine Tidepool", "pier", "Send out the chilled orders. Work toward the edges before they become hard to reach.", [
        ["First Batch",23,{"orange":20,"lemon":19},5,"",[]],
        ["Icing Paths",22,{"violet":22},5,"...f... ..f.f.. .f...f. f.....f .f..... .ff.f.. ...f...",[]],
        ["Counter Selection",24,{"orange":21,"violet":18,"mint":14},5,"",[]],
        ["Glazed Windows",28,{"orange":20,"blue":14},6,".f...f. ..f.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[30,"orange","row"],[18,"blue","column"]]],
        ["Special Shipment",22,{"orange":20,"mint":21},5,"",[[25,"orange","column"],[24,"mint","row"]]],
        ["Frost Lines",30,{"lemon":23,"violet":17},6,"....... ..fgf.. .....f. .gfgfg. .f...f. .ffgf.. .......",[[24,"lemon","rainbow"]]],
        ["Mixed Platters",41,{"berry":21,"mint":19},6,"....... ...fgf. ...f.f. ..fgf.. .f.f... .fgf... .......",[[21,"berry","row"],[33,"mint","column"]]],
        ["Last Order",37,{"berry":23,"violet":20},6,"...f... ..fff.. .g...g. f..g.ff .g...g. ..ffff. ...f...",[[31,"berry","row"],[24,"violet","column"]]]
    ]],
    ["The Sundae Regatta", "pier", "Send out the chilled orders. Work toward the edges before they become hard to reach.", [
        ["Opening Order",21,{"orange":21,"mint":17},5,"",[]],
        ["Iced Arches",20,{"mint":21},5,"....... ..fff.. .f...f. .fffff. .ff..f. ..fff.. .......",[]],
        ["Candy Tasting",30,{"berry":19,"lemon":19,"orange":16},6,"",[]],
        ["Glazed Heart",35,{"berry":22,"lemon":15},5,"..fff.. .f.g.f. .f...f. f.g.g.f .f.f.f. .f.g.f. ..fff..",[[24,"berry","burst"]]],
        ["Candy Fireworks",32,{"lemon":23,"orange":21},6,"",[[31,"lemon","burst"],[17,"orange","burst"]]],
        ["Frosted Corners",35,{"mint":21,"violet":15},6,"....... .fgfgf. f.....f f.gfg.f f.....f .fgfgf. .......",[[45,"mint","column"],[11,"violet","row"]]],
        ["Celebration Trays",45,{"berry":17,"blue":17,"lemon":15},6,".f..... ..g.g.. .f.f.f. .ffgf.. .f.f.f. ..g.g.. .f...f.",[[30,"berry","column"],[18,"blue","row"]]],
        ["Final Service",31,{"berry":24,"violet":20},5,"ff...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...f.",[[17,"berry","column"],[18,"violet","rainbow"]]]
    ]],
    ["Crème Brûlée Court", "square", "Keep the tasting hall stocked with several candy colors while you crack the sugar glass.", [
        ["First Batch",21,{"lemon":20,"orange":17},5,"",[]],
        ["Icing Paths",31,{"lemon":23},5,"...f... ..f.f.. .f...f. ......f .f...f. ..f.f.. ...f...",[]],
        ["Counter Selection",24,{"lemon":18,"violet":19,"mint":14},5,"",[]],
        ["Glazed Windows",36,{"berry":19,"blue":14},6,"...f... ..fff.. .g...g. ff.g.ff .g...gf ..ff... ...f...",[[24,"berry","rainbow"]]],
        ["Special Shipment",34,{"mint":22,"violet":22},6,"",[[32,"mint","column"],[16,"violet","row"]]],
        ["Frost Lines",38,{"lemon":22,"blue":14},6,"...f... f.f.f.f .f...f. ..fgf.. .f...f. f...f.f ...ff..",[[16,"lemon","column"],[32,"blue","row"]]],
        ["Mixed Platters",32,{"lemon":15,"violet":15,"orange":15},5,".....f. .f.f.f. ..g.g.. .f.f.f. ..g.g.. .f.f.f. .......",[[24,"lemon","burst"]]],
        ["Last Order",33,{"mint":23,"lemon":21},6,"...f... .f...f. .gf.fg. f..g..f .gf..g. .f...f. ...f...",[[23,"mint","row"],[24,"lemon","burst"]]]
    ]],
    ["Candied Cherry Theater", "square", "Keep the tasting hall stocked with several candy colors while you crack the sugar glass.", [
        ["Opening Order",17,{"berry":20,"violet":18},4,"",[]],
        ["Iced Arches",24,{"orange":22},5,"...f... f.f.f.f .f...f. ..fff.. .f...f. f.f.f.f f..f...",[]],
        ["Candy Tasting",32,{"lemon":18,"mint":16,"blue":16},6,"",[]],
        ["Glazed Heart",39,{"berry":19,"blue":14},6,".f...f. ..f.f.. .f.f.f. f..g..f .f.f.f. ..f.f.. .f...f.",[[27,"berry","row"],[29,"blue","column"]]],
        ["Candy Fireworks",29,{"violet":22,"berry":21},6,"",[[31,"violet","column"],[24,"berry","burst"]]],
        ["Frosted Corners",32,{"violet":22,"orange":15},5,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. ....f..",[[24,"violet","burst"]]],
        ["Celebration Trays",42,{"blue":21,"berry":20},6,"....... .fgfgf. f.....f f.gfg.f f.....f .fg.gf. .......",[[24,"blue","rainbow"]]],
        ["Final Service",36,{"berry":23,"mint":22},6,"...f... f.f.f.f .f...f. ..fgff. .f...f. f.f.f.f ...f...",[[31,"berry","row"],[24,"mint","column"]]]
    ]],
    ["Cocoa Clocktower", "square", "Keep the tasting hall stocked with several candy colors while you crack the sugar glass.", [
        ["First Tray",21,{"orange":21,"mint":18},5,"",[]],
        ["Frost Lanes",31,{"violet":21},5,".f...f. ..f.f.. .f.f... f..f..f .f.f.f. ..f.f.. .ff..f.",[]],
        ["The Assortment",24,{"mint":18,"orange":16,"lemon":15},5,"",[]],
        ["Sugar Lattice",30,{"violet":21,"blue":15},6,"...f... ..gfg.. .f...f. ff.gfff .....f. ..gfg.. ...f...",[[16,"violet","row"],[32,"blue","column"]]],
        ["Rocket Pairing",24,{"berry":23,"mint":19},5,"",[[45,"berry","column"],[11,"mint","row"]]],
        ["Crystal Edges",32,{"berry":22,"blue":17},6,"....... .ff.ff. .f...f. ...g... .f...f. ..f.ff. .......",[[24,"berry","rainbow"]]],
        ["Party Order",36,{"lemon":18,"blue":16,"orange":15},6,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. .fffff. .f...f.",[[21,"lemon","row"],[19,"blue","column"]]],
        ["District Showcase",33,{"berry":25,"orange":22},6,"f.....f ..fff.. .f...f. ..ggg.. .f...f. ..f.... f.....f",[[23,"berry","row"],[16,"orange","rainbow"]]]
    ]],
    ["Mirror Mint Salon", "square", "Keep the tasting hall stocked with several candy colors while you crack the sugar glass.", [
        ["First Batch",23,{"violet":19,"orange":19},5,"",[]],
        ["Icing Paths",25,{"mint":23},5,"...f... ..f.f.. .f...f. f.....f .f...f. ..f.f.. ...f...",[]],
        ["Counter Selection",26,{"mint":20,"violet":16,"blue":15},6,"",[]],
        ["Glazed Windows",30,{"orange":20,"violet":13},5,"....f.. .fgfgf. f.....f f.gfg.f f.....f .fgfgf. .......",[[24,"orange","burst"]]],
        ["Special Shipment",34,{"orange":23,"lemon":20},6,"",[[25,"orange","column"],[24,"lemon","row"]]],
        ["Frost Lines",35,{"orange":23,"berry":17},6,"....... ..fgf.. .gf.fg. .f...f. .gf.fg. ..fgf.. ..f....",[[27,"orange","row"],[29,"berry","column"]]],
        ["Mixed Platters",43,{"violet":18,"orange":16,"blue":13},6,"....... ..ff... .g.f... .ffgff. ...f.g. ....ff. .......",[[32,"violet","column"],[16,"orange","row"]]],
        ["Last Order",31,{"berry":25,"violet":22},5,"....... ..fgf.. .f...f. .gfgfg. .f...f. ..fgf.. .......",[[31,"berry","burst"],[24,"violet","burst"]]]
    ]],
    ["Ribbon Candy Hall", "square", "Keep the tasting hall stocked with several candy colors while you crack the sugar glass.", [
        ["Opening Order",22,{"lemon":21,"violet":16},5,"",[]],
        ["Iced Arches",22,{"berry":23},5,"....... ...f... ..fff.. ..f.f.. .ff.ff. ....... .......",[]],
        ["Candy Tasting",24,{"orange":18,"violet":17,"lemon":16},5,"",[]],
        ["Glazed Heart",38,{"blue":22,"lemon":16},6,"...f... ..f.f.. .g...g. ff.g.ff .g...g. ..fff.. ...f...",[[24,"blue","rainbow"]]],
        ["Candy Fireworks",32,{"lemon":20,"violet":20},6,"",[[31,"lemon","burst"],[17,"violet","burst"]]],
        ["Frosted Corners",38,{"blue":22,"violet":17},6,".f...f. .ff.fff .f...f. .g.gfg. .f...f. .ff.ff. .f...f.",[[32,"blue","row"],[16,"violet","column"]]],
        ["Celebration Trays",29,{"violet":21,"lemon":20},5,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[24,"violet","burst"]]],
        ["Final Service",40,{"orange":22,"violet":21},6,"...f... .f...f. .gf.fgf f..g..f .gf.fg. .....f. ...f...",[[25,"orange","row"],[24,"violet","burst"]]]
    ]],
    ["Pomegranate Lights", "square", "Keep the tasting hall stocked with several candy colors while you crack the sugar glass.", [
        ["First Tray",17,{"violet":21,"lemon":16},4,"",[]],
        ["Frost Lanes",22,{"lemon":22},5,"....... ..fff.. .f...f. ....... .f...f. ..f.f.. .......",[]],
        ["The Assortment",28,{"lemon":20,"mint":19,"berry":14},6,"",[]],
        ["Sugar Lattice",39,{"mint":21,"berry":14},6,"....... .f.f.f. ..g.g.. .f.f.f. ..g.g.. ff.f.f. .......",[[21,"mint","row"],[19,"berry","column"]]],
        ["Rocket Pairing",34,{"orange":21,"mint":20},6,"",[[18,"orange","column"],[30,"mint","row"]]],
        ["Crystal Edges",36,{"violet":22,"orange":16},5,".f...f. ..f.f.. .f.f.f. f..g..f .f.f.f. ..f.f.. .f...f.",[[24,"violet","burst"]]],
        ["Party Order",34,{"blue":18,"mint":15,"lemon":13},6,"....... .fgfg.. .f..ff. .g...g. .ff.ff. ..gfg.. .......",[[24,"blue","rainbow"]]],
        ["District Showcase",44,{"orange":24,"mint":19},6,".f.f... .fg.gf. ..f.f.. f..g..f ..f.f.. .fg.gf. ...f...",[[23,"orange","column"],[24,"mint","row"]]]
    ]],
    ["The Night Market Tasting", "square", "Keep the tasting hall stocked with several candy colors while you crack the sugar glass.", [
        ["First Batch",28,{"violet":20,"mint":19},5,"",[]],
        ["Icing Paths",27,{"berry":20},5,".f...f. ..f.f.. ...f.f. f..f..f .f.f.f. ..f.f.. .f...f.",[]],
        ["Counter Selection",24,{"mint":19,"orange":18,"violet":15},5,"",[]],
        ["Glazed Windows",39,{"blue":21,"violet":14},6,"...f... .ff.ff. f..g..f fg...gf f.fg..f .ff.ff. .......",[[16,"blue","column"],[32,"violet","row"]]],
        ["Special Shipment",21,{"lemon":21,"orange":21},5,"",[[25,"lemon","row"],[24,"orange","burst"]]],
        ["Frost Lines",37,{"orange":24,"lemon":16},6,"...f... ..gfg.. .ff.ff. .g...g. ..f.ff. ..gfg.. .......",[[24,"orange","rainbow"]]],
        ["Mixed Platters",45,{"orange":16,"blue":17,"violet":16},6,"..f.... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. .......",[[3,"orange","column"],[39,"blue","row"]]],
        ["Last Order",33,{"lemon":22,"berry":19},6,".f...f. .ff.ff. .f...f. .gfgfg. .f...f. .ff.f.. .f...f.",[[31,"lemon","column"],[30,"berry","rainbow"]]]
    ]],
    ["Marshmallow Orchard", "market", "Build big groups around the counter, then use the specials to open iced corners.", [
        ["First Tray",25,{"orange":22,"violet":18},5,"",[]],
        ["Frost Lanes",21,{"violet":21},5,"....... ..fff.. .f.f.f. .f.f.f. .f.f.f. ..fff.. ..f....",[]],
        ["The Assortment",33,{"orange":21,"blue":17,"mint":15},6,"",[]],
        ["Sugar Lattice",27,{"berry":22,"orange":14},5,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. .......",[[24,"berry","burst"]]],
        ["Rocket Pairing",35,{"violet":24,"blue":23},6,"",[[45,"violet","column"],[9,"blue","row"]]],
        ["Crystal Edges",36,{"berry":25,"blue":16},6,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. ...f...",[[3,"berry","column"],[37,"blue","row"]]],
        ["Party Order",38,{"berry":24,"violet":20},6,"....... ....ff. ...f.g. .ffg.f. .g.f... .ff.... .......",[[18,"berry","column"],[30,"violet","row"]]],
        ["District Showcase",32,{"violet":26,"mint":23},5,"f.f...f ..f.f.. .f.g.f. ...g... .f.g.f. ..f.f.. f.....f",[[31,"violet","column"],[24,"mint","burst"]]]
    ]],
    ["Honeydrop Lane", "market", "Build big groups around the counter, then use the specials to open iced corners.", [
        ["First Batch",20,{"lemon":19,"violet":17},5,"",[]],
        ["Icing Paths",23,{"orange":23},5,"..ff... ..f.f.. .f...f. f.....f .....f. ..f.f.. ...f...",[]],
        ["Counter Selection",25,{"violet":21,"berry":20,"orange":18},5,"",[]],
        ["Glazed Windows",40,{"violet":21,"orange":14},6,"....... ..fgf.. .gf.fg. .ff..f. .gf..g. ..fgf.. .......",[[24,"violet","rainbow"]]],
        ["Special Shipment",33,{"lemon":24,"blue":23},6,"",[[17,"lemon","row"],[24,"blue","column"]]],
        ["Frost Lines",39,{"lemon":23,"mint":15},6,"f.....f ..f.f.. .f.g.f. ...g... ...g.f. ..f.f.. f.....f",[[16,"lemon","row"],[32,"mint","column"]]],
        ["Mixed Platters",33,{"berry":18,"orange":15,"mint":14},5,"..f.... .fgfgf. .f...f. .f.g.f. .f...f. .fgfgf. .......",[[24,"berry","burst"]]],
        ["Last Order",35,{"lemon":24,"orange":20},6,"f.....f ..f.f.. .f.g.f. ...g... ...g.ff ..f.f.. f.....f",[[23,"lemon","column"],[24,"orange","row"]]]
    ]],
    ["Candied Carrot Patch", "market", "Build big groups around the counter, then use the specials to open iced corners.", [
        ["Opening Order",19,{"lemon":19,"violet":20},4,"",[]],
        ["Iced Arches",21,{"violet":24},5,"....... .ff.ff. .f...f. ...f... .f...f. .ff.ff. .......",[]],
        ["Candy Tasting",32,{"lemon":19,"violet":19,"orange":17},6,"",[]],
        ["Glazed Heart",40,{"mint":23,"lemon":17},6,"....... fffgfff .f.f.f. .f.g... .f.f.f. fffgfff .......",[[45,"mint","column"],[11,"lemon","row"]]],
        ["Candy Fireworks",30,{"blue":21,"mint":20},6,"",[[17,"blue","burst"],[31,"mint","burst"]]],
        ["Frosted Corners",37,{"lemon":25,"violet":15},5,"...f... .fg.gf. f.f.f.. f..g..f ..f.f.. .fg.gf. ...f...",[[24,"lemon","burst"]]],
        ["Celebration Trays",39,{"mint":16,"violet":16,"lemon":14},6,".f...f. .ff.ff. .f...f. .gfgfg. ff...f. ..f.ff. .f...f.",[[24,"mint","rainbow"]]],
        ["Final Service",34,{"mint":25,"orange":22},6,"....... .f.f.f. ..g.g.. .f.f.f. ..g.g.. .f.f.f. .......",[[17,"mint","column"],[16,"orange","rainbow"]]]
    ]],
    ["Lemon Verbena Gardens", "market", "Build big groups around the counter, then use the specials to open iced corners.", [
        ["First Tray",23,{"berry":21,"lemon":17},5,"",[]],
        ["Frost Lanes",23,{"lemon":23},5,"....... ....f.. ..fff.. ..f.... ..fff.. ...ff.. .......",[]],
        ["The Assortment",26,{"violet":21,"berry":19,"mint":16},5,"",[]],
        ["Sugar Lattice",32,{"orange":23,"lemon":16},6,"....... ..fgf.. .g..fg. .f...f. .gf.fg. ..fgf.. .......",[[16,"orange","row"],[32,"lemon","column"]]],
        ["Rocket Pairing",22,{"berry":21,"mint":20},5,"",[[16,"berry","row"],[32,"mint","column"]]],
        ["Crystal Edges",39,{"berry":23,"orange":15},6,"....... .fgfg.. .ff.ff. .g...g. .f..ff. ..gfg.. .......",[[24,"berry","rainbow"]]],
        ["Party Order",42,{"berry":24,"blue":21},6,"....... ..gfg.. .ff.ff. .g...g. .ff.ff. ..gfg.. .......",[[3,"berry","column"],[37,"blue","row"]]],
        ["District Showcase",35,{"lemon":26,"violet":20},6,"...f... .f...f. .gf.fg. f..g.ff .gf.fg. .....f. ...f...",[[17,"lemon","burst"],[24,"violet","burst"]]]
    ]],
    ["Maple Bonbon Rows", "market", "Build big groups around the counter, then use the specials to open iced corners.", [
        ["First Batch",22,{"berry":21,"lemon":18},5,"",[]],
        ["Icing Paths",21,{"orange":22},5,"....... .ff.ff. .f..ff. ...f... .f...f. .ff.ff. .......",[]],
        ["Counter Selection",34,{"orange":22,"violet":20,"blue":17},6,"",[]],
        ["Glazed Windows",27,{"mint":20,"orange":16},5,"....... .ff.... .g.f... .ffgff. ...f.g. ....ff. .....f.",[[24,"mint","burst"]]],
        ["Special Shipment",29,{"berry":23,"violet":21},6,"",[[25,"berry","row"],[24,"violet","burst"]]],
        ["Frost Lines",39,{"blue":24,"lemon":18},6,"...f... .ff.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[45,"blue","column"],[11,"lemon","row"]]],
        ["Mixed Platters",46,{"lemon":18,"orange":17,"mint":17},6,"....... ..fgf.. .f.f.f. .g.g.gf .f...f. ..fgf.. .......",[[16,"lemon","row"],[32,"orange","column"]]],
        ["Last Order",32,{"mint":23,"berry":22},5,"..ffff. .f...f. .g.g.g. .f.f.f. .g.g.g. .f...f. ..fff..",[[17,"mint","column"],[24,"berry","burst"]]]
    ]],
    ["Caramel Greenhouse", "market", "Build big groups around the counter, then use the specials to open iced corners.", [
        ["Opening Order",21,{"berry":21,"lemon":19},5,"",[]],
        ["Iced Arches",26,{"mint":23},5,"...f... ..f.f.. .f..... f.....f .f...f. ..f.f.. ...f...",[]],
        ["Candy Tasting",25,{"berry":21,"lemon":19,"violet":18},5,"",[]],
        ["Glazed Heart",33,{"mint":22,"violet":16},6,"...f... .fg.gf. ..f.f.. f..g..f f.f.f.. .fg.gf. .......",[[24,"mint","rainbow"]]],
        ["Candy Fireworks",35,{"blue":24,"berry":22},6,"",[[3,"blue","column"],[37,"berry","row"]]],
        ["Frosted Corners",39,{"orange":23,"mint":16},6,"f.....f ..f.f.. .f...f. ..ggg.. .f...f. ..f.f.. ....f.f",[[16,"orange","column"],[32,"mint","row"]]],
        ["Celebration Trays",33,{"orange":16,"lemon":16,"violet":15},5,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.gff. ..fff..",[[24,"orange","burst"]]],
        ["Final Service",45,{"berry":24,"mint":20},6,"f...... ..f.f.. .f.g.f. ...g... .f.g.f. ..f.f.. f.....f",[[23,"berry","column"],[24,"mint","row"]]]
    ]],
    ["The Buttercream Terrace", "market", "Build big groups around the counter, then use the specials to open iced corners.", [
        ["First Tray",18,{"berry":22,"violet":18},4,"",[]],
        ["Frost Lanes",24,{"violet":22},5,"...f... ..f.f.. .f...ff f.....f .f...f. ..f.f.. ...f...",[]],
        ["The Assortment",32,{"blue":22,"violet":20,"lemon":16},6,"",[]],
        ["Sugar Lattice",31,{"mint":21,"orange":16},6,"...f... .f...f. .gf.fg. f..g..f .gf.fg. .f...f. ...f...",[[3,"mint","column"],[37,"orange","row"]]],
        ["Rocket Pairing",30,{"violet":22,"mint":21},6,"",[[17,"violet","row"],[24,"mint","column"]]],
        ["Crystal Edges",26,{"orange":24,"berry":18},5,"....... ffffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[24,"orange","burst"]]],
        ["Party Order",35,{"mint":24,"orange":21},6,".f...f. ..g.g.. .f.f.f. ..fgf.. ...f.f. ..g.g.. .f...f.",[[24,"mint","rainbow"]]],
        ["District Showcase",34,{"orange":25,"violet":22},6,"..fff.. .f.g.f. .f...f. f.g.g.f .f...f. .f.g.f. .ffff..",[[31,"orange","column"],[32,"violet","rainbow"]]]
    ]],
    ["Fizzy Ferry Slip", "pier", "Fill the final shipping manifests, including batches with four order targets.", [
        ["Opening Order",24,{"lemon":21,"violet":20},5,"",[]],
        ["Iced Arches",25,{"berry":22},5,"....... ....f.. ..fff.. ...f... ..fff.. ....f.. ....f..",[]],
        ["Candy Tasting",25,{"mint":19,"lemon":19,"berry":17},5,"",[]],
        ["Glazed Heart",40,{"violet":22,"mint":16},6,"f.....f f.f.f.. .f...f. ..ggg.. .f..... ..f.f.. f.....f",[[32,"violet","column"],[16,"mint","row"]]],
        ["Candy Fireworks",22,{"lemon":21,"berry":20},5,"",[[31,"lemon","burst"],[17,"berry","burst"]]],
        ["Frosted Corners",39,{"lemon":25,"orange":16},6,"....... .ff.ff. .f...f. ...g... .f...f. .ff.f.. .......",[[24,"lemon","rainbow"]]],
        ["Celebration Trays",41,{"mint":17,"blue":17,"violet":15},6,"...f... .fg.gf. ..f.f.. ff.g..f ..f.f.. .fg.gf. ...f...",[[21,"mint","row"],[33,"blue","column"]]],
        ["Final Service",34,{"mint":25,"lemon":21},6,"...f... ..gfg.. .f...f. ff.g.ff .f...f. ..g.g.. ...ff..",[[17,"mint","column"],[24,"lemon","burst"]]]
    ]],
    ["Frosted Compass", "pier", "Fill the final shipping manifests, including batches with four order targets.", [
        ["First Tray",22,{"mint":20,"violet":19},5,"",[]],
        ["Frost Lanes",21,{"orange":23},5,"....... ..f.f.. .f...f. ....... .f...f. ..f.f.. .......",[]],
        ["The Assortment",33,{"lemon":22,"berry":20,"violet":15},6,"",[]],
        ["Sugar Lattice",27,{"berry":22,"orange":16},5,"...ff.. ..fff.. .g...g. ff.g.ff .g...g. ..fff.. ...f...",[[24,"berry","burst"]]],
        ["Rocket Pairing",30,{"blue":22,"berry":22},6,"",[[18,"blue","column"],[30,"berry","row"]]],
        ["Crystal Edges",39,{"berry":25,"mint":17},6,"....... .f.f.f. ..g.g.. .f.f.f. ..g.g.. .f.f.f. .f.....",[[21,"berry","row"],[19,"mint","column"]]],
        ["Party Order",46,{"mint":16,"violet":17,"berry":15},6,"....... ..fgf.. .gf.fg. f....f. .gf.fg. ..fgf.. .......",[[16,"mint","row"],[32,"violet","column"]]],
        ["District Showcase",32,{"mint":26,"violet":23},5,"...f... f.f.f.f .f...f. ..fgf.. .f...f. f.f.f.f ...f...",[[31,"mint","row"],[24,"violet","column"]]]
    ]],
    ["Salted Honey Jetty", "pier", "Fill the final shipping manifests, including batches with four order targets.", [
        ["First Batch",26,{"lemon":19,"mint":20},5,"",[]],
        ["Icing Paths",21,{"lemon":23},5,".f..... .ff.ff. .f..... ...f... .f...f. .ff.ff. .......",[]],
        ["Counter Selection",25,{"berry":20,"mint":18,"lemon":15},5,"",[]],
        ["Glazed Windows",40,{"lemon":22,"mint":14},6,"...f... ..gfg.. .f...f. ff.g.ff .f..... ..gfg.. ...f...",[[24,"lemon","rainbow"]]],
        ["Special Shipment",29,{"orange":24,"blue":23},6,"",[[17,"orange","column"],[24,"blue","burst"]]],
        ["Frost Lines",39,{"mint":25,"violet":18},6,"f.....f ..f.f.. .f.g.f. ...g... ...g.f. ..f.f.. f.f...f",[[16,"mint","row"],[32,"violet","column"]]],
        ["Mixed Platters",30,{"mint":24,"orange":20},5,"..fff.. .f...f. .g.g.g. .f.f.f. .g.g.g. .f...f. ..fff..",[[24,"mint","burst"]]],
        ["Last Order",34,{"berry":24,"blue":23},6,".f...f. ..g.g.. .f.f.f. ..fgf.. f..f.f. ..g.g.. .f...f.",[[25,"berry","row"],[18,"blue","rainbow"]]]
    ]],
    ["Citrus Current", "pier", "Fill the final shipping manifests, including batches with four order targets.", [
        ["Opening Order",18,{"berry":22,"violet":17},4,"",[]],
        ["Iced Arches",21,{"violet":22},5,"....... ....... ..fff.. ..f.f.. fff.ff. f...... .......",[]],
        ["Candy Tasting",28,{"berry":20,"violet":18,"orange":15},6,"",[]],
        ["Glazed Heart",33,{"orange":23,"mint":15},6,"..ffff. .f...f. .g.g.g. .f.f.f. .g.g.g. .f...f. ..fff..",[[21,"orange","row"],[33,"mint","column"]]],
        ["Candy Fireworks",32,{"violet":21,"mint":23},6,"",[[3,"violet","column"],[39,"mint","row"]]],
        ["Frosted Corners",28,{"violet":25,"orange":16},5,"...f... ..gfg.. .f...f. ff.g.ff .f...f. ..gfg.. ...f...",[[24,"violet","burst"]]],
        ["Celebration Trays",35,{"mint":19,"berry":18,"violet":16},6,"....... .f.f.f. ..g.g.. .f...f. ..g.g.. .f.f.f. .f.....",[[24,"mint","rainbow"]]],
        ["Final Service",34,{"berry":24,"mint":20},6,"....... f.f.f.f .g.f.g. ..fgf.. .g.f.g. fff.f.f .......",[[23,"berry","burst"],[24,"mint","burst"]]]
    ]],
    ["Blue Glass Bay", "pier", "Fill the final shipping manifests, including batches with four order targets.", [
        ["First Tray",23,{"mint":22,"lemon":20},5,"",[]],
        ["Frost Lanes",24,{"orange":22},5,"....... .ff.ff. .f...f. ...f... .f...f. .f..ff. .......",[]],
        ["The Assortment",25,{"berry":22,"orange":18,"lemon":16},5,"",[]],
        ["Sugar Lattice",40,{"orange":21,"berry":14},6,"...f... .fgfgf. ..f.f.. f..g..f ..f.... .fg.gf. ...f...",[[16,"orange","row"],[32,"berry","column"]]],
        ["Rocket Pairing",23,{"orange":21,"mint":23},5,"",[[25,"orange","column"],[24,"mint","row"]]],
        ["Crystal Edges",39,{"berry":22,"violet":17},6,"..fff.. .f..... .g.g.g. .f.f.ff .g.g.g. .f...f. ..fff..",[[24,"berry","rainbow"]]],
        ["Party Order",46,{"orange":19,"lemon":15,"blue":15},6,"....... ..fgf.. ff.f.f. .g.g.g. .f.f.f. ..fgf.. .......",[[27,"orange","row"],[29,"lemon","column"]]],
        ["District Showcase",34,{"violet":24,"berry":23},6,"....... ..fgf.. .f...f. .gfgfg. .f...f. ..fg... .......",[[25,"violet","row"],[24,"berry","burst"]]]
    ]],
    ["Licorice Lighthouse", "pier", "Fill the final shipping manifests, including batches with four order targets.", [
        ["First Batch",24,{"berry":20,"orange":20},5,"",[]],
        ["Icing Paths",26,{"orange":21},5,"....... ..f.f.. .f...f. .f..... .f...f. ..f.f.. .......",[]],
        ["Counter Selection",35,{"blue":20,"orange":19,"lemon":15},6,"",[]],
        ["Glazed Windows",27,{"lemon":20,"mint":15},5,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[24,"lemon","burst"]]],
        ["Special Shipment",31,{"berry":22,"orange":20},6,"",[[25,"berry","burst"],[23,"orange","burst"]]],
        ["Frost Lines",32,{"lemon":24,"orange":18},6,"....... .ff.ff. .f...ff ...g... .f...f. .ff.ff. .......",[[3,"lemon","column"],[37,"orange","row"]]],
        ["Mixed Platters",43,{"blue":22,"berry":22},6,"...f... ..f.ff. f..g..f fg...gf f..g..f .ff.ff. ...f...",[[16,"blue","column"],[32,"berry","row"]]],
        ["Last Order",32,{"mint":23,"lemon":20},5,"....... ...fgf. ..ff.f. ..fgf.. .f.f... .fgf... .......",[[23,"mint","column"],[24,"lemon","row"]]]
    ]],
    ["The Last Candy Ferry", "pier", "Fill the final shipping manifests, including batches with four order targets.", [
        ["Opening Order",29,{"mint":22,"lemon":19},5,"",[]],
        ["Iced Arches",24,{"berry":23},5,"....... ..f.f.. .....f. ....... .f..ff. ..f.f.. .......",[]],
        ["Candy Tasting",25,{"violet":20,"mint":20,"orange":18},5,"",[]],
        ["Glazed Heart",40,{"violet":22,"blue":15},6,"....... .fffff. .g...g. .f.g.f. .g...g. .ffff.. ...f...",[[24,"violet","rainbow"]]],
        ["Candy Fireworks",35,{"berry":24,"mint":20},6,"",[[32,"berry","column"],[16,"mint","row"]]],
        ["Frosted Corners",35,{"berry":23,"blue":16},6,"....... ...fgf. ...f.f. ..fgf.. .f.f... .fg.... .......",[[30,"berry","row"],[18,"blue","column"]]],
        ["Celebration Trays",33,{"orange":17,"berry":15,"violet":15},5,"...f... f.f.f.f .f...f. ..fgf.. .f...f. f.f.f.f ..ff...",[[24,"orange","burst"]]],
        ["Final Service",34,{"violet":24,"blue":22},6,"....... .ff.... .g.f... .ffgff. .....g. ....ff. .....f.",[[25,"violet","row"],[18,"blue","rainbow"]]]
    ]],
    ["Sugared Orchid Hall", "square", "Clear the celebration orders under the lanterns. Bring a special combo to the final board.", [
        ["First Batch",18,{"lemon":19,"berry":18},4,"",[]],
        ["Icing Paths",21,{"lemon":22},5,"....... .f.f.f. .f...f. ..f.f.. .f...f. .f.f.f. .......",[]],
        ["Counter Selection",31,{"violet":21,"blue":18,"mint":18},6,"",[]],
        ["Glazed Windows",40,{"violet":22,"berry":17},6,"f.....f ..f.f.. .f.g.f. .f.g... .f.g.f. ..f.f.. f.....f",[[21,"violet","row"],[33,"berry","column"]]],
        ["Special Shipment",31,{"orange":21,"violet":21},6,"",[[17,"orange","column"],[24,"violet","burst"]]],
        ["Frost Lines",26,{"lemon":23,"mint":15},5,"...f... .f.f.f. ..g.g.. .f.f.f. ..g.g.. .f.f.f. .......",[[24,"lemon","burst"]]],
        ["Mixed Platters",44,{"violet":16,"berry":18,"mint":16},6,"....... .fgfg.. .f...f. .f.g.f. .f...ff .fgfgf. .......",[[24,"violet","rainbow"]]],
        ["Last Order",34,{"lemon":26,"berry":22},6,"....... ....ff. ...f.g. .ffgff. .g.f... .ff.... .......",[[25,"lemon","row"],[24,"berry","burst"]]]
    ]],
    ["Firefly Fondant", "square", "Clear the celebration orders under the lanterns. Bring a special combo to the final board.", [
        ["Opening Order",22,{"berry":20,"orange":19},5,"",[]],
        ["Iced Arches",23,{"berry":24},5,"...f... f.f.f.f ff...f. ..fff.. .f...f. f.f.f.. ...f...",[]],
        ["Candy Tasting",25,{"mint":19,"orange":20,"berry":15},5,"",[]],
        ["Glazed Heart",36,{"berry":20,"blue":16},6,"....... ..fgf.. ...f.f. .g.g.g. .f.f.f. ..fgf.. .......",[[30,"berry","row"],[18,"blue","column"]]],
        ["Candy Fireworks",26,{"orange":24,"lemon":22},5,"",[[45,"orange","column"],[11,"lemon","row"]]],
        ["Frosted Corners",38,{"blue":24,"violet":16},6,".f...f. ..f.ff. .f...f. .gfgfg. .f...f. .ff.ff. .f...ff",[[24,"blue","rainbow"]]],
        ["Celebration Trays",35,{"orange":24,"lemon":21},6,"....... .fffff. .g...g. .f.g.f. .g...g. .fffff. .......",[[45,"orange","column"],[9,"lemon","row"]]],
        ["Final Service",38,{"berry":23,"blue":22},6,"..fff.. .f..... .g.g.g. .f.f.f. .g.g.g. .f...f. ..ffff.",[[23,"berry","column"],[24,"blue","row"]]]
    ]],
    ["The Golden Apron", "square", "Clear the celebration orders under the lanterns. Bring a special combo to the final board.", [
        ["First Tray",24,{"berry":20,"violet":18},5,"",[]],
        ["Frost Lanes",26,{"berry":24},5,"....f.. ..fff.. .f.f.f. .f.f.f. .f.f.f. ..fff.. .......",[]],
        ["The Assortment",33,{"violet":22,"blue":20,"lemon":18},6,"",[]],
        ["Sugar Lattice",37,{"orange":23,"violet":15},5,"..fff.. .f.g.f. .f...ff f.g.g.f .f...f. .f.g.f. ..fff..",[[24,"orange","burst"]]],
        ["Rocket Pairing",27,{"orange":22,"violet":22},6,"",[[31,"orange","row"],[24,"violet","column"]]],
        ["Crystal Edges",39,{"berry":24,"violet":16},6,"....... ..fgf.. .f.f.f. .g.g.g. .f.f.f. ..fgf.. .......",[[21,"berry","row"],[33,"violet","column"]]],
        ["Party Order",35,{"orange":16,"lemon":18,"violet":14},6,"...f... ..gfg.. .....f. ff.g.ff .f...f. ..gfg.. ...ff..",[[32,"orange","row"],[16,"lemon","column"]]],
        ["District Showcase",32,{"mint":23,"berry":21},5,"f....ff ..f.f.. .f.g.f. ...g... .f.g.f. ..f.f.. f.....f",[[31,"mint","column"],[30,"berry","rainbow"]]]
    ]],
    ["Lemon Star Gallery", "square", "Clear the celebration orders under the lanterns. Bring a special combo to the final board.", [
        ["First Batch",21,{"mint":20,"berry":20},5,"",[]],
        ["Icing Paths",26,{"berry":21},5,".f...f. ..f.f.. .f.f.f. ...f..f .f.f.f. ..f.f.. .f...f.",[]],
        ["Counter Selection",26,{"violet":19,"mint":19,"orange":18},5,"",[]],
        ["Glazed Windows",40,{"blue":20,"berry":14},6,"..f.... fffgfff .f.f.f. ...g... .f.f... fffgfff .......",[[24,"blue","rainbow"]]],
        ["Special Shipment",35,{"blue":24,"violet":21},6,"",[[23,"blue","burst"],[25,"violet","burst"]]],
        ["Frost Lines",39,{"berry":22,"blue":18},6,"....... .ff.... .g.f... .ffgfff ...f.g. ....f.. .......",[[32,"berry","column"],[16,"blue","row"]]],
        ["Mixed Platters",33,{"berry":18,"violet":17,"mint":15},5,"...f... ..fff.. .g...g. ff.g.ff .g.f.g. ..fff.. ...f...",[[24,"berry","burst"]]],
        ["Last Order",34,{"mint":25,"violet":23},6,"...f... ..gfg.. .f...f. f..g.ff .f...f. ..gfg.. ...f...",[[23,"mint","burst"],[24,"violet","burst"]]]
    ]],
    ["The Crystal Confectionery", "square", "Clear the celebration orders under the lanterns. Bring a special combo to the final board.", [
        ["Opening Order",18,{"berry":19,"lemon":17},4,"",[]],
        ["Iced Arches",30,{"violet":23},5,"...f... f.f.f.f .f..ff. ..fff.. .f...f. f.f.f.f ...f...",[]],
        ["Candy Tasting",32,{"lemon":21,"blue":20,"violet":17},6,"",[]],
        ["Glazed Heart",40,{"berry":22,"orange":16},6,"f.....f ..f.f.. .f.g.f. ...g... .f.g.f. ..f.f.. f.....f",[[27,"berry","row"],[29,"orange","column"]]],
        ["Candy Fireworks",34,{"orange":24,"lemon":20},6,"",[[30,"orange","row"],[18,"lemon","column"]]],
        ["Frosted Corners",26,{"berry":25,"violet":17},5,"....... .fffff. .f...f. ...g... .f...f. .ff.ff. .......",[[24,"berry","burst"]]],
        ["Celebration Trays",38,{"blue":25,"mint":21},6,"..fff.. .f.g.f. .....f. f.g.g.f .f...f. .f.g.f. ..fff..",[[24,"blue","rainbow"]]],
        ["Final Service",34,{"lemon":23,"orange":21},6,"....... ..fgf.. .f...f. .gfgfg. .f...f. ..fgf.. ..f....",[[23,"lemon","row"],[24,"orange","burst"]]]
    ]],
    ["Carmen’s Jubilee", "square", "Clear the celebration orders under the lanterns. Bring a special combo to the final board.", [
        ["First Tray",23,{"lemon":20,"violet":19},5,"",[]],
        ["Frost Lanes",30,{"berry":24},5,"...f... ..f.f.. .f...f. f.....f .f...f. ..f.f.. ....f..",[]],
        ["The Assortment",25,{"violet":22,"berry":19,"orange":16},5,"",[]],
        ["Sugar Lattice",40,{"blue":20,"berry":17},6,"f....ff ..f.f.. .f...f. ..ggg.. .f...f. ....f.. f.....f",[[32,"blue","column"],[16,"berry","row"]]],
        ["Rocket Pairing",22,{"violet":23,"orange":21},5,"",[[25,"violet","row"],[24,"orange","burst"]]],
        ["Crystal Edges",39,{"lemon":24,"mint":16},6,"....... .fgfgf. .f...f. .f.g.f. .f..... .fgfgf. .......",[[24,"lemon","rainbow"]]],
        ["Party Order",46,{"berry":18,"lemon":15,"mint":16},6,"...f... ..gfg.. .f...f. ff.g.ff ff...f. ..gfg.. ...f...",[[27,"berry","row"],[15,"lemon","column"]]],
        ["District Showcase",34,{"blue":25,"violet":20},6,"...ff.. .f...f. .g.g.g. .f.f.f. .g.g.g. .f..ff. ..fff..",[[25,"blue","column"],[24,"violet","row"]]]
    ]],
    ["The Thousandth Order", "square", "Clear the celebration orders under the lanterns. Bring a special combo to the final board.", [
        ["First Batch",26,{"orange":21,"berry":20},5,"",[]],
        ["Glazed Windows",27,{"berry":20,"orange":16},5,"....... .fgfgf. f.....f f.gfg.f f.....f .fgfgf. .......",[[24,"berry","burst"]]],
        ["Mixed Platters",46,{"orange":16,"berry":15,"blue":15},6,"....... ...gf.. .f...f. .gfgfgf .f...f. ..fgf.. .......",[[30,"orange","column"],[18,"berry","row"]]],
        ["Grand Finale",30,{"berry":19,"mint":17,"violet":18},5,"....... .fgfgf. f.....f f.gfg.f f.....f .fgfgf. ...f...",[[25,"berry","row"],[32,"mint","rainbow"]]]
    ]]
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = districts;
  else root.BonbonDistricts = districts;
})(globalThis);
