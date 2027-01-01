// Spelling Bee word lists, built from the SCOWL word lists (via the MIT-licensed wordlist-english package).
// Seven different letters, then the letter every word must use. The first 60 are daily puzzles; the rest are extras.
const beePuzzles = `aenorty-n agimnrt-t aeilmnr-n acilnov-a adinory-r abclnoy-a abeklnt-l aehlnpt-p afilnot-f abinorw-r cdenorw-w
acelnru-n bcdeilr-i eoprtvy-p acinrtu-t degiloy-l eilmptu-i efginor-f aelnrtx-n aghilrt-i alnorwy-o acehmnt-n
deimprt-m acilopt-a belortu-u acehilm-a eginrty-g ailmort-m ceinopt-c adefilt-f bdehort-d acemnor-m acdehtw-t
cdelopu-l acegorv-e ceinprx-i aelntuv-t degnoru-o bceimno-e adeiknp-p cdeilnu-c acginor-o deghilt-d cdeirtv-t
denrtuw-d aefhmrt-m eimortv-m abimnot-i filoprt-p acfilry-a acdenou-e ehmnotw-e ablopry-l cdeinov-v aegnrtu-u
agilnru-g eflmory-o aemnpty-e aeprtxy-p cehiort-h acdeghr-c imnorty-o abdilor-d defmnru-f abdegir-b deloprx-r
celrtuy-r ablmnor-r adehiln-l ceilotv-v efnortu-u acdehiv-d abeklmr-b adeflru-u deioprv-v abderty-y acdefin-f
adekmrt-k adegrtx-g aegintv-v acelnow-c cenortv-v cdnortu-u aeilrty-y cegilnt-g acdinot-c acgimnp-g abcekpr-k
bghortu-h aehilpr-h eknortw-w dehirtw-h aeglruy-y abeirtu-b abcelrt-b adehntu-h abcdeln-b einrtvw-w abdeorw-w
deilorw-w bdeglno-n deijnru-n adeimnx-n acdilnr-i adefhor-a aegimnz-m aflmoru-a delmopy-p aeloprv-a aegimry-e
ceiprtu-p celmopt-l cefkorw-r ainortv-o cefhlru-e cdemnot-m eilnotu-e acdeotv-t aeimprv-r acehipt-p`.split(/\s+/);

// Familiar words. These set the target score and appear in the answers.
const beeWords = `abbey abide able abnormal aboard abroad accent accept acclaim ache achieved acid acidic acne acre acrylic
acted action added addict addiction adhere adore adored advice advocate advocated afar affair affiliate
affiliated affiliation afford afforded afloat aftermath again aged aggregate agree agreed ahead aide aided
aiming airing airline alarm alien align allergy alley allied allow allowance alloy ally alpha alright
alternate amazing amber ambition amen amend amended ammonia android angular animal animation ankle annex
annexed announce announced annoy annual antenna anthem anyone apart apex apparel appeal appear appetite apple
apply approval approve arcade arch archer arctic area arena argue arguing arid armour arranging array arrive
arrow artery artillery atom attach attached attachment attain attempt attentive attic attorney attract
attribute aunt aura avenge average aviation avid award awarded aware babe baby back backpack bacon badge
badger baggage bait bake baker balance balanced balcony bald bale ball ballad ballet balloon ballroom balm
banana band bane banned barbarian barbed barber bare barge bark barn barrage barred barrel barrier batter
battery battle bead beak beam bean bear beard bearded bearer beat become been beer beetle begged beige bell
belong belonged belt bend berry beta betray betrayed better beware bible bidder bigger bill billboard billed
bird bite bitter blade blame bland blank blanket bleak bleed blend blended blond blonde blood blue blur board
bold bond bonded bone boon booth border bored born borough borrow borrower both bothered bought bout bowed
brace bracelet brag brain brake bread break bred breed breeder brew brewer bribe bridal bride bridge brigade
broad brood broom broth brotherhood brought brow brown brute bubble bulb bull bullet bureau butler butter
cable cache caffeine cage cake calf call calm came camel camera cameraman campaign campaigning camping canal
cancel cancer candid cane canned canning cannon cannot canoe cant canyon cape capital capitol card cardiac
cardinal care cared career cargo carry cart carve catch cave cedar ceiling celebrate celery cell cello cement
cemented cent cerebral chance chant charge charged charger chat cheap cheat cheated cheddar cheer cheered
cheerful chef chemical chip choice choir cider circle circuit citation cite cited citing civic civil civilian
claim clap clarify claw clay clean cleaner clearance cling clinging clinic clinical clone cloud clown clue
coal coat coated coconut code coded coin cola cold collect collective colon colonel colonial coma combine come
comet comma commence commenced commencement commend commended comment commented commerce common compel
complete conceal conceive conceived concept conception condemn condemned condition conduct conductor cone
connect connection contact contain content contention continent contour convened convenience convent convert
converter convince convinced cooker cool cooled cope core cork corn cotton could count couple coupled court
cove cover coverage covert coveted coworker crab crack cracker crane crave cream credible credit credited
creed creek creep crew cried critic crochet crow crowd crowded crown crowned cruel cruelty cuddle culture cure
curl curly curry curtain cutter daddy dagger dairy dance danced dare dared dark darker darn data date dated
dead deadline deaf deal dean dear death debt decade deceive deceived decide decided decline declined decree
deed deem deemed deep deeper deeply deer defeat defeated defence defend defended defender deferred defiance
define defined degrade degraded degree delete deleted delight delighted demand demanded demon denial denied
denim denounced dent depend depended deploy deployed deprived derive derived detached detect detected
detective deter deterrent device devoid devote devoted dial diary dice died diet digit dime dine diner dinner
dipped dire direct directed directive dirt dive diver divert diverted divide divided dividend divine dodge
doll dollar dolly dome done donor doodle doom doomed door dope dotted dove down downed drag dragged drain draw
drawer dread dreaded dreadful drew dried drill drilled drive driver drone drop dropped drove drown drowned
dryer dual dude duel duet duff dull dwell dyed each eager eagerly earl early earn eaten echo economic eddy
edge edged edible edit edited eerie either elder elect electing elective elephant elevate elite email embark
emblem emerge emit emitted empire employ employed employee emptied empty enable enabled enact enamel encoded
ended endowed endure endured enemy energy engine engineer engineering enhance enhancement enter entered
entering entry epic erect erected eroded error etched eternal ethic evade evaluate even evening event eventual
ever evicted evidence evidenced evil evolve exaggerated examine examined experience expert expire explore
explored explorer extant extent external eyed face faced facial fade faded fail failed faint fair fairly fairy
fall fame fare farm farmer fatal fate fear feared fearful feat feed feeder feel feet fell felt fence fender
feud fewer fiddle field file filed fill filled final finance financed find fine fined finer finger fire firing
fitted flair flat flea fled flee fleece fleet float floor flop flora floral foam foil folly font fool foot
force fore forehead foreign foreigner forge forging fork form formal former formerly formula fortune four
fourteen frail frame fraud free freed freeing fringe frog from fuel full fuller fund funded future gadget gain
gaining gallery game gamer gaming gamma gang garage garbage gate gauge gave gear geared gene genetic genie
genre gentle geology getting giant giggle giggling ginger girl give given giving glaring glee glen glide godly
going gold golden gone good gore gorge grab grabbed grace grade graded grader grain grant granting grave great
greater greed green greet greeted greeting grey grief grill grin grit gritty groove ground grounded guarantee
gutter hail hailed hair hall hammer hand handed handle handled happen happier hard harder harm harp hatch
hatched hate hated haunt haunted head headache headed header headline heal healed healer heap hear heard heat
heated heath hectic hedge heed heel heir held help helper hence herd here hero heroic hide high highlight
highlighted hill hire hired hitch home hometown hood hooded horror hotter hour hunt hunted hurt iced icing
icon idea ideal ideology idle idol ignite ignoring image imagery imagine imaging imagining imitation immigrant
immoral immortal inaugural incidence inclined include included income inconvenience indeed index indexed
indication indoor induce induced infant inferior inferno inflation info inhale initiating initiation
initiative injure injured inland inlet inner inning innocence innocent innovation intact integer integrity
intelligence intelligent intent intention interview interviewer into invent inventing inventive invitation
invite inviting invoice iron ironic irony irritating irritation itch item karate karma keep keeper kettle
kidnap kidnapped knew know known label labelled lace laden lake lamb lame lance land landed lane lantern
laptop largely late lately latent laurel lava layer leach lead leaf leak lean leaned leap learn learnt leave
lecture lecturer ledge left legally legend legged lend lent letter letting level liar licence lied lieu life
lift lifted light lily lime limit limp line linear lined linen liner lining literally literary little live
load loaf loan lobby local locally lodge lodged loft logged logo lone long loom loop loot lord loud love lower
lowered lowly loyal lunar lung lure magazine magic magician maiden mail main maintain maintaining maize make
maker malaria male malice mall malt mammal manage managing mania manned manner manning manor mapping marble
mare marine marital mark marked marker market marketed marriage martial mate mating matte matter maze meal
mean meaning meant meat median meek meet melt member memo memoir memory menace mend mere merge merger merit
merry meteor meter methane metre metro mice midterm migrant migrating mile militia mill mind minded mine mined
miner mineral mini minimal mining minor minority mint mirage mirror mitt moan mode modem moment mommy monitor
mood moon moral more moreover mortal motel motion motive motor move movie multiple nagging nail nailed naive
name named naming nanny narration narrator narrow narrowly nation native nature naval navigate navigating near
nearer neat need needed needle negative neglect negligence negligent neon nerd nerve network neural neutron
never newer next nice nicer niece nine nineteen noble nodded node nomination nominee none noodle noon norm
normal notation note notice notion noun novice nuclear null nurture nylon obtain occur ocean oddly offer
offering oily older olive once ongoing onion only onto opera optic optical oral order ordered ordinary organ
organic origin other ought ounce outdoor outer outlet outline oval oven over overall overlap override overt
overtime owed owned owner pace pacing pack packer paid pain pair pale palette panda panel paper paperback
parallel park parole part party patch patent path pathetic patio patty payment payroll peace peach peak peaked
pear pearl peck peek peel peeled peer pence penny people pepper perimeter peripheral permit permitted peter
petite petty picnic picture piece pierce pike pile pill pilot pine ping pink pinned pipe piping pitch plan
plane planet plant plate play plea plot poem poet poetic poetry polar pole political poll polo pool poor
poorer poorly pope popped poppy pore port porter portfolio potato potter pottery poverty pray prayer premier
prepare pretext prettier pretty prey price prime primer prince prior probably profit proof prop propelled
propeller proper property prototype prove proved provide provided provider puddle pull pulled pulp pupil
puppet pure rabbit raccoon race raced racer racial rack radar radical radio rage raging raid rail railing
railroad rain rainbow raining rainy rake rally ramp rang ranging rant rare rarely rarity rating ratio rave
reach reached read reader ready real reality really realty rear rebate rebel receipt recharge recipe recite
recover recycle redeem redeemed reef reel refer referee referendum referred referring refine refining reform
refund regard regarded regent reggae regime regret regretted regularly rein reindeer relay relied rely remain
remake remark remarkable remarked remember remote remove render rendered renew renewed rent rental rented
renting repair repay repeal repeat report reporter retake retire retired retiring retrieve retrieved return
returned reveal revert review reviewer revive revived reward rewarded rewrite rhetoric ribbon rice rich richer
ridden riddle ride rider right ring ringing riot ripe rite river road roam roar roaring robbed robin rock
rocker rode rodeo rogue role roll rolled roller roman romance roof rooftop room root rooted rope rotation
rotten rough round rounded rounder route router royal rubber rude ruin ruined ruining rule ruled ruler ruling
runner running rural table tablet taco tactic tactical tagged tagging tail take tale talent talk tall tape
taper target targeted tattoo tattooed taxpayer teach team teammate teen teeth tell teller telling temp temper
tempered temple tempted tenant tend tended tender tent tentative tenth term termed than that thee their them
theme then there thigh third thorough thou though thought three threw thrill through throughout tide tied
tiger tight tile till tilt tilted time timed timer timid timing tire tired tiring title titled toad toilet
toll tomato tone tonic tool tooth topic topical torch torn torture total tough tour tower town trademark trail
train training trait traitor trap tray treaty treble tree trek trend trial tribe tribute tried trigger
triggering trim trimmed trio trip trouble trough trout truce true truly truth trying tube tuna tune tuned
tunnel turf turn turned turner turnout turtle tutor tweet twin twitter tying type typo tyre ugly uncle unclear
uncut under underdog undergo undergone underground underwent undo undone undue unit unite unreal untrue upper
urge urgent urging urine utter valve vampire vanilla variation vault vector vegan veggie vein vent verdict
verge vice video view viewer villa villain vine vintage violet viper vivid vocal voice voiced void volcanic
volcano voodoo vote voted voter wardrobe ware warn warrior watch watched watt wear weed week weird weirdo well
went were what wheat when where whether white wide wider widow width wild will wine winner winter wire wired
with withdrew woke woken women wonder wondered wood wooded wooden wool word wore work worker workforce world
worldwide worn worried worry wreck write writer written wrote yard year yearly yell yelled yield`.split(/\s+/);

// Less common words. These are accepted and score points, but nobody is expected to find them.
const beeBonusWords = `aalii abaca aback abate abba abbacy abeam abed abele abet abetter abider abirritate ablate abler ably
abomination aboral abrade abraded abrader abreact abri abridge abridged abridger abut abutter acacia acari
acarid accede acceded accedence acciaccatura accidie aced acedia acerb acerbate acerber acetate ached achene
acidified acidotic acing acini acme acned acnode acorn acreage acred acrid acrylyl actable actin actinia
actinic actinoid actinon acyclic acyl adage addable addend addenda adder addle addled adduce adduced adenine
adhered adherer adman admen adorer adorn advocaat adware aecia aedile aeon aerially aerie aero afeard affiance
affianced affiant affinal affine affined affray afield afoot afore afoul aftie afto agama agamic agar agate
agave agee agentive agger aggie aggrade aggraded aggregated aggro aging agio agita agitating agley agma agnail
agog agon agonic agora agorae agrarian ague ahem ailed ailing airbag airbed airier airily airliner airmail
airman airmen airt airtight airting airy akee alae alanine alar alary alate alba albata alcaic alchemic
alchemical aldol aldrin alee aleph alertly alfalfa alfilaria alga algal algin alicyclic alidade aliened
alienee alight aligning alkane alkanet alkene allay allele allelic allheal allodial allot allover allude
alluded allure allured alluring allyl aloe aloft aloin aloof alow alpaca alterable alterant alternant alto
aludel alula alum alveolar amah amain amandine amanita amatol amaze ambit amble ambler ament amerce amice amie
amimia amine amino ammeter ammine ammo amnio amnion amoral amour ampere amrita anabaena anaclinal anaconda
anadem anaemia analemma anathema anatto ancilla ancon ancona andiron anear anelace anele aneled anemia anemone
anent angina anginal angling angora aniconic anil anile aniler anilin aniline anima animating animato anime
anion anionic anklet anlace anna annal annatto anneal annealed annealer annelid annotate annotation annotator
annuitant annul annular annulate annulet annulling anoa anode anodic anoint anon anta antacid antarctic ante
anteater antenatal antennae antennule antetype anti antiaging antiar antic anting antinomian antivenin antler
antral antre anuran anvil aorta apace apache apatetic apathetic apatite apeak aped apeman apemen apery aphelia
apian apical apiece aping apnea apolitical apollo apoptotic appal appall appealer appel appellant appellate
appellee append appended applet approver apter apteryx arable arak arapaima araroba arbiter arbitrate arbor
arcaded arcana arcane arced arched ardeb ardor areal areca areola areolae areolar areole argal argali argil
argon arguer argyle aria aright aril armet armful armiger armilla armor armorer armorial arnica aroid aroma
arrack arraign arraigning arrant arrayed arrear arrearage arroba arrowed arrowwood arrowy arroyo arthralgia
artily arty arugula arum arvo aryl ataman ataractic atilt atlatl atman atoll atone atoner atonic atony atop
atria atrial attaining attaint attainting attar attenuant attenuate attiring attorn attractable attractant
attributer attrit attrition attune auger augur augural auguring augury aural aurally aurar aureate aurora
auroral aurum auteur avadavat avail avaunt avenging aver averral avian aviate aviating aviator avion avionic
avocet awardee awed axeman baaed baba babbitt babble babbled babbler babel babied babier baboon baccarat
baccate baccy backbreaker backer backpacker badder baddie bade badged badgered badland bael bagged bagger
baggie baggier bairn baiter balata balboa balded baled baleen baler balk balker ballade ballata ballboy balled
ballon bally balneal bambino banal banally banc bandana bandanna banded bani banian bankable banyan baobab
barb barbate barbel barbell barbellate barbered barberry barbet barbette barbie barbiturate bard barde bared
barer barged barite barkeep barkeeper barker barm barman baron barrack barraged barratry barre barret barrette
barretter barrio barroom barrow barter barterer barye baryta bate bateau batt batterer battier battler battue
batty bawbee bawd bayard bayberry bayed beaded beadier beadle beady beaker beanball beaned bearable bearberry
bearcat bearwood beatable beater beau beaut bebeeru beck bedabble bedded bedder bedel bedew bedewed beebread
beekeeper beerier beery beet beggar beggared begird begirded begone belie belied bellbird belle belled bellied
bema bendable bended benne berate beret berg beriberi berk berm berretta berried berthed betel betrayer
betrothed betta bettered bewared bibb bibber bice bide bield bielded bier biggie bile billiard bine binman
binmen biome biota biotin biradial birded birder birdie birdied biretta birl birled birr birred bitartrate
biter bitt bitterer bittier blab blabbed blabber bladed blamable blameable blamer blare blat blatant blate
bleaker blear bleat bleb bled blende blob bloop blubber bluebell bluebottle bluer bluet blurb blurt boar
bobbed bobbin boccie bode boded bola boll bollard bolo bombe bonbon bonce boned bong bonged bongo bonito bonne
bonobo booed boohoo boohooed boondoggle boondoggled boong boor booted bora bordered borderer boron borrowed
bough boule bour bower bowwow boyla brabble bracer bract bracteate brad brae bragged bragger braid braided
braider bramble bran brat brattier bratty braw brawer brawn bray brayed brayer breaded breakable breaker bream
brede bree brei brewed briar bribed briber bridged bridle bridled brie brier brig brigadier brill brio brit
broadbill brolly bromal brooded brooder bruit brut bruter bubba bubbler bubo buhr bulbul burble burbot buret
burette burgh burier burl burr burrier burro buteo butte butterbur butterier butut byplay byre byte cabal
cabana cabaret cabbed cabby caber cabled cablet cabob cabretta cacao cached cachet cacti caddie caddied cade
cadence cadenced cadet cadge cadged cadger cadi cadre caeoma caff caged cager caging cain caird cairn calcar
calcic calcific calcify calcitic caliche calicle calico calla callable callboy callow calpac camail camellia
cameo cameramen cancan cancelable canceler cancellable canceller candida caned canella caner caning canna
canner cannoli cannonade cannonaded cannonball cannoned cannoning cannula cannulae cannular canny canoed
canola canon canonic canonical cantata canteen cantina canto canton canula capacitate capita capitate capo
capping caracal caracara carat carded carder careen careener careered carer carina carioca cark carl carman
carnal carom carpark carrack carrion carryall caruncle caruncular carver catalo catalpa cataract catatonia
catatonic catcall catchment cate catena catenane catenate cathead cation cationic cattail cattalo cavalla
caveat caved caver cavetto cavil ceca cecal cede ceded ceder cedi ceil celeb celiac cella celled cellule celom
celt cenacle cento cere cerebellar cerebra cerebrate cered ceric cero cerulean cetacean cetane chacma chad
chadar chaeta chaetae chalice challah cham chap chapati chapatti chape chappie char charade chard chare charr
charred chatted cheder cheep cheerer cheerfuller cheerier cheerio cheetah chela cheroot chert chertier chetah
chevied chic chicer chichi chico chide chided chippie chirr chit chitter chivied choc choicer chore choric
ciao cicada cicala cilia ciliary cilice cine cion cioppino circa circadian circled circler cirrhotic cirri
cither citric citrin civet clabber clam clan clarabella clarence clary clavi cleanable clef clem cleome clepe
cleric cleveite clew cline clinician cloaca cloacae clod clomp clonal clop clopped clot clouded clove clued
clutter cnidarian coact coacted coaction coaly coatee coati coattail coca cocci coccid cockcrow cocker coco
cocoa cocoon cocooned cocooning coda codded coddle coddled codeword codon coed coelom coenacle coerce coercer
coevolve coffer cognac cogon coheir cohere coho cohort coign coining coir cole colleen collet collop collude
colluded colone colt combe comedo comer commie commode commoner complect complot conation concede conceded
conceit concent concoct concoction concur condo condom condonation condone condoned conduce conduced coned
conga congaing congii conic conical conidia coniine coning conman conn conned conning conniption connive
connived connotation connote conoid conte contemn contemned contentment continence conto controvert convect
convector convene convener convivial cooed cooee cooeed cooing coom cooncan coontie coop cooption coot cootch
cootie copal cordwood corer corf corgi coria coring corker corm cornicing corning cornrow cornrowed cornu
corona corvette cote coth cotta coven covet covin cowed cower cowered cowl craal crabber crag crake cram
crammer cranial crannog creak creamer creatable cred cree creel creeper creepie creepier creme crenel crepe
crept cretic crewed crib cribbed cribber cribble crier crine critter croc crocheter crock cromorne crook croon
crooning crore crotch crotchet crowed crud crueler crueller cruelly cruet cruller crupper cuddled cued culicid
cull culled culler cuneal cupel cupric cuprite cupule curd curer curet curette curler currant curt curter
curtly curule cuter cutin cutler cutlery cutout cutup cyan cycler cyclical cyclically dabbed dabber dabble
dabbled dace dacha dacoit dada dado daedal daeva daff daft dahl dahlia dale dallied daman danceable dandified
dandle dandled darer darg daric datary datcha dato daybed deacon deaden deadened deader deadeye deadfall
deadhead deadheaded deadpan deadpanned deadwood deafen deafened deafer dearer deary deathwatch debacle debag
debar debarred debtor decadence decaf decaff decahedra decane decare deceit decibel decider decile deco decoct
decocted decode decoded decouple decoupled decreed decretive decried decrier decuple dedal deduce deduced
deeded deepen deepened deface defaced defenced defer deferrer deffer defied defilade defile defiled deflate
deflated defraud defrauded defrauder deft degrader deice deiced deicer deicide deictic deific deified deil
dekameter dekametre delaine dele delft deli dell delude deluded deluder demark deme demean demeaned dement
demented demerit demirep demit demo demoed demote demoted dene denier denounce dented denture denude denuded
deodand deodar deplore deplored deprive derby deride derided derry derv detach detecter detent deterge
deterred detrude deuce deuced deva devo devoice devoiced devoir devotee dewier diabolo diacid diaconicon
diactinic dialed dialled diamine diatonic dibble dibbled diced dicer dicier dicot dicta dictation diction
didactic diddle diddled diddler diddly dido dieted dieter dietetic diffidence digged dight dill dilly dimer
dimeter dimmed dimmer dinar dined dinned dinnered directer direr dirndl dirtied dirtier dither dithered
ditherer diva dived diverter divider divined divvied dobbed dobber dobla dobra dobro dodder doddered doddle
dodged dodger dodo doer doge dogged doggedly dogger doggo doggone doggoner dogleg doglegged doily dolce dole
doled dollarbird dolled dollop dolloped dolor domed donee dong donged dongle donned doodad doodah doodled
doodler doolie dooryard doper dopey dora dorado dorp dory dotcom dote doted doter doth dotter douce dour
dourer dovecot dovecote dowdier dowel doweled dowelled dower dowered dowie downer drab drabber draff dragger
drake drawbar drawee dray drear dreary dredge dredged dredger dree dreg dreidel dreidl dribble dribbled
dribbler drier driller drogue droll droller droned drongo drool drooled droop drooped dropper drover dryad
duad duce duct duded dudeen dudgeon dueled dueler duelled dueller duello duende duenna duffed duffel duffer
dugong dullard dulled duller dunce dune dungeon dunned dunner dunno dunt duodena duple duro durra dweeb
dweller dyad dyer eagerer eagre earache eared earful earlap earmark earmarked earner earreach eatable eatage
eatery eave ebbed ebon ebracteate eccrine echoer echoic echt ecotone ecru ectopic eddied eddo edgebone edger
edgily edict edifice edified educe educed eerier eerily efface effaced effed effendi effete effing egad egged
egger egging eggnog egret eide eider eidetic eirenic eked eland elate electable electret elegit elegy elemi
eliciting elide elided elope eloped eloper elude eluded eluder elute elution emanate embalm embalmer ember
emcee emceed emend emended emery eminence emir emitter emmer emmet emote emoted emoter emotive emptier empyema
enactment enameler enameller enamor enate enceinte enchant enchantment encode endive endlong endogen endow
endower endrin endue endued endungeoned enema enface enfeoff engineman enginery engobe engorge engorged enigma
enlace ennead ennoble ennobled ennui enol enounce enounced enow enplane enroot entente enteral enteron entice
enticing entitative entitle entitling entoil entopic entrant entreat entreaty entwine envied envoi epact ephah
epicene epicritic epicure epitaph epithet epithetic epode erective erectly eremite erenow ergo ermine erne
erode errant errantry erred erring eruct erugo erupt etch etcher eterne ethane ethene ether etna euchre euro
evaded evaginate evened evener eventing eventuate evermore evert evertor evict evictee evince evinced evincive
evite ewer exaggerate examen examinee exegete exenterate exine expat expeller exploder extern eyeing eyelet
eyeleteer eyelid eyer eyra eyre eyrir facade facially fader fado faena faff faffed faille fain falafel fallacy
fallal falloff fancied fane fanion fanned fanon fantail farad farci farcical farcically farcy fard fared farer
farl faro fated fatted feal fearer fedora feeler feer feign feigner feigning felid fella felled feller felloe
felted feme femme femur fenced fend fended fennec feoff feoffee fere ferine fermata fern fernier ferrule
ferula ferule feta fetal feted fetial fetid fettle feuar feudal feuded fiat fiddled fief fielded fiend fierier
fife fifer fila filar filaria filarial filet filial filially filiate filiation fillet filleted fillip filo
finfoot finial fining finned fino fiorin firer firn flail flailed flam flan flatfeet flatfoot flatlet flatted
flattie flay fleecer fleer fleeted flied flint flip flit flite flitted floe floorer flory flotation flotilla
flue fluff fluffed foal foggier fogging foin folia foliation folio foolery foolproof footfall forcer
forefinger forego foregoer foregoing foregone forenoon forerun forerunner forger forgo forgoer forgoing
forgone forme formyl fount foyer frae frailly framer fray freedmen freeform freemen freer fremd frenum friar
friary frig frigging fringier fringing frock froe frore frotteur froufrou frow fuddle fuddled fuehrer fueled
fueler fuelled fueller fuhrer fulled fulmar fume fumed funner furfur furfural furl furled furor furore furred
futon gabbed gabber gabbier gadded gadder gadgeteer gaga gagged gagger gagging gagman gagmen gait gala
galangal gall galley galling gamic gamier gamin gamine gammer gammier gamp ganging ganglia gangling gangue
gaping garaged garaging garb garbed gargantuan garget gargling garret garter gateau gated gater gating gauger
gauging gaunt gaunter gaur gavage gayer geddit geed geeing geld gelded gelid gelignite gelled gelling gemma
gemmae gemmy genet geneva genic genii genitive genned genning genro gent genteel gentile gentling gentry genu
geode gerent germ germier germy getter gibber gibbered gibe gibed giber giddily gigged gigging giggled giggly
gigolo gild gilded gilgai gill gilled gillie gilt gimme gimp gimping gingering gingery gingili gingiva
gingivae ginning ginny giro girt girth girting gite gittern glair glary glede gleet gley glia glided glint
glinting gluey gluing gnarl gnarling gnat godroon goer gofer goffer goggle goggled goggly goldeye golly goner
gong gonged gonging gonif goniff gonion gonna gonococci goodly goodo goof goofier goofing google googled
googly googol goon gored gorged gorging gorgon goring goth gouge gouged gouger gourd gourde grabber grabbier
graced grad gradate gradated grail gramarye gran granular grate grated grater gratin grating graver gray
grayer greave grebe gree greegree greener greenery greenie greening greeny greeter greige greyer greying
greylag griffe griffin griffon grig grigri grilling grime grimier grimmer gringo grinner grinning grith
gritter grittier gritting groan groaning grocer grog groin grounder grove grugru grunge grunt grunter guan
guarani guayule gudgeon guenon guerdon guggling gula gulag gull gulling gully gunge gunner gunning gunrunner
gunrunning gunter gurge gurging gurgling guru gutta guttate gyral gyre haaf haar hade haem haemal haemic
hailer hairier hairtail halal halala hale haled haler halide hallah halm hamal hamate hame hammerer hance
handheld hapten hardheaded hare hared harelip harem harl harmer harper harrier hatchet hatchment hath hatted
headhunt headhunted headland headlined headrace headreach hearer heathen heaved hector heddle heder hedged
heeded heeled heeler heeltap heliacal helical heller hemal heme hemmer henchman henchmen henna hennaed hent
hepatic hepatica hepcat hepper heptane herded herder heretic hereto herewith heriot heritor herl herm hetero
heth hetman hewed hewer hiatal hided hider hied hiemal higgled hight hightail hila hillier hilt hipper hippie
hirer hitcher hither hitherto hitter hived hoar hoard hoarded hoarder hobo hoed hoer hone hooch hoodoo
hoodooed hoot hooted hooter hora horah horde horded hotbed hotted hottie hough hubbub hued huller hurler iamb
iambi iatric icecap icemen ichor icicle icier iconic idem idiotic idled idler idly idyll iffier igloo igniter
igniting iguana ilea ileac ileal ileum ilia iliac ilium illiterately illume imam imbibe imbibition imide imine
imitating imitator immerge immigrating imminence immolator impair impede impeded impeder impel impi impinging
impute inaction inane inaner inanition inattentive inborn incant incantation incept inception incipience
incipient incipit incitation incite inciting incline inclining incontinence incontinent inconvenienced
indamine indene indican indicant indicia indict indiction indie inexperience infanta infer inferring infill
infringe infringer infringing ingle ingoing ingrain ingraining ingratiating inguinal inhaled inion initiator
injurer inlaid inlier inline innit innovator inorganic inroad interning interring intertwine interviewee inti
intima intimating intimation intinction intine intitule intonation intone intort intrigant introit intromit
intuit intwine inure inured inuring inurn inutile invaginate invaginating invitee invoiced iodic iolite ionic
ionone iota ipecac irately irenic iridic ironing irrigating irritant irritator irrupt italic itchier ivied
jejune jinn jinni kaed kaka kale kame kappa karat kart kebab keck keek keel kelt kennel kepi kerb kerf kero
kipped knap knapped kneel kneepad kneepan knell knelt knower kowtow kowtower labeled labeler labeller lablab
labor labret labroid laconic lactic lacuna lacunae lacunal lacunar lacy laddie lade laded ladle ladled lagan
lagging laic laical laically lain lair laird laity lama lamella lamellae lamia lamina laminae laminal laminar
lanai lanate lancer landline langur lank lanner lanneret lanolin lantana lapel lappet larboard larcener lard
lari lariat larine larrigan larum larva larvae larval lateen lateener laterality laterally lathi lati latke
latria latte latten latterly laud lauded lauder launce lave laver layette leaded leaden leafed leaflet
leafleted leal leaner leaper leapt learner leaver lech lecher leech leek leer leered leerier leerily leery
leet legging leggy legit lehr leman lemma lemme lenience lenient leno lentil lento leone leonine leper lepta
letterer leucine leva levant levee lewder liana liard libber libel libeled libelee libeler libelled libellee
libeller liber lice lidded lido lieder lief liege lien lierne liftoff ligan lighted lignin lignite lignitic
ligula lilac lilly lilo lilt lilted lilting limen liminal limn limner limo limpet linalool lindane linden
lineal lineman linemen lingua lingual linin linn linnet lintel lipocaic lira lire lite literality literarily
literately lithia llama llano loam lobar loblolly lobo lobule locale loco locule lode loden loge loggy logon
logy lolcat loll lolled loller lollipop lollop lolloped lolly longe longed looby loon loonie looped looper
loopy lope loped loper lopped lopper loppy loran lorded lore lorn lorry lory lota lotto loup loupe lour lout
lowed lowlier loyally luau lubber lube lucarne luce lucerne lucid lucre ludic ludo luff luffa luffed lugging
luging lull lulled lulling lulu lunate lune lunette lungan lungi lunging lunula lunulae lunular lunulate
lunule lurcher lured lurgy luring lute luteal luteolin lutetium lwei lyrate lyre lyrical lyrically lytta
macaco macarena macaroon mace macing macle macro macron madden maddened madman madmen maenad mage magi magma
magmata mahatma maidan maiger maigre maihem maillot mailman mailmen maim maimer maiming mainline mainliner
malar malarial malleable mallee mallei malm maloti mama mamba mamey mamma mammalian mammet mammilla mammillae
mammon mana manat manatee mane maned manga mange manhattan manila manilla manille manlier manmade manna manta
mantra mapper mara maraca marc maremma margarita marge maria marina marinara marinating mariner marka
marketeer marketer markka markkaa marl marlin marline marmot maroon marron mart martian martin martini mater
matey math matin matt matting maul maximin meager meagre mealie meaner meanie meany meatman meatmen meaty
mecca meed meeker meerkat mega megrim melamine melanin meme memento menacer menage mended mene menial meninx
meow mercer merited merlin merman mermen merrier metamer mete meted meteorite metered meth mettle mezzanine
mica micellae midden midi mien milia miliaria milieu milium millenarian millennia millennial millet millime
milline milliner milo milt mime mimed mimer miming mince mincing minim minima minimize minimizing minion
minting minx mire mired mirier mirin mite miter mitered mitigating mitral mitre mitred mitring mize mizzen
mneme mnemonic moaner moat moil moire mola molal molar mole moll molly molt moly monde monition monitory mono
monocot monomania monomer monotint monotone monotony monte mooed mooned moony moor moot mooted mope moped
mopey mopped mora moreen morel morello morion morn morocco mort mortar morula mote motet motmot motte mottle
motto mover muff muffed mulla mullite multi mural naan nabbed nabob nacelle nacre nadir naevi naff nagana
nagual naiad naif nailer nailhead nailing naira namer nana nance nancy nape naphtha naphthalene napkin nappe
napped napping narc narcoma nard nardoo narial narrate narrating nary natal natant natation natator natatory
natch natron natter natterer natty nave neap neaten neater neath necromancer needier needled negativing
neglecting negligee neocon neonate neoteny nepenthe neral nerdier nereid netball netted netting nettle
nettling netty neuron neuter neutered neutretto nevi newt newton niacin nicotiana nicotine nictitation nide
niello niff nihil nilgai nimbi ninepence ninepin ninon nipa nipped nipper nippier nipping nitrating nitration
nitric nitro nitwit nival nixed nobble nobbled nocturn noddle noel noetic noggin nogging nolo noma nomen
nonacid nonagon nonary nonce nonclinical noncom nonconductor nondairy nondrug noneconomic nonego nonet
nonevent nonfat nonfatal nong nonmoral nonorganic nonvocal nonvolcanic nonvoter nonworker noodled noria notary
notate notelet nova novation novene noway nowt nuance nuanced nuclei nucleic nuclide nuclidic nuder nuggar
nugget nulla nuncle nurtured nurturer nutlet nutria nutted nutter nyala oared oaring oaten obit oblong oboe
ocarina occipita occipital occlude occluded ocelot ocher ochre ocker ocrea octad octal octan octant octave
octavo octet oddball odder oddment odea odeon odor odored odour odoured odyl offal offerer offeror offing ogee
ogeed ogle ogled ogre oilbird oilcan oiled oilily olden oldie olein oleo olid olio olla ology omelet omelette
omen omer omit online ontic onya oogonia oohed oolite oology opal oped orally orang oration orator oratorio
orca ordain orderer ordinand ordo ordure oread organon origan orle orlop ornate ornery orometer orotund orrery
orthotic otic ottar ottava otto outdo outfoot outrun outturn ovarian ovate ovation overage overconcern overdid
overdo overdrive overeager overleap overripe overrode overtone overtop ovine ovoid ovolo oyer pacha pact
padded paean paella pagan paging pail pained paining palatal palate palatial palaver paler pall pallet
pallette pallia pallor pally palp palpably palpate paly pamper panada panatela panatella pane paned pang panga
panne panned pannikin panning panpipe pant papa papain papal papally papaya paperbark paperer papery papilla
pappy parabola parapet paraph paraphilia pare pareira parer pareve parhelia pariah parka parlay parlor parol
parolee parr parry parterre parve pataca pate patella patellae patellate paten patentee pathic patten patter
pave pavlova payee payer payola peacekeeper peahen peal pean peart peat peaty pecker pecten pectic pectin
peddle peddled peddler peeked peeler peen peep peeped peeper peepul peered peeve peeved pekan peke pelite
pellet pelletal pelmet pelt peltate penal pended penitence penman penmen penna pennae penname pennant pennate
penne penned penni pent pentalpha pentane pentathlete peopled pepped peppered peppery peppier peppy peptic
percept percipience peri periderm perihelia perk perm permed permitee permitter perpetrate perplex perplexed
perry pert perter perv pervert perverter petal petechia petit petter pettier peyote phalli phat phatic phial
pica piccalilli pice picot picrite pied pier piercer piet piggin pigging piing pika piked pilei pileum pileup
pili pilpul pimped pimping pimple pincer pined pinging pinier pining pinked pinkie pinna pinning pinniped
piped piper piperine pipette pipit pipkin pipped pippin pipping pirn pita pitapat pith pitta pituri pixie
plait platelet platen playa pleat plena pleopod plexor plica ploce plod plodded plodder plop plopped ploy poco
podded poddy polacca polder poled poler polio polled poller poly polyp polypary polypody pome pomelo pommel
pommeled pommelled pommy pomp pompom ponce pood poodle pooed pooled pooped popedom popery popeyed poplar
popover poppa popper poppet popple pored porer potence potoroo pottle potto potty prairie pram prat prate
prater preamp preapprove prebake precept precipice precut preemie preempt preempted premed premiere premiered
prep preparer prepay prepped preppier preppy prepuce pretax preterit preterite preterm pretermit pretor
pretreat prexy pricier prier prim primavera primed primetime primipara primmer primp primped privier proa prod
prodded prodder prof prolabor prole propel propellor properer propped propretor prover puce puddled pule puled
puli pulped pulpit puppeteer puree purer purpure purr purree putt puttee putter putterer puttier pyre pyrope
rabbet rabbi rabbin rabble rabid racegoer raceme racially racily racon racy radial radian radicand radii radon
raff raffia raga ragbag raged rager ragga ragged raggeder ragging ragi raglan ragtag railcard raillery rainier
raked raker rale ralline ramble rambler ramen ramie rammer ramtil rance rancid rancor rand randan ranee ranter
ranting rapparee rappee rappel rapper rapt rarebit rared rarer raring rata ratable ratan rateable ratepayer
ration ratoon rattan ratting rattly rattoon rattrap ratty ravage ravager ravel raveler raveller raver rawer
rayon reacher realer ream reamer reannex reap reaper reappear reared rearm rearward reave reaver rebatable
rebater rebec rebid rebooted rebut rebutter recce recede receded recept recharged recharger recipience recited
reciter reck recommence reconvene reconvert recook recreance recti recur recurrence recut recycler redbird
redd redden reddened redder rede redeemer redhead redheaded redid redirect redirected redivide redivided redo
redone redound redounded redpoll redraw redrew redroot redware redwood redye redyed reecho reed reedbird
reedier reedit reedited reedy reefed reefer reefing reek reeked reeker reelable reelect reeled reeler reembark
reemerge reenter reentered reentering reentry reeve reexperience refereed refereeing referrer reffed reffing
refiner refire reforge reforging reformer refuel refueled refuelled refunded refute refuter regally regatta
regear regex rego regorge regorged regrade regraded regrate regretter regretting reground rehear reheard
rehire rehired reign reigning reignite reigniting reined reining reive relabel relatable relaxant relearn
relent relic reline reluct remanence remap remarriage remarry remedied rememberable remit remitted remittee
remitter remora remoter remover renal rename rend renderer renege reneger reneging renewer renin rennet rennin
renown renowned renter reorder reordered reorg reorged repack repairer repaper repartee repave repealer
repeater repel repelled repeople repertory repine repiner repp reprice reprieve reprieved repro reproval
reprove reproved reprover repute reran reread rerolled reroute rerun retable retch rete retell retene retiary
retie retied retiree retorted retraceable retractable retried retriever retrochoir retrod retry retrying
retted retting retune returnee returner retweet retweeted retying retype revamp revere revered reverence
reverent reverie reverted reverter revet revetted reviver revved rewed rewedded rewire rewired reword reworded
rework rewritten rewrote rhea rhetor rial riant riata ribald ribbed ribber ricebird riced ricer ricochet
riddled riddler riel rife rifer riff riffing riffraff rigger rigging rigor rile riled riling rill rille rilled
rime rimed rimier rimmed rind ringent ringer ringgit ripen riper ripoff ripper rive rived rivet riveted
riveter riviera riyal roamer roan roared roarer robalo robbin robed robinia robomb rochet rococo roger rogered
rollaway rollway romancer romeo ronde rondo rondure rood roofer roofie roofing rook roomer roomette roomier
roomy roped roper ropy rort rorted rota rotator rotenone rotor rotted rottener rotund rouble rouge rouged
roulette rout rove roved rover rowan rowdier rowed rowel roweled rowelled rower royally rubble rube rubel
rubier ruble ruche rudd rudder ruddle ruddled ruder ruderal rued rueful ruff ruffed ruffle ruffled ruffler
rugger rugging rugrat ruing rumal runagate rune rung runnel runnier runoff runt rupee rupture rurally ruth
rutted rutty tabaret tabby tabla tabret tace tacet tach tache tacit taciturn tact tactician taction tael
taffeta tafia tagger taiga tailcoat taillight tain taint tainting taka taker tala talaria talc talebearer tali
tallith tally tamari tamarin tame tamer taming tana tang tangram tanh tannate tanner tannery tannic tannin
tanning tantalate tantara tanto tantra tantric tapioca tapper tappet tarantella tardy targe taring tarlatan
tarn tarnation taro tarot tarp tarpaper tarring tarry tartan tartar tartaric tarting tartly tarty tatami
tatted tatting tattle tattletale tatty taunt taunter taut tauten tauter tayra teaberry teak teakettle teal
tearable tearily teary techie techier tectonic tedder teddy teed teeing teem teemed teeny teeter teetered
teetering teethe teethed telegenic teleran telium telltale telly telnet temped tempt tempter tenable tenace
tenantable tenantry tench tendered tenderer tenement tenet tenge tenner tenno tenon tenoner tenor tenpenny
tented tenter tenting tenure tenured tenuto tepee terabit terabyte terbia terce tercel tercet teredo terete
termite termor tern ternary ternate terrane terrene terret terrier terry tertiary tetanal tetany tetchier teth
tether tethered tetrameter tetrode tetryl tetter thane thatch thatched thaw thawed theca thecae thence
theoretic thereto therewith thermae therme theta thetic thew thill thirtieth thither thitherto thorite thrice
throb throbbed throe thru thud thudded thug tiara tibia tibiae tical tided tidied tidier tier tierce tiered
tiff tiffed tiffin tilapia tilde tiled tiling tilled tilling tilth tilting timider tincting tine tinfoil ting
tinge tingeing tinging tingle tingling tinnie tinning tint tinting tipcat tipper tippet tipple tiptop tireder
titan titania titanic titbit titch titer tithe tithed tither titi titian titivate titivating titivation
titling titrant titrating titration titre toccata toea toed toff toft tofu tohubohu toile toilette tola tole
tolu toluene toluol tome tommyrot tomtit toneme toner tonetic tonne tontine tony toot tooted toothed toothier
tootle topcoat tope topee toper topi topotype topper topple torchier tori torii torpor torr torrent tort
tortoni torturer tote toted totem tother totted tottered tourer tout touter towhee townee traceable tract
tractable trademarked trainman tram tramming trapper trattoria treatable treed treeing treen treetop trekked
trekker tremor trended tret trey trice trichite trictrac trier trig trigram trill trimaran trimer trimeter
trimmer trimming tripe tripoli tripper trippet trireme trite tritely triter triton trivet troat troche trochee
trod trollop trona troop trooper trope troppo trot troth trotted troubler trove trover trow troy truant trued
truer trug trull tuatara tuba tubate tubbier tuber tubule tubulure tuff tuft tufter tulip tulle tumuli tuner
tunic tunnage turbit turbo turbot turd tureen turgent turnoff turnon turret turreted tutted tutti tutu twee
tweed tween tweeted tweeter twerk twine twiner twit tyranny tyrant tyro udder ulcer ulna ulnae ulnar ululant
ululate unannounced unclean uncleaner unclearer uncurl undead undecided undefended undenied underdone underfed
underfeed underfund underfunded underfur undeterred undid undine uneager uneaten unentered unfed unfetter
unfree unfunded unground ungrounded ungual unguent ungula unhand unhanded unheated unheeded unilingual
uninjured unlace unlearn unneeded unordered unreel unregenerate unrenewed unrented unreturned unrig unroof
unroot unrounded untended untie unto untrod untruer untune untuned unturned unuttered unwed uppercut urea
uredo ureter urger urticaria utile uttered utterer utterly vacate vacated vaccinia vagi vail vain vair vale
valet valonia valor valuate valval valvate vamper vane vang vanillic vanillin vanning vantage vape vapor vara
varia varve vatted vatting vatu vaunt veal vedette vedic veep veer veered vegetate vegetating vegetative
vegging veil veined veining vela velar velate veloce velvet velveteen vena venae vend vended vendee veneer
venetian venge venin ventage venter venting ventre verderer verditer verger verier verite verve vervet veter
vetiver veto vetoed vetoer vetted vetting vial viator viced vicinal vide videoed vidette vidicon vied vier
vignette vignetting vile villi vina vinic vino viol viola vire vireo virion vita vitae vitiate vitiating
vitiation vitiator vitric vitta vittle viva vivaria vive vivider vocalic vocoid voided voider voile volar vole
volitive volt volva vomer vomit voodooed votive wadded wade waded wader wallaroo wallow ward warded warder
warred wayworn wearer webbed weber wedded wedder weeded weeder weedier ween weened weenie weenier weer weever
weir weirder weirdie weld welded welder welled wellie wend wended wernerite wert wether wetter whee wheen
wherewith whet whetted whetter whew whir whirr whirred whit whited whiter whither widowed widower wield
wielded wielder wieldier wiener wienie wilder wildwood wile wiled wilier willed willow winier wintrier wirer
wirier wirra wite withe withed wither withered witherite witter wittier wive wivern woad woaded wold wonk wont
woodborer woodener woodier wooed wooer woofer wooled woollier woolly worded wordier workweek worldlier worrier
wort wowed wrecker wren writ writhe writhed xenia xeric xerox xeroxed yabber yabbered yabby yamen yammer
yammerer yapper yappy yare yarn yarrow yean yearn yegg yeld yelp yelped yenta yeti yielded yodel yodeled
yodelled yodle yoni yore yowl yttria yule yurt zamia`.split(/\s+/);
