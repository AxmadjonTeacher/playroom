// Puzzles for Twin Flip, Tile Trail, Odd Word Out, Window Seat, Pulse Path, Pocket Balance and Shadow Stack.

// [set name, eight pairs].
const flipPuzzles = [
  ["Opposites",[["big","small"],["early","late"],["heavy","light"],["clean","dirty"],["cheap","expensive"],["empty","full"],["brave","scared"],["strong","weak"]]],
  ["Similar meanings",[["happy","glad"],["start","begin"],["quick","fast"],["clever","smart"],["ill","sick"],["shut","close"],["large","big"],["speak","talk"]]],
  ["Past simple",[["go","went"],["buy","bought"],["see","saw"],["take","took"],["eat","ate"],["write","wrote"],["think","thought"],["come","came"]]],
  ["Jobs and places",[["teacher","school"],["doctor","hospital"],["chef","kitchen"],["farmer","field"],["actor","theatre"],["judge","court"],["pilot","plane"],["sailor","ship"]]],
  ["Irregular plurals",[["man","men"],["foot","feet"],["tooth","teeth"],["child","children"],["mouse","mice"],["person","people"],["knife","knives"],["leaf","leaves"]]],
  ["Opposite verbs",[["arrive","leave"],["remember","forget"],["win","lose"],["buy","sell"],["push","pull"],["ask","answer"],["accept","refuse"],["borrow","lend"]]],
  ["Animals and their young",[["dog","puppy"],["cat","kitten"],["cow","calf"],["sheep","lamb"],["hen","chick"],["lion","cub"],["horse","foal"],["duck","duckling"]]],
  ["Verb and noun",[["pay","attention"],["take","photos"],["break","rules"],["ride","bicycles"],["play","chess"],["brush","teeth"],["tell","stories"],["save","money"]]],
  ["British and American",[["flat","apartment"],["lift","elevator"],["film","movie"],["holiday","vacation"],["biscuit","cookie"],["autumn","fall"],["rubbish","trash"],["football","soccer"]]],
  ["Adjective and noun",[["strong","strength"],["long","length"],["wide","width"],["happy","happiness"],["free","freedom"],["true","truth"],["hot","heat"],["deep","depth"]]],
  ["Word and preposition",[["interested","in"],["good","at"],["afraid","of"],["listen","to"],["wait","for"],["depend","on"],["agree","with"],["worried","about"]]],
  ["IELTS synonyms",[["rise","increase"],["fall","decrease"],["show","illustrate"],["important","crucial"],["help","assist"],["need","require"],["get","obtain"],["enough","sufficient"]]]
];

// S is the start, F is the flag, # is blocked.
const trailPuzzles = [
  ["#..S","...F","...#","..##"],
  ["..F#","...#","S...","#..."],
  ["....","..S.","..##","..F#"],
  ["#..S","F...",".##.","...."],
  ["....","...S","...#","..F#"],
  ["##..","#...","....","FS..","#..."],
  ["##..","#...","#F..","...S","...."],
  ["##F..","##...","###..","S....","....."],
  [".....","F#.S.","##...","##...","##..."],
  [".....","....S",".F#.#",".#..#","...##"],
  ["....#","....#","....S","....F","###.."],
  ["....#",".##..",".....","..S..",".F#.."],
  [".....",".###.",".F...",".#...",".S..."],
  ["###..","F#...",".....",".....","...S."],
  ["..S..",".....","#....","#F...","##..."],
  ["###..","##S..",".....","...F#",".....","....."],
  [".....",".S...","..#F.","..##.",".###.","....."],
  ["....##",".##..#","..#S.#","#.#..F","......","...#.."],
  ["F.#...","#.#...","..#...","....#.","#S..#.","#....."],
  ["......","......","....F#","..S..#","###...","###..."],
  ["......",".####.","...F#.","....#.","...##.",".S...."],
  ["##..##","#....#","..S..F","......","......","......"],
  ["......","......","...#..","...#..","S.F#..","..##.."],
  ["......",".....S","......","....#F","##....","##...."]
];

// Five questions per puzzle: [four words with the odd one last, reason].
const oddPuzzles = [
  [[["apple","banana","orange","carrot"],"A carrot is a vegetable. The others are fruits."],[["dog","cat","rabbit","eagle"],"An eagle is a bird. The others have four legs."],[["chair","table","sofa","window"],"A window is part of a building. The others are furniture."],[["Monday","Friday","Sunday","March"],"March is a month. The others are days."],[["red","blue","green","round"],"Round is a shape. The others are colours."]],
  [[["teacher","doctor","nurse","hospital"],"A hospital is a place. The others are jobs."],[["bread","rice","pasta","juice"],"You drink juice. You eat the others."],[["arm","leg","head","shoe"],"A shoe is something you wear. The others are parts of the body."],[["happy","excited","cheerful","angry"],"Angry is a bad feeling. The others are good feelings."],[["bus","car","train","road"],"A road is a place to travel. The others are vehicles."]],
  [[["sister","aunt","mother","uncle"],"An uncle is a man. The others are women or girls."],[["rain","snow","wind","winter"],"Winter is a season. The others are types of weather."],[["pen","pencil","marker","ruler"],"You measure with a ruler. You write with the others."],[["spoon","fork","knife","plate"],"You put food on a plate. You pick up or cut food with the others."],[["coat","gloves","scarf","sandals"],"You wear sandals in hot weather. The others keep you warm."]],
  [[["went","bought","saw","take"],"Take is a present form. The others are in the past simple."],[["quickly","slowly","carefully","friendly"],"Friendly is an adjective. The others are adverbs."],[["children","men","feet","house"],"House is singular. The others are plural."],[["bigger","faster","taller","strongest"],"Strongest is a superlative. The others are comparatives."],[["under","behind","between","always"],"Always tells you how often. The others tell you where."]],
  [[["he","she","they","him"],"Him is an object pronoun. The others are subject pronouns."],[["walked","played","opened","eaten"],"Eaten is irregular. The others end in -ed."],[["water","milk","money","bottle"],"You can count bottles. The others are uncountable."],[["must","should","can","want"],"Want is a main verb. The others are modal verbs."],[["because","although","but","quickly"],"Quickly is an adverb. The others join two ideas."]],
  [[["huge","enormous","giant","tiny"],"Tiny means very small. The others mean very big."],[["whisper","shout","talk","listen"],"You listen with your ears. You do the others with your voice."],[["novel","poem","story","painting"],"You look at a painting. You read the others."],[["river","lake","ocean","desert"],"A desert is very dry. The others are full of water."],[["boil","fry","bake","eat"],"Eat is what you do with food. The others are ways to cook."]],
  [[["thief","robber","burglar","judge"],"A judge works in a court. The others are criminals."],[["keyboard","mouse","screen","website"],"You can’t touch a website. The others are parts of a computer."],[["guitar","violin","piano","singer"],"A singer is a person. The others are instruments."],[["copper","gold","iron","wood"],"Wood comes from trees. The others are metals."],[["Mars","Venus","Earth","Moon"],"The Moon goes around Earth. The others are planets."]],
  [[["generous","honest","kind","selfish"],"Selfish is a bad quality. The others are good qualities."],[["increase","rise","grow","drop"],"Drop means go down. The others mean go up."],[["essential","vital","crucial","optional"],"Optional means you can choose. The others mean very important."],[["delicious","tasty","yummy","disgusting"],"Disgusting means very bad. The others mean good to eat."],[["glance","stare","gaze","hear"],"You hear with your ears. The others are ways to look."]],
  [[["unhappy","unfair","unkind","uncle"],"In uncle, un- is not a prefix. In the others it means “not”."],[["careless","useless","homeless","unless"],"Unless is a linking word. The others end with the suffix -less, meaning “without”."],[["knee","knife","know","king"],"You can hear the k in king. It is silent in the others."],[["lamb","comb","climb","club"],"You can hear the b in club. It is silent in the others."],[["information","advice","furniture","chair"],"You can count chairs. The others are uncountable."]],
  [[["teacher","driver","singer","finger"],"A finger is part of the body. The others are people who do something."],[["phone","photo","elephant","people"],"In people, p sounds like p. In the others, ph sounds like f."],[["foot","tooth","goose","book"],"The plural is books. The others change oo to ee."],[["decision","discussion","education","decide"],"Decide is a verb. The others are nouns."],[["tired","bored","excited","boring"],"Boring describes the thing. The others describe how a person feels."]],
  [[["pollution","smoke","rubbish","recycling"],"Recycling helps the environment. The others are bad for it."],[["salary","wage","income","bill"],"You pay a bill. You receive the others."],[["passport","visa","ticket","suitcase"],"You pack a suitcase. The others are travel documents."],[["symptom","fever","cough","medicine"],"Medicine helps you get better. The others are signs of illness."],[["degree","diploma","certificate","homework"],"You do homework. You receive the others when you finish a course."]],
  [[["however","although","despite","therefore"],"Therefore introduces a result. The others introduce a contrast."],[["approximately","roughly","around","exactly"],"Exactly means with no difference. The others mean “about”."],[["suggest","recommend","advise","forbid"],"Forbid means say no. The others mean give an idea or advice."],[["decline","decrease","shrink","expand"],"Expand means get bigger. The others mean get smaller or lower."],[["urban","city","town","rural"],"Rural means of the countryside. The others are about built-up areas."]]
];

// [seats left and right of the aisle, rows, names, clues, each person’s seat].
const cabinPuzzles = [
  [[1,1],2,["Laylo","Zarina","Aziz","Ali"],[["across",1,2],["front",2,0],["left",0]],[2,1,0,3]],
  [[1,1],2,["Bobur","Zarina","Nilufar","Sardor"],[["different",0,3],["behind",1,3],["left",2]],[2,3,0,1]],
  [[1,1],2,["Sardor","Nilufar","Aziz","Ali"],[["behind",2,3],["same",0,2],["right",0]],[3,1,2,0]],
  [[1,1],2,["Malika","Ali","Sardor","Laylo"],[["same",0,1],["left",2],["front",3,0]],[3,2,0,1]],
  [[2,1],2,["Bobur","Zarina","Laylo","Aziz","Ali","Sardor"],[["next",2,0],["frontrow",0],["nowindow",1],["across",5,1],["across",0,4]],[1,4,0,3,2,5]],
  [[2,1],2,["Ali","Laylo","Bobur","Malika","Sardor","Aziz"],[["different",0,5],["next",4,1],["front",5,1],["right",3],["window",2]],[5,4,0,2,3,1]],
  [[2,1],2,["Laylo","Zarina","Nilufar","Aziz","Sardor","Bobur"],[["front",0,4],["behind",5,2],["left",3],["front",3,1],["notnext",0,3],["window",3]],[2,3,1,0,5,4]],
  [[2,1],2,["Zarina","Nilufar","Bobur","Sardor","Malika","Aziz"],[["behind",4,3],["next",1,5],["across",3,0],["behind",1,0]],[1,4,0,2,5,3]],
  [[2,1],2,["Sardor","Zarina","Laylo","Malika","Nilufar","Aziz"],[["next",4,5],["front",0,3],["behind",5,1],["nowindow",2]],[2,0,1,5,4,3]],
  [[2,1],2,["Malika","Sardor","Bobur","Aziz","Zarina","Ali"],[["front",3,5],["behind",4,1],["nowindow",4],["across",1,2]],[5,1,2,0,4,3]],
  [[2,1],2,["Zarina","Sardor","Ali","Nilufar","Bobur","Aziz"],[["behind",3,5],["right",3],["front",0,1],["across",2,3]],[0,3,4,5,1,2]],
  [[2,1],2,["Nilufar","Ali","Sardor","Aziz","Malika","Zarina"],[["nowindow",1],["next",5,4],["different",2,3],["behind",5,2]],[2,1,0,5,4,3]],
  [[2,2],2,["Aziz","Malika","Bobur","Laylo","Nilufar","Ali","Zarina","Sardor"],[["behind",7,1],["behind",3,2],["left",0],["across",5,7],["front",6,0],["next",5,0]],[4,2,3,7,1,5,0,6]],
  [[2,2],2,["Sardor","Laylo","Zarina","Aziz","Bobur","Nilufar","Malika","Ali"],[["across",2,7],["next",2,1],["next",0,4],["nowindow",4],["right",0],["backrow",6],["front",3,7]],[3,7,6,1,2,0,4,5]],
  [[2,2],2,["Malika","Sardor","Nilufar","Laylo","Bobur","Ali","Aziz","Zarina"],[["right",1],["same",0,5],["behind",0,7],["next",6,4],["right",2],["window",1],["window",5],["behind",6,2]],[5,3,2,0,7,4,6,1]],
  [[2,2],2,["Bobur","Laylo","Nilufar","Sardor","Zarina","Aziz","Malika","Ali"],[["notnext",0,3],["behind",7,0],["right",1],["across",3,1],["behind",4,5],["next",6,7]],[3,2,5,1,4,0,6,7]],
  [[2,2],2,["Nilufar","Zarina","Laylo","Aziz","Sardor","Malika","Ali","Bobur"],[["right",2],["across",5,3],["front",4,7],["next",7,3],["right",0],["behind",0,1]],[7,3,2,5,0,6,1,4]],
  [[2,2],2,["Aziz","Malika","Ali","Sardor","Laylo","Nilufar","Bobur","Zarina"],[["backrow",6],["left",2],["left",0],["next",7,6],["across",1,6],["next",4,2],["across",2,5]],[4,5,1,3,0,2,6,7]],
  [[2,2],2,["Nilufar","Zarina","Laylo","Aziz","Ali","Malika","Sardor","Bobur"],[["notnext",4,5],["same",3,4],["across",1,2],["behind",2,5],["behind",1,7],["front",3,6],["left",1]],[4,5,6,3,0,2,7,1]],
  [[2,2],2,["Sardor","Ali","Laylo","Malika","Zarina","Nilufar","Aziz","Bobur"],[["behind",4,3],["right",2],["behind",2,6],["across",5,4],["next",0,1],["front",1,5]],[0,1,7,2,6,5,3,4]]
];

// [milliseconds per beat, last marker where the dot is visible].
const pulsePuzzles = [
  [760,2],
  [700,2],
  [640,2],
  [590,2],
  [700,1],
  [640,1],
  [540,2],
  [590,1],
  [490,2],
  [540,1],
  [450,2],
  [490,1]
];

// [pegs on each side, weights to place, fixed weights as [peg, weight]].
const balancePuzzles = [
  [3,[1,2,3],[]],
  [3,[2,3,4],[]],
  [3,[2,3,5],[]],
  [3,[1,5,6],[]],
  [3,[4,5,7],[]],
  [3,[3,4,5],[]],
  [3,[1,3,5],[[3,1]]],
  [3,[2,6,7],[[-1,5]]],
  [3,[1,2,7],[[-1,6]]],
  [3,[1,3,7],[[1,4]]],
  [3,[1,3,5],[[1,4]]],
  [4,[4,5,7],[[-2,4],[1,5]]],
  [4,[1,2,6],[[-2,6],[-1,1]]],
  [4,[1,4,7],[[-2,5],[-1,4]]],
  [4,[4,6,7],[[-4,5],[1,6]]],
  [4,[1,2,5,6],[[2,5]]],
  [4,[2,3,4,6],[[3,3]]],
  [4,[1,4,5,7],[[-2,2]]],
  [4,[3,4,5,6],[[2,6]]],
  [4,[3,4,6,7],[[-1,6]]]
];

// [squares in each mask, turns that solve it].
const shadowPuzzles = [
  [[[0,1,4],[3,4,7]],[1,3]],
  [[[0,3,4,8],[1,2,5]],[3,2]],
  [[[0,1,2,5],[0,3,4,7]],[2,1]],
  [[[0,2,5],[1,3,6]],[1,1]],
  [[[4,6,7],[3,4,7]],[2,3]],
  [[[0,2,5,8],[2,3,5,8]],[2,3]],
  [[[0,1,4],[0,1,5,6]],[3,1]],
  [[[0,2,8],[0,1,2,7]],[3,1]],
  [[[1,3,4,6],[0,3,7]],[3,2]],
  [[[0,4,6,7],[5,8],[0,5]],[2,1,2]],
  [[[0,3,4,7],[5,6,8],[2,7]],[3,1,1]],
  [[[2,4],[0,3,6,8],[6,7]],[3,2,1]],
  [[[0,4],[1,3,8],[0,2,5,7]],[2,1,2]],
  [[[1,3,4,8],[3,6],[3,6,7,8]],[3,3,3]],
  [[[0,1],[2,3,6,7],[1,5,7,8]],[1,1,3]],
  [[[1,4,5,7],[3,5,8],[1,3,8]],[2,2,2]],
  [[[2,4,7],[0,1,3,6],[3,5,8]],[3,2,2]],
  [[[0,1,8],[0,1,2],[5,7]],[3,2,1]],
  [[[0,1],[2,5,6,8],[1,6,7]],[2,2,3]],
  [[[0,1],[1,4],[4,6]],[1,3,1]]
];

