/* ============ 在這裡換成你自己的角色 ============
   image：角色圖片路徑（放進 images 資料夾）
   rainbow：true 的那一位是特別角色，抽中會有彩虹流動發光（只設一位） */
const characters = [
    { name: 'ABC Melody', region: 'C 藝術生活區', image: 'images/a1.jpg', ref: '瓶罐',
      desc: '「Darling，住的地方當然要有 vibe 啊！\n我不一定每天開 Party，但朋友來的時候，總要有地方坐、有地方聊。\n最好還能讓大家覺得：Wow！這個地方真的很有 taste。你懂那種 feeling 嗎？」' },

    { name: 'Couple 怪怪情侶檔', region: 'D 高低地景區', image: 'images/a3.jpg', ref: '手機',
      desc: '「我們兩個感情很好，真的很好！\n吃飯要一起、睡覺要一起，連發呆也要一起。\n不過有時候嘛……還是會想要一點自己的空間。可是太遠又不行，最好抬頭就看得到對方。」' },

    { name: '鼠媽與五十隻小老鼠', region: 'B 巷弄居住區', image: 'images/a4.jpg', ref: '樹葉',
      desc: '「唉唷，先跟你說喔，我家人口比較多啦。\n五十個孩子，聽起來好像很多？其實還好啦，只是每天早上起床就有十幾隻不知道跑去哪裡，吃飯的時候又全部擠在一起。\n有些孩子喜歡跑來跑去，有些晚上不睡覺，還有幾隻特別愛鑽來鑽去……我一個人帶牠們也習慣了，只是現在這個地方真的有點不夠用。\n我只希望晚上點名的時候，每一隻都還在。\n啊！對了，附近最好不要有貓。拜託，這次真的不想再搬家了。」' },

    { name: '霸道總裁＋小三', region: 'B 巷弄居住區', image: 'images/a5.jpg', ref: '錢',
      desc: '「我這個人啊，平常事情很多，有些朋友也不是那麼方便讓大家認識。\n偶爾想找個地方喝喝茶、聊聊天，不用太大，但最好不要每次都被別人撞見。\n你懂我意思吧？」' },

    { name: '毛病特多肥鼠', region: 'D 高低地景區', image: 'images/a8.jpg', ref: '石頭',
      desc: '「我先說喔，我這個人真的沒有很難搞。\n只是不能太潮濕、不能太乾燥、不能太吵、不能太亮，也不能太暗。風吹太大不行，完全沒風也不行。\n附近如果有奇怪的味道，我可能就要考慮一下了。\n這樣應該不算要求很多吧？」' },

    { name: '單身狗(鼠)', region: 'E 邊境綠地區', image: 'images/a7.jpg', ref: '手掌', 
      desc: '「我其實沒什麼要求啦，一個人也可以過得很好。\n只是每天回家，總希望有個地方可以好好放空。\n朋友說要來找我？再說吧。我比較喜歡那種不用特別跟誰打招呼的生活。」' },

    { name: '玉皇大帝', region: 'A 廟口入口區', image: 'images/a2.jpg', rainbow: true, weight: 0.1, ref: '樹枝',
      desc: '「朕平時公務繁忙，俯瞰眾生乃日常之事。\n住處不必過於奢華，但若一抬頭就只能看見別人的屋頂，實在有失身分。\n還有，來朝見的人，總得知道自己該往哪裡走吧？」' },
];
/* ============================================== */

const stage = document.getElementById('stage');
const btn = document.getElementById('drawBtn');

/* 加權抽法 + 避開最近抽過的角色。
   AVOID_RECENT = 3 代表最近 3 張抽過的都不會再出現。
   角色共 7 位，建議設在 1～4 之間。 */
const AVOID_RECENT = 3;
let recent = [];

function nextIndex() {
    const n = Math.min(AVOID_RECENT, characters.length - 1);  // 保險：至少留一位可抽

    const weights = characters.map((c, i) =>
        recent.includes(i) ? 0 : (c.weight ?? 1)
    );
    const total = weights.reduce((a, b) => a + b, 0);

    let r = Math.random() * total;
    let pick = weights.findIndex(w => w > 0);   // 浮點數誤差的保險
    for (let i = 0; i < weights.length; i++) {
        if (weights[i] === 0) continue;
        r -= weights[i];
        if (r < 0) { pick = i; break; }
    }

    recent.push(pick);
    if (recent.length > n) recent.shift();
    return pick;
}

/* 自動分段：有 \n 就照 \n 切；沒有就依句號斷句，每累積約 40 字成一段 */
function toParagraphs(text, limit = 40) {
    const raw = text.trim().replace(/^「|」$/g, '');
    let paras;

    if (raw.includes('\n')) {
        paras = raw.split('\n').map(s => s.trim()).filter(Boolean);
    } else {
        const sentences = raw.match(/[^。！？!?]+[。！？!?]*/g) || [raw];
        paras = [];
        let buf = '';
        for (const s of sentences) {
            buf += s;
            if (buf.length >= limit) { paras.push(buf); buf = ''; }
        }
        if (buf) {
            if (paras.length && buf.length < 15) paras[paras.length - 1] += buf;
            else paras.push(buf);
        }
    }

    paras[0] = '「' + paras[0];
    paras[paras.length - 1] += '」';
    return paras;
}

function draw() {
    const c = characters[nextIndex()];

    const card = document.createElement('article');
    card.className = 'card' + (c.rainbow ? ' rainbow' : '');

    const img = document.createElement('img');
    img.className = 'avatar';
    img.src = c.image;
    img.alt = c.name;
    img.onerror = () => {
        const ph = document.createElement('div');
        ph.className = 'ph';
        ph.textContent = '找不到圖片：' + c.image;
        img.replaceWith(ph);
    };

    const h2 = document.createElement('h2');
    h2.textContent = c.name;

        const tags = document.createElement('div');
        tags.className = 'tags';

        const tag = document.createElement('span');
        tag.className = 'region';
        tag.textContent = c.region;
        tags.append(tag);

        if (c.ref) {
        const refTag = document.createElement('span');
        refTag.className = 'ref';
        refTag.textContent = '基準物：' + c.ref;
        tags.append(refTag);
        }

        const head = document.createElement('div');
        head.className = 'head';
        head.append(h2, tags);

    const body = document.createElement('div');      // 原本缺這行
    body.className = 'speech';
    const paras = toParagraphs(c.desc);
    paras.forEach((t, i) => {
        const p = document.createElement('p');
        p.textContent = t;
        if (paras.length > 1 && i === paras.length - 1) p.className = 'ask';
        body.append(p);
    });

    card.append(img, head, body);                    // 不再用 p
    stage.replaceChildren(card);
}

btn.addEventListener('click', () => {
    btn.disabled = true;
    draw();
    setTimeout(() => { btn.disabled = false; }, 700);
});