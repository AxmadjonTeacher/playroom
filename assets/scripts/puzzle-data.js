// Puzzles for Word Groups, Topic Hunt, Mini Crossword and Letter Square.

// Four groups per puzzle: [group name, four words]. No word may appear twice in one puzzle.
const groupPuzzles = [
  [["Fruit",["apple","banana","grape","peach"]],["Weather",["rain","snow","wind","fog"]],["School things",["ruler","eraser","notebook","pencil"]],["Ways to move",["run","jump","walk","swim"]]],
  [["Words for “big”",["huge","large","giant","enormous"]],["Drinks",["juice","tea","milk","coffee"]],["Jobs",["nurse","pilot","farmer","lawyer"]],["In a kitchen",["oven","fridge","sink","cupboard"]]],
  [["Planets",["Mars","Venus","Saturn","Jupiter"]],["Metals",["gold","silver","iron","copper"]],["Colours",["purple","orange","yellow","pink"]],["Birds",["eagle","owl","parrot","duck"]]],
  [["Seasons",["spring","summer","autumn","winter"]],["Shapes",["circle","square","triangle","rectangle"]],["Units",["metre","litre","kilogram","mile"]],["Periods of time",["minute","hour","century","decade"]]],
  [["Words for “happy”",["glad","pleased","cheerful","delighted"]],["Words for “sad”",["upset","unhappy","miserable","gloomy"]],["Farm animals",["cow","hen","pig","goat"]],["Clothes",["scarf","jacket","skirt","sweater"]]],
  [["Environment",["pollution","recycling","climate","wildlife"]],["Education",["lecture","degree","exam","campus"]],["Health",["medicine","patient","surgery","clinic"]],["Travel",["luggage","passport","ticket","hotel"]]],
  [["Family",["aunt","nephew","cousin","grandmother"]],["Stages of life",["baby","child","teenager","adult"]],["People in charge",["president","king","manager","captain"]],["Body",["elbow","knee","shoulder","ankle"]]],
  [["Frequency",["always","often","rarely","never"]],["Position",["under","behind","between","above"]],["Question words",["who","where","why","how"]],["Linking words",["however","although","because","therefore"]]],
  [["make ___",["a mistake","a decision","a noise","a promise"]],["do ___",["homework","exercise","research","the dishes"]],["Feelings",["anger","joy","fear","pride"]],["Insects",["bee","ant","butterfly","mosquito"]]],
  [["Buildings",["library","museum","hospital","bank"]],["Land",["mountain","valley","desert","forest"]],["Water",["river","lake","ocean","stream"]],["Roads",["street","avenue","motorway","lane"]]],
  [["Transport",["tram","bicycle","ferry","helicopter"]],["Parts of a car",["engine","wheel","brake","mirror"]],["Parts of a house",["roof","wall","ceiling","stairs"]],["Furniture",["sofa","wardrobe","desk","bookcase"]]],
  [["Ways to speak",["whisper","shout","mumble","scream"]],["Ways to look",["stare","glance","peek","gaze"]],["Ways to walk",["stroll","march","wander","limp"]],["Ways to cook",["boil","fry","bake","roast"]]],
  [["Words for “important”",["essential","vital","crucial","necessary"]],["Words for “smart”",["clever","bright","intelligent","wise"]],["Words for “fast”",["quick","rapid","swift","speedy"]],["Words for “easy”",["simple","effortless","basic","straightforward"]]],
  [["Money",["cash","salary","coin","budget"]],["Crime",["thief","prison","judge","police"]],["Media",["newspaper","television","radio","magazine"]],["Sport",["match","referee","team","stadium"]]],
  [["Past simple",["went","saw","took","gave"]],["Past participles",["eaten","written","spoken","broken"]],["Plurals without -s",["children","men","feet","mice"]],["Comparatives",["better","worse","bigger","easier"]]],
  [["Technology",["laptop","password","website","software"]],["At work",["meeting","deadline","boss","report"]],["Shopping",["receipt","discount","customer","cashier"]],["In a restaurant",["menu","waiter","chef","dessert"]]],
  [["Silent letter",["knife","lamb","island","honest"]],["Spelled with “oo”",["moon","spoon","school","boot"]],["Rhymes with “cake”",["lake","snake","break","steak"]],["Rhymes with “light”",["night","kite","white","height"]]],
  [["Words for “beautiful”",["pretty","lovely","attractive","gorgeous"]],["Words for “bad”",["awful","terrible","dreadful","horrible"]],["Words for “tired”",["exhausted","sleepy","weary","drained"]],["Words for “scared”",["afraid","frightened","terrified","fearful"]]],
  [["Going up",["rise","grow","climb","soar"]],["Going down",["fall","drop","decline","shrink"]],["No change",["steady","stable","constant","unchanged"]],["___ chart",["bar","pie","line","flow"]]],
  [["Music",["drum","violin","guitar","flute"]],["Art",["painting","sculpture","drawing","portrait"]],["Films",["actor","director","scene","screen"]],["Books",["chapter","author","novel","page"]]],
  [["Good qualities",["generous","loyal","reliable","friendly"]],["Bad qualities",["selfish","lazy","rude","greedy"]],["Tastes",["sweet","sour","salty","bitter"]],["Hair",["curly","straight","blonde","wavy"]]],
  [["un___",["happy","lucky","fair","kind"]],["im___",["possible","polite","patient","perfect"]],["dis___",["honest","agree","obey","appear"]],["ir___",["regular","responsible","relevant","rational"]]],
  [["___ball",["foot","basket","snow","eye"]],["___room",["bed","bath","class","living"]],["___paper",["news","wall","toilet","sand"]],["Wild cats",["lion","tiger","leopard","cheetah"]]],
  [["Exam verbs",["compare","explain","describe","discuss"]],["Kitchen tools",["fork","pan","bowl","grater"]],["Vegetables",["carrot","onion","cabbage","potato"]],["Sea animals",["whale","shark","dolphin","octopus"]]],
  [["Problems",["issue","difficulty","trouble","challenge"]],["Ideas",["opinion","view","belief","thought"]],["Results",["outcome","effect","consequence","impact"]],["Reasons",["cause","factor","source","motive"]]],
  [["take a ___",["photo","nap","seat","shower"]],["catch ___",["a cold","a thief","a ball","fire"]],["pay ___",["attention","a bill","a fine","rent"]],["Space",["star","rocket","astronaut","galaxy"]]],
  [["Giving an opinion",["claim","argue","suggest","believe"]],["Liking",["enjoy","love","adore","prefer"]],["Not liking",["hate","detest","dislike","loathe"]],["Helping",["assist","support","aid","encourage"]]],
  [["strong ___",["coffee","wind","smell","opinion"]],["heavy ___",["traffic","rain","suitcase","smoker"]],["fast ___",["food","car","asleep","internet"]],["deep ___",["breath","sleep","hole","voice"]]],
  [["Words for “change”",["alter","adapt","modify","adjust"]],["Words for “show”",["display","reveal","present","demonstrate"]],["Words for “get”",["obtain","receive","gain","acquire"]],["Words for “keep”",["save","store","preserve","maintain"]]],
  [["___work",["home","team","house","frame"]],["___time",["bed","life","lunch","dinner"]],["___man",["milk","police","post","snow"]],["___port",["air","pass","sea","trans"]]]
];

// [topic, 36 letters read row by row, [word, the squares it uses]].
const topicPuzzles = [
  ["At School","techepkaelrnrreeuconraxiowomlehmessl",[["homework",[30,24,31,32,25,18,12,6]],["teacher",[0,1,7,2,3,8,13]],["lesson",[35,29,34,33,26,19]],["pencil",[5,4,11,17,23,28]],["ruler",[10,16,9,14,20]],["exam",[15,22,21,27]]]],
  ["The Weather","somghttrogyudwfydnouindhclretggninil",[["lightning",[35,34,29,23,28,33,32,31,30]],["thunder",[5,4,11,17,22,27,26]],["cloud",[24,25,18,19,12]],["storm",[0,6,1,7,2]],["windy",[13,20,21,16,15]],["foggy",[14,8,3,9,10]]]],
  ["In the Kitchen","spobucowniopolksvbnlneeorpateafidgdr",[["cupboard",[5,4,11,17,23,29,35,34]],["fridge",[30,24,31,32,33,28]],["spoon",[0,1,6,12,18]],["plate",[25,19,26,27,22]],["oven",[10,16,21,20]],["bowl",[3,2,7,13]],["sink",[15,9,8,14]]]],
  ["Going on a Trip","tohgifutoellrhthcbictaegsikeagttegul",[["luggage",[35,34,29,23,28,33,32]],["tourist",[0,1,6,12,18,24,30]],["ticket",[31,25,19,26,27,20]],["flight",[5,11,4,3,2,7]],["hotel",[13,8,14,9,10]],["beach",[17,22,21,16,15]]]],
  ["Staying Healthy","exisohecoresrtercpcvhgoioenautdfipla",[["hospital",[5,4,11,17,23,29,35,34]],["exercise",[0,1,6,12,7,2,3,10]],["doctor",[30,24,18,13,8,9]],["fever",[31,25,19,14,15]],["cough",[16,22,28,21,20]],["pain",[33,27,32,26]]]],
  ["The Environment","ilcllpmateuoplaeltpltscianiyeoetccrn",[["pollution",[5,11,4,3,10,17,23,29,35]],["recycle",[34,28,33,27,22,16,9]],["climate",[2,1,0,6,7,8,15]],["plastic",[12,13,14,21,20,26,32]],["planet",[18,19,24,25,30,31]]]],
  ["Jobs","eneerdgnatneirprsttioteiilfcyastehwl",[["engineer",[0,1,6,12,7,2,3,4]],["dentist",[5,11,10,17,23,16,9]],["lawyer",[35,29,34,28,22,15]],["artist",[8,13,18,24,30,31]],["pilot",[14,19,25,20,21]],["chef",[27,33,32,26]]]],
  ["Sport","ngtgerinnenfmietiemsganrioamneswlure",[["swimming",[30,31,24,18,12,6,0,1]],["referee",[5,4,11,17,23,29,35]],["running",[34,33,28,22,16,10,3]],["tennis",[2,9,8,7,13,19]],["team",[15,14,21,27]],["goal",[20,25,26,32]]]],
  ["Technology","musrreoeneotnphobusetocpbiersmweteoc",[["computer",[35,34,29,23,17,11,5,4]],["website",[30,31,24,18,25,32,33]],["screen",[28,22,27,26,19,12]],["mouse",[0,6,1,2,7]],["robot",[3,10,16,21,20]],["phone",[13,14,15,8,9]]]],
  ["Family","brerafohrhtnteureihwncnsteeleumohpoc",[["brother",[0,1,6,12,7,2,3]],["mother",[30,31,24,18,13,8]],["cousin",[35,34,29,23,17,11]],["father",[5,4,10,9,16,15]],["nephew",[22,28,33,32,25,19]],["uncle",[14,20,21,27,26]]]],
  ["In the City","kpcirtramgfaeuuedftstmiraieebtstonrs",[["traffic",[5,4,11,17,10,3,2]],["station",[30,31,24,18,25,32,33]],["street",[35,29,34,27,26,20]],["bridge",[28,23,22,16,9,15]],["museum",[21,14,19,12,13,8]],["park",[1,7,6,0]]]],
  ["Clothes","botisgostrhlrfoavoarctekcitsecssktaj",[["jacket",[35,34,29,23,28,33]],["gloves",[5,11,17,16,22,27]],["boots",[0,6,1,2,7]],["shirt",[4,10,3,9,8]],["scarf",[30,24,18,12,13]],["skirt",[31,32,25,19,26]],["coat",[20,14,15,21]]]],
  ["Animals","mnkegtoeraniyhrekspeoserehffaielantg",[["elephant",[30,31,24,18,25,32,33,34]],["giraffe",[35,29,23,28,27,26,19]],["monkey",[0,6,1,2,7,12]],["tiger",[5,11,4,3,8]],["horse",[13,20,14,21,22]],["snake",[17,10,9,16,15]]]],
  ["Fruit and Vegetables","bnanacaoporattotrmaoiobumennecnolruc",[["cucumber",[35,34,29,23,17,22,28,33]],["banana",[0,6,1,2,3,4]],["carrot",[5,11,16,10,9,15]],["potato",[8,7,12,18,13,14]],["onion",[21,27,20,19,26]],["lemon",[32,25,24,31,30]]]],
  ["Feelings","ndrirweeoerordbnddvougaeorprtxusyice",[["excited",[35,29,34,33,28,23,17]],["nervous",[0,6,12,18,24,30,31]],["worried",[5,11,4,10,3,9,16]],["angry",[22,15,21,27,32]],["proud",[26,25,19,20,13]],["bored",[14,8,2,7,1]]]],
  ["In Space","comouaymontntxetaonealgraekcotpltrsa",[["astronaut",[35,34,29,23,17,11,5,4,10]],["planet",[30,31,24,18,25,32]],["rocket",[33,28,27,26,19,12]],["galaxy",[22,16,21,20,13,6]],["comet",[0,1,7,14,15]],["moon",[2,3,8,9]]]],
  ["Around the House","grdrfmaesooontiriowsanwriodnedktcheb",[["bedroom",[35,34,29,23,17,11,5]],["kitchen",[30,24,31,32,33,28,27]],["window",[22,16,21,26,25,18]],["garden",[0,6,1,2,7,12]],["stairs",[19,13,20,14,15,8]],["roof",[3,9,10,4]]]],
  ["Music","certlfocotuynndnedaobasoisngmlpdruem",[["concert",[0,6,12,7,1,2,3]],["melody",[35,34,29,23,17,11]],["flute",[5,4,10,9,16]],["piano",[30,24,18,13,8]],["drums",[31,32,33,28,22]],["song",[25,19,26,27]],["band",[20,21,15,14]]]],
  ["Crime and Law","pecilprsontoiajjhtailuireledeustgfoc",[["police",[5,11,4,3,2,1]],["prison",[0,6,12,7,8,9]],["court",[35,34,29,23,17]],["thief",[10,16,22,28,33]],["judge",[15,21,27,32,26]],["steal",[30,31,24,18,25]],["jail",[14,13,19,20]]]],
  ["Money","isnepevhaduxescegbeapttlahcelaslaryw",[["expensive",[5,11,4,3,2,1,0,6,12]],["salary",[30,24,31,32,33,34]],["wallet",[35,29,23,28,27,22]],["budget",[17,10,9,16,15,21]],["cheap",[26,25,18,19,20]],["cash",[14,8,13,7]]]],
  ["Nature","desiseslndtreaiveorraerfltlketlafraw",[["waterfall",[35,34,29,28,33,32,31,30,24]],["forest",[23,17,11,5,4,10]],["desert",[0,1,6,12,18,25]],["island",[3,2,7,13,8,9]],["river",[19,14,15,16,22]],["lake",[26,20,27,21]]]],
  ["Books","novrrwrelteioeglithpametuteopearedar",[["writer",[5,4,11,17,10,3]],["reader",[35,29,34,33,32,31]],["author",[30,24,25,18,12,6]],["novel",[0,1,2,7,8]],["title",[23,16,9,15,22]],["poem",[28,27,26,21]],["page",[19,20,14,13]]]],
  ["At Work","eganamrortempbotieresscnaryeiglasffo",[["manager",[5,4,3,2,1,0,6]],["meeting",[11,17,10,9,16,23,29]],["office",[35,34,33,28,22,27]],["salary",[32,31,30,24,25,26]],["report",[18,19,12,7,8,15]],["boss",[13,14,21,20]]]],
  ["In a Restaurant","dritiwdroneaeblkrrriludemenattsalras",[["starter",[35,29,34,33,28,23,17]],["waiter",[5,11,4,3,10,16]],["salad",[30,31,32,27,22]],["drink",[0,1,2,9,15]],["order",[8,7,6,12,18]],["menu",[24,25,26,21]],["bill",[13,19,14,20]]]],
  ["News and Media","mgzineaadaehnilvarerrededatapeoipswn",[["newspaper",[35,29,34,33,32,27,28,23,17]],["magazine",[0,6,1,7,2,3,4,5]],["headline",[11,10,9,8,14,13,12,18]],["advert",[16,22,15,21,20,26]],["radio",[19,25,24,31,30]]]],
  ["The Body","souknahlleendrkekcetdnemohanaofohcts",[["shoulder",[0,6,1,2,7,12,18,13]],["stomach",[35,34,29,23,28,33,32]],["ankle",[5,4,3,8,9]],["foot",[30,31,24,19]],["hand",[25,26,27,20]],["knee",[14,21,22,15]],["neck",[11,10,17,16]]]],
  ["Time","evenedgnicrumteahotiudeonundncceryes",[["century",[30,31,24,18,25,32,33]],["evening",[0,1,2,3,8,7,6]],["minute",[12,19,26,20,13,14]],["second",[35,34,29,23,28,27]],["decade",[5,4,9,15,21,22]],["hour",[16,17,11,10]]]],
  ["Under the Sea","waelrtlveetuaablhsrcrawucorkpcshaoto",[["octopus",[35,29,34,33,28,23,17]],["turtle",[5,11,4,10,3,2]],["shark",[30,31,32,26,27]],["whale",[22,16,21,15,9]],["coral",[24,25,18,12,6]],["wave",[0,1,7,8]],["crab",[19,20,13,14]]]],
  ["Celebrations","adhtrbyptneiataetsryckseeguegrwddinp",[["birthday",[5,11,4,3,2,1,0,6]],["present",[35,29,23,17,10,9,8]],["wedding",[30,24,31,32,33,34,28]],["party",[7,12,18,13,19]],["guest",[25,26,27,22,16]],["cake",[20,14,21,15]]]],
  ["Personality","drvaoheuertnsrbvseoueeciertletgnenap",[["generous",[30,24,31,32,25,18,19,12]],["patient",[35,34,29,23,28,33,26]],["honest",[5,4,11,17,16,10]],["clever",[22,27,21,15,20,13]],["brave",[14,9,3,2,8]],["rude",[1,7,0,6]]]]
];

// Three words across, then three words down.
const crosswordPuzzles = [
  ["BRAVE","AFTER","HURRY","BEACH","ACTOR","EARLY"],
  ["SHARE","ARGUE","ELECT","SHAPE","ANGLE","EVENT"],
  ["TOOTH","EXTRA","HONEY","TEETH","OFTEN","HEAVY"],
  ["HORSE","APPLE","TODAY","HEART","RAPID","ENEMY"],
  ["ISSUE","PAINT","TUTOR","INPUT","SHIRT","ENTER"],
  ["STAIR","EAGER","LOYAL","STEAL","ANGRY","RURAL"],
  ["DRESS","PRIZE","HOTEL","DEPTH","EXIST","SPELL"],
  ["SPACE","OPERA","TOTAL","SPORT","ALERT","EMAIL"],
  ["GRASS","ERASE","NIECE","GREEN","AWAKE","SCENE"],
  ["ALLOW","GIANT","LUNCH","ANGEL","LEARN","WATCH"],
  ["WATER","EQUAL","LATER","WHEEL","TRUST","RULER"],
  ["UNCLE","SHEEP","TASTY","UPSET","CHESS","EMPTY"],
  ["TOWEL","WORRY","RADAR","TOWER","WORLD","LAYER"],
  ["FRUIT","ROBOT","TENSE","FIRST","URBAN","TITLE"],
  ["CLASS","ABOVE","TREAT","COAST","ALONE","SWEET"],
  ["SNAKE","GUEST","READY","SUGAR","ARENA","ENTRY"],
  ["TOPIC","RAISE","DREAM","TIRED","PRICE","CREAM"],
  ["STORM","LUCKY","ERROR","SOLVE","OCCUR","MAYOR"],
  ["PIZZA","ALBUM","TOAST","PLANT","ZEBRA","ADMIT"],
  ["PEACH","SHARP","ANNOY","PASTA","AGAIN","HAPPY"],
  ["SPOON","UNDER","EARTH","SAUCE","ORDER","NORTH"],
  ["VIDEO","STAGE","TRAIN","VISIT","DRAMA","OCEAN"],
  ["SHORT","ALIEN","DANCE","STAND","ONION","TENSE"],
  ["CAMEL","ENTER","NURSE","CLEAN","MOTOR","LARGE"],
  ["ANKLE","IMAGE","EXACT","ALIVE","KOALA","EVENT"],
  ["NOVEL","IDIOM","ELECT","NOISE","VOICE","LIMIT"],
  ["CLOUD","TIGER","HONEY","CATCH","ORGAN","DIRTY"],
  ["SCARF","PIANO","RADAR","SUPER","AWARD","FLOUR"],
  ["MATCH","DOUBT","LABEL","MEDAL","THUMB","HOTEL"],
  ["SLEEP","ANGEL","TREAT","START","EAGLE","PILOT"]
];

const crosswordClues = {
  ABOVE:"Higher than something",
  ACTOR:"This person performs in films",
  ADMIT:"Agree that you did something wrong",
  AFTER:"The opposite of “before”",
  AGAIN:"One more time",
  ALBUM:"A book for your photos",
  ALERT:"Awake and paying attention",
  ALIEN:"A visitor from another planet",
  ALIVE:"Not dead",
  ALLOW:"Let someone do something",
  ALONE:"Without other people",
  ANGEL:"A kind being with wings, in stories and paintings",
  ANGLE:"A square has four of these",
  ANGRY:"How you feel when someone is very rude",
  ANKLE:"It joins your foot to your leg",
  ANNOY:"Make someone a little angry",
  APPLE:"A fruit that can be red or green",
  ARENA:"A large place for concerts and sports",
  ARGUE:"Speak angrily because you disagree",
  AWAKE:"Not sleeping",
  AWARD:"A prize for doing something well",
  BEACH:"A sandy place by the sea",
  BRAVE:"Not afraid of danger",
  CAMEL:"A desert animal with humps",
  CATCH:"Do this when someone throws you a ball",
  CHESS:"A board game with kings and queens",
  CLASS:"A group of students who learn together",
  CLEAN:"Not dirty",
  CLOUD:"Rain comes from it",
  COAST:"The land beside the sea",
  CREAM:"The thick part of milk",
  DANCE:"Move your body to music",
  DEPTH:"How deep something is",
  DIRTY:"Needing a wash",
  DOUBT:"Not feel sure about something",
  DRAMA:"A serious play",
  DREAM:"Something you see in your sleep",
  DRESS:"A piece of clothing for women and girls",
  EAGER:"Wanting to do something very much",
  EAGLE:"A large bird with excellent eyes",
  EARLY:"Before the expected time",
  EARTH:"The planet we live on",
  ELECT:"Choose a leader by voting",
  EMAIL:"A message you send by computer",
  EMPTY:"With nothing inside",
  ENEMY:"The opposite of a friend",
  ENTER:"Go into a place",
  ENTRY:"“No ___” is a sign on a door",
  EQUAL:"The same in size or number",
  ERASE:"Rub out pencil writing",
  ERROR:"A mistake",
  EVENT:"A concert or festival, for example",
  EXACT:"Completely correct, like a number or time",
  EXIST:"Be real",
  EXTRA:"More than usual",
  FIRST:"Before all the others",
  FLOUR:"White powder used to make bread",
  FRUIT:"Oranges and bananas, for example",
  GIANT:"A very, very big person in stories",
  GRASS:"The green plant that covers a football field",
  GREEN:"The colour of grass",
  GUEST:"A person who visits your home",
  HAPPY:"Full of joy",
  HEART:"It sends blood around your body",
  HEAVY:"Difficult to lift",
  HONEY:"Sweet food made by bees",
  HORSE:"A large animal that people ride",
  HOTEL:"A place to stay on holiday",
  HURRY:"Move quickly because you are late",
  IDIOM:"“A piece of cake” is an example",
  IMAGE:"A picture",
  INPUT:"Information you put into a computer",
  ISSUE:"A problem that people talk about",
  KOALA:"A grey Australian animal that sleeps in trees",
  LABEL:"It tells you what is in a bottle or packet",
  LARGE:"Another word for “big”",
  LATER:"Not now, but after some time",
  LAYER:"A cake may have more than one of these",
  LEARN:"Get new knowledge",
  LIMIT:"A speed ___ tells drivers how fast they can go",
  LOYAL:"Always supporting your friends",
  LUCKY:"Having good things happen by chance",
  LUNCH:"The meal in the middle of the day",
  MATCH:"A game of football",
  MAYOR:"The leader of a city",
  MEDAL:"The winner gets a gold one",
  MOTOR:"The machine that makes something move",
  NIECE:"Your brother’s or sister’s daughter",
  NOISE:"A loud, unpleasant sound",
  NORTH:"The opposite of south",
  NOVEL:"A long book about imaginary people",
  NURSE:"This person works with doctors",
  OCCUR:"Happen",
  OCEAN:"The Atlantic, for example",
  OFTEN:"Many times",
  ONION:"This vegetable can make you cry",
  OPERA:"A play in which people sing",
  ORDER:"Ask for food in a restaurant",
  ORGAN:"The heart or the liver, for example",
  PAINT:"Use colours to make a picture",
  PASTA:"Spaghetti is one kind of this",
  PEACH:"A soft fruit with a stone inside",
  PIANO:"An instrument with black and white keys",
  PILOT:"This person flies a plane",
  PIZZA:"An Italian dish with cheese and tomato",
  PLANT:"A living thing that grows in soil",
  PRICE:"How much something costs",
  PRIZE:"You win this in a competition",
  RADAR:"Ships and planes use it to find things",
  RAISE:"Lift your hand in class",
  RAPID:"Very fast",
  READY:"Prepared",
  ROBOT:"A machine that can work like a person",
  RULER:"You use it to draw a straight line",
  RURAL:"In the countryside",
  SAUCE:"Ketchup, for example",
  SCARF:"You wear it around your neck in winter",
  SCENE:"One part of a film or play",
  SHAPE:"A circle or a square, for example",
  SHARE:"Give part of something to someone else",
  SHARP:"Good for cutting",
  SHEEP:"A farm animal that gives us wool",
  SHIRT:"You wear it on the top half of your body",
  SHORT:"Not long or tall",
  SLEEP:"Do this at night in bed",
  SNAKE:"An animal with no legs",
  SOLVE:"Find the answer to a problem",
  SPACE:"Stars and planets are there",
  SPELL:"Say or write the letters of a word in order",
  SPOON:"You eat soup with it",
  SPORT:"Tennis, for example",
  STAGE:"Actors stand on it in a theatre",
  STAIR:"One step inside a house",
  STAND:"Be on your feet",
  START:"Begin",
  STEAL:"Take something that isn’t yours",
  STORM:"Very bad weather with strong wind",
  SUGAR:"It makes your tea sweet",
  SUPER:"Very good",
  SWEET:"The taste of chocolate",
  TASTY:"Delicious",
  TEETH:"You brush them every morning",
  TENSE:"Past, present or future, in grammar",
  THUMB:"The short, thick finger",
  TIGER:"A big wild cat with stripes",
  TIRED:"Needing sleep",
  TITLE:"The name of a book or film",
  TOAST:"Hot, brown bread for breakfast",
  TODAY:"This day",
  TOOTH:"A dentist can repair this",
  TOPIC:"The subject you talk or write about",
  TOTAL:"The final number when you add everything",
  TOWEL:"You dry yourself with it",
  TOWER:"A tall, narrow building",
  TRAIN:"It travels on rails",
  TREAT:"Something special, like an ice cream",
  TRUST:"Believe that someone is honest",
  TUTOR:"A private teacher",
  UNCLE:"Your father’s brother",
  UNDER:"Below",
  UPSET:"Sad or worried",
  URBAN:"In the city",
  VIDEO:"You watch this on YouTube",
  VISIT:"Go to see a person or place",
  VOICE:"You use this to speak or sing",
  WATCH:"A small clock on your wrist",
  WATER:"Fish live in it",
  WHEEL:"A bicycle has two; this is one",
  WORLD:"All the countries and people",
  WORRY:"Think about bad things that might happen",
  ZEBRA:"An African animal with black and white stripes"
};

// [letters by side: top, right, bottom, left, then a two-word answer].
const squarePuzzles = [
  ["ymldnpeoriug","employed","during"],
  ["lhroiuecbvpw","however","republic"],
  ["vndyeulroibc","include","everybody"],
  ["uhgcieanolwr","while","encourage"],
  ["cruiyteldnoa","around","directly"],
  ["cnaetrmdiohk","democrat","think"],
  ["nrapicdkguto","product","taking"],
  ["edmyrohnlait","their","randomly"],
  ["nvuhpetioarg","private","enough"],
  ["niudmetcgola","magnetic","could"],
  ["uderaimogwln","would","dreaming"],
  ["hldpncauegib","public","changed"],
  ["rlauceinbomt","location","number"],
  ["argeopmuthyn","payment","through"],
  ["eoupdghratlv","developed","daughter"],
  ["rhmueiatpoyw","without","temporary"],
  ["guorcleathim","molecular","right"],
  ["gkoihlnabutr","brought","talking"],
  ["gfiorvdwulen","wonderful","living"],
  ["tpfegoriuwhl","powerful","light"],
  ["goulfeniarbt","beautiful","longer"],
  ["derloiatgnhw","leading","growth"],
  ["knpoytmaueir","important","turkey"],
  ["omlbgkerinap","problem","making"],
  ["ohbrygntduai","birthday","young"],
  ["iwcrdaenthuo","where","education"],
  ["lrmnvietyoup","multiple","everyone"],
  ["yeaumgflniro","family","younger"],
  ["hwrtungpciao","watching","group"],
  ["tcigpenuoamr","upcoming","great"]
];

// Words that Letter Square accepts, from the SCOWL lists (via the MIT-licensed wordlist-english package).
const squareWords = new Set(`aba abaca abaft abalone abate abatement abating abeam abed abele abet abiding abigail ablate ablation ablaut
able ablution abnegation abnormal abolition aboral abort abortion about abrading abri abridging abroad
abrogating abrogation abut abutilon aby acacia acari ace aced acedia acetal acetate acetic acetone ache ached
achene aching acicular acid acidic acing acme acne acorn acre acreage acrid acrobat acrobatic act actin acting
actinic actinide action actionable actor actual actuarial actuary actuate actuation actuator acumen acuminate
acute acyclic acyl adage adagio adamant adamantly adapt adaptation adapted adapter adapting adaption adaptor
adenine adenoma adept adhere adhered adherent adieu adit adman adnate ado adopt adopted adopter adopting
adoption adoration adore adored adoring adorn adorned adorning adornment adrenal adrenalin adrenaline adroit
adulatory adult adulterate adulterer adultery advert aeolian aeon aerate aeration aerator aerial aerie aero
aerobatic aerodyne aerofoil aerolite aeronaut aeronautic aether afar afire afore afoul aft after aga again
agama agape agar agaric agate agave age aged ageing agenda agent agha agile aging agio agita agitate agitating
agitation agitato agitator agitprop aglet aglow agma agnate agnatic ago agog agon agone agony agora agouti
agricultural agriculture aground ague aha ahead ahem ahoy aid aide aided aider aiding aikido ail ailed aileron
ailing ailment aim aiming ain air airboat airborne aircrew airdrome airdrop aired airglow airhead airier
airily airing airline airliner airmail airman airmen airport airtight airtime airway airy ait aitch akimbo
akin ala alae alanine alar alarm alarming alarmingly alary alb alba albeit albino albite alcaide alcohol alder
aldol aldrin ale aleph alert alerted alertly alga algae algal algebra alibi alicyclic alien alienable alight
align aligner aligning alike alimony aliyah alkali alkaline alkene almond almoner aloe aloft aloha alone along
aloud alow alp alpaca alpha alpine already alright altar alter alteration although alto alula alum alumina
aluminium aluminum alumna alumnae alumni amadou amah amain amalgam amandine amaranth amateur amatory amber
amble ambler ambling ambo amen amenable amend amended amending ament americium ami amiable amicable amice amid
amie amigo amine amino amity amnio amnion amniotic among amoral amount amour amp ampere amphora amphorae ample
amrita amu amulet amyl amyloid ana anabolic anaconda anaemia anaemic anaerobe anagram analog analogy anaphora
anaphoric anarch anarchic anathema anatomic anatomy anchor anchoring ancient ancon ancona and andante
andantino android ane anecdote anele anemia anemic anemometer anemone anent aneroid aneurin anew angel angelic
angelica angelical angelology anger angering angina angle angled angler angling angora angrier angry anhinga
anil aniline anima animal anime anion anlage anode anodic anodyne anoint anointment anole anomaly anomie anon
anonym anorak another ant anta antacid ante anteater anterior anthem anther anti antiabortion antic
anticlimactic antidote antigen antimony anting antinomian antinomy antipope antiwar antler antonym antral
antrum any anyone anything aorta aortic apace apache apart apartment apatite ape aped aperture aphid apiary
apical apiece aping apnea apnoea apocrine apoptotic aporia apricot apron apt apter arable arak aramid
araucaria arb arbitrating arbitration arbitrator arbor arc arcana arced arch archaic arched archer arching
archon arcing arctic ardent ardor ardour are area areal areca arena areola areolae areolar argent argentine
arginine argon argot arguing argyle aria arid aridity ariel aright aril ark arm armada armament armchair armed
armful armhole armiger arming armlet armload armoire armor armorer armorial armory armour armourer armoury
armpit army arnica aroma aromatic around art artel arterial arteriolar artery arthralgia arthritic articular
arty arum aryl ataman ate atelier atheroma athlete atlatl atman atom atomic atone atoned atonement atonic
atoning atop atria atrial atrium atrophic atropine auberge auburn auction auctioning audience audio audit
auditing audition auditioning auditor auger aught augite augment augur augured augury auk aunt auntie aura
aural aurelia aureole auric auricle auricula auricular aurora auroral aurum auteur author authored authorial
authoring authority auto autocue autodidact autogiro automat automate automatic automation automaton autonomic
autorotation autoroute autumn avenge avenger avenging aventurine aver avert averted avian aviate avo await
awaiting aware away awe awed aweigh awhile awing awl awn awning awry ayah aye ayin baba babe babel babul baby
babying bach bacon bacteria bacterium bad bade badge badged badinage bael bag bagel bagful bagpipe bah bahadur
baht bail bailable bailed bailer bailie bailing bailment bailor bailout bairn bait baiter bake baking
balalaika balata balboa bale baled baling balk balking bambino ban banal banana banc band bandage bandaged
bandana banded bandied banding bane bang banged banging bangle bani bant bantam banter banyan baobab bap bar
barb barbarity barbel bard bare barer barf bargain bargaining barge barging baring barite baritone bark
barking barm barmen barn barnyard baron baronet baronetage barong baronial barony barton bat bate bateau bath
bathing bathtub bating baton bauble bay bayard baying bayou beacon beagle beak beam beaming bean beano bear
bearable bearer beat beatable beaten beater beau beaut beautician beautiful bebop bed bedbug bedel bedevil
bedeviled bedouin bedpan beg began begat beget begin begone begonia beguile beguiled beguiling beguine begun
behind beige being bel belabor belch belched belching belie belied believe believed believer belike belt
beluga belvedere bema ben bend bendable bended bending benign bent berate berberine beret berg beriberi berm
beryl bet beta betatron betel bevel beveled bevy bhakti bhang bib bible bicolor bid biding bier big bighorn
bight bigot bike biking bikini bilabial bilateral bilbo bile bilge bilinear bilk bilking biltong bin bine
binge bingle bingo binmen biogen biota biotin biotite birch bird birdbath birding birth birthday birthing
birthright bit bite biter biting blab blade bladed blading blag blah blain blame blaming bland blare blaring
blat bleak bleat bleb bled blend blende blended blending blew blimp blind blinded blinding bling blini blink
blinking blip bloat bloater bloating blob bloc blot blow blower blowhole blowie blowup blucher blue bluer
bluing blunt blunter blunting blur blurb blurt boa boar boat boater boating bob bobcat bobtail bod bode boded
bodied bodily body bodybuilder bog bogle boil boiled boiler boiling bola bole bolero bolo bolt bolter bolting
bonbon bonce bone boned bonfire bong bongo boning bonito bonk bonking bonobo bony bop bora borage borak borate
bore boreal borehole borer borg boric boring born borne boron borough bort both botnet boudoir bough bought
boulder boule bounce bounced bouncer bouncier bouncy bour bourbon bourdon bourne bout bovine bow bowel bower
bowl bowler boy bra brad brae brag brail brain brake brakemen braking bramble bran brat bray braying bream
bred brede brei brent breve brew brewer briar bribing bride bridging bridle bridled brie brier brig bright
brim brine bring bringing brink briny brio briony brit broad broch brochure brogan broil broiler broiling
broke broken broking bronc bronco broth brought brouhaha brow bruin bruit brume brunet brunt brut brute bryony
bub bubo bucolic bud budge budged budging bueno bug bugle buhr build builder built bulb bulbar bulbul bulge
bulged bulging bulimia bulimic bulk bulking bum bumble bumbler bun bunco bund bung bunged bungle bungled
bungling bunion bunk bunking bunt bunter bunting buoy buoying bur buran burble burbled burden burdened bureau
burg burgage burgeon burger burglar buried burin burl burn burnable burned burner burnet burning burnout burnt
burp burton bury but butane butanol butene buteo butler buy buying buyout byline byre cab cabal cabana caber
cabernet cable cabled cabling cabman cabriole cabriolet cacao cachalot cache cached caching cacti cad cade
cadge cadi cadre cage caged cager caging cagoule cahier caiman cain caird cairn caking calamari calcar
calcined calcining calculable calculi calendula caliche calico caliph calm calmer calomel caloric calorie cam
camber cambric came camel cameo camera cameral camion can canal cancan cancel cancer candela candid candida
candidate candied candle candlelit candor cane caned caner canine caning canoe canoed canon canonic cant
cantata canter cantering canticle cantle canto canton cantor cap capable capacitor cape caped capelin capita
caplin capo capon capote captain captaining caption captioning captor capture capturing capuchin caput car
caracal caracara caramel carat card cardiac cardio cardioid care carer caret careworn cargo carina caring
carioca carl carline carnet carny carol caroling carom carotene carp carpi carping carport cart carte carter
cartilage carting cartographic carton cartulary cat catabolic cataract catatonia catatonic catch catcher
catchier catching cate catena cater caterer catering catgut cathartic cation catkin catnap catnip cauda caudal
caudate caudle caught caul cauline cautery caution caw cawing cay ceca cecal cecum cedar cede ceded ceder cedi
ceding ceil ceiling celandine celeb celeriac celery celiac celt cement cementation cementum cenacle cent
cental centaur center centering centerpiece cento centra central centre centric centring centroid centromere
centrum centum cephalic cere cereal ceria cerium cero certain certainly certiorari certitude cerumen cetacean
cetane cha chad chadar chador chagrin chain chained chaining chair chaired chairing chairmen chalice cham
chance chanced chancing change changed changeling changing chaotic chap chapati chape chapel chaplain char
charade chard chare charge charger charging chariot charm charmed charmer charnel chart charting chat chaw
cheat check checked chela chemo chert cherub cherubic chervil chew chewed chewer chewier chewing chi chiao
chic chicane chichi chick chicken chickened chicle chico chide chided chiding chignon chihuahua chili chin
china chinch chine ching chink chino chinwag chip chiral chirk chiropractic chiropractor chirp chirping chit
chitchat chitin chiton chive chloral chlorine choc chocoholic choice choicer choir choler cholera choleric
choli choline chon chop choral chorale chore chorea chortle chou chough chow chowing chroma chromatic
chromatin chrome chromed chromo chronic chthonic chub chug chum church churn churning ciao cicada cicero cig
cigar cilia ciliary ciliate cilium cinch cinching cinchona cine cinema cinematic cineraria cipher circa circle
circlet circuit circuiting citation cite citing citral citric citrin citron civic civil clad clan clang
clanged clap clarence claret clarinet claro clary claw clawing clay clayey clean cleanable cleaner clear
clearer clearing cleat clem clement clench clenching cleric clever cleverer clew client climacteric climactic
climate climatic climb climbable climber clime clinch clincher clinching cline cling clinger clinging clinic
clinical clinician clip cloaca cloacae cloche clod clog clone clop clot cloud cloudier cloudy clout clove
clover clown clowning cloy club clubland clubman clue cluing clung coach coached coal coat coati coating
coauthor cob coble coca cochineal cochlea cochlear cockade cocked cocking cockup coco cocoa coconut cod coda
code coded codeine coder codicil coding codon coed coeducation coeliac coelom coerce coerced coercion coercive
cog cogent cogitate cogitation cognac cognate cognition cohere coho cohort coil coiled coiling coin coined
coiner coining coir coking cola cole coli colic cologne colon colonel color colorado colorimeter colorimetric
coloring colour colouring colt colter column coly coma come comer comet comic coming comitia compagnie
compatriot comping compo comport comportment compote compute computer comrade con concatenate concatenation
concede conceded conceit conceive conceived concent concern concerned concert concertina concertino concerto
conch concha conciliate conciliation conclude concluded concoct concocting concoction concomitant concord
concordat concrete concretion concur condemn condemned condign condition conditioning condo condom condone
condoned condoning condor conduce conduct conductance conducting conduction conductor conduit cone coned conga
conic conidia coning conk conked conman contact contactable contacting contagion contain contained containing
containment contango conte contend content contention continent continua continuation continuing conto
contrite contrition control conurbation conure cony cop cope coper copier coping copra copter coracle coracoid
coral corban corbeil corbel corbie cord cordate corded cordial cording cordon cordoned cordoning core cored
corer corgi coria coriander coring corium cork corked corking corm corn corncob cornea corneal corned cornel
cornelian corner cornering cornet cornice corniche cornicing cornier corning cornrow cornu corny corona
coronagraph coronation coroner coronet corpora corporator cortical cot cotangent cote coterie couch couching
cougar cough coughing could couloir coulter council councilman councilmen councilor count countable counter
counteract countertenor country coup coupon courage courier couriered court courter courtier courting couture
couturier cove coven cover covered cow cowed cower cowered cowering cowhand cowhide cowing cowl cowrie coy
coyly coyote crag crake cram craning crating craton craw cream creamer creamier create creation creator
creature cred credence credit creditor credo cremate cremation creme crenate creole crepe crew crewed crewel
crewing crib crick cried crier crime crimp crimping cringe cringing crinoid criteria criterion critic croak
croaked croaking croc crock crocked crone cronk crop crore crotch croton crouch crouching croup crow crowd
crowded crowed crowing crown crowning cru crucible crud crude crudely cruder cruel crueler cruet crumb crumble
crump crunch crunched cruncher crunchier crunching crutch cry cub cube cubed cuber cubic cubicle cuboid cud
cudgel cue cued cuing culm culpa culpable cult cultic cultural culture culver cumin cup cupid cupric cur
curare curating curator curb curbed curculio curd curdle curdled cure cured curia curiae curial curie curing
curio curium curt curtain curtilage curule curve curved curvier curvy cut cutch cute cuter cuticle cuticular
cutie cutler cutlet cutout cycad cycle cycled cycler cyclic cyclical cycloid cylindrical cynic cynical dab
dace dacha dacoit dad dada dado daemon daemonic dah dahl daikon daily daimon dairy dak dale dam damage
damaging daman damar dame damnation damning dance dandy dang danged danger dangle dangled dangler dangling
danio dap daphne dare daric daring dark darken darkened darn darned darnel darner darning dart darter darting
data date dated dater dating dato datum datura daughter daunt daunting daw dawdle dawdling day daycare
daydream deacon dead deaden deadened deader deadhead deal dealer dean dear death deathwatch deb debacle debug
decade decal decedent deceit deceive deceived deceiver decency decent decidable decide decided deciding decile
deck deckchair decked decline declined declining deco decoction decode decoded decoder decor decoration
decorator decoy decried decry decurion decurved deduce deduced deducing deduct deduction defer deflower
deflowered deflowering deicide deicing deictic delaine dele delegate delegated delegator delete deleted deli
deliver delivered deliverer delivery delude deluded deluding deluge deluged delve delved delver demark deme
dement dementia demo democrat democratic demoed demoing demon demonic demonology demotic demotion demur den
dendritic dene deniable denial denied denier denim denotation denounce denounced dent dentin dentine dentition
denude denuded denuding deny denying deodar depend dependable depended depending deplane deplaned deplaning
deplete depleted deplore deplored deploy deployed deploying depopulate depopulated deport deported depot depth
depute deputed derby deregulate deregulated deride derided deriding derive derived deriving derogate deter
deuce deuced deva develop developed developer devil deviled devo devoid devoir devote devoted devour devoured
devourer dew dewan dey dharma dharna dhole dhoti dhow dhyana diaconate dial dialed dialing diamagnetic diamond
diary diatom diatomic diatomite dib dice diced dicer dicey dicing dicot dicta dictate dictator dictatorial did
dido die died dieldrin diet dietary dieter dietetic dieting dietitian dig dight digit dignity diktat dilate
dilator dilatory diligence diligent diluent dilute dilution dim dime dimer dimly dimple dimpled dimpling din
dinar dine dined diner ding dingbat dinge dinged dinghy dinging dingle dingo dingy dining dink dint diode dip
diploid dipole dire direct direction directly director directorate directorial directory direly dirge dirham
dirk dirndl dirt dirtied dirtier dirty dirtying dit ditch ditched dither dithered diurnal dive dived diver
diverge diverged divide divided divider dividing divine divined divinely diviner diving divining divulge
divulged diwan dob doc docent docile dock docked docking doctor doctoral doctorate doctored doctrinaire
doctrine dodge dodged dodgem dodger dodging dodgy dodo doe doer dog doge dogleg dogma dogmatic doily doing
doit dolce dole doled doling dolman dolmen dolor dolt domain domaine dome domed domicile dominant dominantly
doming dominie dominion domino don dona donate donating donation donator done dong donga dongle donor dopa
dope doper dopey doping dor dora dorado dork dorm dormer dorp dory dot dotage dotard dotcom dote doted doth
doting double doubled doubler doubly doubt doubting douce dough doughnut doughty doughy douma dour dove dow
dowager dowel dower dowie down downing downriver downwind doyen drab drag dragon drain drained drainer drake
dram drama dramatic drat dray dread dreaded dreading dream dreamer dreamily dreaming dreamland dreamt
dreamworld dreamy drear drearily dreary dredge dredged dredger dreg dreidel drew dried drier drily drink
drinking drip drive drivel driveline driven driver driving droit drone droned drongo droning drop droplet
drought drove drover drub drudge drudging drug druid drum drumlin drunk drupe dry dryad dryer drying dryly
dual dub ducal ducat duce duck ducking duct ducting dud dude dudgeon due duel dueled dueling duet dug dugong
dugout duh dulcet dulcinea duly duma dumdum dump dumped dumping dumpling dumpy dun dunce dune dung dunk
dunking dunlin dunt duo duodenum duomo dupe duped duper duping duple duration durbar durian during duro durum
dutch duty duvet dwelt dwindle dwindling dyad dyadic dye dyed dyeing dyer dying dynamo dyne each eager eagle
eaglet ealdorman ear earache earful earing earl earldom earlier earlobe early earmark earmarked earmarking
earn earned earner earning earth earthen earthier earthing earthman earthy earwig eat eatable eaten eater
eatery eau eave ebon ebony echidna echinacea echo echolalia echt economic ecotone ecru ecu edamame edema edge
edged edger edgy edh edit edition editor education educator eduction egad eglantine ego egomania egret eide
eider eiderdown eidolon eight eighth eightieth either eke eked eking eland elate elated elbow eld elder elect
elector electoral electric electrical electro electrothermal electrum elegance elegant elegiac elegy element
elevate elevated elevator eleven elf elicit elicitation elide elided eliding eligible elite elk elm elodea
elope eloped eloping elucidate elucidation elude eluded eluding elute eluted elution elver emaciation email
emailing emanate emanation embargo embark embarking ember emblem emblematic emboli embolic embroil embroiling
emend emendation emended emerge emerging emerita emery emetic eminence eminent emir emit emo emolument emote
emoticon emotion emperor empire employ employed employing employment emporium emptier emptor empty empyema
empyrean emu enable enabled enabler enabling enact enamel enameling enceinte encircle encirclement enclitic
encode encoded encoder encomium encore encounter encourage encourager encouraging encyclical end endanger
endear endearment ended endgame ending endnote endocardial endocrine endodontic endow endowing enema enemy
energy engage engaged engaging engagingly engine engineman engorge engram enharmonic enigma enlace enlarge
enlarger enlarging enliven enlivened enol enology enough enow enrage enraging enrich enriched enrichment enrol
enrolment entablature entail entailment entangle entente enter enteral enteric entering entertain entertainer
entertaining entertainment enthral enthrone enthroned enthronement entice enticed enticement entire entirely
entitle entitlement entrain entrainment entrant entrap entrapment entreat entreaty entrepreneur entropy entry
entwine entwining enunciate enunciation eolian eon epaulet ephah ephemera ephod epic epicure epidemiology
epigram epiphyte epithet epitome epoch eponym era eradicate eradicator ere erect erectile erection erector erg
ergo ergot erigeron ermine erne erode eroded eroding ert erudition erupt erupted erythema eta etalon eternal
ethane ethanol ethene ether ethereal ethmoid ethyl ethylene etna euchre eulogy eupatorium euphoric euro
europium evade evaded evader evaluate evaluated evaluator eve even evened evening evenly event eventuate ever
everglade everliving evert every everybody everyone evidence evidenced evil evildoer evince evinced evolute
evolution evolve evolvement ewe ewer eye eyed eyeing eyelet eyelid eyeliner eyer eyre fab faerie fail failing
failure fain falafel falter fame familial familiar familiarly family famine fan fane fang fanon far fare farm
farmer farming faro fat fatal fate fault faun fauna faunal fauteuil fed feign feigning feline felon felony
felt female feminine fen fer feral fere fermi fern ferny fertile ferula feu fever fevered feverfew few fewer
fib fiber fibula fibulae fibular fie fief fiery fife fifer fig fight fighter fila file filename filer filet
filial filing film filming filmy filo filter filth filthier fin finagle finagling final finale fine finely
finer finery finger fingerling fingernail finial fining fino fir fire fireboat firer firn fit fitful flew
flied flier flight fling flip flit flite floe flog flop floret flounder floundered floundering flour floured
flouring flout flow flowed flower flowered flowering flowerpot flowing flown flu flue fluid flung fluor flute
foal foaling foam foaming foamy fob foe fog foil foiling fold folded folder folding folia foliage foliar folie
folio fond fonder fondling font fop for forage forager fore forebear foreign foreigner forethought forfeit
forge forger forget forgetful forlorn fort forte forth fortieth fou fought foul fouler fouling found founded
founder foundered foundering founding foundling four fourfold fowl fowling frae frag fragile frail frailer
frame framer framing frat frater freight freighter fret fretful fridge fried frig frigate fringe fringed frit
fro front frontage frontal frontier froth frow frug fruit fruitful fruitier fruition fry frying fuehrer fuel
fueling fug fugue fuhrer fulfil fulmar fun fund funded funding funeral funerary funereal fungal fungi fungo
fur furan furfural furl furling furlong furor furore fury futile futon future gab gabion gable gabled gaby gad
gadget gadolinium gag gaga gain gained gainer gaining gait gal gala galactic galah galangal galatea gale galea
galena galop galore gam gamba gamble gambling game gamelan gamely gamer gamin gamine gaming gamp gamut gamy
gan gang ganged ganger ganging gangland ganglia gangling ganglion gangrel gangrene gangue gantlet gap gape
gaped gaping gar garage garaging garb garbage garble garbling garbo gargle gargling gargoyle garner garnering
garnet garth gat gate gateau gated gater gather gathered gatherer gating gator gauche gaucher gaucho gaud
gauge gauged gauger gauging gaunt gaur gavage gave gavel gawd gawp gawping gay gean gear gearing gel geld
gelded gelding gelid gem gemology gene genera general generate generation generator genet genetic geneva
genial genic genie genoa genome genomic genre gent gentian gentile gentle gentry genu genuine genuinely
geocache geocaching geode geoid geology geomagnetic geomantic georgic geothermal germ german germane germanium
germinal germy gerund gerundive get getup geum gey ghat ghoul giant gib gibe gid gie gift gig gigabit gigantic
gigolo gigot gigue gild gilding gilt gimbal gimel gimlet gimp gin ginger gingerly gingery gingiva gird girding
girl giro girt girth git gite give given giver giving glacial glacier glad glade gladioli glam glamour gland
glare glaring glaucoma gleam gleaming glean gleaner gleaning glebe glen glenoid glia gliadin glib glide glided
glider gliding glim glioma glitch gloaming gloat gloated gloating glob global globe globin globular glom
glomeruli glop glove gloved glover glow glowed glower glowered glowering glowing glucagon glue glued gluey
gluing glum glume gluon glut glutamate gluteal gluten gnarly gnat gnaw gnawing gnome gnomic gnomon gnu goa
goad goaded goading goal goalie goat goatherd gob goblin gobo god godhead godown godwit goer goethite gofer
going gold golden goldeneye goldmine golem golf golfed golfer gonad gonadal gondolier gone goner gong gopher
goral gore gored gorge gorged gorget gorging gorgon goring gorp gory got gotcha goth gothic gouache gouge
gouged gouger gouging gourami gourd gourde gourmet gout gouty govern governing governor gowan gown goy goyim
grab graben grace gracile gracing grad gradient grading graft grafter graham grail grain grainy gram gran
granary grand grange granger granite granitic granola grant granting granular granule granuloma graph graphic
graphing graphitic grate grater gratin grating gre great greater grebe greige gremlin grenadier grenadine grew
grid gridiron grief grieve grieved griever grieving grift grifter grig grim grime grin grind grinder grinding
gringo grip gripe griped griping grit groan groaning groat grocer grog groin groped groper groping grot grouch
ground grounding group grouper groupie grouping grout grove grovel grow grower growing growl grown growth grub
grudge gruel grueling grum grump grumpier grumpy grunge grungy grunion grunt grunter grunting guan guanaco
guanidine guanine guano guarani guava guck gudgeon guenon guerdon guide guided guideline guider guiding guidon
guild guilder guile guinea guitar gula gulag gulch gulf gulp gulped gulping gum gun gunge gunk gunman gunmen
gunpoint gunter gurgle gurgled gurgling gurnard gurney guru gut guv guy guyot gym gyp gyre gyro habit habitat
habitation hacienda had hade hadron hae haem haematoma hag haik haiku hail hailed hailer hailing hair haircare
haircut hairdo haired hairier hairnet hairpin hairy hake haku halal halation hale haled halide halm halo
halogen halon halothane halt halter halting halyard ham hamal hamartia hamate hame hamlet hamper hance hand
handbag handclap handed handgun handheld handhold handicap handier handily handing handle handler handwriting
handy handyman hang hangar hangdog hanged hanger hanging hangman hangmen hangnail hangout hangover hangup
haole hap haranguing harbor harboring hard harden hardened hardhat hardheaded hardier hardliner hardly hardy
hare harem haricot haring hark harked harking harl harm harmed harmer harmonic harmony harp harper harping
harpy hart hat hatch hatched hatcher hatching hate hatemonger hater hath hating hatpin hatred haugh haughty
haul haulage hauler haulier hauling haunch haunt haunter haunting hauteur have haven haver havering having haw
hawed hawing hawthorn hay haying head headed header headgear heading headland headline headliner headwind
heady heal healed healer healing health healthier healthily healthy heap heaped hear heard hearer hearing
hearken hearkened heart hearten heartening hearth heartland hearty heat heated heater heath heathen heathenry
heather heave heaved heaver heck hectic hector heder hedge hedged hedonic hegira heifer height heighten
heightening heir held heliacal helical heliotrope helipad heliport helium helm helminth helot help helped
helper helping helpline hem hematoma heme hemp hen henbane henge henry hent hep her herald herb herbivore herd
herded herder here herein hereon hereto heretofore hereunder hereunto herewith heriot herm hern hernia
herniation hero heroic heroine heron hetero heterotopia heth hetman hew hewed hewer hewing hey heyday hic hick
hid hidalgo hide hided hider hiding hie high higher highland highroad hight hike hiked hila hilt him hin hind
hinder hindered hinderer hinge hinged hinging hint hinter hinterland hinting hip hiphop hiragana hire hired
hireling hirer hiring hit hitch hitched hitcher hitching hither hitherto hive hiving hiya hoagie hoar hoard
hoary hob hobo hod hoe hoeing hog hogan hold holder holdover holdup hole holed holey holiday holier holing
holm holt holy homage home homer homey homily hominid hominoid hominy homonym honcho hone honer honey hong
honing honk honking honor honoring honour honouring hop hope hoped hopeful hoping hoplite hora horary horde
hormone horn hornet hornier hortatory horticultural horticulture hot hotel hotelier hothead hotheaded hotly
hotplate hotpot hough hour hove hovel hover hovered hovering how howdah however howl howler hoy huarache hub
hubcap hue hug huge huger huh hula hulk hulking hum humeral humeri humor humoral humour humph humpy hun hung
hunger hunk hunt hunter hunting hurdle hurdled hurdler hurl hurled hurler hurt hurter hurting hurtle hut hutch
hwan hyaline hybrid hybridity hydatid hydra hydrant hydrating hydration hydro hydroid hyena hyla hymn hymnal
hymnody hyoid hype hyper hyperemia hyperopia hypertrophy hyphae hypo iamb ice icecap iced ichor icicle icily
icing icon iconic iconographic icy idea ideation idem ideologue idiocy idiom idiomatic idiotic idle idled
idler idling idly idol idolater idolatry ignite igniting ignition ignoble ignominy ignorable ignorant ignore
ignoring iguana iguanodon ihram ilea ileal ileum ilia iliac ilium ilk image imagery imaginal imaginary imagine
imaging imagining imago imam imamate imbibe imbibing imbricate imbroglio imide imine imitate imitation imp
impair impairing impart impede impeded impeding impel impenitent imperil imperium impi impinge impinged
impinging implement implied implode imploded imploding implore imply import importance important importation
importer importunate importune impotence impotent imprint improbable impromptu improper improve improvement
improver impugn impugning impure impurity imputation impute inaction inalienable inane inanely inanity inapt
inaugurating inborn inbred incapacitating incarnating incendiary inch inched inching incinerate incinerator
incipit inciting incline inclined inclining include included incognito income incoming incorporating
incorporator increment incriminate incur indaba indecent indeclinable indent indentation indicate indicator
indicia indict indie indigene indigent indignant indigo indirect indirection indirectly indite indium
indoctrination indole indolent induce induced inducer inducing induct inductance inducting induction inductor
indulge indulged indult ineligible inept inert infer inferno inflow inflowing info infringe infringed
infringer ingle ingoing ingot ingrain ingratiating ingratiation ingroup ingrowing ingrown ingrowth inguinal
inhabit inhabiting inhalation inhale inhaled inhaler inhaling inhere inherit inheritance inheritor inhibit
inhibiting inhibition inhibitor initial initiate initiating initiation initiator ink inkblot inked inking
inkle inkling inlaid inland inlay inlet inline inly inorganic inotropic input inroad intact intake integer
integral integrand intend intendant intending intent intention intently inter interact intercom intercut
interdict interim interior interlace interline interlinear intern internal internecine internet interning
internment interpret interpreter intervene intervener intervening intervenor inti into intolerant intone
intoned intoning intracardiac intranet intrauterine intricacy intricate intrigue intriguer intriguing
introduction introit introvert intruding intuit intuition inulin inundate inundating inundation inure inured
iodate iodide iodine iolite ion ionic iota ipecac ipomoea irate ire irk irked irking iron ironed ironic
ironing irony itch itched itching item iterate iteration iterator ivy kab kadi kail kain kaka kakapo kaki kale
kali kalimba kamala kame kami kampong kana kanaka kantar kaon kapok kaput karakul karaoke karat karate karma
kart kat katakana kauri kayak kea kebab keck ked keg kelp ken kendo keno kent kente kep kepi kept ketene key
khaki khat kick kicked kid kiln kimono kin kina kind kinda kine kinematic king kingpin kino kip kit kitchen
kite kith kiting klong knead kneaded knight knighting knit knob knock knocked knocking knop knot koa koala
koan kob kobo koel koine kop kor korma koruna krait kraken krone kronor kudo kudu kukri kulak kuna kyanite
kyat lab label labeled labeling labile lablab labor laborer lac lace laced lacerate lacing lactate lactic
lacuna lacy lad lade laden lading ladino ladle ladled ladling lady laetrile lag lagan lager lain lair laird
lake lakh lam lama lamb lambing lame lamely lamer lamia lamina laminae laminar laming lamp lanai land landau
landed landing landlady landline landlord landman landmine lane language languid languor langur lanolin
lantern lanyard lap lapel lapin laptop lar larch lard lardy large largely larger largo lari lariat lark
larking laryngology late lated latency latent latently later lateral laterite lath lathe lather lathered lati
latino latrine laud laudatory lauded lauder laugh laughed laugher laughter launch launcher launching laundry
laureate laurel lava lavage lave laver law lawman lawmen lawn lay layer layman layout lea leach leaching lead
leaded leader leading league leak leakage leaking leal lean leaner leaning leap leaped leaper leapt learn
learner learning learnt leather leave leaved leaver lech lecher lector lecture lecturer led ledge leg legal
legate legation legato legend leghorn legible legion legit legitimate legitimation legman legume lehr lei lek
leman lemon lemony lemur lend lending lenience leniency lenient leniently leno lent lentil lento leone leonine
leper lepton let lethal lethe letup leu lev leva levator level leveled leveler levelheaded lever levered
levied levin levy ley liable liana liar liard lib libation libel libeling liber liberal liberate liberation
liberator libero libra lice licence licentiate lichen licit licorice lid lido lidocaine lie lied lieder lief
liege lien lieu lieutenant life lifeline lifelong lifer lift lifter ligand ligate ligation ligature liger
light lighter lightweight lignin ligure likable like likeable liken likening liking lilac lilo lilt lily limb
limber limbo lime limed limekiln limey liminal liming limit limitation limiter limn limnology limo limonene
limp limped limper limpid limping limply linage lindane linden lindy line lineage lineal linear linearly lined
lineman linemen linen liner lineup lingam linger lingered lingerie lingering lingo lingua lingual linguine
lining link linkable linkage linking lino linoleum lint lintel linter lion lip lipid lipoid lipophilic lira
lire lit lite liter literal literate literati literature lithe litigant litigate litigation litigator litre
liturgical live lived livelier lively liven livened liver liveried livery livid living livre loach load loaded
loader loading loaf loafer loafing loam loamy loan loanable loaner loaning loath loathe loathed lob lobar
lobate lobe lobelia lobo lobule local locale locatable locate location locator loci loco locomotor locum lode
loden lodge lodged lodger lodging loft loftier log logan loge logia login logo logon logy loin loiter lolcat
lone lonelier lonely loner long longan longboat longe longed longer longhair longhorn longing longingly lop
lope loped loper loping lord lorded lording lore lorica lorimer lorn lory lot lota loti lotion louche loud
louden lough lounge lounged lounger lounging loup loupe lour loury lout louver louvered lovage love loved
lovelier lovelorn lovely lover low lowbrow lowed lower lowered lowering lowing loyal luau lube lubed lubing
lubricant lubricate lubrication luce lucent lucerne lucid lucre ludic ludo lug luge lulu lumber lumberman
lumbermen lumen lumina luminal lump lumped lumpen lumping lumpy lunar lunate lunatic lunation lunch lunching
lune lung lunge lunged lunger lungful lungi lunging lungworm lunk lunula lunule lupin lupine lur lurch lurcher
lurching lure lured lurgy lurid luridly luring lute luteal lutetium lye lying lyre lyric lyrical mac macabre
macadam macadamia mace macho macro macron macula mad madam madame made madly madman madmen madrone maenad
mafia magdalen mage magenta magi magic magical magician magma magmatic magnate magnet magnetic magnetite
magneto magneton magnifier magnify magnifying magnolia magnum maharani mahatma mahout maid maidan mail mailbag
mailer mailing mailman mailmen maim maiming main mainline mainlining maintain maintained make making mako
malady malar malaria malarial male malice malign maligning malingerer malm malt malty mam mama mamba mambo man
mana manacle manage manager managing manat mandala mandarin mandate mandola mandolin mandrel mane manga mange
manger mangle mangler mangling mango mangy mania manila manlier manometer manor manta manteau mantel mantic
mantle mantra mantua manual manubrium manumit manure many map mar mara maraca marble marbling marc march
marched mare marge margin marginal marginalia maria mariculture marina marinara marine mariner maritime mark
marka marked marking marl marlin marly marmot mart marten martial martyr mat matador match matched mate mater
matey math mathematic matin matron mature mauger maul mauler mauling maun maund maw may maya mayday mayhem
mayo mayor mead meadow meager meagre meal mealie mean meaner meanie meaning meant meantime meany meat meathead
meatier meaty medley meg mega megafauna megalith megalomania meh meiotic mel melamine melange melanin melanoma
meld melded melding melody melon melt melter melton member meme memento memetic memo memoir memorial memory
men menace menage mend mended mending mene menhaden menhir menial meningeal menorah mentation mention
mentionable mentioned mentor mentoring menu meow meowing mercantile mercaptopurine mercer mere merely merengue
merge merger merging meringue merit merle merlin merman mermen met metabolic metabolite metanoia metaphor mete
meteor meteoric meteorite meteoritic meter metering meth methane methought metre metric metrication metro
metronome mew mewing mho mic mica mice micro microbe microclimate microloan micron micronutrient micturition
mid midge midget midgut midi midland midline midterm midyear mien mig mignon migraine mike miking mil milady
mild mildly mile mileage miler milia miliary milieu militant militate militia militiaman militiamen milk
milking milkmen milo milord milt mim mime mimed mimetic mimic miming minaret mince mincemeat mincer mind
minding mine mineable mined miner mineral mineralogy mingle mingled mingling mini miniature minibar minibike
minify minim minima minimal minimum mining minion minium mink minke minor mint minter minty minuet minute
minutemen minutia minutiae minyan mir mire mirin miring mirth miry mite miter mither mitigate mitigation
mitotic mitre mkay mnemonic moa moan moaner moaning moat mocha mock mocked mod modal mode model modeled
modeling modem modicum module moduli mog mogul mohair moi moiety moil moire moke mola molar mold molded
molding moldy mole molecular molecule moline molt molten moly mom moment momenta momentary momentum monad
monadic monarda monatomic monaural monde monetary money moneyed monger mongo mongol mongoloid mongrel monitor
monk mono monochromatic monochrome monocle monocot monodrama monody monogamy monogram monolayer monomania
monomer monomial monopole monotone monotonic monotony montage montane monte montero month monument mop mope
moped mopey moping mora moraine moral morale moray morceau more morel moreover morgue morn morning moronic
morpheme morphia mort mortar mortgage mortgaging mortgagor mortuary morula mot mote motel motet moth mother
motherland motherly motile motion motioned motley motmot motor motoring motorman motorway mould moulded
moulding mouldy moulin moult mount mountain mounter mourn mourned mourner mourning mouth mouthy mouton move
movement mover much mucilage mucoid mucor mud mug mule muley multi multicolor multicolour multicultural
multilevel multimeter multiple multiplier multiply multiracial mum mumble mump mundane muon mural mure murine
murmur murmuring murphy mut mutable mutagen mutant mutate mutation mute muter mutual myelin myeloid myeloma
myna mynah myrtle myth nab nabob nacho nacre nadir nae nag nah naiad naif nail nailed nailer nailing naira
naive name namely namer naming nana nance nanometer nanometre nap nape naphtha narc narcotic nard nark narky
nary natatorium natch nation natron nature natured naturopath naught naughty nautch nave nay neap near nearer
nearing nearly neat neaten neater neath neatly neb nebula nebulae nebular neck necked necktie necrotic nectar
nectarine negate negation negligence negligent negligible negotiate negotiation neigh neighing nematic
nematode neocon neoliberal neon neonate neoprene nepheline neral nerd nerdy nereid nerve nerved nervy net
nether neural neuralgia neuroma neuron neuter neutering neutral neutrino neutron never nevi new newel newer
newt newton niacin nib nice nicer niche nick nicked nicotine nictitating niece nigh night nightcap nightgown
nightie nightwear nihil nil nim nimble nimrod nine ninetieth ninety ninon ninth nip nipa nirvana nit nitrate
nitration nitre nitric nitride nitrite nitro nitrogen nitwit nob noble nobleman noblemen nobler nobly nobody
nock nocturne nod nodal node nodule noel noetic nog nohow noil nolo noma nomad nomadic nomen nominal nominate
nomination non nonagon nonbeliever nonce noncredit none noneconomic nonempty nonet nonfat nonfatal nong
nonlethal nonlinear nonmagnetic nonmember nonmotile nonpayment nonrandom nonthreatening nonunion nope nor
noria norland norm normal normed north norther northern northerner not notarial notate notating notation notch
notched notching note nothing notice noticed noticing notifier noting notion nougat nought noumenal noumenon
noun nova novae novel novena now nowhere nowt nth nuance nuanced nub nuclear nuclei nucleic nucleolar nucleoli
nucleon nuclide nudge nudged nudging nuke nuking numb number numen numeric nun nunatak nuncio nurture nurtured
nurturer nurturing nut nutation nuthatch nutria nutrient nutriment nutrition nyala nylon oaf oak oaken oar oat
oaten oath obedience obi obit oblate oblation obligate obligation oblige obliging obligor obliterate
obliteration oblivion oblong oboe obtain obtaining ocarina ocean oceangoing ocelot och ocher ochre octagon
octahedra octahedron octal octane octant octet octroi ocular oculi oculomotor ode odeon odium odor odour
oedema oenology oeuvre oft often oftener ogham ogive ogle ogled ogling ogre ohm oho oik oil oiled oiler oilier
oiling oilman oilmen oily oink ointment oka okapi okay oke okra old olden older oldie oleate olefin oleic oleo
oleum olid oligarch olio olive ology omega omen omentum omer omit omnipotence omnipotent onager once oncogene
one oneiric onetime ongoing onion online only ontic onto ontogenetic onya opal ope oped open opened opening
opera opine opined oping opining opinion opioid opt opted optic opting option optioning opuntia ora oracle
oracular oral orang orange orangutan orate oration orator oratorical oratorio oratory orb orbit orbital
orbiting orc orca orchard orchid ordain ordained ordaining ordeal order ordered ordinal ordination ordo ordure
ore oread oregano organ organic organon oriel orient oriental orientate orientation orienting origin original
originate originating origination originator oriole ormolu ornament ornamentation ornate ornery ornithine
orographic orphan ort orthodontia orthogonal orthographic orthotic orthotropic other otic otolith ouch oud
ought oui ounce our out outage outbid outdid outdo outdone outer outerwear outgo outgoing outgrew outgrow
outgrowth outgun outhit outing outlay outlet outlier outline outnumber outport outpour outpouring output
outrace outraging outran outright outrun outwear outweigh outwit outwith ova oval ovate oven over overburden
overburdened overdeveloped overdid overdo overdone overdrive overdub overeager overeat overhang overhanging
overlap overload overloaded overlord overnight overpopulated overpower overprint overt overthought overtime
overtly overtone overtop overture overturn overturning overview ovine ovoid ovulate ovulated ovule ovum owe
owed owing owl owlet own owner owning oyer pace paced pacer pacha pacing pack packaging packing pact pad padre
paean pagan page paged pager paging pagoda pah paid pail pain pained paining paint painter painting pair
pairing pal palace paladin palatal palate palaver pale paled paler paling palp palpable palpate palpated pampa
pan panacea panache panama panda pane paned panel paneled paneling pang panga panic panicle panoptic pant
panther panto pantomime pantomiming pantry pap papa papain papal papaya paper papered paprika par paragon
paragraph parang paranoia parapet parch parching paring park parka parkin parkour parky part partake partaken
participating participator parting partite partition parton pat patch patching pate paten patent path pathogen
patin patina patination patio patriot patrol patron pauper pavan pavane pave paved paving paw pawing pawn
pawning pawpaw pay payer payment payphone pea peak peaking peaky peal pealed pealing pean peanut pear pearl
pearling peart peat peba pec pecan pedal pedaled pedaling pedalo pedicab pedicel pedicle peg pekan peke pekoe
pelage pelican pelota pelt pelvic pen penal pending peneplain penetrant penetrate penetration peng penguin
penile penitent penitentiary penology pent pentane penury peon peony people peopling pep peplum peptone per
perch perdu peremptorily peremptory pergola peri pericope peril perimeter periphery peritoneum perlite
perpetual perpetuate perpetuated pert perv pervade pervaded pervert perverted pet petal petaled peter petered
petiole petit petite petition petrel petrol petunia pew pewter phaeton phage phalange phantom pharaoh phat
phenanthrene phenom phenomena phenomenon pheromone phew phi phial pho phobic phone phoneme phoney phonic
phoning phonograph phonographic phonon photic photo photograph photographic photographing photometer
photometry photon photonic piano pic pica pice picnic picot pictograph pictographic pie piece pieced piecing
pied pier pierce piercer piet pig pigeon piglet pigment pigpen pika pike pilch pile piled pileup pilfer
pilgrim pili piling pilot pimento pimiento pimped pimpernel pimping pimple pimply pin pincer pinch pinching
pine pineal pined piney ping pinged pinging pining pinion pink pinking pinko pinole pinpoint pint pinta pinto
pinup pinyin pinyon pion pip pipe piped pipeline piper piping pipit pipkin piranha pirating pirogue pit pita
pitch pitching pith pithy pitiful piton pituitary pity place placed placid placing plagal plage plaguing
plaice plaid plain plan plane planed planing plate plateau plated platelet plater plea plead pleaded pleader
pleat pleated pleb plebe plebeian pledge pledged plena plenum pliable plica plied plier plight plod plop plot
plough plover plow ploy plug plughole plum plume plumed plump plumped plumper plumping plunge plunged pluton
ply pock poco pod poe poem poet poetry pogo pogrom poi poignant point pointer pointing poke pokey poking poky
pol polder pole poled poling polio polite politer polo pom pome pomelo pomp pompano pompom poncho pond pone
pong ponging ponied pontine pony ponying pop popcorn pope popery popgun poplar poplin popover populate
populated popup porch porcupine pore pored poring pork porky porphyria porphyry port portage portaging portal
ported portent porter porthole portico porting portion portioning portrait portraiture portray portrayer pot
potage potato potent potentate pothead potholder pothole potholed pouch pouf pour pourer pouring pout pouty
pow power powerful practicing praetor praline pram prana prancing prang prat prate prating prawn pray prayer
preamp precentor precut predate predated predator prefer preflight pregnant preheat preheated prelate prelude
premier premiere premiering premium prenup prep pretence preterite preterm pretreated pretreatment prevenient
prevent preventer prevention preview prewar prey pricier pricing pride prided priding pried prig prim primary
prime primed primer primero primetime priming primo primp primped primping prince print printer printing prion
prior priority priory private privet pro proa probable probe probing problem procaine procreate proctor
proctoring procurator procure procurement procurer procuring prod product production prof profile profit
program prolate prole prom prominence prominent promo promontory promote promoter promotion prompt prompter
promptly pronation pronator prone prong pronghorn pronoun pronto prop propagate propagated propagating
propagation propagator propane propel propene proper property prophet propitiate propitiation proponent
proportion proportionate proportioning proprietor prorate proration prorogation prorogue proroguing protean
protein protomartyr proton protonic prototype protract protractor protrude protruded prove proved proven
prover proverb proving provolone prow prowl prowler prude prune pruned pruner pruning prurience prurient pry
prying pub pubic public publican puca puce puck pud pudgy puerile pug puke puking pul pula pule puli puling
pulp pulped pulping pulpit pulpy puma pump pumped pumper pumping pun pundit pung pungent punk punt punter
punting puny pup pupa pupae pupal pupate pupil pure purer purgation purge purged purging purine puritan purity
purl purlin purling purloin purloined purloining purple purport purported purporting purpura purview put pwn
pwning pya pye pygmy pylon pylori pyre pyrene pyridine pyrimidine pyrite python rabid race raceme racer racial
racier racing racy radar radial radian radiant radiate radiator radical radio radioing radioman radome radon
raft rafter rag raga rage rager ragi raging raglan ragout ragtag ragwort rah raid raiding rail railcard
railing raiment rain rained rainier raining rainmaking rainout rainy rake raked raki raking rale ram ramble
rambling ramekin ramen ramie ramp ramping ramrod ran ranch ranching rancho rancor rancour rand random randomly
rang range ranger ranging rangy rant ranter ranting rap rapt raptor rare rarebit rarely rarer raring rarity
rat rata ratan ratbag rate rater rath rathe rating ratio ration rationed rationing raw rawer ray rayon reach
reached reacher reaching react reactance reactant reaction reactor read reader readier readily reading
readopted readout ready reagent real realer realgar realign realigning realm realty ream reamer reaming reap
reaped reaper reaping rear rearing rearm reata reave reaver rebate rebel reborn rebuild rebuilt reburied
rebury rebut recant recap recapture recapturing recede receded receipt receive received receiver recency
recent recently recharge recharger recline reclined recliner recode recoded recoil recoiled recolor recompute
recon recondition record recount recover recovered recovery recreate recreation recruit rectal recti rectitude
recto rector rectory recur recurve recurved recut recycle recycled recycler red redbud redcoat rede redeliver
redelivery redevelop redeveloped redhead redheaded redid redirect redirection redline redlined redlining redo
redoing redone redouble redoubled redound redrew redtop reduce reduced reducer reduction ref refer refile
refine refiner refinery refining refit reflow refold refolding refound refrain refraining refuel refueling
refuge refund refunded refunding refute regain regaining regal regale regaled regalia regaling regather
regenerate regeneration regenerator regent regime regimen region regional regnal regnant rego regret regretful
regrind regrow regrowing regrown regulate regulated regulator rehear reheard rehearing reheat reheated rehire
rehired rehiring reify reifying reign reigning rein reined reining reinterpret reiterate reiteration relate
related relaunch relaunching relay relearn relearning relegate relegated relent reliable reliant relic relict
relied relief relieve relieved reliever relight religion relined relining relive relived reload reloaded
reloading relocatable relocate relocation rely relying remain remaining remand remanding remanent remap
remember remind reminding remit remnant remora remortgage remortgaging remote remoter remount remove remover
renal rename renaming rencontre rend rending renege reneging renew renewal renewing renin renounce renounced
renovate rent rentable rental renter rentier renumber renunciation reorg reorient reorientation rep repave
repaved repeal repealed repeat repeated repeater repel repent repertoire repertory replete reply repopulate
repopulated report reportage reported reporter reprieve repro reprove reproved reptile republic repute reputed
reran reread rereading rerecord reroute rerun retable retail retailer retain retainer retaining retaliate
retaliatory retard rete retention rethought reticle retie retire retirement retold retort retorted retrace
retract retractor retrain retread retreat retreated retrial retrieve retriever retrieving retro retrofit retry
retune return returnable returner returning retype reunify reunifying reunion rev reveal revealed revel
reveled reveler revenant revenge revenger revenging revenue reverb revere revered reverence reverent
reverently reverie revering revert reverted review reviewed reviewer reviewing revile reviled reviling revive
revived reviver reviving revolt revolute revolution revolve revolver revue rewind rewinding rewire rewired
rewiring reword rewording rewound rewrite rewrote rhea rhetor rheum rhino rho rhodamine rhodonite rhubarb
rhythm ria rial rialto riata rib rice riced ricer rich richer rick rid ride rider ridge ridged ridging riding
riel rift rig rigatoni right righter righting righto rigid rigidity rigmarole rigor rigour rile riled riling
rim rime rind ring ringed ringer ringing ringlet rink riot rioter rioting rip ripe ripen ripened ripening
riper rite ritual rive riven river riverbed riverine rivet riveter riving riyal roach road roadhog roadie roam
roamed roamer roaming roan roar roaring rob robe robin robing robinia roble robot roc rock rocked rocking
rococo rod rode rodent rodeo roe roentgen rogation roger rogue roil roiling role romaine roman romeo romp
romper romping ronde rondeau rondo rope roped roper ropeway roping ropy rort rorting rot rota rotary rotate
rotated rotating rotation rotator rotatory rote rotenone rotifer rotor rotund rotunda rouble rouge rough
roughen rougher roughing roughy rouleau round rounding roundworm rout route router routine routing rove roved
rover roving row rowan rowdier rowed rower rowing royal rub rubato rube rubel ruble rubric ruby ruche ruched
ruching ruck rucking rude rudely ruder rue rued rueful rug rugby rugrat ruin ruination ruined ruing ruining
rule ruled ruler ruling rum rumba rumble rumbler rumen ruminal ruminant ruminate rumor rumour rump rumple
rumpled run runabout rundle rundown rune rung runt runty rupiah rupture ruptured rupturing rural rut rutabaga
ruth rutile rya rye tab tabard tabernacle tabla tablature table tableau tablet tabor tabular tabulate
tabulation tabulator tace tach tache tachograph tacit taciturn tack tacking taco tact tactic tactician tactile
tad tael taenia tag tahini tahr taiga tail tailbone tailcoat tailgate tailor tailrace tain taint tainting
taipan taka take taken takeout takin taking tala talc tale taler tali talion talk talking talon taluk tam
tamari tamarin tamarind tambour tame tamed tamer tamp tan tana tang tangent tangerine tangier tangle tango
tangy tanh tantamount tanto tantra tantric tantrum tap tape taped taper tapered taping tapioca tapir tar tardy
tare targe target tarn tarnation taro tarot tarp tarpon tartan tartar tartaric tarter tartly tartrate tarty
tat tatami tater tau taught taunt taunting taupe taurine taut tautly tavern taverna taverner taw tea teabag
teacup teak teal team teapot tear tearaway tearful tearing teary teatime ted tektite telamon telemetric
telephoto teleport telethon telfer telic telnet temblor temerity temp tempeh temper tempera temping tempo
temporary tempt temptation tempter tempura ten tenable tenant tenantry tend tendance tending tendon tendril
tenement tenet tenge tenia tenon tenor tenpin tent tentacle tenter tenth tenting tenure terabit teredo terete
terf term terminal termini termite termly tern ternate tertian tertiary tetany teth tether tethered tetra
tetracycline tetrad tetrameter tetrode thaler than thane thar that thatch thatched thatcher thatching thaw
thawed thawing the theater theatre theca their them thematic theme themed then theocratic theorem theory there
thereat therefor therefore therein thereon thereto theretofore thereunder thereunto therewith thermae thermal
thermoelectric thermometer thermometry theropod theta thew they thick thicken thickened thief thieve thieving
thigh thin thine thing think thiol thiourea third thirdly thirtieth thirty thither tho thole thong thoracic
thorium thorn thornier thoron thorough thorp thou though thought thread thready threat threaten threatening
threnody threonine threw thrice thrive thriving throat throaty throb throne throned throng thronging through
throughout throughput throw thrower throwing thrown thru thrum thud thug thulium thump thwart thy thyme
thymine thymol tiara tibia tibial tic tical tick ticked ticktock tidal tidbit tide tidied tidier tiding tidy
tidying tie tied tier tierce tiered tiger tight tighten tightening tighter tightrope tightwad tiki til tile
tiler tilt tilth timber timbre time timely timeout timer timetable timid timothy timpani tin tincture tinder
tine tinea ting tinge tingle tinier tinpot tint tinting tiny tip tiptoe tiptop tirade tire tired tiring titan
titanate titania titanic titanite titbit titch titer tithe tithed tithing titi titian title titmice titrate
titrating titration titre titular toad toady toadying tod today tody toe toed toehold toeing toenail toft tofu
tog toga together toil toile toiler toilet tola tolan tolar told tole tolerant tolerantly tolu toluene
toluidine tom tomato tomcat tome ton tonal tone tonearm toned toner tong tonga tongue tonguing tonic tonight
toning tonometer tontine tony top topcoat tope topi topiary topic topnotch topographic tor torch torched
torching tore toreador torero tori torment tormentor torn tornado toroid toroidal torpedo torpor tort torte
torture tortured torturer torturing tot total totaled tote toted totem toting toucan touch touching tough
toughen tougher toughie toughing tour tourer touring tournament tourney tout touting tow towed towel tower
towered towing town townie towpath toy toying trace tracer tracery trachoma tracing tract tractate tractor
trad trading tradition tragic tragical trail trailer train trainer training trainmen trait traitor tram
tramcar tramline tramp tramway trap trauma trawl tray treacle treacly tread treader treadle treat treatable
treated treater treatment treaty treble trecento tref trefoil tremble trembler tremolo tremor trend trendier
trendy tret trey triable triad triadic triage trial triangle trice trichome triclinic tricolor tricolour
tricorn tricorne tricot tricyclic tried trier trig trigon trigonal trigram trilateral trilinear trim trimaran
trimer trimeter trine trinity trio triode trip tripe triple triply tripwire trireme trite tritium triton
triune trivet trivia trocar trochaic troche trod trogon troika tromp trompe tromping trona trope trophic
trophy tropic trot troth troubadour trouble trough trounce troupe trouper trout trove trover trow trowel troy
truant truce truck trucking trudging true trued truelove truer trug truing truly trump trumpery trumpet
trumpeter trumping truncate truncating truncation truncheon trunk trunking truth truther try tryout tuatara
tub tuba tubal tube tuber tubercle tubing tubular tubule tufa tuft tug tui tuition tulip tum tumble tumbler
tumid tumor tumour tumuli tumult tun tuna tunable tundra tune tuneable tuner tuneup tunic tunicate tuning
tupelo tuple turban turbid turbidity turbo turbulent turd turf turgor turkey turmeric turmoil turn turnabout
turncoat turndown turner turning turnip turnout turnover turntable turpentine turtle tut tutelage tutor
tutored tutorial tutoring tutu twain twang twanging twentieth twerp twig twilight twin twine twinge twining
twirl twit twitch twitching two twofer tyg tying type typewriter typo tyre tyro udo ufology ugh uglier ulcer
ulcerate ulema ulna ulterior ultima ultimate ultimatum ultimo ultra ultralight ululating umbel umber umlaut
ump umpire umpiring unable unaided unalienable unbeaten unbeliever unbend unbending unbent unbolt unborn
unbridled unburden unburdened unburied unburned unburnt uncap uncaring uncertain uncertainly unchain uncial
unclad uncle unclean unclear unclench unclog uncoil uncoiled uncoiling unconcern unconcerned uncork uncorking
uncountable uncover uncovered uncrowded unction uncured uncut undecidable undecided undeniable undependable
under undercoat undercut underdog underfed underflow underfunded underfunding undergo undergoing underhand
underhanded underlie underling underlining undertow underwing underwire underwired undid undine undivided undo
undoing undone undue undulate unduly uneaten unemployed unemployment unending unengaged uneven unevenly unfed
unfit unfold unfolded unfolding unfounded unfruitful unfunded unfurl unfurling unglued unguent unguided unhand
unhatched unhindered unhinge unhinged unhitched unhurt uni unicorn unifier unify unifying unilateral
unilingual unimpeded unimportant union unit unitary unite uniting unity unkind unlabeled unlaced unladen
unlearn unlearning unlined unlit unlived unlovely unmentionable unmet unopened unpack unpacking unpaid
unproven unreached unread unready unreal unreduced unregenerate unreliable unrelieved unripe unripened unruly
untaught untenable unthought untie until untimely untiring unto untreatable untrue unveil unveiling unwatched
unwed unwind unwinding unworn unwound unwounded unyielding upcoming updating updo upend upended upending
upheaval upheld uphold upholder upland upload uploaded upon uprating upright upriver uproar uptake uptempo
uptight uptown upturn uracil uranyl urban urbane urbanity urchin urea uremia uremic ureter urethane urge urged
urgent urging uric urinate urinating urination urine urn urticaria ute uteri uterine utile utopia utricle uvea
uvula vagal vain vair vale valet valor van vane vang vape vaped vaping vapor vapour vat vav veal veg vegetal
vegetate vegetated vehicle veil veiled veiling vein veined veining veiny vela veld velum vena venge venom vent
venter ventre venture venturing venue verb verdin verdure verge verged verger verily vernier vertu vervain
verve vervet very vet veter veto via vide video videoed videoing vie vied vier view viewed viewer viewing
vigor vigour vile vilely vina vine vinery vino vintner vinyl viol violin viper vire vireo virile virion virtu
virtue virulence viva vive vivid vividly voe vogue void voided voile voiture vole volition volt voluble volume
volute volution vomer vomit vote voted voter vow vowel vulgate vulture wad wadi wading wag wage wager wagering
waging wagon wahine wail wailer wailing wain wait waiter waiting wale waling wampum wan wand wander wandered
wanderer wane wangle waning want wanting wapiti war ware warhead waring warn warning warp warpath warping wart
warthog wartime warty wary wat watch watched watcher watching watchtower waw way weal weald wealth wean
weaning wear wearer wearing weary weather weathered wed wedge wedged weigh weighing weight weightier weighting
weir weird weirder weirdo weld welding welt welter welterweight welting wen wench wend wendigo wending went
were werewolf wert wet wether wetland whale whaler whaling wham what wheal wheat whelp when where whereat
wherein whereon whereto wherever wherewith whet whether whew whey which whichever while whiling whim whimper
whin whine whiner whinge whinging whining whip whir whit white whiteout whiter whitey whither who whoa whoever
whole wholegrain whom whomp whop whup why wide wider widget widow widowed widower width wield wielding wiener
wife wig wigeon wight wigwam wild wilder wildflower wildfowl wilding wildling wile wilful wiling wilt wimp
wimpy win winch winching wincing wind windage winded winder windflower windier windigo winding window windowed
windowing windrow wine wing winged winger winging winglet wingtip wining wino wipe wiper wiping wire wired
wiring wiry wit witch witching wite with withal withe wither witherite within withing without withy wive woad
woe woeful wog wold wolf wolfed won wonder wondered wonderful wondering wont wop word wording wore world worm
worming worn wort worth worthier wot would wound wounded wounder wounding wove wow wowed wowing wraith wrangle
wreath wreathed wren wright wring wringer wringing writ write writer writhe writhed writhing writing wrong
wrongdoer wrongdoing wronger wronging wrote wroth wrought wrung wry yah yak yam yamen yang yap yard yardarm
yare yarn yaw yawp yea yeah yean year yearly yearn yelp yelped yelping yen yeoman yeomen yep yer yet yeti yew
yid yield yielded yielding yin yip yob yod yodel yodeling yoga yoghurt yogi yogini yogurt yon yoni yore you
young younger youngling your youth yuan yuk yule yum yup yurt`.split(/\s+/));
