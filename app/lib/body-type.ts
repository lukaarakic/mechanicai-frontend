import type { BodyType, Car } from "@/app/types/car";

export const BODY_TYPE_LABELS: Record<BodyType, string> = {
  hatchback: "Hatchback",
  sedan: "Sedan",
  wagon: "Wagon",
  suv: "SUV",
  pickup: "Pickup",
  coupe: "Coupe",
  convertible: "Convertible",
  van: "Van",
};

export const BODY_TYPES = Object.keys(BODY_TYPE_LABELS) as BodyType[];

const matcher = (names: string) => new RegExp(`(?:^| )(?:${names})(?: |$)`);

const convertible = matcher(
  "cabrio|cabriolet|convertible|roadster|spider|spyder|volante|targa|soft top",
);

// Words in a model name that settle the body whatever the model is, such as
// "Golf Variant" or "A4 Avant". The first match wins.
const BODY_WORDS: [BodyType, string][] = [
  [
    "wagon",
    "variant|avant|touring|estate|wagon|sportwagen|sportwagon|combi|kombi|sw|tourer|sports tourer|sport tourer|grandtour|sportbrake|shooting brake|break|allroad|alltrack|all4track|caravan|weekend|cross country|familiar",
  ],
  ["pickup", "pickup|pick up|crew cab|double cab|supercrew"],
  ["van", "minivan|van|mpv|people carrier"],
  ["hatchback", "hatchback|hatch|sportback|liftback"],
  ["sedan", "sedan|saloon|limousine"],
  ["coupe", "coupe"],
];

// Model names by body, matched as whole words. Only models that most owners
// would describe the same way; anything else is drawn as a sedan until the
// owner picks a body in Settings.
const MODELS: [BodyType, string][] = [
  [
    "van",
    "sienna|odyssey|pacifica|carnival|sedona|town (?:and|&) country|grand caravan|quest|touran|sharan|caddy|transporter|multivan|caravelle|zafira|meriva|espace|scenic|grand scenic|galaxy|s max|c max|b max|transit|tourneo|berlingo|partner|rifter|kangoo|trafic|traffic|vivaro|vito|viano|sprinter|ducato|doblo|alhambra|picasso|c4 picasso|spacetourer|lodgy|dokker|previa|sprinter|promaster|express|id ?buzz|freed|stepwgn|alphard",
  ],
  [
    "suv",
    "rav ?4|cr ?v|hr ?v|br ?v|zr ?v|pilot|passport|highlander|4 ?runner|land cruiser|sequoia|c ?hr|corolla cross|yaris cross|venza|fj cruiser|bz4x|qashqai|rogue|murano|pathfinder|armada|juke|x ?trail|kicks|patrol|ariya|xterra|tucson|santa fe|palisade|kona|venue|creta|ix35|ix55|ioniq 5|bayon|sportage|sorento|telluride|seltos|stonic|niro|ev6|ev9|tiguan|touareg|t ?roc|t ?cross|taigo|atlas|id ?4|id ?5|kodiaq|karoq|kamiq|yeti|enyaq|ateca|arona|tarraco|formentor|q[2-8]|sq[5-8]|q[468] e ?tron|e ?tron|x[1-7]|ix[1-3]?|x[3-6] ?m|gl[abces]|glk|ml|gle|gls|g class|g ?63|eq[bc]|cayenne|macan|range rover|discovery|defender|evoque|velar|freelander|f ?pace|e ?pace|i ?pace|xc ?40|xc ?60|xc ?90|ex ?30|ex ?90|forester|crosstrek|xv|ascent|solterra|tribeca|cx ?(?:3|30|5|50|60|7|70|80|9|90)|tribute|outlander|asx|eclipse cross|pajero|montero|explorer|escape|kuga|edge|expedition|bronco|bronco sport|ecosport|puma|mustang mach ?e|mach ?e|equinox|tahoe|suburban|traverse|trailblazer|blazer|trax|captiva|yukon|acadia|terrain|envoy|encore|enclave|envision|escalade|xt[4-6]|srx|navigator|aviator|corsair|nautilus|mkx|mkc|grand cherokee|cherokee|wrangler|compass|renegade|patriot|liberty|commander|wagoneer|durango|nitro|journey|hornet|duster|bigster|captur|kadjar|koleos|austral|arkana|2008|3008|5008|4007|4008|c3 aircross|c4 cactus|c5 aircross|mokka|crossland|grandland|antara|frontera|500x|500l|stelvio|tonale|levante|urus|bentayga|cullinan|dbx|model [xy]|r1s|rx(?! ?[78](?: |$))|bolt euv|nx|ux|gx|lx|rz|mdx|rdx|zdx|qx ?\\d\\d|fx ?\\d\\d|ex ?\\d\\d|gv ?[678]0|vitara|grand vitara|jimny|s cross|sx4 s cross|samurai|countryman|zs|hs|atto 3|tivoli|korando|rexton",
  ],
  [
    "pickup",
    "f ?150|f ?250|f ?350|silverado|sierra|ram|1500|2500|3500|tacoma|tundra|hilux|ranger|frontier|navara|titan|colorado|canyon|gladiator|ridgeline|l200|triton|amarok|d ?max|bt ?50|maverick|cybertruck|r1t|santa cruz|dakota|avalanche",
  ],
  [
    "convertible",
    "mx ?5|miata|boxster|z3|z4|slk|slc|s2000|mr2|eos|tigra twintop|mgb|mgf|elise|124",
  ],
  [
    "coupe",
    "mustang|camaro|corvette|challenger|gt ?86|gr ?86|brz|supra|370z|350z|z|gt ?r|silvia|celica|rx ?7|rx ?8|cayman|911|tt|r8|rcz|scirocco|corrado|calibra|tiburon|genesis coupe|f ?type|rc|lc|clk|cls|2 series|4 series|8 series|m2|m4|m8|[24]\\d\\di|[24]\\d\\dd|eclipse|integra type r|prelude|s14|s15|s13|firebird|gto|veloster",
  ],
  [
    "wagon",
    "leon st|outback|v50|v60|v70|v90|levorg|sportsvan|flex|xc70",
  ],
  [
    "hatchback",
    "golf|gti|polo|up|lupo|fox|beetle|id ?3|yaris|aygo|auris|corolla hatchback|matrix|prius|prius c|jazz|fit|micra|note|leaf|pulsar|versa note|i10|i20|i30|ioniq|accent hatchback|elantra gt|getz|picanto|rio|ceed|cee ?d|pro ceed|soul|venga|fiesta|focus|ka|clio|megane|twingo|zoe|sandero|logan mcv|modus|106|107|108|205|206|207|208|306|307|308|c1|c2|c3|c4|ds3|ds4|saxo|xsara|corsa|astra|adam|karl|agila|fabia|scala|rapid spaceback|ibiza|leon|mii|altea|born|a1|a3|s1|s3|rs3|1 series|1[1-4]\\d[id]|i3|a class|b class|a ?1[468]0|a ?2[025]0|cooper|mini|one|swift|baleno|celerio|ignis|alto|panda|punto|grande punto|500|500e|tipo|bravo|stilo|mito|giulietta|147|mazda ?2|demio|sirion|cuore|spark|sonic|aveo|bolt|bolt ev|cruze hatchback|impreza hatchback|space star|colt|mirage|mg ?3|mg ?4|dolphin|smart|fortwo|forfour|v40",
  ],
];

const compile = (list: [BodyType, string][]) =>
  list.map(([type, names]) => [type, matcher(names)] as const);

const bodyWords = compile(BODY_WORDS);
const models = compile(MODELS);

const isTall = (type: BodyType) => type === "suv" || type === "van";

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9&]+/g, " ")
    .trim();

export function guessBodyType(make: string, model: string): BodyType {
  const name = normalize(model);
  if (convertible.test(name)) return "convertible";

  const match =
    // An SUV or van keeps its shape whatever the version is called ("GLE Coupe",
    // "Zafira Tourer"); other models come in several bodies.
    models.find(([type, names]) => isTall(type) && names.test(name)) ??
    bodyWords.find(([, words]) => words.test(name)) ??
    models.find(([, names]) => names.test(name)) ??
    // The model may only be in the make field, as with "Smart".
    models.find(([, names]) => names.test(normalize(`${make} ${model}`)));
  return match?.[0] ?? "sedan";
}

// What the owner picked, or else a guess from the make and model.
export const bodyTypeOf = (
  car: Pick<Car, "make" | "model" | "body_type">,
): BodyType => car.body_type ?? guessBodyType(car.make, car.model);
