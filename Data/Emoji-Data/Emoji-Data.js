const emojiBank = Object.freeze([
  Object.freeze({ id: "lachend-gezicht", emoji: "😀", label: "Lachend gezicht", category: "gezichten", src: "Data/Emoji-Data/lachend-gezicht.webp" }),
  Object.freeze({ id: "stralend-gezicht", emoji: "😁", label: "Stralend gezicht", category: "gezichten", src: "Data/Emoji-Data/stralend-gezicht.webp" }),
  Object.freeze({ id: "blij-gezicht", emoji: "😊", label: "Blij gezicht", category: "gezichten", src: "Data/Emoji-Data/blij-gezicht.webp" }),
  Object.freeze({ id: "knipoog", emoji: "😉", label: "Knipoog", category: "gezichten", src: "Data/Emoji-Data/knipoog.webp" }),
  Object.freeze({ id: "lachen-met-tranen", emoji: "😂", label: "Lachen met tranen", category: "gezichten", src: "Data/Emoji-Data/lachen-met-tranen.webp" }),
  Object.freeze({ id: "feest-gezicht", emoji: "🥳", label: "Feestgezicht", category: "gezichten", src: "Data/Emoji-Data/feest-gezicht.webp" }),
  Object.freeze({ id: "sterren-ogen", emoji: "🤩", label: "Sterrenogen", category: "gezichten", src: "Data/Emoji-Data/sterren-ogen.webp" }),
  Object.freeze({ id: "zonnebril-gezicht", emoji: "😎", label: "Cool gezicht", category: "gezichten", src: "Data/Emoji-Data/zonnebril-gezicht.webp" }),
  Object.freeze({ id: "verliefd-gezicht", emoji: "😍", label: "Verliefd gezicht", category: "gezichten", src: "Data/Emoji-Data/verliefd-gezicht.webp" }),
  Object.freeze({ id: "knuffel-gezicht", emoji: "🤗", label: "Knuffelgezicht", category: "gezichten", src: "Data/Emoji-Data/knuffel-gezicht.webp" }),
  Object.freeze({ id: "denkend-gezicht", emoji: "🤔", label: "Denkend gezicht", category: "gezichten", src: "Data/Emoji-Data/denkend-gezicht.webp" }),
  Object.freeze({ id: "verbaasd-gezicht", emoji: "😮", label: "Verbaasd gezicht", category: "gezichten", src: "Data/Emoji-Data/verbaasd-gezicht.webp" }),
  Object.freeze({ id: "geschrokken-gezicht", emoji: "😱", label: "Geschrokken gezicht", category: "gezichten", src: "Data/Emoji-Data/geschrokken-gezicht.webp" }),
  Object.freeze({ id: "verdrietig-gezicht", emoji: "😢", label: "Verdrietig gezicht", category: "gezichten", src: "Data/Emoji-Data/verdrietig-gezicht.webp" }),
  Object.freeze({ id: "slaperig-gezicht", emoji: "😴", label: "Slaperig gezicht", category: "gezichten", src: "Data/Emoji-Data/slaperig-gezicht.webp" }),
  Object.freeze({ id: "gek-gezicht", emoji: "😜", label: "Gek gezicht", category: "gezichten", src: "Data/Emoji-Data/gek-gezicht.webp" }),
  Object.freeze({ id: "tong-uit", emoji: "😋", label: "Lekker gezicht", category: "gezichten", src: "Data/Emoji-Data/tong-uit.webp" }),
  Object.freeze({ id: "engel-gezicht", emoji: "😇", label: "Engelgezicht", category: "gezichten", src: "Data/Emoji-Data/engel-gezicht.webp" }),
  Object.freeze({ id: "nerdy-gezicht", emoji: "🤓", label: "Slim gezicht", category: "gezichten", src: "Data/Emoji-Data/nerdy-gezicht.webp" }),
  Object.freeze({ id: "robot", emoji: "🤖", label: "Robot", category: "gezichten", src: "Data/Emoji-Data/robot.webp" }),
  Object.freeze({ id: "alien", emoji: "👽", label: "Alien", category: "gezichten", src: "Data/Emoji-Data/alien.webp" }),
  Object.freeze({ id: "spookje", emoji: "👻", label: "Spookje", category: "gezichten", src: "Data/Emoji-Data/spookje.webp" }),
  Object.freeze({ id: "clown", emoji: "🤡", label: "Clown", category: "gezichten", src: "Data/Emoji-Data/clown.webp" }),
  Object.freeze({ id: "duim-omhoog", emoji: "👍", label: "Duim omhoog", category: "gezichten", src: "Data/Emoji-Data/duim-omhoog.webp" }),
  Object.freeze({ id: "klappen", emoji: "👏", label: "Klappen", category: "gezichten", src: "Data/Emoji-Data/klappen.webp" }),
  Object.freeze({ id: "zwaaien", emoji: "👋", label: "Zwaaien", category: "gezichten", src: "Data/Emoji-Data/zwaaien.webp" }),
  Object.freeze({ id: "spierbal", emoji: "💪", label: "Spierbal", category: "gezichten", src: "Data/Emoji-Data/spierbal.webp" }),
  Object.freeze({ id: "hond", emoji: "🐶", label: "Hond", category: "dieren", src: "Data/Emoji-Data/hond.webp" }),
  Object.freeze({ id: "kat", emoji: "🐱", label: "Kat", category: "dieren", src: "Data/Emoji-Data/kat.webp" }),
  Object.freeze({ id: "muis", emoji: "🐭", label: "Muis", category: "dieren", src: "Data/Emoji-Data/muis.webp" }),
  Object.freeze({ id: "hamster", emoji: "🐹", label: "Hamster", category: "dieren", src: "Data/Emoji-Data/hamster.webp" }),
  Object.freeze({ id: "konijn", emoji: "🐰", label: "Konijn", category: "dieren", src: "Data/Emoji-Data/konijn.webp" }),
  Object.freeze({ id: "vos", emoji: "🦊", label: "Vos", category: "dieren", src: "Data/Emoji-Data/vos.webp" }),
  Object.freeze({ id: "beer", emoji: "🐻", label: "Beer", category: "dieren", src: "Data/Emoji-Data/beer.webp" }),
  Object.freeze({ id: "panda", emoji: "🐼", label: "Panda", category: "dieren", src: "Data/Emoji-Data/panda.webp" }),
  Object.freeze({ id: "koala", emoji: "🐨", label: "Koala", category: "dieren", src: "Data/Emoji-Data/koala.webp" }),
  Object.freeze({ id: "tijger", emoji: "🐯", label: "Tijger", category: "dieren", src: "Data/Emoji-Data/tijger.webp" }),
  Object.freeze({ id: "leeuw", emoji: "🦁", label: "Leeuw", category: "dieren", src: "Data/Emoji-Data/leeuw.webp" }),
  Object.freeze({ id: "koe", emoji: "🐮", label: "Koe", category: "dieren", src: "Data/Emoji-Data/koe.webp" }),
  Object.freeze({ id: "varken", emoji: "🐷", label: "Varken", category: "dieren", src: "Data/Emoji-Data/varken.webp" }),
  Object.freeze({ id: "kikker", emoji: "🐸", label: "Kikker", category: "dieren", src: "Data/Emoji-Data/kikker.webp" }),
  Object.freeze({ id: "aap", emoji: "🐵", label: "Aap", category: "dieren", src: "Data/Emoji-Data/aap.webp" }),
  Object.freeze({ id: "kip", emoji: "🐔", label: "Kip", category: "dieren", src: "Data/Emoji-Data/kip.webp" }),
  Object.freeze({ id: "kuiken", emoji: "🐥", label: "Kuiken", category: "dieren", src: "Data/Emoji-Data/kuiken.webp" }),
  Object.freeze({ id: "pinguin", emoji: "🐧", label: "Pinguïn", category: "dieren", src: "Data/Emoji-Data/pinguin.webp" }),
  Object.freeze({ id: "vogel", emoji: "🐦", label: "Vogel", category: "dieren", src: "Data/Emoji-Data/vogel.webp" }),
  Object.freeze({ id: "eend", emoji: "🦆", label: "Eend", category: "dieren", src: "Data/Emoji-Data/eend.webp" }),
  Object.freeze({ id: "uil", emoji: "🦉", label: "Uil", category: "dieren", src: "Data/Emoji-Data/uil.webp" }),
  Object.freeze({ id: "adelaar", emoji: "🦅", label: "Adelaar", category: "dieren", src: "Data/Emoji-Data/adelaar.webp" }),
  Object.freeze({ id: "zwaan", emoji: "🦢", label: "Zwaan", category: "dieren", src: "Data/Emoji-Data/zwaan.webp" }),
  Object.freeze({ id: "flamingo", emoji: "🦩", label: "Flamingo", category: "dieren", src: "Data/Emoji-Data/flamingo.webp" }),
  Object.freeze({ id: "papegaai", emoji: "🦜", label: "Papegaai", category: "dieren", src: "Data/Emoji-Data/papegaai.webp" }),
  Object.freeze({ id: "paard", emoji: "🐴", label: "Paard", category: "dieren", src: "Data/Emoji-Data/paard.webp" }),
  Object.freeze({ id: "eenhoorn", emoji: "🦄", label: "Eenhoorn", category: "dieren", src: "Data/Emoji-Data/eenhoorn.webp" }),
  Object.freeze({ id: "schaap", emoji: "🐑", label: "Schaap", category: "dieren", src: "Data/Emoji-Data/schaap.webp" }),
  Object.freeze({ id: "geit", emoji: "🐐", label: "Geit", category: "dieren", src: "Data/Emoji-Data/geit.webp" }),
  Object.freeze({ id: "hert", emoji: "🦌", label: "Hert", category: "dieren", src: "Data/Emoji-Data/hert.webp" }),
  Object.freeze({ id: "olifant", emoji: "🐘", label: "Olifant", category: "dieren", src: "Data/Emoji-Data/olifant.webp" }),
  Object.freeze({ id: "giraf", emoji: "🦒", label: "Giraf", category: "dieren", src: "Data/Emoji-Data/giraf.webp" }),
  Object.freeze({ id: "zebra", emoji: "🦓", label: "Zebra", category: "dieren", src: "Data/Emoji-Data/zebra.webp" }),
  Object.freeze({ id: "kangoeroe", emoji: "🦘", label: "Kangoeroe", category: "dieren", src: "Data/Emoji-Data/kangoeroe.webp" }),
  Object.freeze({ id: "egel", emoji: "🦔", label: "Egel", category: "dieren", src: "Data/Emoji-Data/egel.webp" }),
  Object.freeze({ id: "eekhoorn", emoji: "🐿️", label: "Eekhoorn", category: "dieren", src: "Data/Emoji-Data/eekhoorn.webp" }),
  Object.freeze({ id: "schildpad", emoji: "🐢", label: "Schildpad", category: "dieren", src: "Data/Emoji-Data/schildpad.webp" }),
  Object.freeze({ id: "slang", emoji: "🐍", label: "Slang", category: "dieren", src: "Data/Emoji-Data/slang.webp" }),
  Object.freeze({ id: "krokodil", emoji: "🐊", label: "Krokodil", category: "dieren", src: "Data/Emoji-Data/krokodil.webp" }),
  Object.freeze({ id: "dinosaurus", emoji: "🦕", label: "Dinosaurus", category: "dieren", src: "Data/Emoji-Data/dinosaurus.webp" }),
  Object.freeze({ id: "t-rex", emoji: "🦖", label: "T-Rex", category: "dieren", src: "Data/Emoji-Data/t-rex.webp" }),
  Object.freeze({ id: "draak", emoji: "🐉", label: "Draak", category: "dieren", src: "Data/Emoji-Data/draak.webp" }),
  Object.freeze({ id: "walvis", emoji: "🐳", label: "Walvis", category: "dieren", src: "Data/Emoji-Data/walvis.webp" }),
  Object.freeze({ id: "dolfijn", emoji: "🐬", label: "Dolfijn", category: "dieren", src: "Data/Emoji-Data/dolfijn.webp" }),
  Object.freeze({ id: "vis", emoji: "🐟", label: "Vis", category: "dieren", src: "Data/Emoji-Data/vis.webp" }),
  Object.freeze({ id: "tropische-vis", emoji: "🐠", label: "Tropische vis", category: "dieren", src: "Data/Emoji-Data/tropische-vis.webp" }),
  Object.freeze({ id: "octopus", emoji: "🐙", label: "Octopus", category: "dieren", src: "Data/Emoji-Data/octopus.webp" }),
  Object.freeze({ id: "krab", emoji: "🦀", label: "Krab", category: "dieren", src: "Data/Emoji-Data/krab.webp" }),
  Object.freeze({ id: "zeehond", emoji: "🦭", label: "Zeehond", category: "dieren", src: "Data/Emoji-Data/zeehond.webp" }),
  Object.freeze({ id: "slak", emoji: "🐌", label: "Slak", category: "dieren", src: "Data/Emoji-Data/slak.webp" }),
  Object.freeze({ id: "vlinder", emoji: "🦋", label: "Vlinder", category: "dieren", src: "Data/Emoji-Data/vlinder.webp" }),
  Object.freeze({ id: "rups", emoji: "🐛", label: "Rups", category: "dieren", src: "Data/Emoji-Data/rups.webp" }),
  Object.freeze({ id: "bij", emoji: "🐝", label: "Bij", category: "dieren", src: "Data/Emoji-Data/bij.webp" }),
  Object.freeze({ id: "lieveheersbeestje", emoji: "🐞", label: "Lieveheersbeestje", category: "dieren", src: "Data/Emoji-Data/lieveheersbeestje.webp" }),
  Object.freeze({ id: "pootafdruk", emoji: "🐾", label: "Pootafdruk", category: "dieren", src: "Data/Emoji-Data/pootafdruk.webp" }),
  Object.freeze({ id: "blad", emoji: "🌿", label: "Blaadje", category: "natuur", src: "Data/Emoji-Data/blad.webp" }),
  Object.freeze({ id: "klavertje", emoji: "🍀", label: "Klavertje vier", category: "natuur", src: "Data/Emoji-Data/klavertje.webp" }),
  Object.freeze({ id: "kiemplantje", emoji: "🌱", label: "Kiemplantje", category: "natuur", src: "Data/Emoji-Data/kiemplantje.webp" }),
  Object.freeze({ id: "boom", emoji: "🌳", label: "Boom", category: "natuur", src: "Data/Emoji-Data/boom.webp" }),
  Object.freeze({ id: "dennenboom", emoji: "🌲", label: "Dennenboom", category: "natuur", src: "Data/Emoji-Data/dennenboom.webp" }),
  Object.freeze({ id: "palmboom", emoji: "🌴", label: "Palmboom", category: "natuur", src: "Data/Emoji-Data/palmboom.webp" }),
  Object.freeze({ id: "cactus", emoji: "🌵", label: "Cactus", category: "natuur", src: "Data/Emoji-Data/cactus.webp" }),
  Object.freeze({ id: "tulp", emoji: "🌷", label: "Tulp", category: "natuur", src: "Data/Emoji-Data/tulp.webp" }),
  Object.freeze({ id: "zonnebloem", emoji: "🌻", label: "Zonnebloem", category: "natuur", src: "Data/Emoji-Data/zonnebloem.webp" }),
  Object.freeze({ id: "bloem", emoji: "🌼", label: "Bloem", category: "natuur", src: "Data/Emoji-Data/bloem.webp" }),
  Object.freeze({ id: "lotus", emoji: "🪷", label: "Waterlelie", category: "natuur", src: "Data/Emoji-Data/lotus.webp" }),
  Object.freeze({ id: "paddenstoel", emoji: "🍄", label: "Paddenstoel", category: "natuur", src: "Data/Emoji-Data/paddenstoel.webp" }),
  Object.freeze({ id: "zon", emoji: "☀️", label: "Zon", category: "natuur", src: "Data/Emoji-Data/zon.webp" }),
  Object.freeze({ id: "maan", emoji: "🌙", label: "Maan", category: "natuur", src: "Data/Emoji-Data/maan.webp" }),
  Object.freeze({ id: "ster", emoji: "⭐", label: "Ster", category: "natuur", src: "Data/Emoji-Data/ster.webp" }),
  Object.freeze({ id: "fonkelende-ster", emoji: "🌟", label: "Fonkelende ster", category: "natuur", src: "Data/Emoji-Data/fonkelende-ster.webp" }),
  Object.freeze({ id: "glitters", emoji: "✨", label: "Glitters", category: "natuur", src: "Data/Emoji-Data/glitters.webp" }),
  Object.freeze({ id: "regenboog", emoji: "🌈", label: "Regenboog", category: "natuur", src: "Data/Emoji-Data/regenboog.webp" }),
  Object.freeze({ id: "wolk", emoji: "☁️", label: "Wolk", category: "natuur", src: "Data/Emoji-Data/wolk.webp" }),
  Object.freeze({ id: "regenwolk", emoji: "🌧️", label: "Regenwolk", category: "natuur", src: "Data/Emoji-Data/regenwolk.webp" }),
  Object.freeze({ id: "bliksem", emoji: "⚡", label: "Bliksem", category: "natuur", src: "Data/Emoji-Data/bliksem.webp" }),
  Object.freeze({ id: "sneeuwvlok", emoji: "❄️", label: "Sneeuwvlok", category: "natuur", src: "Data/Emoji-Data/sneeuwvlok.webp" }),
  Object.freeze({ id: "sneeuwpop", emoji: "⛄", label: "Sneeuwpop", category: "natuur", src: "Data/Emoji-Data/sneeuwpop.webp" }),
  Object.freeze({ id: "vuur", emoji: "🔥", label: "Vuur", category: "natuur", src: "Data/Emoji-Data/vuur.webp" }),
  Object.freeze({ id: "waterdruppel", emoji: "💧", label: "Waterdruppel", category: "natuur", src: "Data/Emoji-Data/waterdruppel.webp" }),
  Object.freeze({ id: "aardbol", emoji: "🌍", label: "Aardbol", category: "natuur", src: "Data/Emoji-Data/aardbol.webp" }),
  Object.freeze({ id: "appel", emoji: "🍎", label: "Appel", category: "eten", src: "Data/Emoji-Data/appel.webp" }),
  Object.freeze({ id: "groene-appel", emoji: "🍏", label: "Groene appel", category: "eten", src: "Data/Emoji-Data/groene-appel.webp" }),
  Object.freeze({ id: "peer", emoji: "🍐", label: "Peer", category: "eten", src: "Data/Emoji-Data/peer.webp" }),
  Object.freeze({ id: "sinaasappel", emoji: "🍊", label: "Sinaasappel", category: "eten", src: "Data/Emoji-Data/sinaasappel.webp" }),
  Object.freeze({ id: "citroen", emoji: "🍋", label: "Citroen", category: "eten", src: "Data/Emoji-Data/citroen.webp" }),
  Object.freeze({ id: "banaan", emoji: "🍌", label: "Banaan", category: "eten", src: "Data/Emoji-Data/banaan.webp" }),
  Object.freeze({ id: "watermeloen", emoji: "🍉", label: "Watermeloen", category: "eten", src: "Data/Emoji-Data/watermeloen.webp" }),
  Object.freeze({ id: "druiven", emoji: "🍇", label: "Druiven", category: "eten", src: "Data/Emoji-Data/druiven.webp" }),
  Object.freeze({ id: "aardbei", emoji: "🍓", label: "Aardbei", category: "eten", src: "Data/Emoji-Data/aardbei.webp" }),
  Object.freeze({ id: "kersen", emoji: "🍒", label: "Kersen", category: "eten", src: "Data/Emoji-Data/kersen.webp" }),
  Object.freeze({ id: "perzik", emoji: "🍑", label: "Perzik", category: "eten", src: "Data/Emoji-Data/perzik.webp" }),
  Object.freeze({ id: "ananas", emoji: "🍍", label: "Ananas", category: "eten", src: "Data/Emoji-Data/ananas.webp" }),
  Object.freeze({ id: "kiwi", emoji: "🥝", label: "Kiwi", category: "eten", src: "Data/Emoji-Data/kiwi.webp" }),
  Object.freeze({ id: "tomaat", emoji: "🍅", label: "Tomaat", category: "eten", src: "Data/Emoji-Data/tomaat.webp" }),
  Object.freeze({ id: "wortel", emoji: "🥕", label: "Wortel", category: "eten", src: "Data/Emoji-Data/wortel.webp" }),
  Object.freeze({ id: "mais", emoji: "🌽", label: "Maïs", category: "eten", src: "Data/Emoji-Data/mais.webp" }),
  Object.freeze({ id: "broccoli", emoji: "🥦", label: "Broccoli", category: "eten", src: "Data/Emoji-Data/broccoli.webp" }),
  Object.freeze({ id: "brood", emoji: "🍞", label: "Brood", category: "eten", src: "Data/Emoji-Data/brood.webp" }),
  Object.freeze({ id: "croissant", emoji: "🥐", label: "Croissant", category: "eten", src: "Data/Emoji-Data/croissant.webp" }),
  Object.freeze({ id: "kaas", emoji: "🧀", label: "Kaas", category: "eten", src: "Data/Emoji-Data/kaas.webp" }),
  Object.freeze({ id: "ei", emoji: "🥚", label: "Ei", category: "eten", src: "Data/Emoji-Data/ei.webp" }),
  Object.freeze({ id: "pannenkoeken", emoji: "🥞", label: "Pannenkoeken", category: "eten", src: "Data/Emoji-Data/pannenkoeken.webp" }),
  Object.freeze({ id: "pizza", emoji: "🍕", label: "Pizza", category: "eten", src: "Data/Emoji-Data/pizza.webp" }),
  Object.freeze({ id: "hamburger", emoji: "🍔", label: "Hamburger", category: "eten", src: "Data/Emoji-Data/hamburger.webp" }),
  Object.freeze({ id: "friet", emoji: "🍟", label: "Friet", category: "eten", src: "Data/Emoji-Data/friet.webp" }),
  Object.freeze({ id: "taco", emoji: "🌮", label: "Taco", category: "eten", src: "Data/Emoji-Data/taco.webp" }),
  Object.freeze({ id: "popcorn", emoji: "🍿", label: "Popcorn", category: "eten", src: "Data/Emoji-Data/popcorn.webp" }),
  Object.freeze({ id: "ijsje", emoji: "🍦", label: "IJsje", category: "eten", src: "Data/Emoji-Data/ijsje.webp" }),
  Object.freeze({ id: "donut", emoji: "🍩", label: "Donut", category: "eten", src: "Data/Emoji-Data/donut.webp" }),
  Object.freeze({ id: "koekje", emoji: "🍪", label: "Koekje", category: "eten", src: "Data/Emoji-Data/koekje.webp" }),
  Object.freeze({ id: "taart", emoji: "🎂", label: "Verjaardagstaart", category: "eten", src: "Data/Emoji-Data/taart.webp" }),
  Object.freeze({ id: "cupcake", emoji: "🧁", label: "Cupcake", category: "eten", src: "Data/Emoji-Data/cupcake.webp" }),
  Object.freeze({ id: "chocolade", emoji: "🍫", label: "Chocolade", category: "eten", src: "Data/Emoji-Data/chocolade.webp" }),
  Object.freeze({ id: "snoepje", emoji: "🍬", label: "Snoepje", category: "eten", src: "Data/Emoji-Data/snoepje.webp" }),
  Object.freeze({ id: "lolly", emoji: "🍭", label: "Lolly", category: "eten", src: "Data/Emoji-Data/lolly.webp" }),
  Object.freeze({ id: "honing", emoji: "🍯", label: "Honing", category: "eten", src: "Data/Emoji-Data/honing.webp" }),
  Object.freeze({ id: "melk", emoji: "🥛", label: "Melk", category: "eten", src: "Data/Emoji-Data/melk.webp" }),
  Object.freeze({ id: "sap", emoji: "🧃", label: "Pakje sap", category: "eten", src: "Data/Emoji-Data/sap.webp" }),
  Object.freeze({ id: "trofee", emoji: "🏆", label: "Trofee", category: "spel", src: "Data/Emoji-Data/trofee.webp" }),
  Object.freeze({ id: "gouden-medaille", emoji: "🥇", label: "Gouden medaille", category: "spel", src: "Data/Emoji-Data/gouden-medaille.webp" }),
  Object.freeze({ id: "zilveren-medaille", emoji: "🥈", label: "Zilveren medaille", category: "spel", src: "Data/Emoji-Data/zilveren-medaille.webp" }),
  Object.freeze({ id: "bronzen-medaille", emoji: "🥉", label: "Bronzen medaille", category: "spel", src: "Data/Emoji-Data/bronzen-medaille.webp" }),
  Object.freeze({ id: "kroon", emoji: "👑", label: "Kroon", category: "spel", src: "Data/Emoji-Data/kroon.webp" }),
  Object.freeze({ id: "diamant", emoji: "💎", label: "Diamant", category: "spel", src: "Data/Emoji-Data/diamant.webp" }),
  Object.freeze({ id: "muntje", emoji: "🪙", label: "Muntje", category: "spel", src: "Data/Emoji-Data/muntje.webp" }),
  Object.freeze({ id: "doelwit", emoji: "🎯", label: "Doelwit", category: "spel", src: "Data/Emoji-Data/doelwit.webp" }),
  Object.freeze({ id: "controller", emoji: "🎮", label: "Controller", category: "spel", src: "Data/Emoji-Data/controller.webp" }),
  Object.freeze({ id: "dobbelsteen", emoji: "🎲", label: "Dobbelsteen", category: "spel", src: "Data/Emoji-Data/dobbelsteen.webp" }),
  Object.freeze({ id: "puzzelstuk", emoji: "🧩", label: "Puzzelstuk", category: "spel", src: "Data/Emoji-Data/puzzelstuk.webp" }),
  Object.freeze({ id: "feestpopper", emoji: "🎉", label: "Feestpopper", category: "spel", src: "Data/Emoji-Data/feestpopper.webp" }),
  Object.freeze({ id: "confetti", emoji: "🎊", label: "Confetti", category: "spel", src: "Data/Emoji-Data/confetti.webp" }),
  Object.freeze({ id: "ballon", emoji: "🎈", label: "Ballon", category: "spel", src: "Data/Emoji-Data/ballon.webp" }),
  Object.freeze({ id: "cadeau", emoji: "🎁", label: "Cadeau", category: "spel", src: "Data/Emoji-Data/cadeau.webp" }),
  Object.freeze({ id: "voetbal", emoji: "⚽", label: "Voetbal", category: "spel", src: "Data/Emoji-Data/voetbal.webp" }),
  Object.freeze({ id: "basketbal", emoji: "🏀", label: "Basketbal", category: "spel", src: "Data/Emoji-Data/basketbal.webp" }),
  Object.freeze({ id: "tennisbal", emoji: "🎾", label: "Tennisbal", category: "spel", src: "Data/Emoji-Data/tennisbal.webp" }),
  Object.freeze({ id: "zwaarden", emoji: "⚔️", label: "Gekruiste zwaarden", category: "spel", src: "Data/Emoji-Data/zwaarden.webp" }),
  Object.freeze({ id: "schild", emoji: "🛡️", label: "Schild", category: "spel", src: "Data/Emoji-Data/schild.webp" }),
  Object.freeze({ id: "toverstaf", emoji: "🪄", label: "Toverstaf", category: "spel", src: "Data/Emoji-Data/toverstaf.webp" }),
  Object.freeze({ id: "finishvlag", emoji: "🏁", label: "Finishvlag", category: "spel", src: "Data/Emoji-Data/finishvlag.webp" }),
  Object.freeze({ id: "hart", emoji: "❤️", label: "Rood hart", category: "spel", src: "Data/Emoji-Data/hart.webp" }),
  Object.freeze({ id: "wit-hart", emoji: "🤍", label: "Wit hart", category: "spel", src: "Data/Emoji-Data/wit-hart.webp" }),
  Object.freeze({ id: "geel-hart", emoji: "💛", label: "Geel hart", category: "spel", src: "Data/Emoji-Data/geel-hart.webp" }),
  Object.freeze({ id: "groen-hart", emoji: "💚", label: "Groen hart", category: "spel", src: "Data/Emoji-Data/groen-hart.webp" }),
  Object.freeze({ id: "blauw-hart", emoji: "💙", label: "Blauw hart", category: "spel", src: "Data/Emoji-Data/blauw-hart.webp" }),
  Object.freeze({ id: "paars-hart", emoji: "💜", label: "Paars hart", category: "spel", src: "Data/Emoji-Data/paars-hart.webp" }),
  Object.freeze({ id: "sleutel", emoji: "🔑", label: "Sleutel", category: "voorwerpen", src: "Data/Emoji-Data/sleutel.webp" }),
  Object.freeze({ id: "slot", emoji: "🔒", label: "Slot dicht", category: "voorwerpen", src: "Data/Emoji-Data/slot.webp" }),
  Object.freeze({ id: "slot-open", emoji: "🔓", label: "Slot open", category: "voorwerpen", src: "Data/Emoji-Data/slot-open.webp" }),
  Object.freeze({ id: "boek", emoji: "📖", label: "Open boek", category: "voorwerpen", src: "Data/Emoji-Data/boek.webp" }),
  Object.freeze({ id: "boeken", emoji: "📚", label: "Boeken", category: "voorwerpen", src: "Data/Emoji-Data/boeken.webp" }),
  Object.freeze({ id: "potlood", emoji: "✏️", label: "Potlood", category: "voorwerpen", src: "Data/Emoji-Data/potlood.webp" }),
  Object.freeze({ id: "kwast", emoji: "🖌️", label: "Kwast", category: "voorwerpen", src: "Data/Emoji-Data/kwast.webp" }),
  Object.freeze({ id: "palet", emoji: "🎨", label: "Schilderpalet", category: "voorwerpen", src: "Data/Emoji-Data/palet.webp" }),
  Object.freeze({ id: "rugzak", emoji: "🎒", label: "Rugzak", category: "voorwerpen", src: "Data/Emoji-Data/rugzak.webp" }),
  Object.freeze({ id: "vergrootglas", emoji: "🔍", label: "Vergrootglas", category: "voorwerpen", src: "Data/Emoji-Data/vergrootglas.webp" }),
  Object.freeze({ id: "gloeilamp", emoji: "💡", label: "Idee", category: "voorwerpen", src: "Data/Emoji-Data/gloeilamp.webp" }),
  Object.freeze({ id: "klok", emoji: "⏰", label: "Wekker", category: "voorwerpen", src: "Data/Emoji-Data/klok.webp" }),
  Object.freeze({ id: "zandloper", emoji: "⏳", label: "Zandloper", category: "voorwerpen", src: "Data/Emoji-Data/zandloper.webp" }),
  Object.freeze({ id: "kompas", emoji: "🧭", label: "Kompas", category: "voorwerpen", src: "Data/Emoji-Data/kompas.webp" }),
  Object.freeze({ id: "schatkaart", emoji: "🗺️", label: "Kaart", category: "voorwerpen", src: "Data/Emoji-Data/schatkaart.webp" }),
  Object.freeze({ id: "verrekijker", emoji: "🔭", label: "Telescoop", category: "voorwerpen", src: "Data/Emoji-Data/verrekijker.webp" }),
  Object.freeze({ id: "microscoop", emoji: "🔬", label: "Microscoop", category: "voorwerpen", src: "Data/Emoji-Data/microscoop.webp" }),
  Object.freeze({ id: "magneet", emoji: "🧲", label: "Magneet", category: "voorwerpen", src: "Data/Emoji-Data/magneet.webp" }),
  Object.freeze({ id: "bel", emoji: "🔔", label: "Bel", category: "voorwerpen", src: "Data/Emoji-Data/bel.webp" }),
  Object.freeze({ id: "muzieknoot", emoji: "🎵", label: "Muzieknoot", category: "voorwerpen", src: "Data/Emoji-Data/muzieknoot.webp" }),
  Object.freeze({ id: "gitaar", emoji: "🎸", label: "Gitaar", category: "voorwerpen", src: "Data/Emoji-Data/gitaar.webp" }),
  Object.freeze({ id: "trommel", emoji: "🥁", label: "Trommel", category: "voorwerpen", src: "Data/Emoji-Data/trommel.webp" }),
  Object.freeze({ id: "camera", emoji: "📷", label: "Camera", category: "voorwerpen", src: "Data/Emoji-Data/camera.webp" }),
  Object.freeze({ id: "huis", emoji: "🏠", label: "Huis", category: "voorwerpen", src: "Data/Emoji-Data/huis.webp" }),
  Object.freeze({ id: "kasteel", emoji: "🏰", label: "Kasteel", category: "voorwerpen", src: "Data/Emoji-Data/kasteel.webp" }),
  Object.freeze({ id: "tent", emoji: "⛺", label: "Tent", category: "voorwerpen", src: "Data/Emoji-Data/tent.webp" }),
  Object.freeze({ id: "paraplu", emoji: "☂️", label: "Paraplu", category: "voorwerpen", src: "Data/Emoji-Data/paraplu.webp" }),
  Object.freeze({ id: "bezem", emoji: "🧹", label: "Bezem", category: "voorwerpen", src: "Data/Emoji-Data/bezem.webp" }),
  Object.freeze({ id: "auto", emoji: "🚗", label: "Auto", category: "voertuigen", src: "Data/Emoji-Data/auto.webp" }),
  Object.freeze({ id: "raceauto", emoji: "🏎️", label: "Raceauto", category: "voertuigen", src: "Data/Emoji-Data/raceauto.webp" }),
  Object.freeze({ id: "bus", emoji: "🚌", label: "Bus", category: "voertuigen", src: "Data/Emoji-Data/bus.webp" }),
  Object.freeze({ id: "brandweerauto", emoji: "🚒", label: "Brandweerauto", category: "voertuigen", src: "Data/Emoji-Data/brandweerauto.webp" }),
  Object.freeze({ id: "tractor", emoji: "🚜", label: "Tractor", category: "voertuigen", src: "Data/Emoji-Data/tractor.webp" }),
  Object.freeze({ id: "fiets", emoji: "🚲", label: "Fiets", category: "voertuigen", src: "Data/Emoji-Data/fiets.webp" }),
  Object.freeze({ id: "step", emoji: "🛴", label: "Step", category: "voertuigen", src: "Data/Emoji-Data/step.webp" }),
  Object.freeze({ id: "trein", emoji: "🚂", label: "Trein", category: "voertuigen", src: "Data/Emoji-Data/trein.webp" }),
  Object.freeze({ id: "vliegtuig", emoji: "✈️", label: "Vliegtuig", category: "voertuigen", src: "Data/Emoji-Data/vliegtuig.webp" }),
  Object.freeze({ id: "helikopter", emoji: "🚁", label: "Helikopter", category: "voertuigen", src: "Data/Emoji-Data/helikopter.webp" }),
  Object.freeze({ id: "raket", emoji: "🚀", label: "Raket", category: "voertuigen", src: "Data/Emoji-Data/raket.webp" }),
  Object.freeze({ id: "zeilboot", emoji: "⛵", label: "Zeilboot", category: "voertuigen", src: "Data/Emoji-Data/zeilboot.webp" }),
  Object.freeze({ id: "schip", emoji: "🚢", label: "Schip", category: "voertuigen", src: "Data/Emoji-Data/schip.webp" }),
  Object.freeze({ id: "ufo", emoji: "🛸", label: "Vliegende schotel", category: "voertuigen", src: "Data/Emoji-Data/ufo.webp" }),
  Object.freeze({ id: "oneindig", emoji: "♾️", label: "Oneindig", category: "symbolen", src: "Data/Emoji-Data/oneindig.webp" }),
  Object.freeze({ id: "vinkje", emoji: "✅", label: "Vinkje", category: "symbolen", src: "Data/Emoji-Data/vinkje.webp" }),
  Object.freeze({ id: "kruisje", emoji: "❌", label: "Kruisje", category: "symbolen", src: "Data/Emoji-Data/kruisje.webp" }),
  Object.freeze({ id: "vraagteken", emoji: "❓", label: "Vraagteken", category: "symbolen", src: "Data/Emoji-Data/vraagteken.webp" }),
  Object.freeze({ id: "uitroepteken", emoji: "❗", label: "Uitroepteken", category: "symbolen", src: "Data/Emoji-Data/uitroepteken.webp" }),
  Object.freeze({ id: "plus", emoji: "➕", label: "Plus", category: "symbolen", src: "Data/Emoji-Data/plus.webp" }),
  Object.freeze({ id: "min", emoji: "➖", label: "Min", category: "symbolen", src: "Data/Emoji-Data/min.webp" }),
  Object.freeze({ id: "keer", emoji: "✖️", label: "Keer", category: "symbolen", src: "Data/Emoji-Data/keer.webp" }),
  Object.freeze({ id: "delen", emoji: "➗", label: "Delen", category: "symbolen", src: "Data/Emoji-Data/delen.webp" }),
  Object.freeze({ id: "pijl-omhoog", emoji: "⬆️", label: "Pijl omhoog", category: "symbolen", src: "Data/Emoji-Data/pijl-omhoog.webp" }),
  Object.freeze({ id: "pijl-rechts", emoji: "➡️", label: "Pijl rechts", category: "symbolen", src: "Data/Emoji-Data/pijl-rechts.webp" }),
  Object.freeze({ id: "pijl-omlaag", emoji: "⬇️", label: "Pijl omlaag", category: "symbolen", src: "Data/Emoji-Data/pijl-omlaag.webp" }),
  Object.freeze({ id: "pijl-links", emoji: "⬅️", label: "Pijl links", category: "symbolen", src: "Data/Emoji-Data/pijl-links.webp" }),
  Object.freeze({ id: "opnieuw", emoji: "🔄", label: "Opnieuw", category: "symbolen", src: "Data/Emoji-Data/opnieuw.webp" }),
  Object.freeze({ id: "play", emoji: "▶️", label: "Afspelen", category: "symbolen", src: "Data/Emoji-Data/play.webp" }),
  Object.freeze({ id: "pauze", emoji: "⏸️", label: "Pauze", category: "symbolen", src: "Data/Emoji-Data/pauze.webp" }),
  Object.freeze({ id: "geluid-aan", emoji: "🔊", label: "Geluid aan", category: "symbolen", src: "Data/Emoji-Data/geluid-aan.webp" }),
  Object.freeze({ id: "geluid-uit", emoji: "🔇", label: "Geluid uit", category: "symbolen", src: "Data/Emoji-Data/geluid-uit.webp" }),
  Object.freeze({ id: "cijfers", emoji: "🔢", label: "Cijfers", category: "symbolen", src: "Data/Emoji-Data/cijfers.webp" }),
  Object.freeze({ id: "speelkaart", emoji: "🃏", label: "Speelkaart", category: "spel", src: "Data/Emoji-Data/speelkaart.webp" }),
  Object.freeze({ id: "taxi", emoji: "🚕", label: "Taxi", category: "voertuigen", src: "Data/Emoji-Data/taxi.webp" }),
  Object.freeze({ id: "politieauto", emoji: "🚓", label: "Politieauto", category: "voertuigen", src: "Data/Emoji-Data/politieauto.webp" }),
  Object.freeze({ id: "ambulance", emoji: "🚑", label: "Ambulance", category: "voertuigen", src: "Data/Emoji-Data/ambulance.webp" }),
  Object.freeze({ id: "busje", emoji: "🚐", label: "Busje", category: "voertuigen", src: "Data/Emoji-Data/busje.webp" }),
  Object.freeze({ id: "suv", emoji: "🚙", label: "Terreinwagen", category: "voertuigen", src: "Data/Emoji-Data/suv.webp" }),
  Object.freeze({ id: "pickup", emoji: "🛻", label: "Pick-up", category: "voertuigen", src: "Data/Emoji-Data/pickup.webp" }),
  Object.freeze({ id: "vrachtwagen", emoji: "🚚", label: "Vrachtwagen", category: "voertuigen", src: "Data/Emoji-Data/vrachtwagen.webp" }),
  Object.freeze({ id: "oplegger", emoji: "🚛", label: "Grote vrachtwagen", category: "voertuigen", src: "Data/Emoji-Data/oplegger.webp" }),
  Object.freeze({ id: "motor", emoji: "🏍️", label: "Motor", category: "voertuigen", src: "Data/Emoji-Data/motor.webp" }),
  Object.freeze({ id: "scooter", emoji: "🛵", label: "Scooter", category: "voertuigen", src: "Data/Emoji-Data/scooter.webp" }),
  Object.freeze({ id: "tuktuk", emoji: "🛺", label: "Tuktuk", category: "voertuigen", src: "Data/Emoji-Data/tuktuk.webp" }),
  Object.freeze({ id: "stoplicht", emoji: "🚦", label: "Stoplicht", category: "voertuigen", src: "Data/Emoji-Data/stoplicht.webp" }),
  Object.freeze({ id: "stopbord", emoji: "🛑", label: "Stopbord", category: "voertuigen", src: "Data/Emoji-Data/stopbord.webp" }),
  Object.freeze({ id: "wegwerkzaamheden", emoji: "🚧", label: "Wegwerkzaamheden", category: "voertuigen", src: "Data/Emoji-Data/wegwerkzaamheden.webp" }),
  Object.freeze({ id: "benzinepomp", emoji: "⛽", label: "Benzinepomp", category: "voertuigen", src: "Data/Emoji-Data/benzinepomp.webp" }),
  Object.freeze({ id: "zwaailicht", emoji: "🚨", label: "Zwaailicht", category: "voertuigen", src: "Data/Emoji-Data/zwaailicht.webp" }),
  Object.freeze({ id: "wiel", emoji: "🛞", label: "Wiel", category: "voertuigen", src: "Data/Emoji-Data/wiel.webp" }),
  Object.freeze({ id: "sneltrein", emoji: "🚄", label: "Sneltrein", category: "voertuigen", src: "Data/Emoji-Data/sneltrein.webp" }),
  Object.freeze({ id: "metro", emoji: "🚇", label: "Metro", category: "voertuigen", src: "Data/Emoji-Data/metro.webp" }),
  Object.freeze({ id: "tram", emoji: "🚋", label: "Tram", category: "voertuigen", src: "Data/Emoji-Data/tram.webp" }),
  Object.freeze({ id: "speedboot", emoji: "🚤", label: "Speedboot", category: "voertuigen", src: "Data/Emoji-Data/speedboot.webp" }),
  Object.freeze({ id: "veerboot", emoji: "⛴️", label: "Veerboot", category: "voertuigen", src: "Data/Emoji-Data/veerboot.webp" }),
  Object.freeze({ id: "kano", emoji: "🛶", label: "Kano", category: "voertuigen", src: "Data/Emoji-Data/kano.webp" }),
  Object.freeze({ id: "sportvliegtuig", emoji: "🛩️", label: "Sportvliegtuig", category: "voertuigen", src: "Data/Emoji-Data/sportvliegtuig.webp" }),
  Object.freeze({ id: "nul", emoji: "0️⃣", label: "Cijfer nul", category: "symbolen", src: "Data/Emoji-Data/cijfer-nul.webp" }),
  Object.freeze({ id: "een", emoji: "1️⃣", label: "Cijfer een", category: "symbolen", src: "Data/Emoji-Data/een.webp" }),
  Object.freeze({ id: "twee", emoji: "2️⃣", label: "Cijfer twee", category: "symbolen", src: "Data/Emoji-Data/twee.webp" }),
  Object.freeze({ id: "drie", emoji: "3️⃣", label: "Cijfer drie", category: "symbolen", src: "Data/Emoji-Data/drie.webp" }),
  Object.freeze({ id: "vier", emoji: "4️⃣", label: "Cijfer vier", category: "symbolen", src: "Data/Emoji-Data/vier.webp" }),
  Object.freeze({ id: "vijf", emoji: "5️⃣", label: "Cijfer vijf", category: "symbolen", src: "Data/Emoji-Data/vijf.webp" }),
  Object.freeze({ id: "zes", emoji: "6️⃣", label: "Cijfer zes", category: "symbolen", src: "Data/Emoji-Data/zes.webp" }),
  Object.freeze({ id: "zeven", emoji: "7️⃣", label: "Cijfer zeven", category: "symbolen", src: "Data/Emoji-Data/zeven.webp" }),
  Object.freeze({ id: "acht", emoji: "8️⃣", label: "Cijfer acht", category: "symbolen", src: "Data/Emoji-Data/acht.webp" }),
  Object.freeze({ id: "negen", emoji: "9️⃣", label: "Cijfer negen", category: "symbolen", src: "Data/Emoji-Data/negen.webp" }),
  Object.freeze({ id: "toetsenbord", emoji: "⌨️", label: "Toetsenbord", category: "voorwerpen", src: "Data/Emoji-Data/toetsenbord.webp" })
]);

const emojiById = new Map();
const emojiByChar = new Map();

emojiBank.forEach((entry) => {
  emojiById.set(entry.id, entry);
  emojiByChar.set(entry.emoji, entry);
  emojiByChar.set(entry.emoji.replace(/\uFE0F/g, ''), entry);
});

function getEmojiEntry(key) {
  if (typeof key !== 'string' || !key.trim()) return null;
  const k = key.trim();
  return emojiById.get(k) || emojiByChar.get(k) || emojiByChar.get(k.replace(/\uFE0F/g, '')) || null;
}

function getEmojiSrc(key, basePath = '') {
  const entry = getEmojiEntry(key);
  return entry ? `${basePath}${entry.src}` : '';
}

function getEmojiImgMarkup(key, options = {}) {
  const entry = getEmojiEntry(key);
  if (!entry) return typeof key === 'string' ? key : '';
  const {
    basePath = '',
    className = 'rn-emoji',
    size = '',
    filter = '',
    decorative = true
  } = options;
  const styleParts = ['display:inline-block', 'object-fit:contain', 'vertical-align:middle', 'pointer-events:none'];
  if (size) {
    styleParts.push(`width:${size}`, `height:${size}`);
  }
  if (filter) {
    styleParts.push(`filter:${filter}`);
  }
  const altAttr = decorative ? 'alt="" aria-hidden="true"' : `alt="${entry.label}"`;
  return `<img src="${basePath}${entry.src}" class="${className}" ${altAttr} draggable="false" style="${styleParts.join(';')}">`;
}

function replaceEmojisInElement(root, options = {}) {
  if (!root) return;
  const size = options.size || '1.15em';
  const basePath = options.basePath || '';
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement && (node.parentElement.tagName === 'SCRIPT' || node.parentElement.tagName === 'STYLE')) continue;
    textNodes.push(node);
  }
  const emojiRegex = /(?:[0-9#*]\uFE0F?\u20E3|[\u{1F004}-\u{1F0CF}\u{1F300}-\u{1FAFF}\u231A-\u23FF\u25AA-\u25FE\u2600-\u27BF\u2B00-\u2BFF]\uFE0F?)/gu;
  textNodes.forEach((textNode) => {
    const val = textNode.nodeValue;
    if (!val || !emojiRegex.test(val)) return;
    emojiRegex.lastIndex = 0;
    const frag = document.createDocumentFragment();
    let lastIdx = 0;
    let match;
    let changed = false;
    while ((match = emojiRegex.exec(val)) !== null) {
      if (match[0] === '\u25B6') continue;
      const entry = getEmojiEntry(match[0]);
      if (!entry) continue;
      changed = true;
      if (match.index > lastIdx) {
        frag.append(document.createTextNode(val.slice(lastIdx, match.index)));
      }
      const img = document.createElement('img');
      img.src = `${basePath}${entry.src}`;
      img.className = 'rn-emoji';
      img.alt = '';
      img.setAttribute('aria-hidden', 'true');
      img.draggable = false;
      img.style.cssText = `display:inline-block;width:${size};height:${size};object-fit:contain;vertical-align:-0.18em;pointer-events:none;`;
      frag.append(img);
      lastIdx = match.index + match[0].length;
    }
    if (!changed) return;
    if (lastIdx < val.length) {
      frag.append(document.createTextNode(val.slice(lastIdx)));
    }
    textNode.parentNode.replaceChild(frag, textNode);
  });
}
