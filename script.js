// 69枚の素材を相対パスで配信。札裏のSVGはこのファイル内に保持する。
const images = {
  "mameRap": "./assets/jura_001_mameRap.png",
  "mameRapHappy": "./assets/jura_002_mameRapHappy.png",
  "mayuCurry": "./assets/jura_003_mayuCurry.png",
  "mayuNoodles": "./assets/jura_004_mayuNoodles.png",
  "mayuBee": "./assets/jura_005_mayuBee.png",
  "mayuSoba": "./assets/jura_006_mayuSoba.png",
  "raptorScared": "./assets/jura_007_raptorScared.png",
  "raptorPray": "./assets/jura_008_raptorPray.png",
  "blessingSelfie": "./assets/jura_009_blessingSelfie.png",
  "blessingPizza": "./assets/jura_010_blessingPizza.png",
  "blessingAgile": "./assets/jura_011_blessingAgile.png",
  "blessingBoard": "./assets/jura_012_blessingBoard.png",
  "blessingSoccer": "./assets/jura_013_blessingSoccer.png",
  "blessingKabutops": "./assets/jura_014_blessingKabutops.png",
  "blessingMuscle": "./assets/jura_015_blessingMuscle.png",
  "blessingTenhou": "./assets/jura_016_blessingTenhou.png",
  "blessing968": "./assets/jura_017_blessing968.png",
  "blessing949": "./assets/jura_018_blessing949.png",
  "blessing1005": "./assets/jura_019_blessing1005.png",
  "blessing1037": "./assets/jura_020_blessing1037.png",
  "blessing1109": "./assets/jura_021_blessing1109.png",
  "blessing1126": "./assets/jura_022_blessing1126.png",
  "blessing1136": "./assets/jura_023_blessing1136.png",
  "blessing1145": "./assets/jura_024_blessing1145.png",
  "blessing1157": "./assets/jura_025_blessing1157.png",
  "blessing1170": "./assets/jura_026_blessing1170.png",
  "blessing1179": "./assets/jura_027_blessing1179.png",
  "blessing1199": "./assets/jura_028_blessing1199.png",
  "blessing1202": "./assets/jura_029_blessing1202.png",
  "blessing1235": "./assets/jura_030_blessing1235.png",
  "blessing1278": "./assets/jura_031_blessing1278.png",
  "blessing1288": "./assets/jura_032_blessing1288.png",
  "blessing1313": "./assets/jura_033_blessing1313.png",
  "blessing1323": "./assets/jura_034_blessing1323.png",
  "mame": "./assets/jura_035_mame.png",
  "mameLean": "./assets/jura_036_mameLean.png",
  "mameReact": "./assets/jura_037_mameReact.png",
  "eirin": "./assets/jura_038_eirin.png",
  "kettle": "./assets/jura_039_kettle.png",
  "spaceBg": "./assets/jura_040_spaceBg.png",
  "mayuCry": "./assets/jura_041_mayuCry.png",
  "mayuHappy": "./assets/jura_042_mayuHappy.png",
  "358": "./assets/jura_043_358.png",
  "457": "./assets/jura_044_457.png",
  "yasai4": "./assets/jura_045_yasai4.png",
  "659": "./assets/jura_046_659.png",
  "1058": "./assets/jura_047_1058.png",
  "1383": "./assets/jura_048_1383.png",
  "tube": "./assets/jura_049_tube.png",
  "paper": "./assets/jura_064_paper.png",
  "shot": "./assets/jura_065_shot.png",
  "back": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMzcwIj48cGF0aCBmaWxsPSIjZmZmNGQ1IiBzdHJva2U9IiNhNDMzMjgiIHN0cm9rZS13aWR0aD0iMTYiIGQ9Ik02IDZoMTg4djM1OEg2eiIvPjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2JiMzczMCIgc3Ryb2tlLXdpZHRoPSIzIiBkPSJNMjEgMjFoMTU4djMyOEgyMXoiLz48dGV4dCBmb250LXNpemU9IjYwIiBmaWxsPSIjYTUyOTIxIiBmb250LWZhbWlseT0ic2VyaWYiIHg9IjcwIiB5PSIxMDUiPuS+jzx0c3BhbiB4PSI3MCIgZHk9IjYyIj7nvoU8L3RzcGFuPjx0c3BhbiB4PSI3MCIgZHk9IjYyIj7lvqE8L3RzcGFuPjx0c3BhbiB4PSI3MCIgZHk9IjYyIj7nsaQ8L3RzcGFuPjwvdGV4dD48L3N2Zz4=",
  "tops": "./assets/jura_050_tops.png",
  "openArms": "./assets/jura_051_openArms.png",
  "folded": "./assets/jura_052_folded.png",
  "shock": "./assets/jura_053_shock.png",
  "mayu": "./assets/jura_054_mayu.png",
  "cheer": "./assets/jura_055_cheer.png",
  "ball": "./assets/jura_056_ball.png",
  "ride": "./assets/jura_057_ride.png",
  "nap": "./assets/jura_058_nap.png",
  "sleep": "./assets/jura_059_sleep.png",
  "family": "./assets/jura_060_family.png",
  "point": "./assets/jura_061_point.png",
  "guitar": "./assets/jura_062_guitar.png",
  "net": "./assets/jura_063_net.png",
  "juranyan": "./assets/jura_066_juranyan.png",
  "yakiimoCar": "./assets/yakiimo_car.webp",
  "yakiimo": "./assets/yakiimo.webp",
  "topsStretch": "./assets/jura_067_topsStretch.webp"
};
const assetSizes = {
  "mameRap": [669, 979],
  "mameRapHappy": [669, 979],
  "mayuCurry": [1332, 872],
  "mayuNoodles": [682, 639],
  "mayuBee": [1000, 872],
  "mayuSoba": [1063, 1153],
  "raptorScared": [1263, 1723],
  "raptorPray": [1100, 1500],
  "blessingSelfie": [480, 480],
  "blessingPizza": [318, 480],
  "blessingAgile": [471, 480],
  "blessingBoard": [480, 469],
  "blessingSoccer": [384, 480],
  "blessingKabutops": [469, 480],
  "blessingMuscle": [320, 480],
  "blessingTenhou": [285, 480],
  "blessing968": [480, 343],
  "blessing949": [466, 480],
  "blessing1005": [297, 480],
  "blessing1037": [480, 387],
  "blessing1109": [399, 480],
  "blessing1126": [323, 480],
  "blessing1136": [480, 443],
  "blessing1145": [283, 480],
  "blessing1157": [480, 360],
  "blessing1170": [285, 480],
  "blessing1179": [393, 480],
  "blessing1199": [371, 480],
  "blessing1202": [467, 480],
  "blessing1235": [319, 480],
  "blessing1278": [294, 456],
  "blessing1288": [480, 338],
  "blessing1313": [480, 458],
  "blessing1323": [399, 480],
  "mame": [569, 900],
  "mameLean": [821, 704],
  "mameReact": [807, 715],
  "eirin": [510, 401],
  "kettle": [559, 587],
  "spaceBg": [900, 506],
  "mayuCry": [900, 826],
  "mayuHappy": [900, 748],
  "358": [1100, 1500],
  "457": [1200, 700],
  "yasai4": [568, 444],
  "659": [900, 900],
  "1058": [1998, 862],
  "1383": [400, 458],
  "tube": [400, 500],
  "tops": [404, 680],
  "openArms": [566, 680],
  "folded": [404, 680],
  "shock": [1000, 1500],
  "mayu": [1000, 872],
  "cheer": [349, 461],
  "ball": [360, 401],
  "ride": [1100, 1500],
  "nap": [400, 349],
  "sleep": [1157, 741],
  "family": [733, 1377],
  "point": [478, 680],
  "guitar": [700, 561],
  "net": [600, 592],
  "paper": [290, 530],
  "shot": [847, 856],
  "juranyan": [800, 800],
  "yakiimoCar": [400, 361],
  "yakiimo": [769, 970],
  "topsStretch": [1300, 2000]
};

// 演出ごとの必要素材。共通の4枚と札の裏面は毎回利用する。
// 一括読み込み後も、キャッシュの確認と個別の再試行に利用する。
const coreAssets = ['tube', 'tops', '358', 'mayu', 'back'];
const sceneAssets = [
  ['folded', 'topsStretch', 'cheer'], // その一
  ['mameRap', 'mameRapHappy', 'openArms'],
  ['folded', 'cheer', 'family'],
  ['659', 'raptorScared', 'openArms'],
  ['ball', 'openArms', 'ride'],
  ['folded', 'shock', 'ball'],
  ['sleep'],
  ['point'],
  ['guitar', 'openArms'],
  ['point'],
  ['point', 'kettle', 'openArms'],
  ['point', 'cheer', 'mayuCurry'],
  ['mame', 'point', 'shock', 'mameReact', 'mayuCry'],
  ['mayuCry', 'mayuHappy', 'point'],
  [],
  ['net', 'point'],
  ['openArms'],
  [],
  ['ride', '457', 'cheer', 'mameLean'],
  ['point'],
  ['spaceBg'],
  ['point', 'eirin', 'sleep'],
  [
    'openArms',
    'mameLean',
    'mameRapHappy',
    'yasai4',
    'cheer',
    'blessingBoard',
    'blessingSoccer',
    'blessingAgile',
    'mayuBee',
    'blessingPizza',
    'guitar',
    'blessingTenhou',
    'blessingMuscle',
    'blessingKabutops',
    'blessingSelfie',
    'blessing968',
    'raptorPray',
    'juranyan'
  ], // 大祝祭
  ['point', 'juranyan'], // 冤罪
  ['juranyan', 'yakiimoCar', 'yakiimo'] // 石焼き芋
];
const imageTimeout = 15000;
const assetCache = new Map();

function readImage(url) {
  return new Promise(resolve => {
    const image = new Image();
    image.referrerPolicy = 'no-referrer';
    let settled = false;
    const finish = value => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      image.onload = image.onerror = null;
      resolve(value);
    };
    const decoded = async () => {
      try {
        if (image.decode) await image.decode();
        finish(image.naturalWidth > 0 ? image : null);
      } catch {
        finish(null);
      }
    };
    const timer = setTimeout(() => {
      finish(null);
      image.removeAttribute('src');
    }, imageTimeout);
    image.onload = decoded;
    image.onerror = () => finish(null);
    image.src = url;

  });
}
// 同じ素材を再利用する。失敗した素材は再読み込みできるようキャッシュから除く。
function loadAsset(id) {
  id = String(id);
  if (!images[id]) return Promise.resolve(null);
  if (assetCache.has(id)) return assetCache.get(id).promise;
  const entry = {image: null, promise: null};
  entry.promise = readImage(images[id]).then(image => {
    if (image) entry.image = image;
    else if (assetCache.get(id) === entry) assetCache.delete (id);
    return image;
  });
  assetCache.set(id, entry);
  return entry.promise;
}

async function loadAssets(ids) {
  const keys = [...new Set(ids.map(String))];
  const loaded = await Promise.all(keys.map(loadAsset));
  return keys.filter((id, i) => !loaded[i]);
}
// 読み込み済み画像から新しい表示要素を作る。寸法は元の素材に固定する。
function assetImage(id, alt = '') {
  id = String(id);
  const cached = assetCache.get(id)?.image;
  const image = cached ? cached.cloneNode(false) : new Image();
  image.alt = alt;
  image.referrerPolicy = 'no-referrer';
  image.dataset.asset = id;
  if (assetSizes[id]) {
    [image.width, image.height] = assetSizes[id];
  }
  if (!cached) image.src = images[id];
  return image;
}
// 旧画像を拡大したまま新画像を待たないよう、要素そのものを入れ替える。
// 左右反転などの表示指定は保持し、元と異なる画像の寸法は引き継がない。
function swapAsset(parent, id) {
  const old = parent.firstChild;
  const image = assetImage(id, old.alt);
  image.style.cssText = old.style.cssText;
  image.className = old.className;
  old.replaceWith(image);
  return image;
}

const cards = [
  "./cards/card-001.png", // 11点級吉
  "./cards/card-002.png", // 151吉
  "./cards/card-003.png", // 1UP吉
  "./cards/card-004.png", // AIトプ吉
  "./cards/card-005.png", // Anonymous吉
  "./cards/card-006.png", // Come-on
  "./cards/card-007.png", // kawaii大渋滞
  "./cards/card-008.png", // KO吉
  "./cards/card-009.gif", // sake
  "./cards/card-010.png", // ∞
  "./cards/card-011.png", // うにゅ吉
  "./cards/card-012.png", // おしりプリプリプリティ吉
  "./cards/card-013.gif", // お前だけは許さない！
  "./cards/card-014.png", // そうまでして運勢を知りたいですか？
  "./cards/card-015.png", // はずれ
  "./cards/card-016.png", // べらぼうな凶
  "./cards/card-017.png", // まゆ吉
  "./cards/card-018.png", // やっぱ派手吉
  "./cards/card-019.png", // よくばり吉セット
  "./cards/card-020.png", // れじ凶兆
  "./cards/card-021.png", // れじ吉兆
  "./cards/card-022.png", // アクショントプ吉
  "./cards/card-023.png", // キュイ吉
  "./cards/card-024.png", // スーーーー吉
  "./cards/card-025.png", // ダイ吉
  "./cards/card-026.gif", // ダイ吉アニメver
  "./cards/card-027.png", // フォド吉
  "./cards/card-028.png", // プス吉
  "./cards/card-029.png", // ポン吉
  "./cards/card-030.png", // マジ吉
  "./cards/card-031.png", // ミケオ吉ミケオ
  "./cards/card-032.gif", // メガ吉
  "./cards/card-033.png", // 一家団欒吉
  "./cards/card-034.gif", // 一張羅吉
  "./cards/card-035.png", // 一番乗り
  "./cards/card-036.gif", // 一番乗りはあなたよ（大凶）
  "./cards/card-037.gif", // 一番乗りはあなたよ（大吉）
  "./cards/card-038.png", // 不動吉
  "./cards/card-039.png", // 不屈の闘志吉
  "./cards/card-040.png", // 不憫凶
  "./cards/card-041.png", // 交吉
  "./cards/card-042.png", // 今は吉
  "./cards/card-043.png", // 休憩中
  "./cards/card-044.png", // 俊足吉
  "./cards/card-045.png", // 健康凶
  "./cards/card-046.png", // 健康吉
  "./cards/card-047.png", // 凶のち吉
  "./cards/card-048.png", // 凶？
  "./cards/card-049.png", // 分け合い吉
  "./cards/card-050.png", // 利用し利用され吉
  "./cards/card-051.png", // 加莫凶
  "./cards/card-052.png", // 厄介凶
  "./cards/card-053.png", // 吉凶
  "./cards/card-054.png", // 吉凶未分
  "./cards/card-055.png", // 吉凶相交末吉
  "./cards/card-056.png", // 圧
  "./cards/card-057.png", // 変
  "./cards/card-058.png", // 夢幻未分
  "./cards/card-059.png", // 大まし凶
  "./cards/card-060.png", // 大ラプトプ吉
  "./cards/card-061.png", // 大仲良し吉
  "./cards/card-062.png", // 太吉
  "./cards/card-063.png", // 巨大吉MAX
  "./cards/card-064.png", // 怨凶
  "./cards/card-065.png", // 恐
  "./cards/card-066.png", // 新御三家吉
  "./cards/card-067.png", // 最凶
  "./cards/card-068.png", // 桃吉
  "./cards/card-069.png", // 正体不明
  "./cards/card-070.png", // 混ぜるな危険凶
  "./cards/card-071.png", // 温故知新吉
  "./cards/card-072.png", // 無垢吉
  "./cards/card-073.png", // 無邪吉
  "./cards/card-074.png", // 燻り凶
  "./cards/card-075.png", // 狂
  "./cards/card-076.png", // 狩猟吉
  "./cards/card-077.png", // 理不尽凶
  "./cards/card-078.png", // 理不尽凶？
  "./cards/card-079.png", // 甘凶
  "./cards/card-080.png", // 甘吉
  "./cards/card-081.png", // 神童吉
  "./cards/card-082.png", // 福吉
  "./cards/card-083.png", // 茄子吉
  "./cards/card-084.png", // 行儀注意凶
  "./cards/card-085.png", // 覆水不返凶
  "./cards/card-086.png", // 触らぬ神に祟りなし
  "./cards/card-087.png", // 謎吉
  "./cards/card-088.png", // 迂闊凶
  "./cards/card-089.png", // 通過儀礼吉
  "./cards/card-090.png", // 過剰摂取凶
  "./cards/card-091.png", // 銭凶
  "./cards/card-092.png", // 閃凶
  "./cards/card-093.gif", // 雲丹吉
  "./cards/card-094.gif", // 驚
  "./cards/card-095.gif", // 驚吉
  "./cards/card-096.png", // 相性凶
  "./cards/card-097.png", // 逆夢吉
];

// UR丁未吉は2027年の日本時間に限り抽選対象に含める。
const limitedCard2027 = "./cards/card-098.png";
const limitedStart2027 = Date.parse("2027-01-01T00:00:00+09:00");
const limitedEnd2027 = Date.parse("2028-01-01T00:00:00+09:00");

function availableCards(now = Date.now()) {
  if (now >= limitedStart2027 && now < limitedEnd2027) {
    return [...cards, limitedCard2027];
  }
  return cards;
}

const $ = selector => document.querySelector(selector);
const choose = list => list[Math.floor(Math.random() * list.length)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const svg = 'http://www.w3.org/2000/svg';
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const actors = $('#actors'), caption = $('#caption'), stage = $('#show');
let round = null, last = -1, topchan, rap, mayu, tube, rod;
// ジュラ運：カテゴリと、そのカテゴリ内の抽選候補。
const dailyLuck = [
  {
    image: "tops",
    name: "保護者運",
    outcomes: [
      ["見守り中", "後ろを振り向くと、トプスも振り向きます。"],
      ["過保護", "ひとりで出かけると、いつの間にかついて来ます。", "blessing1126"],
      ["任せたプス", "本日の保護者会議はおやつの後です。", "blessing1199"],
    ]
  },
  {
    image: 659,
    name: "食欲運",
    outcomes: [
      ["逃走中", "本日のnikuは足が速いです。"],
      ["おかわり", "おかわりの声だけがやけに響きます。", "mayuSoba"],
      ["食卓会議", "献立はトプスが検討中です。", "raptorScared"],
    ]
  },
  {
    image: "mayu",
    name: "はに運",
    outcomes: [
      ["はにはに", "粘土をひとつ分けてもらえます。"],
      ["はに！", "元気な返事が返ってきます。何の返事かは不明です。", "mayuBee"],
      ["はに……", "ちょっと眠そうです。そっとしておきましょう。", "nap"],
    ]
  },
  {
    image: 358,
    name: "キュイ運",
    outcomes: [
      ["大合唱", "一匹呼ぶと、たくさん来ます。", "mameRapHappy"],
      ["反響あり", "キュイ！と叫ぶと、遠くから返事があります。", "mameRap"],
      ["小声", "今日は小さめのキュイが聞こえます。", 457],
    ]
  },
  {
    image: "cheer",
    name: "お留守番運",
    outcomes: [
      ["万全", "保護者はまゆマジロに決まりました。"],
      ["順番待ち", "みんなで留守番をした結果、誰も外出しません。", "family"],
      ["帰宅歓迎", "ただいまの声でおやつの時間になります。", "mayuHappy"],
    ]
  },
  {
    image: "yasai4",
    name: "収穫運",
    outcomes: [
      ["ひと玉", "冷蔵庫の奥に、忘れていたyasaiが。"],
      ["豊作", "収穫物の運搬にトプスが呼ばれます。"],
      ["現地集合", "yasaiのほうから近づいてきます。"],
    ]
  },
  {
    image: "nap",
    name: "お昼寝運",
    outcomes: [
      ["すやすや", "今日は三匹ぶん、布団を敷きましょう。", "sleep"],
      ["延長", "起きる予定の時刻が延期されました。"],
      ["添い寝", "起きたら隣に誰かがいます。", "sleep"],
    ]
  },
  {
    image: 1058,
    name: "胴の長さ",
    outcomes: [
      ["過去最長", "こたつから出ずにみかんが取れます。"],
      ["測定不能", "巻尺をもう一本持ってきてください。"],
      ["平常", "本日の長さについては専門家も安心しています。", "tops"],
    ]
  },
  {
    image: 1383,
    name: "お届け運",
    outcomes: [
      ["プス在中", "天地無用。たまに中から開きます。"],
      ["置き配", "玄関に段ボール。中からプスと聞こえます。"],
      ["配送中", "荷物が自力でこちらに向かっています。"],
    ]
  },
  {
    image: "ball",
    name: "坂道運",
    outcomes: [
      ["下り良好", "帰りはトプスに迎えに来てもらいましょう。", "blessingBoard"],
      ["ころころ", "目的地より少し先まで行ってしまいます。"],
      ["上り坂", "今日はゆっくり行きましょう。", "mameLean"],
    ]
  },
  {
    image: "ride",
    name: "相乗り運",
    outcomes: [
      ["定員二匹", "本日の行き先はラプトルにおまかせ。"],
      ["寄り道", "乗客が全員おやつ屋を指さします。"],
      ["増便", "気がつけばもう一匹乗っています。", "family"],
    ]
  },
  {
    image: "folded",
    name: "説得力",
    outcomes: [
      ["本人談", "トプは太ってない。もう一度言います。"],
      ["満場一致", "トプスひとりによる採決です。", "raptorPray"],
      ["審議続行", "大事な話なのですが、そろそろおやつです。"],
    ]
  },
  {
    image: "sleep",
    name: "初夢運",
    outcomes: [
      ["川の字", "布団の真ん中を少し空けておくと吉。"],
      ["夢の続き", "目が覚めても、もうちょっとだけ寝たいです。", "blessing1037"],
      ["出演多数", "夢の中でジュラシックが大集合します。"],
    ]
  },
  {
    image: "mayuCurry",
    name: "カレー運",
    outcomes: [
      ["まっきいろ", "一晩寝かせたら、誰かが先に起きます。"],
      ["熟成中", "まゆマジロが鍋の様子を確認しています。"],
      ["おかわり", "今日の食卓にも黄色が増えました。"],
    ]
  },
  {
    image: "blessingPizza",
    name: "ピザ運",
    outcomes: [
      ["文化の極み", "トプスがもう一切れを見つめています。"],
      ["チーズ伸長", "チーズの行方を全員で見守っています。"],
      ["円満", "丸いピザをみんなで分けると吉。"],
    ]
  },
  {
    image: "blessingTenhou",
    name: "ラーメン運",
    outcomes: [
      ["湯気上々", "湯気の向こうにトプスの笑顔が見えます。"],
      ["麺待ち", "トプスが丼の到着を待っています。"],
      ["啜り日和", "今日の一杯について長い感想が聞けそうです。", "mayuNoodles"],
    ]
  },
  {
    image: "mame",
    name: "フイ運",
    outcomes: [
      ["フイ！", "ちいさな声がどこかから聞こえます。", "mameReact"],
      ["豆粒大", "まめトプの存在感は大きめです。"],
      ["連呼", "一匹分のはずなのに、返事が何度も聞こえます。", "mameLean"],
    ]
  },
  {
    image: "mayu",
    name: "粘土運",
    outcomes: [
      ["造形日和", "何を作ったのかは、完成してからのお楽しみ。"],
      ["まるい", "今日の作品はよく転がりそうです。", "ball"],
      ["乾燥待ち", "粘土作品と一緒に、しばし休憩。", "nap"],
    ]
  },
  {
    image: "blessingSoccer",
    name: "創作運",
    outcomes: [
      ["突然のひらめき", "無関係なsozaiを並べたら何かが始まりました。"],
      ["連鎖中", "昨日のコラから今日のコラが生えてきます。", "blessing1313"],
      ["命名保留", "とりあえずsozaiとして置いておきましょう。", "folded"],
    ]
  },
  {
    image: "net",
    name: "探索運",
    outcomes: [
      ["新種発見", "見たことのない姿が草むらから現れます。"],
      ["未確認", "正体についてはスレで議論してください。"],
      ["空振り", "捕まえたつもりが、網に葉っぱが一枚。"],
    ]
  },
  {
    image: "guitar",
    name: "演奏運",
    outcomes: [
      ["絶好調", "まゆマジロの演奏会。観客は自由参加です。"],
      ["リハーサル", "第一音が鳴ったところで休憩に入ります。"],
      ["はに調", "聞いたことのない調性です。"],
    ]
  },
  {
    image: "ball",
    name: "回転運",
    outcomes: [
      ["ころん", "丸いものがひとつ転がってきます。"],
      ["軌道安定", "まゆマジロが上手に方向転換しました。"],
      ["休止中", "今日は転がらず、のんびり過ごしましょう。", "mayu"],
    ]
  },
  {
    image: "family",
    name: "一家団欒運",
    outcomes: [
      ["ほっこり", "三匹ぶんのおやつを用意しておきましょう。"],
      ["こたつ占拠", "入れる場所が少しだけ残っています。"],
      ["ただいま", "今日もなんだかんだ一つ屋根の下です。"],
    ]
  },
  {
    image: "eirin",
    name: "アノマロ遭遇運",
    outcomes: [
      ["目撃情報", "遠くに見えたのはアノマロえーりんでしょうか。"],
      ["夢の中", "目を覚ましても少しだけ気になります。"],
      ["不在", "本日の目撃情報はありません。"],
    ]
  },
  {
    image: "juranyan",
    name: "邪悪運",
    outcomes: [
      ["無実", "何もしていないのに疑われそうです。"],
      ["疑惑あり", "何かが起こると、真っ先に名前を挙げられます。"],
      ["邪悪認定", "無実だと分かっても、やはりジュラにゃんは邪悪。"],
    ]
  },
  {
    image: "juranyan",
    name: "商売運",
    outcomes: [
      ["繁盛", "ジュラにゃんクイーンの売れ行きは上々です。"],
      ["巡回中", "遠くから石焼き芋を売る声が聞こえてきます。", "yakiimoCar"],
      ["おみくじ完売", "おみくじはなくなりましたが、焼き芋はまだあります。", "yakiimo"],
    ]
  },
  {
    image: "juranyan",
    name: "仙術運",
    outcomes: [
      ["成功", "ジュラにゃんはその道のプロまし。"],
      ["準備中", "仙術を披露する前に、まずお茶にするまし。"],
      ["神出鬼没", "どこから現れたのか、誰も見ていません。"],
    ]
  },
  {
    image: "juranyan",
    name: "不憫運",
    outcomes: [
      ["濡れ衣", "身に覚えのないことで謝る羽目になりそうです。"],
      ["留守中", "帰宅したら、なぜか家にジュラシックが集まっています。"],
      ["とばっちり", "何もしていないのに、なぜか後片付けを任されます。"],
    ]
  },
];

// トプスのありがたいお姿：運勢や珍事とは独立して抽選する。
const poseBlessings = [
  ["tops", "通常のお姿", "何も起きていないトプス。これが一番尊いという説があります。"],
  ["openArms", "すべてを受け入れるお姿", "両腕を広げ、あなたの運勢を受け止めてくださいます。"],
  ["folded", "思案なさるお姿", "何を考えているかは不明です。おそらく重要なことです。"],
  ["point", "道をお示しになるお姿", "指した方向に吉があるかもしれません。おやつ屋かもしれません。"],
  [1383, "お届けになったお姿", "ありがたみは段ボールに包まれて届けられます。"],
  ["blessing968", "天使のようなお姿", "羽が生えました。飛べるかどうかは別問題です。"],
  ["blessing949", "機動力に満ちたお姿", "移動は円滑です。段差にはお気をつけください。"],
  ["blessing1005", "ラプトルをお乗せになったお姿", "本日の乗客も運転手も平穏でありますように。"],
  ["blessing1037", "安眠のお姿", "ありがたみを受け取ったら、そっとしておきましょう。"],
  ["blessing1109", "舞踊のお姿", "奉納の舞です。たぶん。"],
  ["blessing1126", "保護者としてのお姿", "抱きしめている側と抱きしめられている側の認識は別々です。"],
  ["blessing1136", "球技に励むお姿", "本日もシュートの前から満面の自信です。"],
  ["blessing1145", "威厳に満ちたお姿", "サングラス越しにあなたの運勢を見守っています。"],
  ["blessing1157", "公共交通のお姿", "お乗り遅れにご注意ください。停留所は未定です。"],
  ["blessing1170", "華麗なお姿", "今年も軽やかな足取りで参りましょう。"],
  ["blessing1179", "立派なフリルのお姿", "ありがたみが周囲にはみ出しています。"],
  ["blessing1199", "手をお上げになったお姿", "挙手ひとつにも、たいへん大きな存在感です。"],
  ["blessing1202", "お食事のお姿", "お食事中です。ありがたみの授与は食後に行われます。"],
  ["blessing1235", "マントをお召しのお姿", "特別な一日であるかのような気持ちになれます。"],
  ["blessing1278", "お出かけのお姿", "かばんの中身は本人にお確かめください。"],
  ["blessing1288", "後ろ向きにお休みのお姿", "ご利益に正面も背面もございません。"],
  ["blessing1313", "三面のお姿", "一度に三方向からありがたみを受け取れます。"],
  ["blessing1323", "片足立ちのお姿", "均衡を保っております。たいへんありがたいことです。"],
  ["blessingSelfie", "写り込まれるお姿", "あなたの記念写真が、トプスの記念写真になりました。"],
  ["blessingPizza", "ピザ文化を享受なさるお姿", "人間の生み出した文化の極みです。フリルが減っていることについては触れないでください。"],
  ["blessingAgile", "俊敏なるお姿", "見た目からは予測できない速度です。研究者も困惑しています。"],
  ["blessingBoard", "華麗に滑走なさるお姿", "ボードを乗りこなすトプス。その身体能力は侮れません。"],
  ["blessingSoccer", "物理法則を超越なさるお姿", "サッカーボールは蹴るものだという固定観念から解放されました。"],
  ["blessingKabutops", "カブトプス", "カブトプスです。"],
  ["blessingMuscle", "筋骨隆々のお姿", "どうやら、ありがたみは筋肉にも宿るようです。"],
  ["blessingTenhou", "肉揚げラーメンを召し上がるお姿", "テンホウの肉揚げラーメンです。ありがたみは麺が伸びる前にお受け取りください。"],
];

function drawDailyLuck(count = 3) {
  const pool = dailyLuck.slice();
  return Array.from({length: Math.min(count, pool.length)}, () => {
    const index = Math.floor(Math.random() * pool.length);
    const category = pool.splice(index, 1)[0];
    // 個別の結果に画像指定がある場合だけ、カテゴリ共通画像を上書きする。
    const [status, description, image = category.image] = choose(category.outcomes);
    return {image, name: category.name, status, description};
  });
}

function renderDailyExtras(ticket) {
  const list = $('#luckList');
  list.replaceChildren();
  for (const outcome of ticket.luck) {
    const row = document.createElement('div');
    row.className = 'luck-row';
    const img = assetImage(outcome.image);
    if (!assetCache.get(String(outcome.image))?.image) img.style.visibility = 'hidden';
    const content = document.createElement('div');
    const name = document.createElement('small');
    name.textContent = outcome.name;
    const status = document.createElement('b');
    status.textContent = outcome.status;
    const description = document.createElement('p');
    description.textContent = outcome.description;
    content.append(name, status, description);
    row.append(img, content);
    list.append(row);
  }
  const [id, title, description] = ticket.blessing;
  const image = assetImage(id, title);
  image.dataset.pose = String(id);
  if (!assetCache.get(String(id))?.image) image.style.visibility = 'hidden';
  $('#blessing img').replaceWith(image);
  $('#blessing b').textContent = title;
  $('#blessing p').textContent = description;
}

for (let i = 0; i < 4; i++) {
  let corner = document.createElementNS(svg, 'svg');
  corner.setAttribute('viewBox', '0 0 46 46');
  corner.setAttribute('class', 'corner');
  corner.innerHTML = '<use href="#knot"/>';
  corner.style.cssText = (i < 2 ? 'top' : 'bottom') + ':12px;' + (i % 2 ? 'right' : 'left') + ':12px;transform:scale(' + (i % 2 ? -1 : 1) + ',' + (i < 2 ? 1 : -1) + ')';
  $('#world').append(corner);
}
for (let i = 0; i < 24; i++) {
  $('#rays').insertAdjacentHTML('beforeend', '<path d="M410 325l-21 -340h42z" fill="#fff7db" opacity=".22" transform="rotate(' + i * 15 + ' 410 325)"/>');
}
for (const [x, y, k] of [
  [144, 87, .7],
  [202, 63, 1.2],
  [94, 277, .7],
  [65, 329, 1],
  [715, 135, 1.2],
  [739, 167, .55],
  [664, 63, .65],
  [720, 320, 1],
  [271, 87, .57],
  [525, 58, .6],
  [337, 29, .42],
  [574, 110, .8],
  [622, 280, .6]
]) {
  $('#stars').insertAdjacentHTML('beforeend', '<use href="#star" transform="translate(' + x + ' ' + y + ') scale(' + k + ')"/>');
}

function move(el, frames, ms, options = {}) {
  return el.animate(frames, {duration: ms, easing: 'ease-in-out', fill: 'forwards', ...options});
}

function pose(el, poses, ms, options) {
  return move(el, poses.map(transform => ({transform})), ms, options);
}

function character(id, x, y, width, mirror = false, z = 3) {
  const el = document.createElement('div');
  el.className = 'actor';
  el.style.cssText = 'left:' + (x - width / 2) + '%;bottom:' + y + '%;width:' + width + '%;z-index:' + z;
  const im = assetImage(id);
  if (mirror) im.style.transform = 'scaleX(-1)';
  el.append(im);
  actors.append(el);
  return el;
}
// 文字数に応じた最低表示時間。演出の動きとは独立して確保する。
let captionUntil = 0;

function readingTime(words) {
  const count = Array.from(words.replace(/\s/g, '')).length;
  return Math.max(1250, 700 + count * 120);
}
// 基本の立ち絵は顔の横位置を指定。反転・表情差分・移動後の位置にも対応する。
// 横長の画像、複数のキャラを含む画像には、呼び出し側から個別の位置を指定できる。
const captionFaceX = {
  tops: .55,
  openArms: .50,
  folded: .54,
  point: .54,
  '358': .66,
  raptorPray: .62,
  raptorScared: .64,
  shock: .65,
  mameRap: .65,
  mameRapHappy: .65,
  ride: .70,
  '457': .69,
  mayu: .73,
  mayuHappy: .70,
  mayuCry: .70,
  cheer: .52,
  mayuCurry: .57,
  guitar: .51,
  net: .53,
  mayuBee: .70,
  mame: .55,
  mameReact: .55,
  mameLean: .65,
  juranyan: .73,
  '1058': .80,
  topsStretch: .65,
  sleep: .42,
  blessingBoard: .55,
  blessingSoccer: .55,
  blessingAgile: .55,
  blessingPizza: .53,
  blessingTenhou: .53,
  blessingKabutops: .55,
  blessingMuscle: .55,
  blessingSelfie: .60
};

function captionAt(actor, faceX) {
  return {actor, faceX};
}
let captionFrame = 0;

function stopCaptionTracking() {
  if (captionFrame) cancelAnimationFrame(captionFrame);
  captionFrame = 0;
}

function speakerScreenX(speaker) {
  const actor = speaker.actor || speaker;
  if (!actor?.isConnected || getComputedStyle(actor).visibility === 'hidden') return null;
  const image = actor.matches('img[data-asset]') ? actor : actor.querySelector('img[data-asset]');
  const target = image || actor;
  const rect = target.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  let face = speaker.faceX ?? captionFaceX[image?.dataset.asset] ?? .5;
  if (image?.style.transform.includes('scaleX(-1)')) face = 1 - face;
  return rect.left + rect.width * face;
}
// 配置だけを計算する純粋関数。長い台詞・複数話者・画面端でもはみ出させない。
function captionLayout(points, left, right, width, margin) {
  const span = Math.max(1, right - left);
  const safe = Math.min(margin, span / 2);
  const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
  const targets = points
  .filter(x => Number.isFinite(x) && x >= left && x <= right)
  .map(x => clamp(x, left + safe, right - safe))
  .sort((a, b) => a - b);
  const minWidth = targets.length > 1 ? Math.min(span, targets.at(-1) - targets[0] + safe * 2) : 0;
  const w = Math.min(span, Math.max(width, minWidth));
  const mid = targets.length ? (targets[0] + targets.at(-1)) / 2 : (left + right) / 2;
  const x = clamp(mid - w / 2, left, right - w);
  const tails = targets.map(t => clamp(t - x, Math.min(safe, w / 2), Math.max(w - safe, w / 2)));
  return {x, width: w, minWidth, tails};
}

function trackCaption(bubble, speakers, tails) {
  const frame = caption.getBoundingClientRect();
  const viewport = document.documentElement.clientWidth;
  const left = Math.max(0, -frame.left) + 4;
  const right = Math.min(frame.width, viewport - frame.left) - 4;
  if (right <= left) return;
  const margin = Math.max(10, parseFloat(getComputedStyle(bubble).fontSize) * .72);
  const points = speakers.map(speakerScreenX).filter(x => x !== null).map(x => x - frame.left);
  // 先に複数話者の矢印が収まる幅を確保してから、折り返された実寸で配置する。
  const bounds = captionLayout(points, left, right, 0, margin);
  const maxWidth = (right - left) + 'px', minWidth = bounds.minWidth + 'px';
  if (bubble.style.maxWidth !== maxWidth) bubble.style.maxWidth = maxWidth;
  if (bubble.style.minWidth !== minWidth) bubble.style.minWidth = minWidth;
  const layout = captionLayout(points, left, right, bubble.offsetWidth, margin);
  bubble.style.left = layout.x + 'px';
  // 矢印が重なるほど接近した瞬間は一つにまとめる。
  const positions = layout.tails.filter((x, i, list) => i === 0 || x - list[i - 1] >= margin * .75);
  tails.forEach((tail, i) => {
    tail.hidden = i >= positions.length;
    if (!tail.hidden) tail.style.left = positions[i] + 'px';
  });
}

function say(words, speaker = null) {
  stopCaptionTracking();
  caption.replaceChildren();
  captionUntil = words ? performance.now() + readingTime(words) : 0;
  if (!words) return;
  const bubble = document.createElement('span');
  bubble.textContent = words;
  caption.append(bubble);
  // カブトプスの自己紹介だけは、従来どおり中央固定の吹き出しにする。
  if (speaker === 'fixed') {
    const tail = document.createElement('i');
    tail.className = 'caption-tail';
    tail.setAttribute('aria-hidden', 'true');
    tail.style.left = '50%';
    bubble.append(tail);
    return;
  }
  const speakers = (Array.isArray(speaker) ? speaker : [speaker]).filter(Boolean);
  // 地の文・舞台外の声・読込中は中央に表示し、話者を誤認させない。
  if (!speakers.length) return;
  bubble.classList.add('caption-spoken');
  const tails = speakers.map(() => {
    const tail = document.createElement('i');
    tail.className = 'caption-tail';
    tail.setAttribute('aria-hidden', 'true');
    bubble.append(tail);
    return tail;
  });
  const update = () => {
    if (!bubble.isConnected || stage.hidden) {
      captionFrame = 0;
      return;
    }
    trackCaption(bubble, speakers, tails);
    captionFrame = requestAnimationFrame(update);
  };
  update();
}

async function holdCaption(pause) {
  const remaining = Math.ceil(captionUntil - performance.now());
  if (remaining > 0) await pause(remaining, true);
}
// レア演出は舞台や登場人物の動きが大きいため、全台詞を従来の中央固定にする。
const fixedCaptionRoutes = new Set([6, 20, 21, 22]); // 初夢・創世記・竹林・大祝祭
async function speak(words, pause, speaker = null) {
  await holdCaption(pause);
  say(words, fixedCaptionRoutes.has(round?.route) ? 'fixed' : speaker);
}
// フラッシュではなく、拡がる光の輪と集中線で見せ場を強調する。
function spectacle(kind = 'gold', x = 50, y = 40) {
  if (reduced.matches) return;
  const fx = $('#fx');
  for (const [className, endScale, opacity] of [
    ['jura-impact', kind === 'soft' ? 1.35 : 1.75, kind === 'soft' ? .28 : .62],
    ['jura-ring', kind === 'soft' ? 1.7 : 2.35, kind === 'soft' ? .3 : .72]
  ]) {
    const effect = document.createElement('div');
    effect.className = className + ' ' + kind;
    effect.style.left = x + '%';
    effect.style.top = y + '%';
    fx.append(effect);
    move(effect, [
      {transform: 'translate(-50%,-50%) scale(.3)', opacity: 0},
      {transform: 'translate(-50%,-50%) scale(.85)', opacity, offset: .24},
      {transform: 'translate(-50%,-50%) scale(' + endScale + ')', opacity: 0}
    ], kind === 'soft' ? 1900 : 1250, {easing: 'ease-out'}).onfinish = () => effect.remove();
  }
}

function hop(el, height = 4, times = 1) {
  pose(el, ['translateY(0)', 'translateY(-' + height + 'cqw)', 'translateY(0)'], 340, {iterations: times});
}

function burst(x = 50, y = 40) {
  if (reduced.matches) return;
  for (let i = 0; i < 52; i++) {
    const flake = document.createElement('i');
    flake.style.cssText = 'left:' + x + '%;top:' + y + '%;background:' + choose(['#ffbb30', '#ff6041', '#fff4d2', '#5bcac6', '#f9a6c9', '#cfbcff']);
    $('#fx').append(flake);
    const dx = Math.random() * 82 - 41, dy = Math.random() * 27 + 4;
    move(flake, [
      {transform: 'none'},
      {transform: 'translate(' + dx * .65 + 'cqw,-' + dy + 'cqw) rotate(220deg)', opacity: 1, offset: .45},
      {transform: 'translate(' + dx + 'cqw,24cqw) rotate(630deg)', opacity: 0}
    ], 1000 + Math.random() * 720, {easing: 'ease-out'}).onfinish = () => flake.remove();
  }
}
// 画面上の足元を基準に、余白の違う立ち絵を切り替える。
function topsFace(face) {
  const widths = {tops: 24.5, openArms: 34.3, folded: 24.5, point: 29};
  const width = widths[face] || 24.5;
  topchan.style.left = (25.615 - width / 2) + '%';
  topchan.style.width = width + '%';
  swapAsset(topchan, face);
}

function mayuFace(face) {
  const upright = face === 'cheer';
  mayu.style.left = upright ? '54.5%' : '53%';
  mayu.style.width = upright ? '11%' : '14%';
  swapAsset(mayu, face);
}

function clearScene() {
  actors.replaceChildren();
  $('#fx').replaceChildren();
  say('');
}

function prepare() {
  clearScene();
  tube = document.createElement('div');
  tube.id = 'tube';
  tube.innerHTML = '<img alt="ジュラみくじの筒"><div class="stick"></div>';
  tube.firstChild.replaceWith(assetImage('tube', 'ジュラみくじの筒'));
  actors.append(tube);
  rod = tube.lastChild;
  topchan = character('tops', 25.615, 18, 24.5);
  rap = character(358, 75, 13.8, 21.5, true);
  mayu = character('mayu', 60, 12.8, 14, true, 4);
}

function controls(busy) {
  $('#play').hidden = $('#hit').hidden = busy || !openingReady;
  $('.opts').hidden = busy || !openingReady || !previewMode;
  $('#skip').hidden = !busy;
  $('#loadRetry').hidden = true;
  $('#show').classList.toggle('busy', busy);
}
// 通常の結果表示だけ、札以外を2.5秒暗くし、その後2秒で明るさを戻す。
let resultShadeAnimation = null;

function clearResultSpotlight() {
  const animation = resultShadeAnimation;
  resultShadeAnimation = null;
  if (animation) animation.cancel();
  $('#resultShade').hidden = true;
  $('#world').classList.remove('result-spotlight');
}

function beginResultSpotlight(ticket) {
  clearResultSpotlight();
  if (ticket.skipped || reduced.matches) return;
  const shade = $('#resultShade');
  $('#world').classList.add('result-spotlight');
  shade.hidden = false;
  const animation = move(shade, [
    {opacity: .68, offset: 0},
    {opacity: .68, offset: 2500 / 4500},
    {opacity: 0, offset: 1}
  ], 4500, {easing: 'linear'});
  resultShadeAnimation = animation;
  animation.onfinish = () => {
    if (resultShadeAnimation === animation) clearResultSpotlight();
  };
}
let idleGeneration = 0;

async function idle() {
  stopIdleEvent();
  idleSceneReady = false;
  resetKeepsake();
  const generation = ++idleGeneration;
  clearResultSpotlight();
  round = null;
  $('#result').hidden = true;
  stage.hidden = false;
  controls(false);
  clearScene();
  if (coreAssets.some(id => !assetCache.get(id)?.image)) say('画像を読み込んでいます…');
  const failed = await loadAssets(coreAssets);
  if (round || generation !== idleGeneration) return;
  if (failed.length) {
    say('画像を読み込めませんでした。振ると再試行します。');
    return;
  }
  prepare();
  if (!reduced.matches) {
    [topchan, rap, mayu].forEach((el, i) => pose(el, ['none', 'translateY(-.52cqw) rotate(' + (i ? 2 : -1.5) + 'deg)', 'none'], 2350 - i * 350, {iterations: Infinity}));
    pose(tube, ['rotate(-2deg)', 'rotate(2deg)', 'rotate(-2deg)'], 3100, {iterations: Infinity});
  }
  idleSceneReady = true;
  scheduleIdleEvent();
}


// 放置演出：抽選とは独立したタイマー・描画レイヤー・キャンセル処理。
const IDLE_DELAY_MS = 60000;
const IDLE_CUE_MS = 30000;
const idleEventNames = [
  '待ちくたびれたトプス',
  '勝手に営業を始めるジュラにゃん',
  'yasaiの大移動',
  '御籤筒の正体',
  'まめたちの侵略',
  'カブトプス',
  'トプスによる催促'
];

let idleEventTimer = null;
let idleEventRun = null;
let idleSceneReady = false;
let lastIdleEvent = -1;

function canPlayIdleEvent() {
  return openingReady && idleSceneReady && !round && !stage.hidden &&
    !document.hidden && !reduced.matches;
}

// 中断した演出の非同期処理が、次の演出や抽選に触れないようにする。
function stopIdleEvent() {
  clearTimeout(idleEventTimer);
  idleEventTimer = null;
  const run = idleEventRun;
  if (!run) return;
  idleEventRun = null;
  run.controller.abort();
  run.layer.getAnimations({subtree: true}).forEach(animation => animation.cancel());
  run.extraAnimations.forEach(animation => animation.cancel());
  run.layer.remove();
  run.hiddenActors.forEach(([el, value]) => {
    el.style.visibility = value;
  });
  say('');
}

function scheduleIdleEvent() {
  clearTimeout(idleEventTimer);
  idleEventTimer = null;
  if (!canPlayIdleEvent() || idleEventRun) return;
  idleEventTimer = setTimeout(() => {
    idleEventTimer = null;
    if (!canPlayIdleEvent()) return;
    const candidates = idleEventNames.map((_, i) => i).filter(i => i !== lastIdleEvent);
    startIdleEvent(choose(candidates));
  }, IDLE_DELAY_MS);
}

function idleEventPause(run, ms) {
  return new Promise((resolve, reject) => {
    const signal = run.controller.signal;
    if (signal.aborted) {
      reject(cancelled);
      return;
    }
    const abort = () => {
      clearTimeout(timer);
      reject(cancelled);
    };
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', abort);
      resolve();
    }, ms);
    signal.addEventListener('abort', abort, {once: true});
  });
}

function idleHide(run, ...elements) {
  elements.forEach(el => {
    if (!el || run.hiddenActors.some(([saved]) => saved === el)) return;
    run.hiddenActors.push([el, el.style.visibility]);
    el.style.visibility = 'hidden';
  });
}

function idleActor(run, id, x, y, width, mirror = false, z = 3) {
  const el = character(id, x, y, width, mirror, z);
  run.layer.append(el);
  return el;
}

function idleWalk(el, from, to, duration, {bounce = true, direction = 0} = {}) {
  // 親要素の移動と、素材の足取りは別々に管理する。
  const motion = pose(el, [
    `translateX(${from}cqw)`,
    `translateX(${to}cqw)`
  ], duration, {easing: 'linear'});
  if (direction) el.firstChild.style.transform = direction < 0 ? 'scaleX(-1)' : 'none';
  if (bounce) {
    const steps = Math.max(1, Math.round(duration / 350));
    move(el.firstChild, [
      {translate: '0 0'},
      {translate: '0 -.55cqw'},
      {translate: '0 0'}
    ], duration / steps, {iterations: steps, fill: 'none', easing: 'ease-in-out'});
  }
  return motion;
}

function idleFade(el, from, to, duration = 380) {
  return move(el, [{opacity: from}, {opacity: to}], duration);
}

// 退場したキャラのアニメーションは、その場で解放する。
function idleRemove(el) {
  el.getAnimations({subtree: true}).forEach(animation => animation.cancel());
  el.remove();
}

async function idleSay(run, text, speaker, duration = 3200) {
  say(text, speaker);
  await idleEventPause(run, Math.max(duration, readingTime(text)));
  say('');
}

async function playIdleEvent(run, which, cueMs) {
  const pause = ms => idleEventPause(run, ms);

  if (which === 0) {
    // 三匹は元の立ち位置から動き出す。最後は既存の三匹の寝姿へ。
    idleHide(run, topchan, rap, mayu);
    const top = idleActor(run, 'tops', 25.615, 18, 24.5);
    const r = idleActor(run, 358, 75, 13.8, 21.5, true);
    const m = idleActor(run, 'mayu', 60, 12.8, 14, true, 4);
    await pause(450);
    await idleSay(run, 'まだ引かないプス？', top, 3100);
    await pause(1250);
    await idleSay(run, '……。', top, 1700);
    pose(top, ['none', 'rotate(-4deg) scaleY(.92)', 'rotate(-7deg) scaleY(.83)'], 400);
    await pause(400);
    idleFade(top, 1, 0, 280);
    const resting = idleActor(run, 'blessing1037', 28, 15, 31);
    idleFade(resting, 0, 1, 350);
    await pause(420);
    idleRemove(top);
    await pause(850);
    idleWalk(r, 0, -30, 1700);
    idleWalk(m, 0, -20, 1450);
    await pause(1800);
    [resting, r, m].forEach(el => idleFade(el, 1, 0, 440));
    const family = idleActor(run, 'sleep', 36, 5, 58, false, 6);
    idleFade(family, 0, 1, 480);
    await pause(500);
    [resting, r, m].forEach(idleRemove);
    // 寝息は小さく、台詞ではなく眠っている気配として見せる。
    const snore = document.createElement('span');
    snore.className = 'snore';
    snore.textContent = 'Z z z…';
    snore.style.cssText = 'left:24%;top:18%;font-size:3.3cqw;pointer-events:none';
    run.layer.append(snore);
    move(snore, [
      {opacity: 0, transform: 'translate(0, 1cqw)'},
      {opacity: .9, offset: .35},
      {opacity: 0, transform: 'translate(3cqw, -3cqw)'}
    ], 2100, {iterations: 3, fill: 'none'});
    await pause(6500);
    idleFade(family, 1, 0, 500);
    await pause(520);
    return;
  }

  if (which === 1) {
    // ジュラにゃんは左向きの車で登場。商売を始め、売れずに帰る。
    idleHide(run, topchan, rap, mayu);
    const car = idleActor(run, 'yakiimoCar', 72, 13, 40, false, 3);
    idleWalk(car, 57, 0, 2100, {bounce: false});
    await pause(2300);
    const nyan = idleActor(run, 'juranyan', 28, 12, 37, false, 5);
    idleWalk(nyan, -53, 0, 1500);
    await pause(1650);
    await idleSay(run, 'ここなら商売できそうまし！', nyan, 3400);
    const potatoes = idleActor(run, 'yakiimo', 44, 9, 10, false, 6);
    move(potatoes, [
      {opacity: 0, transform: 'scale(.85) translateY(1cqw)'},
      {opacity: 1, transform: 'none'}
    ], 430);
    await pause(500);
    await idleSay(run, 'いしや〜きいも〜まし〜！', nyan, 3500);
    await pause(2500);
    await idleSay(run, '……。', nyan, 1700);
    idleFade(potatoes, 1, 0, 450);
    await pause(500);
    idleRemove(potatoes);
    // 看板の文字を反転させないよう、車は左向きのまま退場する。
    idleWalk(nyan, 0, -53, 1650, {direction: -1});
    await pause(400);
    idleWalk(car, 0, -115, 2700, {bounce: false});
    await pause(2750);
    return;
  }

  if (which === 2) {
    // 一玉、もう一玉、そして群れ。説明のない横断を見せる。
    const cross = (width, y, duration, depth = 5) => {
      const vegetable = idleActor(run, 'yasai4', 109, y, width, true, depth);
      const motion = idleWalk(vegetable, 0, -125, duration);
      motion.onfinish = () => idleRemove(vegetable);
    };
    cross(10, 5, 5100);
    await pause(2700);
    cross(11.5, 7, 5300);
    await pause(2700);
    const flock = [
      [9, 10, 5200, 4], [12, 4, 5550, 6],
      [10, 12, 5050, 4], [13, 3, 5400, 7],
      [8, 13, 4850, 3], [11, 6, 5300, 5],
      [10, 9, 5100, 4], [12, 4, 5500, 6],
      [9, 11, 5150, 4], [11, 5, 5350, 5]
    ];
    for (const args of flock) {
      cross(...args);
      await pause(540);
    }
    await pause(5600);
    return;
  }

  if (which === 3) {
    // 筒の陰から、顔だけをのぞかせる。元のトプスと重複させない。
    idleHide(run, topchan);
    run.layer.style.zIndex = '1';
    const top = idleActor(run, 'tops', 25.615, 18, 24.5);
    pose(top, [
      'none', 'translateX(13cqw) scale(.8)', 'translateX(24.385cqw) scale(.59)'
    ], 1300);
    await pause(1450);
    run.extraAnimations.push(pose(tube, [
      'rotate(-2deg)', 'rotate(3deg)', 'rotate(-3deg)', 'rotate(-2deg)'
    ], 520, {iterations: 2, fill: 'none'}));
    await pause(1100);
    pose(top, ['translateX(24.385cqw) scale(.59)', 'translateX(10cqw) rotate(-5deg) scale(.8)'], 800);
    await pause(850);
    await idleSay(run, '……。', top, 3300);
    pose(top, ['translateX(10cqw) rotate(-5deg) scale(.8)', 'translateX(24.385cqw) scale(.59)'], 750);
    await pause(1700);
    // 元の位置へそっと戻るまでを一つの演出とする。
    pose(top, [
      'translateX(24.385cqw) scale(.59)', 'translateX(13cqw) scale(.8)', 'none'
    ], 1300);
    await pause(1350);
    return;
  }

  if (which === 4) {
    // 前列から後列へ増殖。異なるポーズと足元の高さで奥行きをつくる。
    const first = idleActor(run, 'mameLean', 13, 5, 14, false, 6);
    idleWalk(first, -32, 0, 1000);
    await pause(1400);
    const second = idleActor(run, 'mameRapHappy', 87, 6, 10, true, 6);
    idleWalk(second, 33, 0, 1000);
    await pause(1500);
    const crowd = [first, second];
    const positions = [
      [25, 5], [73, 5], [39, 4], [60, 4], [51, 6],
      [15, 23], [84, 22], [30, 24], [69, 24],
      [45, 22], [57, 25], [8, 38], [93, 37],
      [23, 37], [78, 39], [49, 39]
    ];
    for (let i = 0; i < positions.length; i++) {
      const [x, y] = positions[i];
      const id = ['mameRapHappy', 'mameLean', 'mame'][i % 3];
      const width = (id === 'mameLean' ? 13 : 9) * (y >= 22 ? .83 : 1);
      const el = idleActor(run, id, x, y, width, i % 2 === 0, y >= 22 ? 5 : 7);
      crowd.push(el);
      pose(el, [
        'translateY(2cqw) scale(.3)', 'translateY(-1cqw) scale(1.06)', 'none'
      ], 440);
      move(el.firstChild, [
        {translate: '0 0'}, {translate: '0 -.45cqw'}, {translate: '0 0'}
      ], 850 + i % 4 * 130, {iterations: Infinity});
      await pause(i < 5 ? 420 : 190);
    }
    await pause(4200);
    // 増殖後は一斉消滅させず、左右へ走り去る。
    for (const el of crowd) {
      const left = parseFloat(el.style.left);
      idleWalk(el, 0, left < 45 ? -115 : 115, 1450 + Math.abs(left - 45) * 9);
      await pause(65);
    }
    await pause(2050);
    return;
  }

  if (which === 5) {
    // カブトプスです。それだけです。登場と退場に少し間を取る。
    // 横幅ではなく高さを基準に、初期画面のトプスと同じくらいの大きさにする。
    const kabutops = idleActor(run, 'blessingKabutops', 50, 7, 40.3, false, 6);
    idleWalk(kabutops, -75, 0, 2400);
    await pause(2900);
    await idleSay(run, 'カブトプスです。', 'fixed', 3300);
    await pause(1000);
    idleWalk(kabutops, 0, 76, 2400);
    await pause(2450);
    return;
  }

  if (which === 6) {
    // 最初の台詞は1分経過直後。その後は30秒ごとの独立した時刻で進む。
    // 初期画面にいたトプスを引き継ぎ、最後は本当に舞台の外へ。
    idleHide(run, topchan);
    const x = 25.615, baseWidth = 24.5;
    const top = idleActor(run, 'tops', x, 18, baseWidth);
    const cues = [
      ['まだプス？', 'tops'],
      ['おみくじ引かないプス？', 'folded'],
      ['……。', 'tops'],
      ['', 'blessingPizza'],
      ['トプはもう帰るプス。', 'tops'],
      ['……。', 'tops']
    ];
    const started = performance.now();
    for (let i = 0; i < cues.length; i++) {
      const [words, id] = cues[i];
      if (top.firstChild.dataset.asset !== id) {
        const [w, h] = assetSizes[id];
        const width = baseWidth * (w / h) / (assetSizes.tops[0] / assetSizes.tops[1]);
        top.style.width = width + '%';
        top.style.left = (x - width / 2) + '%';
        swapAsset(top, id);
        pose(top, ['scaleY(.985)', 'none'], 220, {fill: 'none'});
      }
      if (words) {
        await idleSay(run, words, top, Math.min(3300, cueMs));
      }
      await pause(Math.max(0, started + (i + 1) * cueMs - performance.now()));
    }
    // 4分経過で退場。しばらく空席のままにして、無言で初期位置へ戻る。
    idleWalk(top, 0, -55, 1750);
    await pause(1800);
    await pause(cueMs < 10000 ? 2300 : 5500);
    idleWalk(top, -55, 0, 1850);
    await pause(1900);
  }
}

async function startIdleEvent(which, cueMs = IDLE_CUE_MS) {
  if (!canPlayIdleEvent() || idleEventRun || !idleEventNames[which]) return;
  clearTimeout(idleEventTimer);
  idleEventTimer = null;
  lastIdleEvent = which;
  const layer = document.createElement('div');
  layer.className = 'idle-event-layer';
  layer.setAttribute('aria-hidden', 'true');
  layer.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:6';
  actors.append(layer);
  const run = {
    layer,
    controller: new AbortController(),
    hiddenActors: [],
    extraAnimations: []
  };
  idleEventRun = run;
  try {
    await playIdleEvent(run, which, cueMs);
  } catch (error) {
    if (error !== cancelled) console.error(error);
  } finally {
    if (idleEventRun === run) {
      stopIdleEvent();
      scheduleIdleEvent();
    }
  }
}

// 通常操作で待機時間をリセット。実行中は抽選開始まで鑑賞できる。
function resetIdleEventClock() {
  if (!idleEventRun) scheduleIdleEvent();
}

['pointerdown', 'pointermove', 'keydown', 'wheel'].forEach(type => {
  document.addEventListener(type, resetIdleEventClock, {passive: true});
});

document.addEventListener('visibilitychange', () => {
  stopIdleEvent();
  if (!document.hidden) scheduleIdleEvent();
});

window.addEventListener('pagehide', stopIdleEvent);
window.addEventListener('pageshow', scheduleIdleEvent);
reduced.addEventListener('change', () => {
  stopIdleEvent();
  scheduleIdleEvent();
});

function handOut(x, angle, delay = 0) {
  const paper = character('back', x, 16, 5.4, false, 6);
  pose(paper, ['translate(' + (50 - x) + 'cqw,-25cqw) scale(.14)', 'translate(' + (50 - x) * .42 + 'cqw,-31cqw) rotate(' + angle * 2 + 'deg)', 'rotate(' + angle + 'deg)'], 590, {delay, fill: 'both'});
  return paper;
}

// 「おまかせ」では直前の一本を除き、初夢・創世記・悪夢・大祝祭をレア枠にする。
function pickScene() {
  const rare = Math.random();
  if (last !== 20 && rare < 0.02) return 20;
  if (last !== 21 && rare >= 0.02 && rare < 0.05) return 21;
  if (last !== 6 && rare >= 0.05 && rare < 0.10) return 6;
  // 大祝祭：1%。初夢・創世記・竹林のレア演出は従来の確率を維持する。
  if (last !== 22 && rare >= 0.10 && rare < 0.11) return 22;
  return choose([0, 1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 23, 24].filter(x => x !== last));
}

async function trouble(which, pause) {
  if (which === 0) {
    await speak('抜けないプス……', pause, topchan);
    topsFace('folded');
    pose(tube, ['none', 'rotate(-21deg) translateX(-3cqw)'], 350);
    pose(topchan, ['none', 'translateX(3cqw)', 'translateX(-3cqw)', 'translateX(1cqw)'], 500, {iterations: 2});
    await pause(1040);
    topchan.remove();
    // 足元を床に固定し、縦に伸びた専用素材へ切り替える。
    // 顔と吹き出しが舞台上部に収まるよう、横幅を抑える。
    const long = character('topsStretch', 27, 17.3, 30.5);
    long.style.transformOrigin = '50% 99%';
    pose(long, ['scaleY(.86)', 'scaleY(1.035)', 'scaleY(1)'], 520);
    pose(tube, ['rotate(-21deg) translateX(-3cqw)', 'rotate(18deg)', 'none'], 520);
    burst(38, 47);
    hop(rap, 6);
    mayuFace('cheer');
    hop(mayu, 4);
    await pause(230);
    await speak('トプがのびたプス。', pause, long);
    spectacle('comic', 38, 45);
    await pause(1510);
  } else if (which === 1) {
    await speak('キュイ？', pause, rap);
    hop(rap);
    await pause(620);
    rod.style.visibility = 'hidden';
    const landings = [-29, 31, -13, 12, -38, 22, -20, 37, 0];
    for (let i = 0; i < landings.length; i++) {
      const x = landings[i];
      // 次々に飛び出すまめラプ。耳の高さが従来と同程度になるよう幅を調整する。
      const id = i % 3 === 0 ? 'mameRap' : 'mameRapHappy';
      const small = character(id, 50, 60, 9.3, x > 0, 5);
      pose(small, ['scale(.12)', 'translate(' + x * .55 + 'cqw,-8cqw) rotate(' + (x > 0 ? 23 : -23) + 'deg)', 'translate(' + x + 'cqw,' + (i % 3 + 27) + 'cqw)'], 670);
      if (i === 2) await speak('キュイキュイキュイ！', pause, small);
      await pause(113);
    }
    topsFace('openArms');
    await speak('一匹ずつ出るプス！！', pause, topchan);
    spectacle('gold', 50, 36);
    burst(50, 36);
    hop(topchan, 2, 2);
    await pause(1510);
  } else if (which === 2) {
    topsFace('folded');
    await speak('ふたりとも、一本ずつプスよ', pause, topchan);
    await pause(1250);
    rod.style.visibility = 'hidden';
    handOut(73, 17);
    handOut(58, -7, 230);
    await pause(940);
    mayuFace('cheer');
    await speak('はに！　キュイ！', pause, [mayu, rap]);
    hop(mayu, 4);
    hop(rap, 3);
    handOut(36, -18, 80);
    await pause(940);
    topsFace('tops');
    await speak('……トプの分もあるプスか？', pause, topchan);
    await pause(1360);
    await holdCaption(pause);
    clearScene();
    const family = character('family', 50, 11, 40);
    move(family, [{transform: 'translateY(8cqw)', opacity: 0}, {transform: 'translateY(0)', opacity: 1}], 360);
    spectacle('gold', 50, 46);
    burst(50, 48);
    await pause(1200);
  } else if (which === 3) {
    const niku = character(659, -13, 12, 23, false, 7);
    // 夕ごはんと聞いて、思わず尻尾を差し出してしまうラプトル。
    swapAsset(rap, 'raptorScared');
    rap.style.bottom = '11%';
    await speak('今日の夕ごはんプス！', pause, topchan);
    pose(niku, ['none', 'translateX(63cqw)'], 920, {easing: 'linear'});
    await pause(925);
    rod.style.visibility = 'hidden';
    const thief = character('back', 50, 23, 5, false, 8);
    pose(thief, ['translateY(-31cqw)', 'rotate(20deg)'], 240);
    await pause(350);
    await speak('おみくじ持ってったプス！', pause, topchan);
    // 追いかける動作では通常姿勢に戻す。
    swapAsset(rap, 358);
    rap.style.bottom = '13.8%';
    spectacle('comic', 61, 46);
    pose(thief, ['rotate(20deg)', 'translateX(76cqw) rotate(42deg)'], 1250, {easing: 'linear'});
    pose(niku, ['translateX(63cqw)', 'translateX(139cqw)'], 1250, {easing: 'linear'});
    topsFace('openArms');
    for (const el of [rap, mayu, topchan]) {
      el.firstChild.style.transform = 'none';
      pose(el, ['none', 'translate(6cqw,-4cqw) rotate(8deg)', 'translate(18cqw,0)', 'translate(46cqw,-4cqw)', 'translate(115cqw,0)'], 1110, {easing: 'ease-in'});
      await pause(150);
    }
    await pause(1210);
  } else if (which === 4) {
    // 跳び込んだ場所と飛び出す場所を筒の穴にそろえる。
    await speak('はにっ！', pause, mayu);
    rod.style.visibility = 'hidden';
    mayu.remove();
    const ball = character('ball', 60, 12.8, 13, true, 5);
    ball.style.transformOrigin = '50% 50%';
    pose(ball, ['none', 'translate(-5cqw,-28cqw) rotate(-200deg)', 'translate(-10cqw,-20cqw) rotate(-360deg) scale(.08)'], 720);
    await pause(740);
    ball.style.visibility = 'hidden';
    await speak('そこはおうちじゃないプス！', pause, topchan);
    topsFace('openArms');
    pose(tube, ['none', 'rotate(-9deg)', 'rotate(9deg)', 'none'], 350, {iterations: 3});
    await pause(1110);
    await speak('キュイ！？', pause, rap);
    ball.style.visibility = 'visible';
    spectacle('comic', 55, 30);
    pose(ball, ['translate(-10cqw,-20cqw) scale(.1)', 'translate(2cqw,-32cqw) rotate(310deg)', 'translate(14cqw,-19cqw) rotate(660deg) scale(.77)'], 740);
    await pause(740);
    ball.remove();
    swapAsset(rap, 'ride');
    hop(rap, 3);
    await pause(280);
    await speak('はに。', pause, captionAt(rap, .7));
    await pause(1100);
  } else if (which === 5) {
    rod.style.visibility = 'hidden';
    const paper = handOut(40, -8);
    await pause(630);
    await speak('健康運……', pause, topchan);
    topsFace('folded');
    await pause(1120);
    paper.remove();
    await speak('トプは太ってない', pause, topchan);
    spectacle('comic', 26, 41);
    pose(topchan, ['none', 'translateX(3cqw) scale(1.07)'], 210);
    await pause(570);
    swapAsset(rap, 'shock');
    hop(rap, 6);
    const reaction = character('ball', 60, 12.8, 13, true, 4);
    mayu.remove();
    reaction.style.transformOrigin = 'center';
    pose(reaction, ['none', 'translate(7cqw,-8cqw) rotate(80deg)', 'translate(23cqw,0) rotate(220deg)', 'translate(42cqw,0) rotate(395deg)'], 1210, {easing: 'ease-out'});
    await pause(1390);
  } else if (which === 6) {
    // 初夢。ここだけは紙吹雪を控えて静かにめくる。
    await holdCaption(pause);
    clearScene();
    const bed = character('sleep', 50, 12, 60);
    bed.style.transformOrigin = '50% 80%';
    move(bed, [{opacity: 0}, {opacity: 1}], 420);
    spectacle('soft', 50, 43);
    pose(bed, ['scale(1)', 'scale(1.018)', 'scale(1)'], 1960, {iterations: Infinity});
    for (const [x, y, delay] of [[36, 58, 0], [62, 40, 540], [29, 31, 1050]]) {
      const z = document.createElement('i');
      z.className = 'snore';
      z.style.left = x + '%';
      z.style.bottom = y + '%';
      z.textContent = 'Ｚ';
      actors.append(z);
      move(z, [{transform: 'translate(0,0) scale(.4)', opacity: 0}, {opacity: 1, offset: .28}, {transform: 'translate(3cqw,-9cqw) scale(1.12)', opacity: 0}], 1680, {iterations: Infinity, delay, fill: 'both'});
    }
    await pause(620);
    await speak('……すぅ……', pause, captionAt(bed, .42));
    await pause(1520);
    await speak('……もう食べられないプス……', pause, captionAt(bed, .42));
    await pause(1930);
  } else {
    await extraScene(which, pause);
  }
}

// 追加演出で使う小道具・表示パネル。actors内に置くので既存のclearSceneで一括消去できる。
function prop(kind, x, y, word = '') {
  const el = document.createElement('div');
  el.className = 'episode-prop episode-' + kind;
  el.style.left = x + '%';
  el.style.bottom = y + '%';
  el.textContent = word;
  actors.append(el);
  return el;
}

function infoPanel(title) {
  const panel = document.createElement('div');
  panel.className = 'episode-panel';
  const heading = document.createElement('h3');
  heading.textContent = title;
  panel.append(heading);
  actors.append(panel);
  return panel;
}

function infoRow(panel, label, value) {
  const row = document.createElement('div');
  row.className = 'episode-row';
  const name = document.createElement('span'), result = document.createElement('b');
  name.textContent = label;
  result.textContent = value;
  row.append(name, result);
  panel.append(row);
  move(row, [{opacity: 0, transform: 'translateX(1cqw)'}, {opacity: 1, transform: 'none'}], 230);
}

function infoText(panel, word, kind = 'total') {
  const el = document.createElement('div');
  el.className = 'episode-' + kind;
  el.textContent = word;
  panel.append(el);
  return el;
}

function musicNote(x, y, word, delay) {
  const note = prop('note', x, y, word);
  move(note, [{opacity: 0, transform: 'translateY(0) scale(.5)'}, {opacity: 1, offset: .25}, {opacity: 0, transform: 'translate(4cqw,-12cqw) rotate(20deg)'}], 1300, {delay, fill: 'both'}).onfinish = () => note.remove();
}

// 追加演出。既存の筒・移動・セリフ・結果表示はそのまま再利用。
async function extraScene(which, pause) {
  if (which === 7) {
    // おみくじが出たくない
    const up = 'translateY(-100%) scaleY(.9)', down = 'translateY(-100%) scaleY(0)';
    topsFace('point');
    await speak('出るプス', pause, topchan);
    await pause(700);
    pose(rod, [up, down], 350);
    await pause(550);
    pose(tube, ['none', 'rotate(-9deg)', 'rotate(9deg)', 'none'], 300, {iterations: 2});
    pose(rod, [down, up], 550, {delay: 450, fill: 'both'});
    await pause(1100);
    await speak('お正月くらい働くプス', pause, topchan);
    spectacle('comic', 50, 36);
    pose(rod, [up, down], 220);
    await pause(1050);
    await speak('', pause, null);
    await pause(650);
    tube.remove();
    await speak('……', pause, topchan);
    await pause(450);
  } else if (which === 8) {
    // まゆマジロ音楽会
    rod.style.visibility = 'hidden';
    tube.style.visibility = 'hidden';
    mayu.remove();
    const spot = document.createElement('div');
    spot.className = 'episode-spot';
    actors.prepend(spot);
    const guitarist = character('guitar', 50, 15, 42, false, 5);
    move(guitarist, [{opacity: 0, transform: 'scale(.75)'}, {opacity: 1, transform: 'none'}], 380);
    await speak('はに〜♪', pause, guitarist);
    spectacle('gold', 50, 49);
    topsFace('openArms');
    for (let i = 0; i < 4; i++) {
      hop(guitarist, 1.2);
      hop(rap, 3);
      hop(topchan, 1.6);
      musicNote(32 + i * 10, 41 + (i % 2) * 12, i % 2 ? '♫' : '♪', 0);
      musicNote(68 - i * 9, 35 + (i % 2) * 10, i % 2 ? '♪' : '♫', 180);
      await pause(440);
    }
    await pause(500);
    await speak('ところで何しに来たプス？', pause, topchan);
    topsFace('tops');
    await pause(1550);
  } else if (which === 9) {
    // 厳正な検査。白衣素材が未取得なので基本トプスで代用。
    tube.style.visibility = 'hidden';
    rap.remove();
    mayu.remove();
    topsFace('point');
    await speak('厳正に検査するプス', pause, topchan);
    const panel = infoPanel('ジュラシックおみくじ検査機構');
    for (const label of ['重量検査', '耐久検査', '食味検査', 'ジュラシック純度測定']) {
      infoRow(panel, label, '合格');
      if (label === '食味検査') hop(topchan, 2);
      await pause(850);
    }
    infoText(panel, '検査員の空腹度：100%');
    await speak('問題ないプス', pause, topchan);
    spectacle('gold', 76, 42);
    await pause(2800);
  } else if (which === 10) {
    // おみくじの養殖。素材集のやかんで水やりする。
    topsFace('point');
    await speak('こうすると増えるプス', pause, topchan);
    const kettle = character('kettle', 36, 39, 11, false, 6);
    pose(kettle, ['translateY(-3cqw)', 'rotate(-32deg)', 'rotate(-32deg)'], 620);
    for (let i = 0; i < 4; i++) {
      const drop = prop('note', 38 + i * 4, 44, '💧');
      move(drop, [{opacity: 0, transform: 'translateY(-5cqw)'}, {opacity: 1, offset: .3}, {opacity: 0, transform: 'translateY(5cqw)'}], 580, {delay: i * 90, fill: 'both'}).onfinish = () => drop.remove();
    }
    await pause(780);
    kettle.remove();
    for (let i = 0; i < 16; i++) {
      const x = 12 + (i % 8) * 10.5, y = 13 + Math.floor(i / 8) * 22;
      const sprout = prop('rod', x, y);
      pose(sprout, ['scale(.1)', 'scale(1.1) rotate(' + ((i % 3 - 1) * 12) + 'deg)', 'scale(1) rotate(' + ((i % 3 - 1) * 12) + 'deg)'], 420);
      if (i === 6) {
        await speak('増えてきたプス', pause, topchan);
        hop(rap, 3);
      }
      await pause(80);
    }
    topsFace('openArms');
    await speak('どれだったプス？', pause, topchan);
    spectacle('gold', 50, 49);
    burst(50, 48);
    await pause(1600);
  } else if (which === 11) {
    // 怪文書「まゆマジロと一晩寝かせたカレー」からの翻案。
    tube.style.visibility = 'hidden';
    rap.remove();
    topsFace('point');
    mayuFace('cheer');
    mayu.style.left = '61%';
    mayu.style.width = '14%';
    mayu.style.bottom = '16%';
    await speak('カレーの時間プス', pause, topchan);
    // 食べている姿を一枚のsozaiで表示し、皿で顔が隠れないようにする。
    swapAsset(mayu, 'mayuCurry');
    mayu.firstChild.style.transform = 'scaleX(-1)';
    mayu.style.left = '47%';
    mayu.style.width = '37%';
    mayu.style.bottom = '13%';
    hop(mayu, 2);
    await pause(1150);
    await speak('はに！', pause, mayu);
    hop(mayu, 3, 2);
    await pause(700);
    mayu.remove();
    await speak('ソイミートがカロリーを吸収するプス', pause, topchan);
    const panel = infoPanel('ジュラシック栄養学研究所');
    infoRow(panel, 'カレーうどん', '完食');
    await pause(850);
    infoRow(panel, '追い飯', '完食');
    await pause(850);
    infoRow(panel, 'カレードリア', '完食');
    await pause(850);
    infoRow(panel, 'ソイミート補正', '適用');
    infoText(panel, '実質 0 kcal');
    infoText(panel, '※架空のトプス理論です', 'foot');
    await speak('実質カロリーゼロプスね。', pause, topchan);
    spectacle('gold', 81, 35);
    await pause(3000);

  } else if (which === 12) {
    // 怪文書「トプスと粘土」からの翻案。まめトプを正式sozaiで追加。
    tube.style.visibility = 'hidden';
    const mame = character('mame', 40, 12, 10.5, false, 4);
    const food1 = prop('clay green', 43, 22);
    const food2 = prop('clay', 52, 24);
    const food3 = prop('clay gold', 49, 32);
    await speak('キュイキューイ！　はにー！　フイ！', pause, [rap, mayu, mame]);
    hop(rap, 2);
    hop(mayu, 2);
    hop(mame, 2);
    await pause(950);
    topsFace('point');
    await speak('お、美味そうプスね。', pause, topchan);
    await pause(950);
    await speak('いただきますプス。', pause, topchan);
    for (const food of [food1, food2, food3]) {
      const x = parseFloat(food.style.left);
      pose(food, ['none', 'translate(' + (29 - x) + 'cqw,-19cqw) scale(.2)'], 330, {easing: 'ease-in'});
      await pause(345);
      food.remove();
    }
    topsFace('tops');
    await speak('……あれ、結構いけるプスね', pause, topchan);
    await pause(1120);
    swapAsset(rap, 'shock');
    hop(rap, 3);
    swapAsset(mame, 'mameReact');
    mame.style.width = '14%';
    mame.style.left = '33%';
    mayuFace('mayuCry');
    await speak('キュイ……　はに……　フイ……', pause, [rap, mayu, mame]);
    spectacle('comic', 50, 54);
    await pause(1250);
    await speak('いやそこでドン引きするのは流石にひどくないプスか？', pause, topchan);
    await pause(1750);
  } else if (which === 13) {
    // まゆマジロのお手伝い
    rod.style.visibility = 'hidden';
    await speak('はに！', pause, mayu);
    pose(mayu, ['none', 'translateX(-6cqw)', 'translateX(-5cqw) rotate(-7deg)', 'translateX(-6cqw)'], 550);
    await pause(570);
    pose(tube, ['none', 'rotate(-3deg)', 'none'], 320);
    await pause(560);
    mayuFace('mayuCry');
    await speak('はに……', pause, mayu);
    await pause(630);
    await speak('キュイ！', pause, rap);
    pose(rap, ['none', 'translateX(-14cqw)', 'translateX(-14cqw) rotate(-5deg)'], 550);
    await pause(580);
    pose(tube, ['none', 'rotate(-12deg)', 'rotate(12deg)', 'none'], 300, {iterations: 4});
    hop(rap, 2, 3);
    hop(mayu, 2, 3);
    await pause(1220);
    rod.style.visibility = 'visible';
    pose(rod, ['translateY(-100%) scaleY(0)', 'translateY(-100%) scaleY(.9)'], 400);
    burst(50, 28);
    spectacle('gold', 50, 28);
    mayuFace('mayuHappy');
    await speak('はに！　キュイ！', pause, [mayu, rap]);
    await pause(900);
    topsFace('point');
    await speak('トプが教えたプス', pause, topchan);
    await pause(1450);
  } else if (which === 14) {
    // 緊急ジュラシック速報
    await holdCaption(pause);
    clearScene();
    const news = document.createElement('div');
    news.className = 'episode-news';
    news.innerHTML = '<div class="episode-news-head"><span>JURASSIC TV</span><span class="episode-news-live">● LIVE</span></div><div class="episode-news-topic">おみくじ、<br>出る</div><div class="episode-news-sub">専門家による詳しい分析が待たれます。</div><div class="episode-news-ticker">速報　おみくじ筒からおみくじが出たとの情報</div>';
    actors.append(news);
    const anchor = character('tops', 72, 17, 23, true, 4);
    move(news, [{opacity: 0}, {opacity: 1}], 200);
    spectacle('comic', 86, 22);
    // 速報見出し・解説・テロップを読む時間を確保する。
    await pause(3500, true);
    news.querySelector('.episode-news-sub').textContent = '現場のトプス解説員にお聞きします。';
    await pause(readingTime(news.querySelector('.episode-news-sub').textContent), true);
    await speak('これはおみくじプスね', pause, anchor);
    hop(anchor, 1.2);
    await pause(1700);
    news.querySelector('.episode-news-ticker').textContent = '速報　おみくじであることが判明';
    await pause(readingTime(news.querySelector('.episode-news-ticker').textContent), true);
  } else if (which === 15) {
    // 野生のおみくじ
    rod.style.visibility = 'hidden';
    const wild = prop('legs', 48, 25);
    await speak('……？', pause, topchan);
    pose(wild, ['translateY(-12cqw) scale(.6)', 'translateY(0) scale(1)'], 430);
    await pause(470);
    await speak('キュイ！', pause, rap);
    pose(wild, ['none', 'translateX(55cqw)'], 1000, {easing: 'linear'});
    pose(rap, ['none', 'translate(-10cqw,-3cqw)', 'translate(48cqw,0)'], 1080, {easing: 'linear'});
    await pause(500);
    mayu.remove();
    const hunter = character('net', -15, 13, 23, false, 6);
    await speak('はに！', pause, hunter);
    pose(hunter, ['none', 'translateX(118cqw)'], 1400, {easing: 'linear'});
    await pause(1450);
    wild.remove();
    rap.remove();
    hunter.remove();
    topsFace('point');
    const catchRod = prop('rod', 44, 19);
    pose(catchRod, ['translateX(60cqw) rotate(40deg)', 'rotate(-12deg)'], 440);
    await speak('新鮮なのが捕れたプス', pause, topchan);
    spectacle('gold', 47, 52);
    burst(47, 52);
    await pause(1450);
  } else if (which === 16) {
    // 怪文書「穴を掘ってるプス？　ならボーリング使うといいプス」
    tube.style.visibility = 'hidden';
    const hole = prop('hole', 33, 12);
    const earth = prop('earth', 31.5, 7.5);
    const lost = prop('rod', 49, 26);
    pose(lost, ['none', 'translateY(8cqw) scale(.5)'], 450);
    await speak('キュイ！？　はに！？', pause, [rap, mayu]);
    await pause(460);
    lost.remove();
    topsFace('openArms');
    await speak('ならボーリング使うといいプス', pause, topchan);
    await pause(950);
    const ball = prop('bowlball', 17, 23);
    const pin = prop('pin', 32, 22);
    const digging = document.createElement('div');
    digging.style.cssText = 'position:absolute;inset:0;z-index:3;clip-path:inset(0 0 16% 0)';
    actors.append(digging);
    digging.append(topchan, ball, pin);
    await pause(800);
    await speak('プースプスプスプスプス！', pause, topchan);
    spectacle('comic', 50, 68);
    // 小道具ごと穴へ。土煙は共通のアニメーション関数で飛ばす。
    pose(topchan, ['none', 'translateX(20cqw)', 'translate(24cqw,27cqw)'], 1350);
    pose(ball, ['none', 'translateX(27cqw)', 'translate(31cqw,22cqw)'], 1350);
    pose(pin, ['none', 'translateX(12cqw)', 'translate(16cqw,22cqw)'], 1350);
    for (let i = 0; i < 18; i++) {
      const dust = prop('dust', 47 + i % 4 * 2, 18);
      move(dust, [
        {opacity: 1, transform: 'scale(.5)'},
        {opacity: .8, transform: 'translate(' + ((i % 5) - 2) * 6 + 'cqw,-14cqw) scale(1.2)'},
        {opacity: 0, transform: 'translate(' + ((i % 5) - 2) * 9 + 'cqw,-5cqw)'}
      ], 550).onfinish = () => dust.remove();
      await pause(115);
    }
    topchan.remove();
    ball.remove();
    pin.remove();
    await speak('なんか出たプスー', pause, null);
    hop(rap, 2);
    hop(mayu, 2);
    const found = prop('rod', 49, 18);
    pose(found, ['translateY(8cqw) scale(.6)', 'translateY(-13cqw) rotate(18deg)'], 650);
    await pause(1150);

  } else if (which === 17) {
    // トプスの重力。各物体は共通のposeを使い、位相だけずらして公転させる。
    await holdCaption(pause);
    clearScene();
    const space = document.createElement('div');
    space.className = 'episode-orbit-bg';
    actors.append(space);
    const ring = document.createElement('div');
    ring.className = 'episode-orbit-ring';
    actors.append(ring);
    const meter = document.createElement('div');
    meter.className = 'episode-orbit-label';
    meter.textContent = '重力測定中…';
    actors.append(meter);
    const center = character('tops', 50, 18, 29, false, 4);
    const orbiters = [
      character('tube', 50, 41, 13, false, 5),
      character(358, 50, 41, 15, false, 5),
      character('mayu', 50, 41, 12, false, 5),
      character('back', 50, 41, 5, false, 5)
    ];
    function revolve(duration) {
      orbiters.forEach((el, index) => {
        // 前の公転アニメーションを置き換える。
        el.getAnimations().forEach(a => a.cancel());
        const points = Array.from({length: 25}, (_, i) => {
          const angle = (i / 24 + index / orbiters.length) * Math.PI * 2;
          return 'translate(' + (Math.cos(angle) * 34).toFixed(2) + 'cqw,' +
          (Math.sin(angle) * 17).toFixed(2) + 'cqw)';
        });
        pose(el, points, duration, {iterations: Infinity, easing: 'linear'});
      });
    }
    await speak('……何かがおかしいプス', pause, center);
    revolve(2700);
    await pause(1550);
    meter.textContent = '重力異常：測定不能';
    spectacle('cosmic', 50, 40);
    pose(center, ['none', 'scale(1.18)'], 600);
    revolve(1050);
    await speak('キュイ！？　はに！？', pause, [orbiters[1], orbiters[2]]);
    await pause(1200);
    await speak('トプは太ってない', pause, center);
    await pause(1450);
    move(space, [{opacity: 1}, {opacity: 0}], 300);
    await pause(300);
  } else if (which === 18) {
    // 今日は芝刈りするプス：手押し式芝刈り機の珍レースを短縮翻案。
    rod.style.visibility = 'hidden';
    tube.style.visibility = 'hidden';
    mayu.remove();
    swapAsset(rap, 'ride');
    await speak('今日は芝刈りするプス', pause, topchan);
    // レース用の仮の芝刈り機を組み立てる。
    function racer(parent, x, y, name, asset) {
      const el = document.createElement('div');
      el.className = 'episode-racer';
      el.style.left = x + '%';
      el.style.top = y + '%';
      if (asset) {
        const img = assetImage(asset, name);
        if (asset === 'mameLean') img.className = 'mame-racer';
        el.append(img);
      } else {
        const sil = document.createElement('div');
        sil.className = 'episode-rival';
        el.append(sil);
      }
      const mower = document.createElement('div');
      mower.className = 'episode-mower';
      mower.innerHTML = '<i class="episode-wheel"></i><i class="episode-wheel"></i>';
      const label = document.createElement('div');
      label.className = 'episode-racer-name';
      label.textContent = name;
      el.append(mower, label);
      parent.append(el);
      return el;
    }
    racer(actors, 43, 47, '芝刈り機', null).querySelector('.episode-rival').remove();
    await pause(850);
    swapAsset(rap, 457);
    await speak('はにーーー！！', pause, null);
    await pause(650);
    await holdCaption(pause);
    clearScene();
    const race = document.createElement('div');
    race.className = 'episode-race';
    race.innerHTML = '<div class="episode-race-hills"></div><div class="episode-road"></div><div class="episode-race-hud"><span>JURASSIC GRAND PRIX</span><span>峠コース</span></div><div class="episode-race-speed">速度：測定不能</div>';
    actors.append(race);
    const lead = racer(race, 32, 29, 'まゆマジロ', 'cheer');
    const rival = racer(race, 12, 59, 'まめトプ', 'mameLean');
    pose(lead, ['none', 'translate(3cqw,-.6cqw)', 'translate(-1cqw,.6cqw)', 'none'], 420, {iterations: Infinity});
    pose(rival, ['none', 'translate(8cqw,-1cqw)', 'translate(13cqw,0)', 'translate(8cqw,1cqw)'], 1250, {iterations: Infinity});
    await speak('まゆマジロ―！　どこ行くんプスー！', pause, null);
    await pause(1200);
    await speak('どのくらいの腕か試してみるフイ', pause, rival);
    await pause(1200);
    await speak('はに……！', pause, lead);
    race.querySelector('.episode-race-hud span:last-child').textContent = 'FINAL CORNER';
    await pause(1150);
    lead.getAnimations().forEach(a => a.cancel());
    rival.getAnimations().forEach(a => a.cancel());
    pose(lead, ['none', 'translateX(75cqw) rotate(12deg)'], 440, {easing: 'ease-in'});
    pose(rival, ['translateX(8cqw)', 'translateX(92cqw) rotate(15deg)'], 440, {easing: 'ease-in'});
    await pause(450);
    const impact = document.createElement('div');
    impact.className = 'episode-race-impact';
    impact.textContent = 'ガシャーン！';
    race.append(impact);
    spectacle('comic', 50, 52);
    burst(50, 52);
    await speak('……', pause, null);
    await pause(1100);
    await holdCaption(pause);
    clearScene();
    const recoveredMayu = character('cheer', 50, 13, 23, false, 4);
    await speak('はに！', pause, recoveredMayu);
    await pause(750);
  } else if (which === 19) {
    // おみくじ製造工場。共通の移動処理とキャラクター画像を流用。
    await holdCaption(pause);
    clearScene();
    const factory = document.createElement('div');
    factory.className = 'episode-factory';
    factory.innerHTML = '<div class="episode-factory-head"><span>JURASSIC FACTORY</span><b>● 稼働中</b></div><div class="episode-belt"></div><div class="episode-factory-foot">守矢神社向け　運勢製造ライン</div>';
    actors.append(factory);
    const stations = ['成形工程', '運勢注入', '品質保証'].map((label, i) => {
      const node = document.createElement('div');
      node.className = 'episode-station';
      node.style.left = (5 + i * 31) + '%';
      const title = document.createElement('span');
      title.textContent = label;
      const status = document.createElement('b');
      status.textContent = '待機';
      const press = document.createElement('i');
      press.className = 'episode-press';
      node.append(title, status, press);
      factory.append(node);
      return {node, status, press};
    });
    const worker = character(358, 16, 36, 13, false, 5);
    factory.append(worker);
    const inspector = character('mayu', 78, 35, 12, true, 5);
    factory.append(inspector);
    const boss = character('point', 46, 36, 16, false, 5);
    factory.append(boss);
    const ticket = document.createElement('div');
    ticket.className = 'episode-factory-ticket';
    ticket.textContent = '紙';
    factory.append(ticket);
    await speak('生産開始プス', pause, boss);
    for (let i = 0; i < stations.length; i++) {
      const target = stations[i];
      pose(ticket, ['translateX(' + ([0, 12, 41][i]) + 'cqw)', 'translateX(' + ([12, 41, 70][i]) + 'cqw)'], 620, {easing: 'linear'});
      await pause(630);
      target.node.classList.add('active');
      target.status.textContent = '処理中';
      pose(target.press, ['none', 'translateY(4cqw)', 'none'], 470);
      hop([worker, boss, inspector][i], 1.6);
      if (i === 1) ticket.textContent = '福';
      if (i === 2) await speak('はに！', pause, inspector);
      await pause(800);
      target.status.textContent = 'OK';
      target.node.classList.remove('active');
      await pause(180);
    }
    factory.querySelector('.episode-factory-head b').textContent = '● 完成';
    factory.querySelector('.episode-factory-foot').textContent = '品質保証済　出荷準備完了';
    await speak('今年も安心の国内生産プス', pause, boss);
    spectacle('gold', 50, 48);
    burst(50, 48);
    await pause(2700);

  } else if (which === 20) {
    // ジュラシック創世記。壮大な前振りと何でもないオチ。
    await holdCaption(pause);
    clearScene();
    const cosmos = document.createElement('div');
    cosmos.className = 'episode-cosmos';
    actors.append(cosmos);
    for (let i = 0; i < 64; i++) {
      const star = document.createElement('i');
      star.className = 'episode-cosmos-star';
      const size = .13 + (i % 5) * .1;
      star.style.cssText = `left:${(i*71+11)%99}%;top:${(i*47+13)%97}%;width:${size}cqw;height:${size}cqw;opacity:${.35+(i%5)*.13}`;
      cosmos.append(star);
    }
    const head = document.createElement('div');
    head.className = 'episode-cosmos-title';
    head.textContent = 'JURASSIC GENESIS';
    const sub = document.createElement('div');
    sub.className = 'episode-cosmos-sub';
    sub.textContent = 'はるか昔、まだ何もなかった。';
    cosmos.append(head, sub);
    await pause(readingTime(sub.textContent), true);
    const nebula = document.createElement('div');
    nebula.className = 'episode-cosmos-nebula';
    cosmos.append(nebula);
    move(nebula, [{opacity: 0, transform: 'scale(.04)'}, {opacity: 1, transform: 'scale(1.25)'}, {opacity: .4, transform: 'scale(1.7)'}], 1450);
    const starfield = assetImage('spaceBg');
    starfield.className = 'episode-sozai-space';
    cosmos.prepend(starfield);
    move(starfield, [{opacity: 0}, {opacity: .67}], 1250);
    sub.textContent = 'やがて、星々が生まれた。';
    spectacle('cosmic', 50, 43);
    await pause(readingTime(sub.textContent), true);
    const planet = document.createElement('div');
    planet.className = 'episode-planet';
    cosmos.append(planet);
    pose(planet, ['scale(.05)', 'scale(1.06)', 'scale(1)'], 1100);
    sub.textContent = 'そして、ひとつの惑星ができた。';
    await pause(readingTime(sub.textContent), true);
    planet.classList.add('life');
    sub.textContent = '途方もない年月が流れ、生命が誕生した。';
    await pause(readingTime(sub.textContent), true);
    await holdCaption(pause);
    clearScene();
    const first = character('tops', 50, 14, 32, false, 4);
    move(first, [{opacity: 0, transform: 'translateY(4cqw) scale(.85)'}, {opacity: 1, transform: 'none'}], 720);
    await speak('……', pause, first);
    await pause(1450);
    const firstRod = prop('rod', 69, 26);
    pose(firstRod, ['scaleY(0)', 'scaleY(1)'], 450);
    await speak('出たプス', pause, first);
    await pause(1600);

  } else if (which === 24) {
    await juranyanYakiimo(pause);

  } else if (which === 23) {
    await juranyanAccusation(pause);

  } else if (which === 22) {
    await grandFestival(pause);

  } else if (which === 21) {
    // 怪文書「竹林の中で、まゆマジロは顔だけ出して埋まっていた」の短縮翻案。
    await holdCaption(pause);
    clearScene();
    const dream = document.createElement('div');
    dream.className = 'episode-dream';
    actors.append(dream);
    for (let i = 0; i < 12; i++) {
      const bamboo = document.createElement('i');
      bamboo.className = 'episode-bamboo';
      bamboo.style.left = (3 + i * 8.4) + '%';
      bamboo.style.transform = 'rotate(' + ((i % 5 - 2) * 5) + 'deg)';
      dream.append(bamboo);
    }
    const ground = document.createElement('div');
    ground.className = 'episode-dream-ground';
    dream.append(ground);
    const worried = character('point', 23, 11, 28, false, 5);
    await speak('はにー！　はにー！', pause, null);
    await pause(700);
    for (const x of [46, 66]) {
      const buried = document.createElement('div');
      buried.className = 'episode-buried';
      buried.style.left = x + '%';
      const im = assetImage('mayu');
      // 右側に顔がある基本sozaiを切り抜き、地面から覗かせる。
      im.style.width = '155%';
      im.style.right = '0';
      im.style.bottom = '-6cqw';
      buried.append(im);
      dream.append(buried);
      await speak('まゆマジロー！', pause, worried);
      pose(worried, ['none', 'translateX(6cqw) rotate(7deg)', 'translateX(9cqw) rotate(-5deg)'], 570);
      await pause(650);
      for (let i = 0; i < 5; i++) {
        const dust = prop('dust', x + 3 + i * 2, 34);
        move(dust, [{opacity: .9, transform: 'scale(.5)'}, {opacity: 0, transform: 'translate(' + ((i - 2) * 4) + 'cqw,-8cqw) scale(1.5)'}], 480, {delay: i * 65, fill: 'both'}).onfinish = () => dust.remove();
      }
      await pause(500);
      buried.remove();
      const shoot = document.createElement('div');
      shoot.className = 'episode-shoot';
      shoot.style.left = (x + 6) + '%';
      dream.append(shoot);
      pose(shoot, ['translateY(5cqw) scale(.6)', 'translateY(-3cqw) rotate(-8deg)'], 420);
      await speak('……筍プス！？', pause, worried);
      await pause(750);
      await speak('はにー！　はにー！', pause, null);
      await pause(420);
    }
    await speak('まゆマジローっ！', pause, worried);
    await pause(650);
    // 素材集のアノマロえーりんが、地主として巨大な姿で降臨。
    const landlord = assetImage('eirin', '巨大なアノマロえーりん');
    landlord.className = 'episode-sozai-landlord';
    dream.append(landlord);
    pose(landlord, ['translateY(-35cqw) scale(.7)', 'translateY(0) scale(1)'], 1100);
    spectacle('cosmic', 50, 35);
    await speak('……地主プス。', pause, worried);
    await pause(1200);
    const beam = document.createElement('div');
    beam.className = 'episode-beam';
    dream.append(beam);
    move(beam, [{opacity: 0, transform: 'scaleY(0)'}, {opacity: .8, transform: 'scaleY(1)'}], 350);
    await pause(430);
    await holdCaption(pause);
    clearScene();
    const dawn = document.createElement('div');
    dawn.className = 'episode-dawn';
    actors.append(dawn);
    const sleepers = character('sleep', 50, 11, 66, false, 4);
    move(sleepers, [{opacity: 0}, {opacity: 1}], 550);
    await speak('ああ、まゆマジロ、ここにいたんプスな…。', pause, captionAt(sleepers, .42));
    await pause(2200);
  }
  // 大祝祭だけは全員集合した舞台のまま、特別な開封へつなぐ。
  await holdCaption(pause);
  if (which !== 22) clearScene();
}
// 第25演出：ジュラにゃんの石焼き芋屋さん。
// 配る札は演出用の裏面。抽選済みの結果には触れない。
async function juranyanYakiimo(pause) {
  await holdCaption(pause);
  clearScene();
  const car = character('yakiimoCar', 29, 14, 40, false, 2);
  pose(car, ['translateX(100cqw)', 'translateX(0)'], 1250);
  await pause(1300, true);
  const nyan = character('juranyan', 56, 8.7, 48, true, 4);
  const potato = character('yakiimo', 54, 24, 11, false, 5);
  for (const actor of [nyan, potato]) {
    move(actor, [{opacity: 0, transform: 'translateY(5cqw)'}, {opacity: 1, transform: 'none'}], 450);
  }
  await pause(480, true);
  await speak('おいしい石焼き芋でまし～！', pause, nyan);
  await holdCaption(pause);
  const customers = [
    character('tops', 15, 13, 23.5, false, 6),
    character('358', 78, 12, 18.5, true, 6),
    character('mayu', 91, 13, 17, true, 6)
  ];
  customers.forEach((actor, i) => pose(actor, [`translateX(${i===0?-35:35}cqw)`, 'none'], 650, {delay: i * 120, fill: 'both'}));
  await pause(950, true);
  await speak('お買い上げの方にはおみくじをサービスするまし！', pause, nyan);
  await holdCaption(pause);
  const tickets = [19, 77, 89].map((x, i) => {
    const ticket = character('back', x, 25, 5, false, 7);
    pose(ticket, [`translate(${56-x}cqw,-8cqw) scale(.2)`, 'none'], 550, {delay: i * 100, fill: 'both'});
    return ticket;
  });
  await pause(850, true);
  customers.forEach((actor, i) => {
    const exit = `translateX(${i===0?-40:40}cqw)`;
    pose(actor, ['none', exit], 850);
    pose(tickets[i], ['none', exit], 850);
  });
  await pause(900, true);
  customers.concat(tickets).forEach(actor => actor.remove());
  await speak('焼き芋も買えましーーーーっ！！', pause, nyan);
  spectacle('comic', 56, 39);
  hop(nyan, 3, 2);
  hop(potato, 3, 2);
  await pause(950);
  await holdCaption(pause);
}

// 第24演出：無実のジュラにゃん。
// 札は最初から抽選済み。ここで飛び出す札は演出用の裏面だけを使用する。
async function juranyanAccusation(pause) {
  rod.style.visibility = 'hidden';
  topsFace('point');
  await speak('……おみくじが出ないプス。', pause, topchan);
  pose(tube, ['none', 'rotate(-9deg)', 'rotate(9deg)', 'none'], 380, {iterations: 2});
  await pause(950);
  await holdCaption(pause);

  // 筒の異変から、4匹が向き合う場面へ。
  clearScene();
  const tops = character('tops', 18, 13, 23.5, false, 3);
  const raptor = character('358', 35.5, 12, 18.5, false, 4);
  // ジュラにゃんはトプスより背が高い。透明な足元の余白も補正する。
  const nyan = character('juranyan', 62.5, 8.7, 48, true, 4);
  const mayumajiro = character('mayu', 85.5, 13, 21, true, 5);
  move(nyan, [{opacity: 0, transform: 'translateY(6cqw)'}, {opacity: 1, transform: 'none'}], 420);
  await pause(450, true);
  await speak('……ジュラにゃん？', pause, tops);
  hop(raptor, 1.8);
  await pause(500);

  await speak('ジュラにゃんは何もしてないまし！', pause, nyan);
  pose(nyan, ['none', 'rotate(-5deg)', 'rotate(4deg)', 'none'], 400, {iterations: 2});
  await pause(800);
  await holdCaption(pause);

  // まゆマジロの背後から、なくなったはずの札がせり上がる。
  const found = character('back', 88.5, 13, 6.8, false, 3);
  move(found, [{opacity: 0, transform: 'translateY(1cqw) rotate(-8deg)'}, {opacity: 1, offset: .35}, {opacity: 1, transform: 'translateY(-15cqw) rotate(10deg)'}], 650);
  await pause(680, true);
  spectacle('soft', 88.5, 45);
  await speak('はに？', pause, mayumajiro);
  hop(mayumajiro, 2.5);
  await pause(450);

  // 物証が現れても、なぜか疑いは晴れない。
  await speak('やはりジュラにゃんは邪悪プス', pause, tops);
  tops.style.width = '27%';
  tops.style.left = '4.5%';
  swapAsset(tops, 'point');
  pose(tops, ['none', 'rotate(6deg)', 'none'], 390);
  await pause(650);

  await speak('なんでまし！？', pause, nyan);
  spectacle('comic', 62, 39);
  hop(nyan, 4, 2);
  await pause(950);
  await holdCaption(pause);
}

// 第23演出：背景、小道具、行進・花火を独立させ、既存のsozaiと共通演出部品で構成。
function festivalDecoration(parent, className, text = '') {
  const el = document.createElement('div');
  el.className = className;
  el.textContent = text;
  parent.append(el);
  return el;
}

function festivalFirework(festival, x, y, color, delay = 0) {
  const fire = festivalDecoration(festival, 'festival-firework');
  fire.style.left = x + '%';
  fire.style.top = y + '%';
  fire.style.setProperty('--fire', color);
  move(fire, [
    {transform: 'translate(-50%,-50%) scale(.12)', opacity: 0},
    {transform: 'translate(-50%,-50%) scale(.85)', opacity: .9, offset: .36},
    {transform: 'translate(-50%,-50%) scale(1.28)', opacity: 0}
  ], 1650, {delay, fill: 'both', easing: 'ease-out'}).onfinish = () => fire.remove();
}

function festivalSalute(festival, grand = false) {
  festivalFirework(festival, 15, 34, '#fff6b0');
  festivalFirework(festival, 85, 30, '#ffc2cb', 180);
  festivalFirework(festival, 32, 28, '#aee9ed', 360);
  festivalFirework(festival, 68, 26, '#ffedbe', 520);
  spectacle('gold', 50, 41);
  burst(22, 53);
  burst(78, 53);
  if (grand) {
    festivalFirework(festival, 50, 36, '#fff2a0', 780);
    festivalFirework(festival, 9, 62, '#e4b4ff', 950);
    festivalFirework(festival, 91, 62, '#b9f2ce', 1050);
    burst(50, 43);
  }
}

function festivalActor(festival, id, x, bottom, width, mirror = false, z = 5) {
  const actor = character(id, x, bottom, width, mirror, z);
  festival.append(actor);
  return actor;
}
// 全員の絵を読める位置に一度集め、その後もリズムをつけて動かす。
function festivalArrival(festival, entries) {
  return entries.map(([id, x, bottom, width, mirror], i) => {
    const actor = festivalActor(festival, id, x, bottom, width, mirror);
    const direction = i % 2 === 0 ? -1 : 1;
    pose(actor, [
      'translate(' + direction * 100 + 'cqw,5cqw) rotate(' + direction * 14 + 'deg)',
      'translate(' + direction * 8 + 'cqw,-2cqw) rotate(' + direction * 4 + 'deg)',
      'translateY(-3cqw) rotate(' + (-direction * 3) + 'deg)',
      'none'
    ], 1100, {delay: i * 150, fill: 'both', easing: 'cubic-bezier(.15,.7,.25,1)'});
    return actor;
  });
}

function festivalDance(group) {
  group.forEach((actor, i) => {
    actor.getAnimations().forEach(a => a.cancel());
    pose(actor, [
      'none',
      'translateY(-2.5cqw) rotate(' + (i % 2 ? 5 : -5) + 'deg)',
      'none',
      'translateY(-1.2cqw) rotate(' + (i % 2 ? -3 : 3) + 'deg)',
      'none'
    ], 980 + i * 110, {iterations: Infinity, easing: 'ease-in-out'});
  });
}

async function festivalDepart(group, pause) {
  group.forEach((actor, i) => {
    actor.getAnimations().forEach(a => a.cancel());
    pose(actor, ['none', 'translateY(-2cqw)', 'translate(' + (i % 2 ? -108 : 108) + 'cqw,1cqw) rotate(' + (i % 2 ? -12 : 12) + 'deg)'], 720, {delay: i * 85, fill: 'both', easing: 'ease-in'});
  });
  await pause(990, true);
  group.forEach(actor => actor.remove());
}

function festivalNote(festival, x, y, delay) {
  const note = festivalDecoration(festival, 'festival-note', delay % 2 ? '♫' : '♪');
  note.style.left = x + '%';
  note.style.top = y + '%';
  move(note, [{transform: 'translateY(0) scale(.6)', opacity: 0}, {opacity: 1, offset: .3}, {transform: 'translate(2cqw,-8cqw) scale(1.1)', opacity: 0}], 1400, {delay, fill: 'both'}).onfinish = () => note.remove();
}

async function grandFestival(pause) {
  // 普通の演出から始まる。最初から特別演出だと分からないようにする。
  await speak('……なんだかめでたいプス。', pause, topchan);
  topsFace('openArms');
  hop(rap, 3, 2);
  hop(mayu, 3, 2);
  await holdCaption(pause);
  clearScene();

  const festival = festivalDecoration(actors, 'festival-stage');
  festivalDecoration(festival, 'festival-rays');
  festivalDecoration(festival, 'festival-floor');
  festivalDecoration(festival, 'festival-curtain left');
  festivalDecoration(festival, 'festival-curtain right');
  festivalDecoration(festival, 'festival-lantern left', '祝');
  festivalDecoration(festival, 'festival-lantern right', '福');
  const banner = festivalDecoration(festival, 'festival-banner', 'ジュラシック大祝祭');
  move(banner, [{opacity: 0, transform: 'translateX(-50%) scale(.65)'}, {opacity: 1, transform: 'translateX(-50%) scale(1.1)'}, {transform: 'translateX(-50%) scale(1)'}], 750);
  const flags = festivalDecoration(festival, 'festival-pennants');
  for (let i = 0; i < 16; i++) {
    const flag = document.createElement('i');
    flag.style.setProperty('--flag', ['#e74637', '#fce3a1', '#7ac4b5', '#e9a3ae'][i % 4]);
    flag.style.animationDelay = (i * .16) + 's';
    flags.append(flag);
  }
  for (let i = 0; i < 22; i++) {
    const spark = festivalDecoration(festival, 'festival-spark');
    spark.style.left = ((i * 41 + 11) % 96) + '%';
    spark.style.top = ((i * 19 + 21) % 75 + 12) + '%';
    spark.style.animationDelay = (i * .19) + 's';
  }
  // 舞台の足元には四足のまめトプ・笑顔のまめラプ・まゆマジロ・歩くyasaiがずっと行進する。
  // 前景の主役を隠さないように低い位置に配置する。
  for (let i = 0; i < 9; i++) {
    const id = ['mameLean', 'mameRapHappy', 'mayu', 'yasai4'][i % 4];
    const tiny = festivalActor(festival, id, -10, 3 + (i % 2) * 2, 6.5, false, 3);
    tiny.classList.add('festival-crowd');
    pose(tiny, ['translateX(0)', 'translate(32cqw,-.8cqw)', 'translate(65cqw,0)', 'translate(96cqw,-.8cqw)', 'translateX(120cqw)'], 8700 + i % 3 * 450, {delay: i * 740, iterations: Infinity, easing: 'linear', fill: 'both'});
  }
  festivalSalute(festival, true);

  // 第1隊：いつもの三匹が祝祭を開幕する。
  let group = festivalArrival(festival, [[358, 21, 14, 19, false], ['openArms', 50, 13, 29, false], ['cheer', 80, 13, 17, true]]);
  await speak('キュイー！　はにー！', pause, [group[0], group[2]]);
  await pause(1580, true);
  festivalDance(group);
  for (let i = 0; i < 6; i++) festivalNote(festival, 11 + i * 14, 37 + i % 2 * 15, i * 165);
  await pause(1550, true);
  await holdCaption(pause);
  await festivalDepart(group, pause);

  // 第2隊：空を飛ぶ、滑走する、走る。三者の軌道は異なる。
  group = festivalArrival(festival, [['blessingBoard', 20, 17, 26, false], ['blessingSoccer', 50, 18, 23, false], ['blessingAgile', 81, 17, 24, false]]);
  festivalSalute(festival);
  await speak('速いプス！', pause, group[1]);
  await pause(1450, true);
  group.forEach(actor => actor.getAnimations().forEach(a => a.cancel()));
  pose(group[0], ['none', 'translate(3cqw,-5cqw) rotate(-12deg)', 'translate(-2cqw,0) rotate(5deg)', 'none'], 1260, {iterations: Infinity});
  pose(group[1], ['none', 'translate(0,-8cqw) rotate(-8deg)', 'translate(0,-3cqw) rotate(5deg)', 'none'], 1500, {iterations: Infinity});
  pose(group[2], ['none', 'translate(-4cqw,-3cqw) rotate(-8deg)', 'translate(3cqw,0) rotate(7deg)', 'none'], 900, {iterations: Infinity});
  await pause(1650, true);
  await holdCaption(pause);
  await festivalDepart(group, pause);

  // 番外：空を飛ぶミツバチまゆマジロと、自力で歩くyasai。
  group = festivalArrival(festival, [['mayuBee', 32, 38, 25, false], ['yasai4', 73, 12, 28, false]]);
  await speak('はにー！', pause, group[0]);
  await pause(1450, true);
  group.forEach(actor => actor.getAnimations().forEach(a => a.cancel()));
  // 上空はふわふわ、地上は短い足で一歩ずつ。
  pose(group[0], ['none', 'translate(2cqw,-1.8cqw) rotate(4deg)', 'translate(4cqw,0) rotate(-3deg)', 'none'], 1150, {iterations: Infinity});
  pose(group[1], ['none', 'translate(-1.2cqw,-.65cqw) rotate(-3deg)', 'translate(-2.4cqw,0)', 'translate(-3.6cqw,-.65cqw) rotate(3deg)', 'translateX(-4.8cqw)'], 1600, {iterations: 1, easing: 'ease-in-out'});
  festivalSalute(festival);
  await speak('yasaiも来たプス。', pause, null);
  await pause(1900, true);
  await holdCaption(pause);
  await festivalDepart(group, pause);

  // 第3隊：大好物のピザ・テンホウの肉揚げラーメン。まゆマジロは演奏担当。
  group = festivalArrival(festival, [['blessingPizza', 23, 13, 22, false], ['guitar', 50, 13, 24, false], ['blessingTenhou', 78, 13, 21, false]]);
  festivalSalute(festival);
  await speak('人間の生み出した文化の極みプスな。', pause, group[0]);
  await pause(1500, true);
  festivalDance(group);
  for (let i = 0; i < 8; i++) festivalNote(festival, 33 + (i % 4) * 9, 35 + i % 2 * 12, i * 240);
  await pause(1700, true);
  await holdCaption(pause);
  await festivalDepart(group, pause);

  // 第4隊：とにかく派手なトプスたち。何の説明もなくカブトプスが中央に現れる。
  group = festivalArrival(festival, [['blessingMuscle', 20, 13, 23, false], ['blessingKabutops', 50, 14, 27, false], ['blessingSelfie', 82, 15, 28, false]]);
  await speak('カブトプスです。', pause, 'fixed');
  festivalSalute(festival, true);
  await pause(1450, true);
  festivalDance(group);
  await pause(1550, true);
  await holdCaption(pause);
  await festivalDepart(group, pause);

  // グランドフィナーレ：前列は三匹、後列と上空にも仲間たち。
  const rear = [
    ['blessing968', 15, 51, 17, false],
    ['blessingBoard', 31, 40, 18, false],
    ['blessingPizza', 68, 39, 17, false],
    ['blessingKabutops', 86, 42, 18, false],
    ['mameRapHappy', 7, 20, 9, false],
    ['mameLean', 94, 20, 11, true]
  ].map(([id, x, y, w, mirror], i) => {
    const el = festivalActor(festival, id, x, y, w, mirror, 4);
    move(el, [{opacity: 0, transform: 'translateY(6cqw) scale(.6)'}, {opacity: 1, transform: 'none'}], 700, {delay: i * 120, fill: 'both'});
    return el;
  });
  const front = festivalArrival(festival, [[358, 24, 12, 19, false], ['openArms', 50, 10, 29, false], ['cheer', 78, 12, 18, true]]);
  await speak('みんなそろったプス！', pause, front[1]);
  festivalSalute(festival, true);
  await pause(1580, true);
  festivalDance(front);
  rear.forEach((el, i) => pose(el, ['none', 'translateY(-1.5cqw)', 'none'], 960 + i * 80, {iterations: Infinity}));
  await holdCaption(pause);
  banner.classList.add('final');
  banner.textContent = '大　祝　祭';
  move(banner, [{transform: 'translateX(-50%) scale(.8)'}, {transform: 'translateX(-50%) scale(1.12)'}, {transform: 'translateX(-50%) scale(1)'}], 600);
  // 原点のジュラにゃんは最背面から、最後の集合場面だけにそっと加わる。
  const nyan = festivalActor(festival, 'juranyan', 40, 40, 24, false, 3);
  nyan.classList.add('festival-rear-nyan');
  move(nyan, [{opacity: 0}, {opacity: 1}], 650, {fill: 'both'});
  // 奥から控えめに、ほかの仲間に合わせて小さく揺れる。
  pose(nyan, ['none', 'translateY(-.9cqw) rotate(-1.5deg)', 'none', 'translateY(-.5cqw) rotate(1deg)', 'none'], 1680, {iterations: Infinity, easing: 'ease-in-out'});
  // 最高潮で思わず拝むラプトル。既存の位置・アニメーションを利用する。
  swapAsset(front[0], 'raptorPray');
  front[0].style.bottom = '10%';
  await speak('今年もよろしくプス！　キュイ！　はに！', pause, [front[1], front[0], front[2]]);
  festivalSalute(festival, true);
  await pause(1900, true);
  festivalSalute(festival, true);
  await pause(1850, true);
  await holdCaption(pause);

  // 祭の規模に反して、出てくるのはいつものおみくじ一本。
  await speak('……出たプス。', pause, front[1]);
  await pause(1550, true);
  await holdCaption(pause);
  banner.textContent = '福';
  await speak('', pause, null);
}
const storySources = {
  21: {
    title: "竹林の中で、まゆマジロは顔だけ出して埋まっていた",
    url: "https://seesaawiki.jp/jurassic/d/%c3%dd%ce%d3%a4%ce%c3%e6%a4%c7%a1%a2%a4%de%a4%e6%a5%de%a5%b8%a5%ed%a4%cf%b4%e9%a4%c0%a4%b1%bd%d0%a4%b7%a4%c6%cb%e4%a4%de%a4%c3%a4%c6%a4%a4%a4%bf"
  },
  18: {
    title: "今日は芝刈りするプス",
    url: "https://seesaawiki.jp/jurassic/d/%ba%a3%c6%fc%a4%cf%bc%c7%b4%a2%a4%ea%a4%b9%a4%eb%a5%d7%a5%b9"
  },
  11: {
    title: 'まゆマジロと一晩寝かせたカレー',
    url: 'https://seesaawiki.jp/jurassic/d/%a4%de%a4%e6%a5%de%a5%b8%a5%ed%a4%c8%b0%ec%c8%d5%bf%b2%a4%ab%a4%bb%a4%bf%a5%ab%a5%ec%a1%bc'
  },
  12: {title: "トプスと粘土", url: "https://seesaawiki.jp/jurassic/d/%a5%c8%a5%d7%a5%b9%a4%c8%c7%b4%c5%da"},
  16: {
    title: "「穴を掘ってるプス？　ならボーリング使うといいプス」",
    url: "https://seesaawiki.jp/jurassic/d/%a1%d6%b7%ea%a4%f2%b7%a1%a4%c3%a4%c6%a4%eb%a5%d7%a5%b9%a1%a9%a1%a1%a4%ca%a4%e9%a5%dc%a1%bc%a5%ea%a5%f3%a5%b0%bb%c8%a4%a6%a4%c8%a4%a4%a4%a4%a5%d7%a5%b9%a1%d7"
  }
};

const cancelled = Symbol('終了');
// 結果の画像も演出中に取得する。札の抽選は一度だけ、再取得でも変えない。
async function prepareResult(ticket) {
  const ids = [...ticket.luck.map(outcome => outcome.image), ticket.blessing[0]];
  const [image, failed] = await Promise.all([
    readImage(ticket.cardUrl),
    loadAssets(ids)
  ]);
  ticket.image = image;
  ticket.failedExtras = failed;
  if (!image) ticket.fallback = await loadAsset(ticket.local);
}

async function draw() {
  if (!openingReady || (round && !stage.hidden)) return;
  stopIdleEvent();
  idleSceneReady = false;
  resetKeepsake();
  clearResultSpotlight();
  const n = previewMode ? Number($('#route').value) : -1;
  const route = n < 0 ? pickScene() : n;
  last = route;
  const ticket = round = {
    route,
    luck: drawDailyLuck(),
    blessing: choose(poseBlessings),
    local: choose(['paper', 'shot']),
    cardUrl: choose(availableCards()),
    image: null,
    done: false,
    skipped: false
  };
  $('#slip').classList.remove('big');
  $('#result').hidden = true;
  stage.hidden = false;
  controls(true);
  $('#skip').focus({preventScroll: true});
  // 先読み中にスキップしても結果の画像取得は継続する。
  ticket.resultReady = prepareResult(ticket);
  await startScene(ticket);
}

async function startScene(ticket) {
  if (ticket !== round || ticket.done || ticket.loading) return;
  const route = ticket.route;
  const ids = reduced.matches ? coreAssets : [...coreAssets, ...sceneAssets[route]];
  ticket.loading = true;
  $('#loadRetry').hidden = true;
  if (ids.some(id => !assetCache.get(String(id))?.image)) say('演出の画像を読み込んでいます…');
  const failed = await loadAssets(ids);
  ticket.loading = false;
  if (ticket !== round || ticket.done) return;
  if (failed.length) {
    say('画像の読み込みに失敗しました。');
    $('#loadRetry').hidden = false;
    return;
  }
  prepare();
  const pause = async (ms, exact = false) => {
    if (ticket !== round || ticket.done) throw cancelled;
    // 細かな連続動作はテンポを保ち、通常の間は約2割長くする。
    await wait(exact ? ms : Math.round(ms * (ms >= 250 ? 1.22 : 1.08)));
    if (ticket !== round || ticket.done) throw cancelled;
  };
  try {
    if (!reduced.matches) {
      pose(tube, ['none', 'translate(-1.4cqw,-3cqw) rotate(-15deg)', 'translate(1.4cqw,-1cqw) rotate(14deg)', 'none'], 300, {iterations: 5});
      hop(rap, 3, 4);
      hop(mayu, 2, 4);
      pose(topchan, ['rotate(0deg)', 'rotate(5deg)', 'rotate(0deg)'], 460, {iterations: 3});
      await pause(1440);
      // 冤罪演出だけは、筒を振っても札が出ない状態から始める。
      if (route !== 23) {
        pose(rod, ['translateY(-100%) scaleY(0)', 'translateY(-100%) scaleY(1.1)', 'translateY(-100%) scaleY(.9)'], 420);
        if (route !== 6) {
          spectacle('gold', 50, 24);
          burst(50, 24);
        }
      }
      await pause(550);
      await trouble(route, pause);
      await holdCaption(pause);
      say('');
      // 祝祭では全員が見守る中、いつもの一本を金色の光で盛大に開く。
      const reveal = character('back', 50, 12, route === 22 ? 21 : 16, false, 9);
      if (route === 22) {
        pose(reveal, ['translateY(10cqw) scale(.1) rotate(-18deg)', 'translateY(-5cqw) scale(1.24)', 'translateY(-5cqw) scale(1.15)', 'rotateY(90deg) scale(1.2)'], 2000);
        spectacle('gold', 50, 39);
        burst(20, 43);
        burst(50, 41);
        burst(80, 43);
        await pause(2050, true);
      } else {
        pose(reveal, ['translateY(12cqw) scale(.1) rotate(-18deg)', 'translateY(-3cqw) scale(1.16)', 'translateY(-3cqw) scale(1.12)', 'rotateY(90deg) scale(1.2)'], 1120);
        if (route !== 6) {
          spectacle('gold', 50, 40);
          burst();
        }
        await pause(950);
      }
    } else await pause(300, true);
    finish(ticket);
  } catch (error) {
    if (error !== cancelled) {
      console.error(error);
      finish(ticket)
    }
  }
}

async function finish(ticket, skipped = false) {
  if (!ticket || ticket !== round || ticket.done) return;
  ticket.skipped = skipped;
  ticket.done = true;
  $('#loadRetry').hidden = true;
  $('#skip').hidden = true;
  say('おみくじを開いています…');
  await ticket.resultReady;
  if (ticket !== round || stage.hidden) return;
  showCard(ticket);
}
// 「享受」用の縦長画像。表示中の結果だけを読み、抽選や演出には触れない。
function renderKeepsake(ticket, card, asset, createCanvas) {
  const width = 778, scale = 1.5;
  const paper = '#fff2cf', gold = '#eac17a', cream = '#f2e6cc';
  const serif = '"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif';
  const sans = '"Yu Gothic","Hiragino Sans","Noto Sans CJK JP",sans-serif';
  const heading = 'bold 26px ' + serif, rank = 'bold 34px ' + serif;
  const titleFont = 'bold 30px ' + serif, bodyFont = '23px ' + sans;
  const canvas = createCanvas(1, 1);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('canvas');
  function lines(text, font, limit) {
    ctx.font = font;
    const rows = [];
    let line = '';
    for (const ch of Array.from(text)) {
      if (line && ctx.measureText(line + ch).width > limit) {
        // 句読点や閉じ括弧だけが次の行に残らないようにする。
        let rest = '';
        if (/[、。！？）」』】…ー]/.test(ch) || /[（「『【]$/.test(line)) {
          const letters = Array.from(line);
          rest = letters.pop();
          line = letters.join('');
        }
        rows.push(line);
        line = rest;
      }
      line += ch;
    }
    if (line) rows.push(line);
    return rows;
  }
  const cardScale = Math.min(562 / card.naturalHeight, 636 / card.naturalWidth);
  const cardWidth = Math.round(card.naturalWidth * cardScale);
  const cardHeight = Math.round(card.naturalHeight * cardScale);
  const luckTop = 118 + cardHeight + 29;
  const rows = ticket.luck.map(item => {
    const status = lines(item.status, rank, 522);
    const details = lines(item.description, bodyFont, 522);
    return {item, status, details, height: 164 + 42 * (status.length - 1) + 36 * (details.length - 1)};
  });
  const luckHeight = 87 + rows.reduce((sum, row) => sum + row.height, 0);
  const poseTop = luckTop + luckHeight + 24;
  const [poseID, title, description] = ticket.blessing;
  const titles = lines(title, titleFont, 630);
  const notes = lines(description, bodyFont, 630);
  const poseHeight = 544 + titles.length * 42 + notes.length * 36;
  const height = poseTop + poseHeight + 79;
  canvas.width = width * scale;
  canvas.height = Math.ceil(height * scale);
  ctx.scale(scale, scale);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  function rule(x, y, end, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(end, y);
    ctx.stroke();
  }
  function frame(x, y, w, h, color, lineWidth = 1.5) {
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.strokeRect(x, y, w, h);
  }
  function label(text, x, y, font, color = paper, align = 'center', tracking = 0) {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textBaseline = 'middle';
    ctx.textAlign = align;
    if (!tracking) {
      ctx.fillText(text, x, y);
      return;
    }
    const chars = Array.from(text);
    const widths = chars.map(ch => ctx.measureText(ch).width);
    const length = widths.reduce((sum, w) => sum + w, 0) + (chars.length - 1) * tracking;
    let left = align === 'center' ? x - length / 2 : x;
    ctx.textAlign = 'left';
    chars.forEach((ch, i) => {
      ctx.fillText(ch, left, y);
      left += widths[i] + tracking;
    });
  }
  function art(img, x, y, w, h, shadow = false) {
    if (!img?.naturalWidth || !img.naturalHeight) throw new Error('missing image');
    const k = Math.min(w / img.naturalWidth, h / img.naturalHeight);
    const iw = img.naturalWidth * k, ih = img.naturalHeight * k;
    ctx.save();
    if (shadow) {
      ctx.shadowColor = '#0006';
      ctx.shadowOffsetY = 7 * scale;
      ctx.shadowBlur = 10 * scale;
    }
    ctx.drawImage(img, x - iw / 2, y - ih / 2, iw, ih);
    ctx.restore();
  }
  function panel(y, h, caption) {
    const fill = ctx.createLinearGradient(38, y, 740, y + h);
    fill.addColorStop(0, '#132b3ae0');
    fill.addColorStop(1, '#081828ad');
    ctx.fillStyle = fill;
    ctx.fillRect(38, y, 702, h);
    frame(38, y, 702, h, '#d5b26496');
    label(caption, 389, y + 44, heading, gold, 'center', 1.8);
    rule(68, y + 83, 710, '#d5b26466');
  }

  // 青海波を小さな反復タイルに描き、上下から中央に向けて薄くする。
  ctx.save();
  ctx.translate(389, height * .45);
  ctx.scale(1, height / width);
  const base = ctx.createRadialGradient(0, 0, 0, 0, 0, 580);
  base.addColorStop(0, '#23495b');
  base.addColorStop(.64, '#0c2137');
  base.addColorStop(1, '#081624');
  ctx.fillStyle = base;
  ctx.fillRect(-390, -width * .45 - 1, 780, width + 3);
  ctx.restore();
  const tile = createCanvas(204, 114);
  const wave = tile.getContext('2d');
  wave.scale(3, 3);
  wave.strokeStyle = '#b0c8bf';
  wave.lineWidth = .9;
  for (const [cx, cy] of [[0, 38], [34, 57], [68, 38], [34, 19]]) {
    for (let r = 34; r >= 6; r -= 7) {
      wave.beginPath();
      wave.arc(cx, cy, r, Math.PI, 2 * Math.PI);
      wave.stroke();
    }
  }
  ctx.save();
  ctx.scale(2 / 3, 2 / 3);
  ctx.fillStyle = ctx.createPattern(tile, 'repeat');
  for (let y = 0; y < height * 1.5; y += 3) {
    const t = y / (height * 1.5);
    ctx.globalAlpha = .12 * Math.max(0, 1 - t / .38, (t - .6) / .4);
    ctx.fillRect(0, y, 1167, 3);
  }
  ctx.restore();
  // 結果画面と同じ放射状の微光。
  ctx.save();
  ctx.translate(389, height * .4);
  ctx.scale(1, height / width);
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 430);
  glow.addColorStop(0, '#e7c6800d');
  glow.addColorStop(1, '#e7c68000');
  ctx.fillStyle = glow;
  for (let i = 0; i < 23; i++) {
    const a = (i * 16 - 96) * Math.PI / 180;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 430, a, a + 8 * Math.PI / 180);
    ctx.fill();
  }
  ctx.restore();
  frame(15, 15, width - 30, height - 30, '#dbae6140', 2);
  frame(24, 24, width - 48, height - 48, '#dbae617d', 2);
  for (const sx of [1, -1]) for (const sy of [1, -1]) {
    ctx.save();
    ctx.translate(sx > 0 ? 24 : width - 24, sy > 0 ? 24 : height - 24);
    ctx.scale(sx * 1.5, sy * 1.5);
    ctx.strokeStyle = '#ca9f5f';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const path of [[[0, 46], [0, 0], [46, 0]], [[5, 38], [5, 5], [38, 5]], [[13, 28], [13, 13], [28, 13], [28, 0]], [[0, 28], [28, 28], [28, 13]]]) {
      path.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    }
    ctx.stroke();
    ctx.fillStyle = '#ca9f5f';
    ctx.fillRect(14, 14, 8, 8);
    ctx.restore();
  }

  label('今年の運勢', 389, 68, 'bold 23px ' + serif, gold, 'center', 9);
  for (const y of [64, 74]) {
    rule(180, y, 286, '#ddb368a8');
    rule(492, y, 598, '#ddb368a8');
  }
  const cardLeft = (width - cardWidth) / 2;
  ctx.save();
  ctx.fillStyle = '#fff';
  ctx.shadowColor = '#040c1e77';
  ctx.shadowBlur = 35 * scale;
  ctx.shadowOffsetY = 14 * scale;
  ctx.fillRect(cardLeft, 118, cardWidth, cardHeight);
  ctx.restore();
  frame(cardLeft - 11, 107, cardWidth + 22, cardHeight + 22, '#e5b866', 1.6);
  ctx.drawImage(card, cardLeft, 118, cardWidth, cardHeight);

  panel(luckTop, luckHeight, '本日のジュラ運');
  let y = luckTop + 83;
  rows.forEach(({item, status, details, height: h}, i) => {
    art(asset(item.image), 115, y + h / 2, 94, 104);
    label(item.name, 185, y + 38, '23px ' + sans, gold, 'left', 2);
    status.forEach((line, j) => label(line, 185, y + 77 + j * 42, rank, paper, 'left'));
    details.forEach((line, j) => label(line, 185, y + 128 + (status.length - 1) * 42 + j * 36, bodyFont, cream, 'left'));
    y += h;
    if (i < rows.length - 1) rule(68, y, 710, '#d5b26433');
  });
  panel(poseTop, poseHeight, '本日のトプスのありがたいお姿');
  const cy = poseTop + 295;
  // 後光だけを別レイヤーでマスクし、背景とお姿を消さない。
  const halo = createCanvas(630, 570);
  const sun = halo.getContext('2d');
  sun.scale(scale, scale);
  const light = sun.createRadialGradient(210, 190, 0, 210, 190, 213);
  light.addColorStop(0, '#fff1b23e');
  light.addColorStop(.42, '#ffdc792b');
  light.addColorStop(.79, '#e9b95716');
  light.addColorStop(1, '#e9b95700');
  sun.fillStyle = light;
  sun.fillRect(0, 0, 420, 380);
  sun.fillStyle = '#ffe6a530';
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 + 5) * Math.PI / 180;
    sun.beginPath();
    sun.moveTo(210, 190);
    sun.arc(210, 190, 290, a, a + Math.PI / 12);
    sun.fill();
  }
  sun.globalCompositeOperation = 'destination-in';
  for (const [x, y] of [[420, 0], [0, 380]]) {
    const mask = sun.createLinearGradient(0, 0, x, y);
    mask.addColorStop(0, 'transparent');
    mask.addColorStop(.2, 'black');
    mask.addColorStop(.8, 'black');
    mask.addColorStop(1, 'transparent');
    sun.fillStyle = mask;
    sun.fillRect(0, 0, 420, 380);
  }
  ctx.save();
  ctx.globalAlpha = .7;
  ctx.drawImage(halo, 179, cy - 190, 420, 380);
  ctx.restore();
  const small = ['blessing1037', 'blessing1288', 'blessing968', 'blessing1157'].includes(poseID);
  art(asset(poseID), 389, cy, small ? 300 : 380, small ? 234 : 286, true);
  titles.forEach((line, i) => label(line, 389, poseTop + 529 + i * 42, titleFont));
  notes.forEach((line, i) => label(line, 389, poseTop + 581 + (titles.length - 1) * 42 + i * 36, bodyFont, cream));
  return canvas;
}

// 享受：生成と保存を分離し、同じ抽選結果の画像を再利用する。
const saveButton = $('#saveResult');
const saveMessage = $('#saveMessage');
const keepsakeDialog = $('#keepsakeDialog');
const keepsakeImage = $('#keepsakeImage');
const keepsakeDownload = $('#downloadKeepsake');
const keepsakeClose = $('#closeKeepsake');
let savedImageURL = null;

function closeKeepsake(restoreFocus = true) {
  if (keepsakeDialog.open) {
    if (typeof keepsakeDialog.close === 'function') {
      keepsakeDialog.close();
    } else {
      keepsakeDialog.removeAttribute('open');
    }
  }
  document.documentElement.classList.remove('keepsake-open');
  if (restoreFocus && !$('#result').hidden) saveButton.focus({preventScroll: true});
}

function resetKeepsake() {
  closeKeepsake(false);
  keepsakeImage.removeAttribute('src');
  keepsakeDownload.removeAttribute('href');
  if (savedImageURL) URL.revokeObjectURL(savedImageURL);
  savedImageURL = null;
  saveMessage.textContent = '';
  saveButton.disabled = false;
}

function showKeepsake() {
  if (keepsakeDialog.open) return;
  if (typeof keepsakeDialog.showModal === 'function') {
    keepsakeDialog.showModal();
  } else {
    // 古いブラウザでも同じページ内の画像を表示する。
    keepsakeDialog.setAttribute('open', '');
  }
  document.documentElement.classList.add('keepsake-open');
  keepsakeDialog.querySelector('.keepsake-scroll').scrollTop = 0;
  keepsakeClose.focus({preventScroll: true});
}

keepsakeClose.addEventListener('click', () => closeKeepsake());

// 背景を直接クリック／タップしたときも閉じる。
// 画像から外側へのドラッグやスクロールは、閉じる操作として扱わない。
function isOutsideKeepsake(event) {
  const rect = keepsakeDialog.getBoundingClientRect();
  return event.clientX < rect.left || event.clientX > rect.right ||
    event.clientY < rect.top || event.clientY > rect.bottom;
}

let keepsakePointerStartedOutside = false;
document.addEventListener('pointerdown', event => {
  if (!event.isPrimary) return;
  keepsakePointerStartedOutside = keepsakeDialog.open &&
    event.button === 0 && isOutsideKeepsake(event);
}, true);

document.addEventListener('pointercancel', event => {
  if (event.isPrimary) keepsakePointerStartedOutside = false;
}, true);

document.addEventListener('click', event => {
  const startedOutside = keepsakePointerStartedOutside;
  keepsakePointerStartedOutside = false;
  if (!keepsakeDialog.open || event.button !== 0 || event.detail === 0) return;
  if (!startedOutside && 'PointerEvent' in window) return;
  if (!isOutsideKeepsake(event)) return;
  // 非対応ブラウザでも、背後のボタンにクリックを通さない。
  event.preventDefault();
  event.stopPropagation();
  closeKeepsake();
}, true);

keepsakeDialog.addEventListener('cancel', event => {
  event.preventDefault();
  closeKeepsake();
});
keepsakeDialog.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    closeKeepsake();
  }
});

saveButton.addEventListener('click', async () => {
  const ticket = round;
  if (!ticket?.done || $('#result').hidden || saveButton.disabled) return;
  saveButton.disabled = true;
  saveMessage.textContent = '画像を作成しています…';
  let canvas = null;
  let pendingURL = null;
  try {
    if (!savedImageURL) {
      // 札が見本に差し替わった状態では、別の運勢を記録しない。
      if (!ticket.image?.naturalWidth) throw new Error('missing card');
      if (document.fonts) await document.fonts.ready;
      if (ticket !== round) return;
      canvas = renderKeepsake(ticket, ticket.image,
        id => assetCache.get(String(id))?.image,
        (w, h) => {
          const c = document.createElement('canvas');
          c.width = w;
          c.height = h;
          return c;
        });
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      if (ticket !== round) return;
      if (!blob || !blob.size) throw new Error('PNG');
      pendingURL = URL.createObjectURL(blob);

      // 実際に表示可能な画像であることを確認してから公開する。
      const preview = new Image();
      await new Promise((resolve, reject) => {
        preview.onload = resolve;
        preview.onerror = reject;
        preview.src = pendingURL;
      });
      if (ticket !== round) return;
      savedImageURL = pendingURL;
      pendingURL = null;
      keepsakeImage.src = savedImageURL;
      keepsakeDownload.href = savedImageURL;
      keepsakeDownload.download = 'ジュラみくじ-' +
        new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z.png';
    }

    // 自動ダウンロードは行わない。利用者が保存リンクを直接操作する。
    saveMessage.textContent = '';
    showKeepsake();
  } catch (error) {
    if (ticket !== round) return;
    saveMessage.textContent =
      '画像を作成できませんでした。札と素材の読み込みをご確認ください。';
  } finally {
    if (canvas) canvas.width = canvas.height = 1;
    if (pendingURL) URL.revokeObjectURL(pendingURL);
    if (ticket === round) saveButton.disabled = false;
  }
});

function showCard(ticket) {
  say('');
  const slip = $('#slip'), img = ticket.image;
  slip.replaceChildren();
  const real = !!img && img.complete && img.naturalWidth > 0;
  if (real) {
    img.alt = '今年のおみくじ';
    slip.append(img);
  } else if (ticket.fallback && ticket.local === 'shot') {
    slip.innerHTML = '<div id="crop"></div>';
    const fallback = assetImage('shot', '怨凶');
    // 既存の切り抜き寸法を維持する。
    fallback.style.height = 'auto';
    $('#crop').append(fallback);
  } else if (ticket.fallback) {
    slip.append(assetImage('paper', '福吉'));
  } else {
    const message = document.createElement('span');
    message.className = 'image-unavailable';
    message.textContent = 'おみくじ画像を取得できませんでした。';
    slip.append(message);
  }
  const notes = [];
  if (!real) notes.push(ticket.fallback ? '見本のおみくじを表示中（画像未取得）' : '画像を読み込めませんでした。通信状況をご確認ください。');
  if (ticket.failedExtras.length) notes.push('一部のジュラ運・お姿の画像を取得できませんでした。');
  $('#srcNote').textContent = notes.join(' ');
  const source = storySources[ticket.route], link = $('#storyLink');
  link.hidden = !source;
  if (source) {
    link.href = source.url;
    link.textContent = '元ネタの怪文書：' + source.title + ' ↗';
  } else {
    link.removeAttribute('href');
    link.textContent = '';
  }
  renderDailyExtras(ticket);
  stage.hidden = true;
  clearScene();
  $('#result').hidden = false;
  beginResultSpotlight(ticket);
  if (!reduced.matches) {
    move(slip, [
      {transform: 'perspective(900px) rotateY(-88deg) scale(.65)', opacity: .2},
      {transform: 'perspective(900px) rotateY(5deg) scale(1.05)'},
      {transform: 'none', opacity: 1}
    ], 510, {fill: 'none'});
    move($('#dailyExtras'), [{opacity: 0, transform: 'translateY(16px)'}, {opacity: 1, transform: 'none'}], 420, {delay: 330, fill: 'backwards'});
  }
  $('#retry').focus({preventScroll: true});
}
$('#play').onclick = $('#hit').onclick = $('#retry').onclick = draw;
$('#home').onclick = () => {
  idle();
  $('#play').focus({preventScroll: true})
};
$('#skip').onclick = () => finish(round, true);
$('#loadRetry').onclick = () => startScene(round);
$('#slip').onclick = () => $('#slip').classList.toggle('big');
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (keepsakeDialog.open) {
      e.preventDefault();
      closeKeepsake();
      return;
    }
    if ($('#slip').classList.contains('big')) $('#slip').classList.remove('big');
    else if (round?.done) $('#home').click();
    else if (round) finish(round, true);
  }
});
// 公開時はおまかせ。確認用URLに ?preview=1 を付けた場合のみ演出選択を表示。
const previewMode = new URLSearchParams(location.search).get('preview') === '1';
let openingReady = false;
let openingBusy = false;
let castVisible = false;

async function openShrine() {
  if (openingBusy || openingReady) return;
  openingBusy = true;
  const retry = $('#openingRetry');
  retry.hidden = true;
  $('#openingLabel').textContent = '開運準備中…';
  $('#openingMessage').textContent = 'sozaiたちが集まっています…';
  // 主役と筒を先に準備。札裏のSVGは素材枚数のカウントに含めない。
  const ids = [...new Set([...coreAssets.filter(id => id !== 'back'), ...Object.keys(assetSizes)])];
  const isReady = id => !!assetCache.get(id)?.image;
  const updateProgress = () => {
    const loaded = ids.filter(isReady).length;
    // 表示は1～100%とし、実際の取得完了数から進捗を計算する。
    const percent = Math.max(1, Math.floor(loaded * 100 / ids.length));
    $('#openingBar').value = percent;
    $('#openingCount').textContent = percent + '%';
  };
  updateProgress();
  const queue = [...new Set([...coreAssets, ...ids])].filter(id => !isReady(id));
  let cursor = 0;
  async function worker() {
    while (cursor < queue.length) {
      const id = queue[cursor++];
      await loadAsset(id);
      updateProgress();
      if (!castVisible && coreAssets.every(isReady)) {
        castVisible = true;
        await idle();
      }
    }
  }
  // 同時取得数を6に抑え、回線や端末への負荷を分散する。
  await Promise.all(Array.from({length: Math.min(6, queue.length)}, worker));
  openingBusy = false;
  const failed = [...ids, 'back'].filter(id => !isReady(id));
  if (failed.length) {
    $('#openingLabel').textContent = '画像を読み込めませんでした';
    $('#openingMessage').textContent = '未取得の画像 ' + failed.length + ' 枚を再読み込みできます。';
    retry.hidden = false;
    return;
  }
  openingReady = true;
  $('#opening').hidden = true;
  $('#play').disabled = $('#hit').disabled = false;
  controls(false);
  scheduleIdleEvent();
}
$('#openingRetry').onclick = openShrine;
openShrine();
