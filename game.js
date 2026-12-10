{
const $ = s => document.querySelector(s);
const A = n => `assets/${n}.png`;
const SUBJ = ['수학', '국어', '사회', '과학', '영어', '상식'];
const GOAL = 3000;
const PER_DAY = 8;

const CUST = {
  haneul: { name: '하늘이', desc: '시험을 앞둔 성실한 학생. 매일 찾아오는 첫 단골.' },
  grandma: { name: '옆집 할머니', desc: '할머니의 오랜 친구. 구름이네의 비밀을 알고 있다.' },
  rival: { name: '강도윤 사장', desc: '건너편 대형 카페 브라운빈 사장. 5일마다 와서 어려운 주문을 한다.', vip: true },
  munji: { name: '먼지', desc: '수다쟁이 길고양이. 하루 한 번 힌트를 준다.' },
  c_daon: { name: '꼬마 다온', desc: '리본이 자랑인 꼬마 손님. 달콤한 메뉴를 좋아한다.' },
  c_minsu: { name: '회사원 민수', desc: '출근길에 들르는 바쁜 회사원.' },
  c_jiwoo: { name: '책벌레 지우', desc: '창가에서 책 읽기를 좋아하는 손님.' },
  c_junho: { name: '축구왕 준호', desc: '연습 끝나고 시원한 음료를 찾는 손님.' },
  c_sora: { name: '노래쟁이 소라', desc: '카페 음악에 맞춰 흥얼거리는 손님.' },
  c_grandpa: { name: '바둑 할아버지', desc: '천천히 차를 마시며 바둑 이야기를 하는 손님.' },
};
const GEN = ['c_daon', 'c_minsu', 'c_jiwoo', 'c_junho', 'c_sora', 'c_grandpa'];

const MENUS = [
  { id: 'americano', name: '아메리카노', price: 20, day: 1, cost: 0 },
  { id: 'strawberry', name: '딸기라떼', price: 30, day: 2, cost: 150 },
  { id: 'lemon', name: '레몬에이드', price: 32, day: 3, cost: 220 },
  { id: 'muffin', name: '초코머핀', price: 40, day: 4, cost: 350 },
  { id: 'cloudcake', name: '구름케이크', price: 60, day: 6, cost: 600 },
  { id: 'rainbow', name: '무지개 에이드', price: 80, day: 8, cost: 900 },
];
const LVM = [1, 1.4, 1.9];

const CATS = [
  { id: 'table', name: '테이블', n: 2 }, { id: 'lamp', name: '천장', n: 2 }, { id: 'wall', name: '벽 장식', n: 2 },
  { id: 'plant', name: '화분·스탠드', n: 2 }, { id: 'counter', name: '카운터', n: 1 },
  { id: 'wallpaper', name: '벽지', n: 1 }, { id: 'floor', name: '바닥', n: 1 },
];
const ITEMS = [
  ['t_round', 'table', '레몬 원형 테이블', 150, 10], ['t_wood', 'table', '원목 테이블', 220, 14], ['t_bar', 'table', '창가 바 테이블', 320, 18], ['t_sofa', 'table', '라벤더 소파', 480, 26],
  ['l_pendant', 'lamp', '민트 펜던트등', 120, 8], ['l_string', 'lamp', '알전구 줄조명', 200, 12], ['p_hanging', 'lamp', '행잉 화분', 260, 15], ['l_star', 'lamp', '별 조명', 420, 24],
  ['w_clock', 'wall', '민트 벽시계', 100, 7], ['w_frame', 'wall', '풍경 액자', 160, 10], ['w_board', 'wall', '메뉴 칠판', 240, 14], ['w_shelf', 'wall', '책 선반', 340, 19],
  ['p_cactus', 'plant', '선인장 화분', 90, 6], ['p_tulip', 'plant', '튤립 화분', 150, 9], ['l_stand', 'plant', '딸기 스탠드', 230, 13], ['p_monstera', 'plant', '몬스테라', 380, 21],
  ['c_flower', 'counter', '꽃병', 110, 7], ['c_catbed', 'counter', '고양이 쿠션', 200, 12], ['c_record', 'counter', '레코드 플레이어', 360, 20], ['c_cakestand', 'counter', '케이크 진열대', 520, 28],
  ['wp_cream', 'wallpaper', '크림 벽지', 0, 0, '#F6E3D3'],
  ['wp_berry', 'wallpaper', '딸기 체크', 260, 15, 'repeating-conic-gradient(#FFE4EC 0 25%,#FFF6F8 0 50%) 0 0/32px 32px'],
  ['wp_sky', 'wallpaper', '하늘 줄무늬', 300, 17, 'repeating-linear-gradient(90deg,#E1F0FC 0 18px,#F4FAFF 18px 36px)'],
  ['wp_mint', 'wallpaper', '민트 땡땡이', 340, 19, 'radial-gradient(circle,#A8E0D1 3px,transparent 4px) 0 0/22px 22px,#EFFAF6'],
  ['wp_night', 'wallpaper', '별밤 라벤더', 560, 30, 'radial-gradient(circle,#FFF3B8 2px,transparent 3px) 0 0/30px 30px,radial-gradient(circle,#fff 1.5px,transparent 2.5px) 15px 15px/30px 30px,#CDB8F0'],
  ['fl_wood', 'floor', '원목 마루', 0, 0, 'repeating-linear-gradient(0deg,#E8CBB0 0 14px,#D9B596 14px 16px)'],
  ['fl_check', 'floor', '딸기 체크 타일', 220, 12, 'repeating-conic-gradient(#fff 0 25%,#F7B7C6 0 50%) 0 0/28px 28px'],
  ['fl_sky', 'floor', '하늘 타일', 300, 16, 'repeating-conic-gradient(#fff 0 25%,#A9D4F5 0 50%) 0 0/28px 28px'],
].map(([id, cat, name, price, attr, css]) => ({ id, cat, name, price, attr, css }));
const IT = Object.fromEntries(ITEMS.map(i => [i.id, i]));

const LINES = {
  haneul: ['저 다음 주에 수학 시험이에요… 달달한 걸로 힘내고 싶어요.', '어제 마시고 공부가 잘 됐어요! 오늘도 부탁해요.', '저 여기 단골 해도 돼요? 분위기가 너무 좋아요.', '시험 망치면 어떡하죠… 오늘도 암호 풀어 주세요.', '건너편에 큰 카페 생겼던데, 전 여기가 더 좋아요!', '오늘 시험 봤어요! 결과는… 아직 비밀이에요.', '수학 90점 받았어요! 사장님 덕분이에요!'],
  haneulAfter: ['오늘도 왔어요! 친구들한테 여기 소문냈어요.', '공부하다 막히면 여기 와요. 머리가 맑아져요.'],
  grandma: ['어이구, 손님이 늘었구나.', '네 할머니가 이 자리에서 40년을 일했단다.', '오늘은 어떤 맛일지 궁금하구나.'],
  rival: ['흥, 이런 작은 카페가 버틸 수 있을까?', '우리 가게가 훨씬 낫지만… 한번 먹어 주지.', '이번 문제는 쉽지 않을걸?'],
  gen: ['맛있게 부탁해요!', '오늘 처음 와 봤어요!', '친구가 여기 맛집이래요!', '주문 암호도 풀어 주세요!', '기대돼요!', '창가 자리 좋네요.'],
};

// ---------------------------------------------------------------- state
const KEY = 'qct-save-v1';
const fresh = () => ({
  districts:{ home:true }, staff: { barista:0, server:0 }, herbStep:0, lastVisit:Date.now(), v: 1, started: false, hero: 'heroine', grade: 4, subj: Object.fromEntries(SUBJ.map(s => [s, true])),
  timer: true, sound: true, day: 1, coins: 120, earned: 0, rs: 0, rn: 0, best: 0,
  menus: { americano: 1 }, owned: { wp_cream: 1, fl_wood: 1, w_clock: 1, p_cactus: 1 },
  placed: { table: [], lamp: [], wall: ['w_clock'], plant: ['p_cactus'], counter: [], wallpaper: ['wp_cream'], floor: ['fl_wood'] },
  met: {}, st: {}, review: [], clear: false, clues: {}, festivalDone: false, seen: {}, rec: 'americano',
});
let S = null;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
if (!S || S.v !== 1) S = fresh();
S.districts ??= { home:true };
S.staff ??= { barista:0, server:0 };
S.herbStep ??= 0;
S.lastVisit ??= Date.now();
S.clues ??= {};
S.rushBest ??= 0;
S.festivalDone ??= false;
const save = () => { try { S.lastVisit = Date.now(); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const DISTRICTS = [
  {id:'home', name:'구름이네', cost:0, best:0, total:0, x:111, y:124, note:'창가에서 하늘이가 기다려요.'},
  {id:'patio', name:'햇살 테라스', cost:180, best:1, total:3000, x:250, y:137, note:'손님들이 화분 곁에 앉아 쉬어 가요.'},
  {id:'branch', name:'골목 2호점', cost:650, best:3, total:4500, x:106, y:181, note:'골목 손님들에게 테이크아웃 음료를 건네요.'},
  {id:'sea', name:'바닷가 지점', cost:1200, best:5, total:6500, x:237, y:197, note:'바닷길 산책을 마친 손님들이 들러요.'}
];
const expansionCount = () => DISTRICTS.slice(1).filter(z => S.districts[z.id]).length;
const appealLimit = () => 300 + expansionCount() * 40;
const attr = () => Math.min(appealLimit(), expansionCount() * 8 + Object.values(S.placed).flat().reduce((a,id) => a + (IT[id]?.attr || 0), 0));
const lvl = id => S.menus[id] || 0;
const priceOf = m => Math.round(m.price * LVM[Math.max(0, lvl(m.id) - 1)]);
const upCost = m => Math.round(Math.max(m.cost, 100) * [0, 0.8, 1.6][lvl(m.id)]);
const fmt = n => n.toLocaleString('ko-KR');
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------------------------------------------------------------- sound
let AC = null;
function snd(type) {
  if (!S.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const seq = { click: [[660, .05]], coin: [[988, .07], [1319, .12]], ok: [[784, .08], [988, .08], [1175, .16]], no: [[262, .12], [208, .2]], buy: [[523, .06], [659, .06], [784, .12]], day: [[523, .1], [659, .1], [784, .1], [1047, .25]] }[type] || [];
    let t = AC.currentTime;
    for (const [f, d] of seq) {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = type === 'no' ? 'triangle' : 'square';
      o.frequency.value = f; g.gain.setValueAtTime(.06, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
      o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + .02); t += d * .9;
    }
  } catch (e) {}
}

// ---------------------------------------------------------------- screens
function show(id) {
  document.querySelectorAll('.scr').forEach(s => s.classList.toggle('on', s.id === id));
  if (id === 's-cafe') renderCafe();
  if (id === 's-deco') { previewId = null; renderDeco(); }
  if (id === 's-map') openMap(); else cancelMapWalk();
  if (id === 's-walk') enterWalk(); else stopWalk();
  if (id === 's-staff') renderStaff();
  if (id === 's-menu') renderMenu();
  if (id === 's-book') renderBook();
  if (id === 's-set') renderSet();
}
let toastT;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 1800);
}
function fx(text, x, y, color) {
  const d = document.createElement('div'); d.className = 'fx'; d.textContent = text;
  d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.color = color || '#B0603E';
  $('#stage').appendChild(d); setTimeout(() => d.remove(), 1000);
}
function ask(text, yes) {
  $('#ask-txt').textContent = text; $('#ask').classList.add('on');
  $('#ask-yes').onclick = () => { $('#ask').classList.remove('on'); yes(); };
  $('#ask-no').onclick = () => $('#ask').classList.remove('on');
}

// dialogue
let DQ = [], DCB = null;
function talk(lines, cb) { DQ = lines.slice(); DCB = cb; $('#dlg').classList.add('on'); nextLine(); }
function nextLine() {
  const l = DQ.shift();
  if (!l) { $('#dlg').classList.remove('on'); const c = DCB; DCB = null; if (c) c(); return; }
  const who = l[0] === 'me' ? S.hero : (crew[l[0]]?.art || l[0]);
  $('#dlg-img').src = A(who);
  $('#dlg-who').textContent = l[0] === 'me' ? '나' : (crew[l[0]]?.name || CUST[who].name);
  $('#dlg-txt').textContent = l[1];
  snd('click');
}
$('#dlg').addEventListener('click', nextLine);

// ---------------------------------------------------------------- scene
const ROOM_POS = {
  lamp: [[46, 4, 58], [303, 19, 58]],
  wall: [[148, 45, 54], [335, 77, 48]],
  table: [[39, 205, 116], [258, 245, 116]],
  plant: [[5, 233, 65], [328, 178, 60]],
  counter: [[285, 178, 64]],
};

function materialStyle(item) {
  const i = ITEMS.filter(piece => piece.css).findIndex(piece => piece.id === item.id);
  return `background-image:url(assets/materials.webp);background-size:400% 200%;background-position:${(i % 4) * 100 / 3}% ${Math.floor(i / 4) * 100}%`;
}

function furnitureStyle(id) {
  const index = ITEMS.findIndex(item => item.id === id);
  return `background-position:${(index % 4) * 100 / 3}% ${Math.floor(index / 4) * 25}%`;
}

const RUGS = [
  {id:'peach',name:'복숭아 꽃',edge:'#ce836e',fill:'#ffe1ce',center:'#f5ba68'},
  {id:'leaf',name:'클로버',edge:'#759b7f',fill:'#d7ead0',center:'#fff0a2'},
  {id:'night',name:'달빛 별',edge:'#8e83b1',fill:'#e7dff5',center:'#ffdf87'}
];

function roomShell(wall, floor) {
  const plane = (transform, width, height, item) => `<foreignObject transform="${transform}" width="${width}" height="${height}" data-room-category="${item.cat}"><div xmlns="http://www.w3.org/1999/xhtml" style="height:100%;background:${item.css}"></div></foreignObject>`;
  const trim = '<path d="M0 103H212V138H0Z" fill="#ceaa82" opacity=".18"/><path d="M0 102H212M0 106H212M14 108v27m32-27v27m32-27v27m32-27v27m32-27v27m32-27v27m32-27v27" fill="none" stroke="#b89373" stroke-width="1.5" opacity=".55"/>';
  return `<svg class="mini-shell" viewBox="0 0 390 340" preserveAspectRatio="none" aria-label="두 벽이 열린 구름이네 미니룸">
    <path transform="translate(0 6)" fill="#bf9270" d="M-110 255 206 132 526 253 210 376Z"/>
    ${plane('matrix(1,-.388,1,.378,-110,255)',316,320,floor)}
    ${floor.id === 'fl_wood' ? `<g transform="matrix(1,-.388,1,.378,-110,255)" stroke="#bd9777" opacity=".55">${Array.from({length:20},(_,i) => `<path d="M${i%2 ? 42 : 84} ${i*16}v15m95-15v15m95-15v15"/>`).join('')}</g>` : ''}
    <g fill="none" stroke="#bf9570" stroke-width="5" stroke-linejoin="round">
      <path d="M-5 73 206 -9 206 132 -5 214Z M206 -9 402 65 402 206 206 132Z"/>
    </g>
    ${plane('matrix(1,-.388,0,1,-5,73)',211,140,wall)}
    ${plane('matrix(1,.378,0,1,206,-9)',196,140,wall)}
    <g pointer-events="none">
      <g transform="matrix(1,-.388,0,1,-5,73)">${trim}</g><g transform="matrix(1,.378,0,1,206,-9)">${trim}</g>
      <path fill="#bc8a68" d="M0 203 206 123 390 193 390 201 206 132 0 212Z"/>
      <g transform="matrix(1,-.388,0,1,22,87)" stroke="#957658" stroke-width="3" stroke-linejoin="round">
        <rect x="-4" y="-4" width="103" height="77" rx="5" fill="#eed5ac"/>
        <rect width="95" height="65" rx="3" fill="#bde5e7"/>
        <path fill="#fcfaf0" stroke="none" d="M7 18q3-8 10-5 4-14 15-5 5-2 10 7z"/>
        <path fill="#95bd91" stroke="none" d="M0 49Q18 28 38 48T75 39Q86 37 95 46V65H0Z"/>
        <path fill="none" d="M47 0V65M0 32H95"/>
        <path fill="#efa8a1" d="M-5-6H99V3q-5 9-13 0-6 10-13 0-6 10-13 0-6 10-13 0-6 10-13 0-6 10-13 0-6 10-13 0-7 8-13 0Z"/>
        <rect x="-8" y="65" width="110" height="8" rx="3" fill="#d8aa79"/>
      </g>
      <g transform="matrix(1,.378,0,1,237,36)">
        <rect width="105" height="33" rx="9" fill="#506f63" stroke="#b89268" stroke-width="4"/>
        <text x="53" y="22" text-anchor="middle" font-size="16" fill="#fff4dc" font-weight="bold">구름이네</text>
        <path d="M-10 61h130v6H-10Z" fill="#bd926c"/>
        <g fill="#d39b89"><path d="M5 48h13l-2 13H7Z"/><path d="M85 49h14l-2 12H87Z"/></g>
        <g fill="#769878"><ellipse cx="9" cy="44" rx="4" ry="8"/><ellipse cx="15" cy="46" rx="5" ry="5"/><ellipse cx="92" cy="43" rx="7" ry="9"/></g>
        <path fill="#fff1da" d="M38 51h10v10H38zm15 0h10v10H53z"/>
      </g>
    </g></svg>`;
}

function roomPiece(id, cat, label, x, y, size, extra, art = '') {
  const pos = S.layout?.[id] || {x,y};
  return `<span data-furn="${id}" data-room-category="${cat}" aria-label="${label}" class="slot ${extra}" style="width:${size}px;height:${size}px;left:calc((100% - ${size}px) * ${pos.x});top:calc((100% - ${size}px) * ${pos.y});${art}"></span>`;
}

function sceneHTML(withCust, preview) {
  const placed = {...S.placed};
  if (preview && !placed[preview.cat].includes(preview.id)) {
    placed[preview.cat] = [...placed[preview.cat],preview.id].slice(-CATS.find(c => c.id === preview.cat).n);
  }
  let h = roomShell(IT[placed.wallpaper[0]] || IT.wp_cream, IT[placed.floor[0]] || IT.fl_wood);
  const rug = RUGS.find(r => r.id === S.roomRug) || RUGS[0];
  h += roomPiece('starter_rug','rug',rug.name+' 러그',.50,.81,110,'mini-rug',`--edge:${rug.edge};--fill:${rug.fill};--center:${rug.center}`);
  if (!placed.table.length) h += roomPiece('starter_table','table','첫 카페 테이블',.24,.74,86,'furn',furnitureStyle('t_round'));
  if (S.herbStep >= 3) h += '<span class="herb-pot" aria-label="함께 키운 창가 허브">🌿</span>';
  if (S.festivalDone) h += '<span class="mini-award">골목 축제 기념점</span>';
  h += '<img class="barista" src="'+A(S.hero)+'" alt="카페 주인">';
  if (lvl('cloudcake')) h += '<img class="cafe-cake" src="'+A('m_cloudcake')+'" alt="구름케이크">';
  for (const cat of ['lamp','wall','table','plant','counter']) {
    placed[cat].forEach((id,i) => {
      const [x,y,size] = ROOM_POS[cat][i];
      h += roomPiece(id,cat,IT[id].name,x/(390-size),y/(360-size),size,'furn'+(preview?.id === id ? ' preview' : ''),furnitureStyle(id));
    });
  }
  if (withCust) h += `<img class="px out" id="cust" alt=""><div id="bubble" class="hide"><b id="bub-who"></b><span id="bub-txt"></span></div><img class="px" id="served" alt="">`;
  h += `<img class="slot fr bob" src="${A('munji')}" alt="카운터 위 고양이 먼지" style="left:24px;top:150px;width:56px;height:56px;z-index:6">`;
  return h;
}

function hud() {
  $('#h-day').textContent = `${S.day}일째`;
  $('#h-coin').textContent = fmt(S.coins);
  $('#h-rate').textContent = S.rn ? (S.rs / S.rn).toFixed(1) : '-';
  $('#h-attr').textContent = attr();
  const clues = Object.keys(S.clues).length;
  const p = S.festivalDone ? 1 : S.clear ? clues / 3 : Math.min(1, S.earned / GOAL);
  $('#goal-bar').style.width = (p * 100) + '%';
  $('#goal-txt').textContent = S.clear ? (S.festivalDone ? (S.districts.sea ? '4장 완료 · 바닷가 지점' : '4장 · 구름이네 2호점') : clues === 3 ? '3장 · 골목 축제' : '2장 · 할머니의 레시피 ' + clues + ' / 3') : `1장 목표: 월세 모으기 ${fmt(Math.min(S.earned, GOAL))} / ${fmt(GOAL)}`;
}

const HALLS = [
  {name:'골목 카페', cost:0, color:'#f1d29d'},
  {name:'창가 홀', cost:300, color:'#b4d9c2'},
  {name:'꽃마당', cost:750, color:'#e7bfd0'}
];
const hallTables = () => S.hallTables || [1];
const extraTables = () => hallTables().reduce((sum,n) => sum+n, -1);
const dailyGuests = () => (S.day === 1 ? 3 : PER_DAY) + extraTables()*2;

function renderEstate() {
  const counts=hallTables();
  const board=document.createElement('div');
  board.id='estate-board';
  board.style.cssText='position:absolute;inset:0;z-index:8;background:repeating-conic-gradient(#d9e6c5 0 25%,#e2ebcf 0 50%) 0 0/28px 28px';
  const lots=[[110,84],[230,135],[114,188]];
  const table=(x,y) => `<g transform="translate(${x} ${y})" stroke="#70554d" stroke-width="1.8"><path fill="#d99d88" d="M-16 0h7v10h-7zm26 2h7v10h-7z"/><path fill="#b58162" d="M-8 0h4v13h-4zm14 0h4v11H6z"/><ellipse rx="15" ry="8" fill="#fff0ae"/><path fill="#f0a4a3" d="M-2-6h6v5h-6z"/></g>`;
  const plots=HALLS.map((hall,i)=>{
    const [x,y]=lots[i], n=counts[i];
    return `<g transform="translate(${x} ${y})" stroke="#876e61" stroke-width="2.5" stroke-linejoin="round"><path fill="${n?'#c59b7d':'#b2b6a4'}" d="M-100 44 0 0 100 44v7L0 96-100 51Z"/><path fill="${n?hall.color:'#d4d7ca'}" d="M-100 44 0 0 100 44 0 89Z"/>${n?`<path fill="#fff1d9" d="M-100 44V19L0-25V0Z"/><path fill="#ecd8c3" d="M0-25 100 19v25L0 0Z"/><path fill="#b2d9df" d="M-76 15l34-15v12l-34 15z"/>${[[0,26],[-42,45],[39,46]].slice(0,n).map(([a,b])=>table(a,b)).join('')}` : ''}<text y="69" text-anchor="middle" stroke="none" fill="#4a433f" font-size="13" font-weight="bold">${hall.name} · ${n?'식탁 '+n:'매물'}</text></g>`;
  }).join('');
  board.innerHTML=`<svg width="100%" height="80%" viewBox="0 45 350 250" aria-label="카페 공간과 식탁 배치">${plots}</svg>`;
  const i=counts.length-1, expand=counts[i]>=3, cost=expand?HALLS[i+1]?.cost:100+extraTables()*45;
  const buy=document.createElement('button'); buy.className='btn';
  buy.style.cssText='position:absolute;bottom:66px;left:10%;width:80%;min-height:52px;background:#ffdc8e';
  buy.disabled=cost==null || S.coins<cost || !!S.shift;
  buy.textContent=cost==null?'카페 완성 · 식탁 9개':(expand?HALLS[i+1].name+' 열기':'식탁 늘리기')+' · '+cost+' 코인';
  buy.onclick=()=>ask((expand?'새 공간과 첫 식탁을':'식탁 한 개를')+' '+cost+'코인에 살까요? 하루 손님이 2명 늘어요.',()=>{
    if(!board.isConnected || S.coins<cost || S.shift)return;
    S.hallTables=[...counts]; if(expand)S.hallTables.push(1);else S.hallTables[i]++;
    S.coins-=cost; save(); snd('buy'); renderCafe();
  });
  board.append(buy); $('#scene').append(board);
}

function renderCafe() {
  $('#scene').innerHTML = sceneHTML(true);
  hud();
  if (!DAY) {
    idleView();
    renderEstate();
    const outside = document.createElement('button');
    outside.className = 'btn'; outside.id = 'cafe-outside';
    outside.textContent = '동네로 나가기 ↗';
    outside.onclick = () => visitTownFrom('s-cafe');
    const decorate = document.createElement('button');
    decorate.className = 'btn'; decorate.id = 'mini-edit'; decorate.textContent = '내 방 꾸미기';
    decorate.onclick = () => show('s-deco');
    $('#scene').append(decorate,outside);
    if (!S.shift) {
      const walk = document.createElement('button');
      walk.id = 'walk-open'; walk.className = 'btn'; walk.textContent = '카페 산책';
      walk.onclick = () => show('s-walk');
      const service = document.createElement('button');
      service.id = 'floor-open'; service.className = 'btn'; service.textContent = '직접 홀 영업';
      service.onclick = () => startDay(true);
      $('#scene').append(walk, service);
    }
  }
}

function idleView() {
  $('#rush-start').hidden = !S.festivalDone || !!S.shift;
  $('#explain').style.display = 'none';
  $('#idle').style.display = 'block'; $('#quiz').style.display = 'none'; $('#tabs').style.display = 'grid';
  const unlocked = MENUS.filter(m => lvl(m.id));
  if (!unlocked.find(m => m.id === S.rec)) S.rec = 'americano';
  $('#i-l1').textContent = '오늘 올 손님'; $('#i-v1').textContent = `${dailyGuests() + (S.day >= 5 && S.day % 5 === 0 ? 1 : 0)}명`;
  $('#i-l2').textContent = '오늘의 추천 (+20%)'; $('#i-v2').replaceChildren(...unlocked.map(menu => new Option(menu.name, menu.id, false, menu.id === S.rec)));
  const event = nextStory();
  document.querySelector('#regular-task')?.remove();
  if (event && !S.shift) {
    const task = workshop.find(item => item.id === event.id);
    const button = document.createElement('button');
    button.id = 'regular-task'; button.className = 'btn';
    button.style.width = '100%';
    button.textContent = '단골의 부탁 · ' + task.name;
    button.onclick = () => task.id === 'c_junho' ? pourDrink(task) : runWorkshop(task);
    $('#b-open').before(button);
  }
  const festival = S.clear && !event && !S.festivalDone;
  $('#b-open').textContent = festival ? '골목 축제 열기' : '오늘 영업 시작';
  
  if (S.shift?.day === S.day) $('#b-open').textContent = '영업 이어하기';
  if (festival) $('#i-v1').textContent = '6명';
  const a = attr();
  const cheap = ITEMS.filter(i => !S.owned[i.id]).sort((x, y) => x.price - y.price)[0];
  const canUnlock = MENUS.find(m => !lvl(m.id) && S.day >= m.day && S.coins >= m.cost);
  let msg = '손님 주문 속 문제를 맞히면 음료가 맛있어져요. 빨리 맞힐수록 팁이 커져요.';
  if (S.day >= 5 && S.day % 5 === 0) msg = '오늘은 라이벌 강도윤 사장이 오는 날! 맞히면 팁이 두 배예요.';
  else if (canUnlock) msg = `${canUnlock.name}를 해금할 수 있어요. 아래 메뉴 탭에서 열어 보세요.`.replace('머핀를', '머핀을');
  else if (cheap && S.coins >= cheap.price && a < 40) msg = '코인이 모였어요. 꾸미기에서 가구를 사면 매력도가 올라 팁이 늘어요.';
  $('#i-msg').textContent = event ? event.notice : festival ? '추천 음료를 골라 골목 축제에 출점하세요.' : msg;
}

// ---------------------------------------------------------------- day loop
const STORY = [
  { id: 'c_jiwoo', notice: '지우가 창가에 남겨진 사진을 가져와요.', line: '이 사진에 할머니가 적어 둔 첫 번째 단서가 있어요.' },
  { id: 'c_junho', notice: '준호가 축구 연습을 마치고 찾아와요.', line: '할머니가 예전에 주신 레시피 카드예요. 주문 끝나면 같이 봐요!' },
  { id: 'c_daon', notice: '다온이가 할머니의 케이크 이야기를 들려줘요.', line: '엄마가 기억하는 구름케이크의 마지막 재료를 알려 드릴게요!' },
];
const nextStory = () => S.clear ? STORY.find(event => !S.clues[event.id]) : null;

let DAY = null, Q = null, T0 = 0, RAF = 0, LOCK = false;
function buildQueue() {
  const q = [];
  if (S.day === 1) q.push('grandma');
  q.push('haneul');
  if (S.day > 1 && S.day % 3 === 0) q.push('grandma');
  const g = shuffle(GEN.slice());
  let i = 0;
  while (q.length < dailyGuests()) q.push(g[i++ % g.length]);
  const head = q.shift();
  const rest = shuffle(q);
  const out = [head, ...rest];
  if (S.day >= 5 && S.day % 5 === 0) out.push('rival');
  return out;
}
function checkpoint(index = DAY.i, question = Q) {
  S.shift = { day: S.day, run: { ...DAY, i: index }, question };
  save();
}
function startDay(floorService = false) {
  $('#estate-board')?.remove();
  $('#mini-edit')?.remove();
  $('#cafe-outside')?.remove();
  $('#floor-open')?.remove();
  $('#walk-open')?.remove();
  snd('day');
  const event = nextStory();
  const festival = S.clear && !event && !S.festivalDone;
  const queue = buildQueue();
  if (event) {
    const original = queue.indexOf(event.id);
    if (original >= 0) [queue[0], queue[original]] = [queue[original], queue[0]];
    else queue[0] = event.id;
  }
  if (festival) queue.splice(5, queue.length - 5, 'rival');
  DAY = { floorService:floorService === true, q: queue, event, festival, i: 0, ok: 0, sales: 0, tips: 0, combo: 0, best: 0, rs: 0, wrong: [], hint: 1 };
  if (S.shift?.day === S.day) DAY = S.shift.run;
  else {
    
    checkpoint(0, null);
  }
  $('#idle').style.display = 'none'; $('#tabs').style.display = 'none'; $('#quiz').style.display = 'block';
  $('#qcard').style.visibility = 'hidden';
  nextCustomer();
}
function pickMenu() {
  const un = MENUS.filter(m => lvl(m.id));
  const w = un.map((m, i) => 1 + i * 0.6 + (m.id === S.rec ? 1 : 0));
  let r = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < un.length; i++) { r -= w[i]; if (r <= 0) return un[i]; }
  return un[0];
}
const usedIds = new Set();
function pickQ(cid) {
  const di = S.review.findIndex(x => x.due <= S.day && S.subj[x.q.s]);
  if (di >= 0 && Math.random() < 0.6) { const it = S.review.splice(di, 1)[0]; return Object.assign(it.q, { review: true }); }
  const on = SUBJ.filter(s => S.subj[s]);
  const g = cid === 'rival' ? Math.min(6, S.grade + 1) : S.grade;
  let s = (cid === 'haneul' && S.subj['수학']) ? '수학' : on[Math.floor(Math.random() * on.length)];
  if (s === '수학' && Math.random() < 0.75) return mathQ(g);
  let pool = BANK.map((b, i) => [b, i]).filter(([b, i]) => b[0] === s && b[1] <= g && !usedIds.has(i));
  if (!pool.length) pool = BANK.map((b, i) => [b, i]).filter(([b]) => on.includes(b[0]) && b[1] <= g && b[0] !== '수학');
  if (!pool.length) return mathQ(g);
  const [b, i] = pool[Math.floor(Math.random() * pool.length)];
  usedIds.add(i);
  if (usedIds.size > BANK.length * 0.7) usedIds.clear();
  return { s: b[0], q: b[2], a: b.slice(3, 7), e: b[7], id: 'b:' + i };
}
function lineFor(cid) {
  if (cid === 'haneul') return S.day <= LINES.haneul.length ? LINES.haneul[S.day - 1] : LINES.haneulAfter[S.day % 2];
  const L = LINES[cid] || LINES.gen;
  return L[Math.floor(Math.random() * L.length)];
}
function meetCustomer(cid, openOrder) {
  const room = $('#scene'), card = $('#qcard'), guest = $('#cust');
  card.hidden = true;
  room.classList.add('floor-service');
  room.tabIndex = 0;
  const spots = [[22,76,'창가'], [78,87,'카운터 옆'], [42,93,'안쪽 자리']];
  const tables = [...room.querySelectorAll('[data-room-category="table"]')];
  const table = tables[DAY.i % tables.length];
  const [x,y,seat] = table ? [
    Math.max(15, Math.min(82, (table.offsetLeft + table.offsetWidth * .78) / room.clientWidth * 100)),
    Math.max(65, Math.min(92, (table.offsetTop + table.offsetHeight * .77) / room.clientHeight * 100)),
    table.getAttribute('aria-label') + ' 옆'
  ] : spots[DAY.i % spots.length];
  Object.assign(guest.style, { left:x+'%', top:y+'%', bottom:'auto' });
  const actor = document.createElement('img');
  actor.id = 'floor-actor'; actor.src = A(S.hero); actor.alt = '내 캐릭터';
  const call = document.createElement('button');
  call.className = 'floor-call'; call.textContent = '주문 받기';
  call.style.left=x+'%'; call.style.top=y+'%';
  room.append(actor,call);
  const ticket = document.createElement('div'); ticket.className='floor-ticket';
  ticket.innerHTML = `<h3>${seat}에 손님이 왔어요</h3><p>${CUST[cid].name} · ${DAY.i+1}/${DAY.q.length}번째 주문</p><p>손님을 누르거나 방향키로 곁에 가세요.</p>`;
  $('#quiz').append(ticket); room.focus();
  if (!DAY.floorPosition) walker = {x:52,y:89}; else walker={...DAY.floorPosition};
  let previousX = walker.x;
  function paint(moving = false) {
    if (Math.abs(walker.x-previousX)>.01) actor.style.setProperty('--face',walker.x<previousX ? '-1' : '1');
    previousX=walker.x; actor.classList.toggle('walking',moving);
    actor.style.left=walker.x+'%'; actor.style.top=walker.y+'%';
  }
  paint();
  function receive() {
    if (Math.hypot(walker.x-x,walker.y-y)>12 || !actor.isConnected) return;
    room.removeEventListener('click',tap);
    room.removeEventListener('keydown',keys);
    room.removeAttribute('tabindex');
    room.style.setProperty('--floor-seat-x',x+'%');
    room.style.setProperty('--floor-seat-y',(y-17)+'%');
    DAY.floorPosition={...walker}; DAY.orderOpened=DAY.i; checkpoint();
    call.remove(); ticket.remove(); card.hidden=false;
    snd('click'); openOrder();
  }
  function tap(e) {
    const rect=room.getBoundingClientRect();
    if (e.target===guest || call.contains(e.target)) walkTo(x+10,y,paint,receive);
    else walkTo((e.clientX-rect.left)*100/rect.width,(e.clientY-rect.top)*100/rect.height,paint,receive);
  }
  function keys(e) {
    const shift={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowDown:[0,6],ArrowUp:[0,-6]}[e.key];
    if (!shift) return;
    e.preventDefault(); const from=destination||walker;
    walkTo(from.x+shift[0],from.y+shift[1],paint,receive);
  }
  room.addEventListener('click',tap);room.addEventListener('keydown',keys);
}
function nextCustomer() {
  $('#floor-actor')?.remove();
  $('#scene').classList.remove('floor-service');
  for (const prop of ['left','top','bottom']) $('#cust').style.removeProperty(prop);
  if (DAY.i >= DAY.q.length) return endDay();
  const cid = DAY.q[DAY.i];
  const c = $('#cust');
  c.style.transition = 'none'; c.className = 'px out'; c.src = A(cid); c.alt = CUST[cid].name;
  $('#served').classList.remove('on');
  void c.offsetWidth; c.style.transition = '';
  setTimeout(() => { c.className = 'px'; }, 30);
  if (!S.met[cid]) { S.met[cid] = 1; setTimeout(() => toast(`새 손님 도감: ${CUST[cid].name}`), 500); }
  const pending = S.shift?.question;
  if (!pending) DAY.menu = DAY.festival ? MENUS.find(menu => menu.id === S.rec) : pickMenu();
  const delivery = DAY.i % 2 === 1 && cid !== 'rival';
  Q = pending || (delivery ? { tray: true, order: shuffle(MENUS.filter(m => lvl(m.id)).map(m => m.id)).slice(0, 2), filled: [] } : pickQ(cid));
  if (Q.tray && Q.order.length === 1) Q.order.push(Q.order[0]); Q.cid = cid;
  checkpoint();
  const openOrder = () => {
    $('#bub-who').textContent = `${CUST[cid].name} · 주문: ${DAY.menu.name}${CUST[cid].vip ? ' (VIP)' : ''}`;
    $('#bub-txt').textContent = DAY.i === 0 && DAY.event ? DAY.event.line : lineFor(cid);
    $('#bubble').classList.remove('hide');
    if (Q.tray) showTray(); else showQuiz();
  };
  if (DAY.floorService && DAY.orderOpened !== DAY.i) meetCustomer(cid, openOrder);
  else setTimeout(openOrder, 480);
}
const itemImage = id => `<img src="${A('m_' + id)}" alt="">`;
const pourBand = { low: 70, high: 85 };
function showTray() {
  LOCK = true;
  const card = $('#qcard');
  card.hidden = true;
  const tray = document.createElement('div');
  tray.className = 'delivery';
  $('#quiz').append(tray);
  const menu = id => MENUS.find(m => m.id === id);
  const goods = [...new Set([...Q.order, 'muffin', 'lemon', 'strawberry'])].slice(0, 4);

  function draw(note) {
    tray.innerHTML = `<small>창가 테이블 · 포장 주문 ${DAY.i + 1}/${DAY.q.length}</small>
      <h2>쟁반을 차려 주세요</h2><p>주문 순서 · ${Q.order.map(id => menu(id).name).join(' → ')}</p>
      <div class="tray-plate">${Q.order.map((_, i) => Q.filled[i] ? itemImage(Q.filled[i]) : '<span>＋</span>').join('')}</div>
      <div class="pantry">${goods.map(id => `<button data-food="${id}">${itemImage(id)}${menu(id).name}</button>`).join('')}</div>
      <p role="status">${note}</p><div class="tray-actions"><button class="btn" data-undo>하나 빼기</button><button class="btn" data-serve>손님에게 건네기</button></div>`;
  }
  tray.onclick = e => {
    const button = e.target.closest('button');
    if (!button) return;
    if (button.dataset.food && Q.filled.length < Q.order.length) Q.filled.push(button.dataset.food);
    if (button.hasAttribute('data-undo')) Q.filled.pop();
    if (button.hasAttribute('data-serve')) {
      if (!Q.order.every((id, i) => Q.filled[i] === id)) return draw('주문표와 쟁반을 확인해 주세요.');
      const sale = Q.order.reduce((sum, id) => sum + priceOf(menu(id)), 0);
      DAY.ok++; DAY.sales += sale; S.coins += sale; S.earned += sale;
      DAY.rs += 5; S.rs += 5; S.rn++;
      checkpoint(DAY.i + 1, null);
      tray.remove(); card.hidden = false; hud();
      $('#bub-txt').textContent = '잘 먹을게요!'; snd('coin'); fx('+' + sale, 170, 300);
      $('#cust').classList.add('seated');
      setTimeout(leave, 800);
      return;
    }
    checkpoint(); draw('');
  };
  draw('아래 진열대에서 메뉴를 골라 담으세요.');
}
function showQuiz() {
  LOCK = false;
  $('#qcard').style.visibility = 'visible';
  $('#qtag').textContent = Q.review ? `${Q.s} · 복습` : Q.s;
  $('#qwho').textContent = '주문 암호';
  $('#qcount').textContent = rush?.quiz ? '금색 특별 주문' : `${DAY.i + 1}/${DAY.q.length}`;
  $('#qtext').textContent = Q.q;
  $('#explain').style.display = 'none'; $('#timer').style.display = 'block';
  $('#b-next').style.display = 'none'; $('#b-hint').style.display = 'flex';
  $('#b-hint').disabled = !DAY || DAY.hint <= 0; $('#hint-n').textContent = DAY?.hint ?? 0;
  if (rush?.quiz) $('#b-hint').style.display = 'none';
  $('#combo').textContent = DAY?.combo >= 2 ? `${DAY.combo} 콤보` : '';
  Q.opts = shuffle(Q.a.slice());
  $('#opts').innerHTML = Q.opts.map((o, i) => `<button data-i="${i}">${esc(o)}</button>`).join('');
  T0 = performance.now();
  cancelAnimationFrame(RAF);
  $('#timer').style.visibility = S.timer ? 'visible' : 'hidden';
  if (S.timer) tick();
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function tick() {
  const lim = 15000, el = performance.now() - T0, p = Math.max(0, 1 - el / lim);
  const b = $('#tbar'); b.style.width = (p * 100) + '%'; b.style.background = p < .3 ? '#F4978E' : p < .6 ? '#FFE08A' : '#A8E0D1';
  if (p <= 0) return answer(-1);
  RAF = requestAnimationFrame(tick);
}
$('#opts').addEventListener('click', e => { const b = e.target.closest('button'); if (b && !b.disabled) answer(+b.dataset.i); });
function queueReview(q) {
  S.review.push({ due: S.day + 2, q: { s:q.s, q:q.q, a:q.a, e:q.e, id:q.id } });
  if (S.review.length > 30) S.review.shift();
}
function answer(i) {
  if (LOCK) return; LOCK = true;
  cancelAnimationFrame(RAF);
  const el = performance.now() - T0;
  const good = i >= 0 && Q.opts[i] === Q.a[0];
  const btns = [...$('#opts').children];
  btns.forEach((b, k) => { b.disabled = true; if (Q.opts[k] === Q.a[0]) b.classList.add('ok'); else if (k === i) b.classList.add('no'); else b.classList.add('dim'); });
  const st = S.st[Q.s] || (S.st[Q.s] = [0, 0]); st[1]++;
  $('#b-hint').style.display = 'none';
  if (rush?.quiz) {
    if (good) st[0]++; else queueReview(Q);
    rush.quiz.correct = good;
    $('#rush-feedback').textContent = good ? '정답! 서빙하면 코인 3배예요.' : '정답은 ' + Q.a[0] + ' · ' + Q.e;
    $('#b-next').textContent = '러시로 돌아가기';
    $('#b-next').style.display = 'flex';
    snd(good ? 'ok' : 'no'); save(); return;
  }
  const cust = CUST[Q.cid];
  if (good) {
    st[0]++;
    DAY.ok++; DAY.combo++; DAY.best = Math.max(DAY.best, DAY.combo);
    const fast = S.timer && el < 5000;
    const base = priceOf(DAY.menu);
    const tip = Math.round(base * (fast ? 0.5 : 0.15));
    const mult = (DAY.combo >= 10 ? 2 : DAY.combo >= 5 ? 1.5 : DAY.combo >= 3 ? 1.2 : 1) * (1 + attr() / 250) * (cust.vip ? 2 : 1) * (DAY.menu.id === S.rec ? 1.2 : 1);
    const sale = Math.round(base * mult), tipT = Math.round(tip * mult);
    DAY.sales += sale; DAY.tips += tipT;
    S.coins += sale + tipT; S.earned += sale + tipT;
    const star = fast ? 5 : 4; S.rs += star; S.rn++; DAY.rs += star;
    $('#served').src = A('m_' + DAY.menu.id); $('#served').classList.add('on');
    snd('ok'); setTimeout(() => snd('coin'), 250);
    fx(`+${sale + tipT}`, 170, 300);
    if (DAY.combo >= 3) fx(`${DAY.combo} 콤보!`, 140, 250, '#E07A72');
    $('#bub-txt').textContent = cust.vip ? '…흥, 제법이군.' : ['우와, 맛있어요!', '딱 제 취향이에요!', '또 올게요!', '최고예요!'][Math.floor(Math.random() * 4)];
    $('#combo').textContent = DAY.combo >= 2 ? `${DAY.combo} 콤보` : '';
    hud();
    $('#cust').classList.add('seated');
    setTimeout(leave, 1300);
  } else {
    DAY.combo = 0; S.rs += 2; S.rn++; DAY.rs += 2;
    DAY.wrong.push(Q);
    queueReview(Q);
    snd('no');
    $('#bub-txt').textContent = i < 0 ? '어라, 너무 오래 걸리네요…' : '음… 이건 제가 주문한 맛이 아니에요.';
    $('#explain').innerHTML = `<b>정답: ${esc(Q.a[0])}</b><br>${esc(Q.e)}<br><span style="font-size:12px">이틀 뒤 손님이 다시 물어볼 거예요.</span>`;
    $('#explain').style.display = 'block';
    $('#b-next').style.display = 'flex';
    $('#combo').textContent = '';
    hud();
  }
  checkpoint(DAY.i + 1, null);
}
function leave() {
  $('#explain').style.display = 'none';
  $('#bubble').classList.add('hide');
  $('#cust').className = 'px gone';
  $('#served').classList.remove('on');
  DAY.i++;
  setTimeout(nextCustomer, 420);
}
$('#b-next').addEventListener('click', e => {
  e.currentTarget.style.display = 'none';
  if (rush?.quiz) { resumeRush(); return; }
  snd('click');
  leave();
});
$('#b-hint').addEventListener('click', () => {
  if (DAY.hint <= 0 || LOCK) return;
  DAY.hint--; checkpoint(); snd('click');
  const wrong = [...$('#opts').children].filter((b, k) => Q.opts[k] !== Q.a[0]);
  shuffle(wrong).slice(0, 2).forEach(b => { b.disabled = true; b.classList.add('dim'); });
  $('#b-hint').disabled = true; $('#hint-n').textContent = DAY.hint;
  toast('먼지: 냐옹, 둘 중 하나야!');
});

function endDay() {
  const d = DAY; DAY = null;
  if (d.festival && d.ok >= 3) {
    S.festivalDone = true;
    S.owned.c_cakestand = 1;
  }
  S.best = Math.max(S.best, d.best);
  const n = d.q.length, avg = d.rs / n;
  const stars = d.ok / n >= 0.85 ? 3 : d.ok / n >= 0.5 ? 2 : 1;
  const starSvg = on => `<svg width="38" height="38" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5l2.3 4.8 5.2.7-3.8 3.6.9 5.2L10 14.3l-4.6 2.5.9-5.2L2.5 8l5.2-.7z" fill="${on ? '#FFE08A' : '#EFE6DD'}" stroke="#5B4033" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
  const next = MENUS.find(m => m.day === S.day + 1);
  $('#res-box').innerHTML = `
    <p style="margin:0;text-align:center;font-size:14px;font-weight:700;color:#6E5A8E">${S.day}일째 영업 끝</p>
    <h2 class="h" style="margin:2px 0 4px;text-align:center;font-size:32px">${d.festival && S.festivalDone ? '구름이네 축제 성공!' : d.festival ? '축제 주문 다시 도전!' : d.ok === n ? '만점 영업!' : '오늘도 수고했어요!'}</h2>
    <div role="img" aria-label="별 3개 중 ${stars}개" style="display:flex;justify-content:center;gap:4px">${[1, 2, 3].map(k => starSvg(k <= stars)).join('')}</div>
    <div style="margin-top:8px">
      <div class="rrow"><span>찾아온 손님</span><span class="num">${n}명</span></div>
      <div class="rrow"><span>맞힌 주문</span><span class="num">${d.ok} / ${n}</span></div>
      <div class="rrow"><span>최고 콤보</span><span class="num">${d.best}</span></div>
      <div class="rrow"><span>매출</span><span class="num">+${fmt(d.sales)}</span></div>
      <div class="rrow"><span>팁</span><span class="num">+${fmt(d.tips)}</span></div>
      <div class="rrow" style="border:0;align-items:center"><span class="h" style="font-size:20px">오늘 번 코인</span><span class="num" style="font-size:26px;color:#B0603E">+${fmt(d.sales + d.tips)}</span></div>
    </div>
    ${d.wrong.length ? `<p style="margin:6px 0 0;padding:8px 12px;border-radius:12px;background:#FFF3D1;font-size:13px;line-height:1.5"><b>복습 노트</b> 틀린 주문 ${d.wrong.length}개는 이틀 뒤 손님이 다시 물어봐요.</p>` : ''}
    ${d.festival ? `<p>${S.festivalDone ? "축제 기념 간판이 걸렸어요. 케이크 진열대도 받았어요. 꾸미기에서 배치해 보세요!" : "6개 주문 중 3개를 맞히면 축제를 마칠 수 있어요."}</p>` : ""}
    ${d.wrong.length ? `<button class="btn" id="r-review" style="width:100%;margin-top:10px">오늘 틀린 주문 연습</button>` : ""}
    ${next ? `<p style="margin:8px 0 0;font-size:13px;font-weight:700">내일부터 ${next.name} 해금 가능!</p>` : ''}
    <div style="display:flex;gap:10px;margin-top:14px">
      <button class="btn" id="r-deco" style="flex:1;background:var(--mint)">꾸미러 가기</button>
      ${d.floorService ? '<button class="btn" id="r-invest">메뉴에 재투자</button>' : ''}
      <button class="btn" id="r-next" style="flex:1;background:var(--lemon)">다음 날로</button>
    </div>`;
  $('#res').classList.add('on'); snd('day');
  delete S.shift;
  S.day++;
  const result = $('#res-box').innerHTML;
  save();
  const after = to => { $('#res').classList.remove('on'); afterDay(to); };
  function bindResult() {
    if ($('#r-invest')) $('#r-invest').onclick = () => after('s-menu');
    $('#r-deco').onclick = () => after('s-deco');
    $('#r-next').onclick = () => after('s-cafe');
    if ($('#r-review')) $('#r-review').onclick = () => practice(0);
  }
  function practice(i) {
    const order = d.wrong[i];
    if (!order) {
      $('#res-box').innerHTML = result;
      bindResult();
      return;
    }
    const answers = shuffle(order.a.slice());
    $('#res-box').innerHTML = `<div class="practice">
      <small>주문 연습 ${i + 1} / ${d.wrong.length}</small>
      <h2 class="h">${esc(order.q)}</h2>
      ${answers.map((answer, j) => `<button class="btn" data-choice="${j}">${esc(answer)}</button>`).join('')}
      <p id="practice-feedback" role="status"></p>
      <button class="btn" id="practice-next" hidden>다음</button>
      <button class="btn" id="practice-close">정산으로 돌아가기</button>
    </div>`;
    $('#res-box').querySelectorAll('[data-choice]').forEach(button => {
      button.onclick = () => {
        const correct = answers[+button.dataset.choice] === order.a[0];
        $('#practice-feedback').textContent = (correct ? '정답! ' : '정답은 ' + order.a[0] + '이에요. ') + order.e;
        $('#res-box').querySelectorAll('[data-choice]').forEach(choice => { choice.disabled = true; });
        $('#practice-next').hidden = false;
      };
    });
    $('#practice-next').onclick = () => practice(i + 1);
    $('#practice-close').onclick = () => practice(d.wrong.length);
  }
  bindResult();
}
function afterDay(to) {
  const go = () => { show(to); dayEvents(); };
  if (!S.clear && S.earned >= GOAL) {
    S.clear = true; save();
    show('s-cafe');
    talk([['grandma', '세상에, 월세를 전부 모았구나!'], ['munji', '냐옹! 동네에 소문이 났어. 구름이네가 맛집이 됐대!'], ['haneul', '사장님, 축하해요! 저 앞으로도 매일 올게요.'], ['grandma', '네 할머니가 남긴 레시피 노트가 있단다. 손님들에게 물어보면 지워진 레시피를 완성할 수 있을 거야.']], () => {
      $('#res-box').innerHTML = `<div style="text-align:center"><img class="px" src="${A(S.hero)}" alt="" width="144" height="144"><h2 class="h" style="margin:4px 0;font-size:30px">1장 클리어!</h2><p style="margin:0 0 6px;font-size:16px">구름이네가 <b>동네 카페 → 맛집</b>으로 올랐어요.</p><p style="margin:0;font-size:14px;line-height:1.5">레시피 노트를 열고 단골 손님들의 기억을 모아 보세요.</p><button class="btn" id="r-cont" style="width:100%;margin-top:16px;background:var(--lemon)">2장 시작</button></div>`;
      $('#res').classList.add('on'); snd('day');
      $('#r-cont').onclick = () => { $('#res').classList.remove('on'); show(to); };
    });
    return;
  }
  go();
}
function dayEvents() {
  if (S.day === 3 && !S.seen.d3) { S.seen.d3 = 1; save(); talk([['haneul', '사장님! 저 이제 여기 단골이에요. 매일 첫 손님은 저예요!'], ['munji', '단골이 생기면 이야기도 이어져. 하늘이 시험 잘 보면 좋겠다.']]); }
  if (S.day === 5 && !S.seen.d5) { S.seen.d5 = 1; save(); talk([['rival', '건너편에 새로 연 브라운빈 사장, 강도윤이다.'], ['rival', '이런 작은 카페는 한 달도 못 버틸걸?'], ['munji', '냐옹… 기분 나쁜 녀석. 오늘 와서 어려운 주문을 한대.'], ['munji', '꼭 맞혀서 코를 납작하게 해 주자! 맞히면 팁이 두 배야.']]); }
}

// ---------------------------------------------------------------- decorate
let DCAT = 'rug';
let previewId = null;
function renderDeco() {
  $('#dscene').innerHTML = sceneHTML(false, IT[previewId]);
  $('#d-coin').textContent = fmt(S.coins);
  const a = attr(); $('#d-attr').textContent = a; $('#d-abar').style.width = Math.min(100, a / appealLimit() * 100) + '%';
  $('#d-cats').innerHTML = [{id:'rug',name:'러그'}, ...CATS].map(c => `<button role="tab" aria-selected="${c.id === DCAT}" data-c="${c.id}">${c.name}</button>`).join('');
  if (DCAT === 'rug') {
    $('#d-items').innerHTML = RUGS.map(r => `<button class="item" data-rug="${r.id}" aria-pressed="${(S.roomRug || 'peach') === r.id}"><span class="rug-chip" style="--edge:${r.edge};--fill:${r.fill};--center:${r.center}"></span><span class="nm">${r.name}</span><small>${(S.roomRug || 'peach') === r.id ? '사용 중' : '무료로 바꾸기'}</small></button>`).join('');
    $('#d-confirm').disabled = true;
    $('#d-confirm').textContent = '러그를 골라 바꾸고 방에서 끌어 보세요';
    return;
  }
  const itemScroll = $('#d-items').scrollLeft;
  $('#d-items').innerHTML = ITEMS.filter(i => i.cat === DCAT).map(i => {
    const own = S.owned[i.id], on = S.placed[i.cat].includes(i.id);
    const pic = i.css ? `<span class="swatch" style="${materialStyle(i)}"></span>` : `<span class="furn sample" style="${furnitureStyle(i.id)}"></span>`;
    return `<button class="item${on ? ' on' : ''}" data-preview="${i.id}" aria-pressed="${previewId === i.id}">${pic}<span class="nm">${i.name}</span><small>${on ? '배치 중' : own ? '보유' : fmt(i.price) + ' 코인'}</small></button>`;
  }).join('');
  $('#d-items').scrollLeft = itemScroll;
  const item = IT[previewId];
  const confirm = $('#d-confirm');
  confirm.disabled = !item || (!S.owned[item.id] && S.coins < item.price);
  confirm.textContent = !item ? '매장 속 가구를 끌어 옮겨 보세요' : S.placed[item.cat].includes(item.id) ? '배치 해제' :
    S.owned[item.id] ? '배치하기' : `${fmt(item.price)} 코인으로 구매하고 배치`;
  if (item && S.placed[item.cat].includes(item.id) && ['floor', 'wallpaper'].includes(item.cat)) {
    confirm.disabled = true;
    confirm.textContent = '배치 중';
  }
}
const decoRoom = $('#dscene');
let drag = null;
let movedAt = -1000;
decoRoom.addEventListener('pointerdown', e => {
  const piece = e.target.closest('[data-furn]');
  if (!piece || !e.isPrimary || e.button !== 0) return;
  const rect = piece.getBoundingClientRect();
  drag = { piece, pointer: e.pointerId, dx: e.clientX - rect.left, dy: e.clientY - rect.top, startX: e.clientX, startY: e.clientY };
  if (e.isTrusted) piece.setPointerCapture(e.pointerId);
});
decoRoom.addEventListener('pointermove', e => {
  if (!drag || drag.pointer !== e.pointerId) return;
  if (!drag.position && Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) < 4) return;
  const room = decoRoom.getBoundingClientRect();
  const piece = drag.piece.getBoundingClientRect();
  const clamp = value => Math.max(0, Math.min(1, value));
  const x = clamp((e.clientX - drag.dx - room.left) / (room.width - piece.width));
  const y = clamp((e.clientY - drag.dy - room.top) / (room.height - piece.height));
  drag.position = { x, y };
  drag.piece.style.left = x * (decoRoom.clientWidth - drag.piece.offsetWidth) + 'px';
  drag.piece.style.top = y * (decoRoom.clientHeight - drag.piece.offsetHeight) + 'px';
  drag.piece.classList.add('moving');
});
decoRoom.addEventListener('pointerup', e => {
  if (!drag || e.pointerId !== drag.pointer) return;
  if (drag.position) {
    S.layout ??= {};
    S.layout[drag.piece.dataset.furn] = drag.position;
    save(); movedAt = performance.now();
    drag.piece.classList.remove('moving');
  }
  drag = null;
});
decoRoom.addEventListener('pointercancel', () => { drag = null; renderDeco(); });
$('#dscene').addEventListener('click', e => {
  if (performance.now() - movedAt < 350) return;
  const target = e.target.closest('[data-room-category], .starter-table, .starter-seat, .counter, .floor, .wall');
  if (!target) return;
  DCAT = target.dataset.roomCategory || (target.matches('.starter-table, .starter-seat') ? 'table' : target.matches('.wall') ? 'wallpaper' : target.className);
  previewId = null;
  renderDeco();
});
$('#d-cats').addEventListener('click', e => {
  const button = e.target.closest('[data-c]');
  if (!button) return;
  DCAT = button.dataset.c;
  previewId = null;
  $('#d-items').scrollLeft = 0;
  renderDeco();
});
$('#d-items').addEventListener('click', e => {
  const rug = e.target.closest('[data-rug]');
  if (rug) { S.roomRug = rug.dataset.rug; save(); snd('click'); renderDeco(); return; }
  const button = e.target.closest('[data-preview]');
  if (!button) return;
  previewId = button.dataset.preview;
  renderDeco();
});
$('#d-confirm').addEventListener('click', e => {
  if (e.currentTarget.disabled) return;
  const item = IT[previewId];
  const slots = S.placed[item.cat];
  if (slots.includes(item.id)) {
    S.placed[item.cat] = slots.filter(id => id !== item.id);
  } else {
    if (!S.owned[item.id]) {
      S.coins -= item.price;
      S.owned[item.id] = 1;
    }
    if (slots.length >= CATS.find(cat => cat.id === item.cat).n) slots.shift();
    slots.push(item.id);
  }
  snd('buy');
  previewId = null;
  save();
  renderDeco();
});

// ---------------------------------------------------------------- menu
function renderMenu() {
  $('#m-coin').textContent = fmt(S.coins);
  $('#m-list').innerHTML = MENUS.map(m => {
    const L = lvl(m.id);
    let btn;
    if (!L) btn = S.day < m.day ? `<button class="btn" disabled style="font-size:14px">${m.day}일째부터</button>` : `<button class="btn" data-unlock="${m.id}" ${S.coins < m.cost ? 'disabled' : ''} style="background:var(--lemon);font-size:15px">해금 ${fmt(m.cost)}</button>`;
    else if (L < 3) btn = `<button class="btn" data-up="${m.id}" ${S.coins < upCost(m) ? 'disabled' : ''} style="background:var(--mint);font-size:15px">강화 ${fmt(upCost(m))}</button>`;
    else btn = `<button class="btn" disabled style="font-size:14px">최고 단계</button>`;
    const stage = ['', '기본', '스페셜', '시그니처'][L] || '잠김';
    return `<div class="mrow${L ? '' : ' lock'}"><img class="px${L ? '' : ' sil'}" src="${A('m_' + m.id)}" alt="" width="64" height="64"><div style="flex:1"><div class="h" style="font-size:19px">${m.name}</div><div style="font-size:13px;font-weight:700;margin-top:2px">${stage} <span class="lv">${[1, 2, 3].map(k => `<i class="${k <= L ? 'f' : ''}"></i>`).join('')}</span></div><div style="font-size:13px;margin-top:2px">판매가 <span class="num">${L ? priceOf(m) : m.price}</span> 코인</div></div>${btn}</div>`;
  }).join('') + `<p style="margin:4px 2px;font-size:13px;line-height:1.5">강화할수록 판매가가 1.4배, 1.9배로 올라요. 해금한 메뉴는 손님이 골고루 주문해요.</p>`;
}
$('#m-list').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  const m = MENUS.find(x => x.id === (b.dataset.unlock || b.dataset.up));
  if (b.dataset.unlock) { S.coins -= m.cost; S.menus[m.id] = 1; toast(`${m.name} 메뉴판에 올렸어요!`); }
  else { const c = upCost(m); S.coins -= c; S.menus[m.id]++; toast(`${m.name} ${['', '', '스페셜', '시그니처'][S.menus[m.id]]} 달성!`); }
  snd('buy'); save(); renderMenu();
});

// ---------------------------------------------------------------- book
let BT = 'c';
function renderBook() {
  $('#b-tabs').innerHTML = [['c', '손님'], ['m', '메뉴'], ['r', '학습 리포트'], ['staff','직원'], ['zone','구역']].map(([k, n]) => `<button role="tab" aria-selected="${BT === k}" data-t="${k}">${n}</button>`).join('');
  let h = '';
  if (BT === 'c') {
    const ids = ['munji', 'haneul', 'grandma', 'rival', ...GEN];
    const met = ids.filter(id => id === 'munji' || S.met[id]).length;
    h = `<p style="margin:0 2px;font-weight:700">만난 손님 ${met} / ${ids.length}</p>` + ids.map(id => {
      const ok = id === 'munji' || S.met[id];
      return `<div class="mrow${ok ? '' : ' lock'}"><img class="px${ok ? '' : ' sil'}" src="${A(id)}" alt="" width="72" height="72"><div style="flex:1"><div class="h" style="font-size:18px">${ok ? CUST[id].name : '???'}</div><div style="font-size:13px;line-height:1.45">${ok ? CUST[id].desc : '아직 만나지 못한 손님이에요.'}</div></div></div>`;
    }).join('');
  } else if (BT === 'm') {
    h = MENUS.map(m => { const L = lvl(m.id); return `<div class="mrow${L ? '' : ' lock'}"><img class="px${L ? '' : ' sil'}" src="${A('m_' + m.id)}" alt="" width="64" height="64"><div style="flex:1"><div class="h" style="font-size:18px">${L ? m.name : '???'}</div><div style="font-size:13px">${L ? ['', '기본', '스페셜', '시그니처'][L] + ' 단계' : `${m.day}일째부터 해금 가능`}</div></div></div>`; }).join('');
  } else if (BT === 'staff') {
    h = Object.entries(crew).map(([key,p])=>`<div class="mrow"><img src="${A(p.art)}" width="66" alt=""><div><b>${p.name}</b><p>${S.staff[key] ? '레벨 '+S.staff[key]+' / 5' : '아직 고용 전이에요.'} · ${p.effect}</p></div></div>`).join('');
  } else if (BT === 'zone') {
    h = DISTRICTS.map(z=>`<div class="mrow${S.districts[z.id]?'':' lock'}"><div><b>${z.name}</b><p>${S.districts[z.id]?z.note:'개점 비용 '+fmt(z.cost)+'코인 · 러시 최고 '+z.best+'명'}</p></div></div>`).join('');
  } else {
    const rows = SUBJ.map(s => { const [c, t] = S.st[s] || [0, 0]; const p = t ? Math.round(c / t * 100) : 0; return `<div class="mrow" style="display:block"><div style="display:flex;justify-content:space-between;font-weight:700"><span class="h" style="font-size:18px;font-weight:400">${s}</span><span class="num">${t ? `${c}/${t} · ${p}%` : '아직 없음'}</span></div><div class="bar" style="margin-top:6px"><i style="width:${p}%;background:${p >= 80 ? '#A8E0D1' : p >= 50 ? '#FFE08A' : '#F7A8B8'}"></i></div></div>`; }).join('');
    h = `<p style="margin:0 2px;font-size:14px;line-height:1.5">과목별 정답률이에요. 복습 대기 문제 <b>${S.review.length}개</b>, 최고 콤보 <b>${S.best}</b>.</p>` + rows;
  }
  $('#b-list').innerHTML = h;
}
$('#b-tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { BT = b.dataset.t; snd('click'); renderBook(); } });

// ---------------------------------------------------------------- settings / setup
function gradeSeg(el) {
  el.innerHTML = [3, 4, 5, 6].map(g => `<button aria-pressed="${S.grade === g}" data-g="${g}">${g}학년</button>`).join('');
}
function subjChips(el) {
  el.innerHTML = SUBJ.map(s => `<button aria-pressed="${!!S.subj[s]}" data-s="${s}">${s}</button>`).join('');
}
function bindPick(el, redraw) {
  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.g) S.grade = +b.dataset.g;
    if (b.dataset.s) {
      const s = b.dataset.s;
      if (S.subj[s] && SUBJ.filter(x => S.subj[x]).length === 1) { toast('과목은 하나 이상 골라야 해요'); return; }
      S.subj[s] = !S.subj[s];
    }
    snd('click'); save(); redraw();
  });
}
function renderSet() {
  gradeSeg($('#set-grade')); subjChips($('#set-subj'));
  $('#set-timer').setAttribute('aria-pressed', S.timer); $('#set-sound').setAttribute('aria-pressed', S.sound);
}
bindPick($('#set-grade'), renderSet); bindPick($('#set-subj'), renderSet);
const renderSetup = () => { gradeSeg($('#setup-grade')); subjChips($('#setup-subj')); document.querySelectorAll('[data-hero]').forEach(c => c.setAttribute('aria-pressed', c.dataset.hero === S.hero)); };
bindPick($('#setup-grade'), renderSetup); bindPick($('#setup-subj'), renderSetup);
document.querySelectorAll('[data-hero]').forEach(c => c.addEventListener('click', () => { S.hero = c.dataset.hero; snd('click'); renderSetup(); }));
$('#set-timer').addEventListener('click', () => { S.timer = !S.timer; save(); renderSet(); });
$('#set-sound').addEventListener('click', () => { S.sound = !S.sound; save(); renderSet(); snd('click'); });
$('#b-reset').addEventListener('click', () => ask('저장된 진행을 모두 지울까요?', () => { S = fresh(); save(); titleView(); show('s-title'); }));

$('#b-setup-ok').addEventListener('click', () => {
  S.started = true; save(); snd('day');
  show('s-cafe');
  talk([['grandma', '어서 오너라. 여기가 네 할머니가 남긴 카페, 구름이네란다.'], ['grandma', '그런데 월세가 많이 밀려 있어. 3,000 코인을 모아야 가게를 지킬 수 있단다.'], ['munji', '냐옹. 걱정 마. 이 카페엔 비밀이 하나 있거든.'], ['munji', '손님 주문 속 암호 문제를 맞히면, 음료가 마법처럼 맛있어져!'], ['munji', '빨리 맞힐수록 팁이 커지고, 계속 맞히면 콤보 보너스! 어려우면 나한테 힌트를 달라고 해.'], ['grandma', '자, 첫 영업을 시작해 보자꾸나.']]);
});

// ---------------------------------------------------------------- title & nav
function titleView() {
  $('#t-hero').src = A(S.hero);
  $('#b-start').textContent = S.started ? `이어서 영업하기 (${S.day}일째)` : '영업 시작';
  $('#b-new').style.display = S.started ? 'flex' : 'none';
}
$('#b-start').addEventListener('click', () => { snd('click'); if (S.started) show('s-cafe'); else { renderSetup(); show('s-setup'); } });
$('#b-new').addEventListener('click', () => ask('처음부터 새로 시작할까요?', () => { S = fresh(); save(); renderSetup(); show('s-setup'); }));
$('#i-v2').addEventListener('change', e => { S.rec = e.target.value; save(); });
const workshop = [
  { id: 'c_jiwoo', name: '지우의 창가', steps: ['테이블 닦기', '쿠션 놓기', '책 펼치기'], message: '지우가 창가에 앉아 첫 장을 펼쳤어요.' },
  { id: 'c_junho', name: '준호의 레몬에이드', steps: ['얼음 담기', '레몬청 넣기', '탄산수 붓기'], message: '준호가 팀원들에게 시원한 에이드를 건넸어요.' },
  { id: 'c_daon', name: '다온의 케이크', steps: ['시트 놓기', '크림 바르기', '딸기 올리기'], message: '다온이 기억하던 구름케이크가 완성됐어요.' },
];
function pourDrink(task) {
  const box = $('#res-box');
  const modal = $('#res');
  box.innerHTML = `<div class="practice"><h2 class="h">준호의 에이드 바</h2>
    <p>컵의 초록 띠까지 탄산수를 채워 주세요. 아래 버튼으로 조금씩 따를 수 있어요.</p>
    <div style="position:relative;width:90px;height:140px;margin:12px auto;border:4px solid #806c55;border-radius:8px 8px 22px 22px;overflow:hidden">
    <i id="drink-level" style="position:absolute;bottom:0;width:100%;height:0;background:#f4ce63;transition:height .2s"></i>
    <i style="position:absolute;bottom:70%;height:15%;width:100%;background:#48966d55;border-block:2px dashed #477450"></i></div>
    <p id="cup-status" role="status">현재 0% · 주문 70~85%</p>
    <button class="btn" data-pour="30">큰 피처 +30%</button><button class="btn" data-pour="10">작은 피처 +10%</button>
    <button class="btn" id="serve-cup">손님에게 건네기</button><button class="btn" id="stop-pour">카페로</button></div>`;
  let level = 0;
  function update(message) {
    $('#drink-level').style.height = level + '%';
    $('#cup-status').textContent = message + ' · 현재 ' + level + '%';
  }
  box.querySelectorAll('[data-pour]').forEach(button => {
    button.onclick = () => {
      level += Number(button.dataset.pour);
      if (level > pourBand.high) { level = 0; update('초록 띠를 넘었어요. 새 컵으로 다시!'); }
      else update('주문 70~85%');
    };
  });
  $('#serve-cup').onclick = () => {
    if (level < pourBand.low) return update('아직 부족해요');
    S.clues[task.id] = true;
    if (!nextStory()) S.menus.cloudcake ||= 1;
    save(); modal.classList.remove('on'); renderCafe();
    talk([[task.id, task.message], ['munji', '레시피 노트에 단서를 붙였어!']]);
  };
  $('#stop-pour').onclick = () => modal.classList.remove('on');
  modal.classList.add('on');
}
function runWorkshop(task) {
  const box = $('#res-box');
  const modal = $('#res');
  let progress = 0;
  const order = shuffle([...task.steps]);
  function draw(feedback = '') {
    box.innerHTML = `<div class="practice"><small>할머니의 레시피 · ${progress}/3</small><h2 class="h">${task.name}</h2>
      <p>${task.steps.join(' → ')}</p><p role="status">${feedback || '순서대로 준비해 주세요.'}</p>
      ${order.map(action => `<button class="btn" data-action="${action}" ${task.steps.indexOf(action) < progress ? 'disabled' : ''}>${action}</button>`).join('')}
      <button class="btn" id="close-task">카페로</button></div>`;
    box.querySelectorAll('[data-action]').forEach(button => {
      button.onclick = () => {
        if (button.dataset.action !== task.steps[progress]) return draw('다음 순서는 ' + task.steps[progress] + '예요.');
        progress++;
        if (progress < 3) return draw(button.dataset.action + ' 완료!');
        S.clues[task.id] = true;
        if (!nextStory()) S.menus.cloudcake ||= 1;
        save();
        modal.classList.remove('on');
        renderCafe();
        talk([[task.id, task.message], ['munji', nextStory() ? '레시피 노트에 단서를 붙였어!' : '구름케이크 완성! 이제 골목 축제를 열 수 있어.']]);
      };
    });
    $('#close-task').onclick = () => modal.classList.remove('on');
  }
  draw();
  modal.classList.add('on');
}
$('#b-open').addEventListener('click', startDay);
$('#t-deco').addEventListener('click', () => { snd('click'); show('s-deco'); });
$('#t-menu').addEventListener('click', () => { snd('click'); show('s-menu'); });
$('#t-book').addEventListener('click', () => { snd('click'); show('s-book'); });
$('#t-set').addEventListener('click', () => { snd('click'); show('s-set'); });
document.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => { snd('click'); show('s-cafe'); }));

// Festival encore: a separate sixty-second service.
let rush = null;
function newRushGuest(now) {
  const menus = MENUS.filter(menu => lvl(menu.id));
  const menu = menus[Math.floor(Math.random() * menus.length)];
  const quantity = 1 + Math.floor(Math.random() * 3);
  const patience = 14000 + quantity * 2200 + S.staff.server * 2000;
  return { cid: GEN[Math.floor(Math.random() * GEN.length)], menu, quantity, special: Math.random() < .2, answered: false, multiplier: 1, filled: 0, expires: now + patience, patience };
}
function drawRush() {
  const guest = rush.seats[rush.selected];
  $('#rush-seats').innerHTML = rush.seats.map((g, index) => `<button data-seat="${index}" aria-pressed="${index === rush.selected}" aria-label="${CUST[g.cid].name}, ${g.menu.name} ${g.quantity}개">
    <span class="rush-bubble${g.special ? ' golden' : ''}">${g.special ? '★ ' : ''}${itemImage(g.menu.id)} ×${g.quantity}</span><img class="rush-person" src="${A(g.cid)}" alt="">
    <progress max="1" value="1" aria-label="기다리는 시간"></progress></button>`).join('');
  $('#rush-ticket').textContent = CUST[guest.cid].name + ' · ' + guest.menu.name + ' ' + guest.quantity + '개';
  $('#rush-tray').innerHTML = Array.from({length:guest.quantity}, (_, i) => i < guest.filled ? itemImage(guest.menu.id) : '<span>＋</span>').join('');
  $('#rush-make').disabled = guest.filled === guest.quantity || (guest.special && !guest.answered);
  if (guest.special && !guest.answered) $('#rush-ticket').textContent += ' · ★ 손님을 눌러 퀴즈 풀기';
  $('#rush-serve').disabled = guest.filled !== guest.quantity;
  $('#rush-score').textContent = `서빙 ${rush.served}명 · ${rush.combo}콤보 · ${rush.coins}코인`;
}
function openRushQuiz(guest) {
  cancelAnimationFrame(rush.frame);
  rush.quiz = { guest, start:performance.now() };
  const modal = $('#res');
  $('#res-box').innerHTML = '<p id="rush-feedback" role="status"></p>';
  $('#res-box').prepend($('#qcard'));
  modal.classList.add('on');
  Q = pickQ(guest.cid); Q.cid = guest.cid;
  showQuiz();
}
function resumeRush() {
  const { guest, start, correct } = rush.quiz;
  const now = performance.now(), pause = now - start;
  rush.end += pause; rush.pourStart += pause;
  for (const waiting of rush.seats) waiting.expires += pause;
  if (rush.boostEnd > start) rush.boostEnd += pause;
  guest.answered = true;
  if (correct) {
    guest.multiplier = 3; rush.boostEnd = now + 20000; rush.pourStart = now;
  }
  $('#quiz').prepend($('#qcard')); $('#b-next').textContent = '다음 손님';
  $('#res').classList.remove('on'); rush.quiz = null; Q = null;
  drawRush(); $('#rush-note').textContent = correct ? '20초 동안 바늘이 천천히 움직여요!' : '다시 힘내요! 주문을 만들어 건네세요.';
  rushFrame(now);
}
function finishRush() {
  const result = rush;
  rush = null;
  cancelAnimationFrame(result.frame);
  S.coins += result.coins; S.earned += result.coins;
  S.rushBest = Math.max(S.rushBest || 0, result.served);
  save(); snd('day'); show('s-cafe');
  $('#res-box').innerHTML = `<h2 class="h">러시 타임 마감</h2>
    <p>서빙한 손님 ${result.served}명</p><p>놓친 손님 ${result.missed}명</p>
    <p>최고 콤보 ${result.best}회</p><p>오늘 번 코인 +${result.coins}</p>
    <button class="btn" id="rush-return">카페로 돌아가기</button>`;
  $('#res').classList.add('on');
  $('#rush-return').onclick = () => $('#res').classList.remove('on');
}
function updateRush(now) {
  if (!rush || rush.quiz) return false;
  if (now >= rush.end) { finishRush(); return false; }
  let changed = false;
  rush.seats.forEach((guest, i) => {
    if (now < guest.expires) return;
    rush.missed++; rush.combo = 0;
    rush.seats[i] = newRushGuest(now); changed = true;
  });
  if (changed) { drawRush(); $('#rush-note').textContent = '손님이 떠났어요. 새 주문을 확인해요.'; }
  $('#rush-clock').textContent = Math.ceil((rush.end - now) / 1000) + '초';
  $('#rush-seats').querySelectorAll('progress').forEach((bar,i) => {
    const g = rush.seats[i]; bar.value = (g.expires - now) / g.patience;
  });
  const slowTime = Math.max(0, Math.min(now, rush.boostEnd) - rush.pourStart);
  rush.level = 100 - Math.abs(((now - rush.pourStart - slowTime * .4) / 18) % 200 - 100);
  if (now < rush.boostEnd) $('#rush-clock').textContent += ' · 부스트 ' + Math.ceil((rush.boostEnd-now)/1000) + '초';
  $('#rush-needle').style.left = rush.level + '%';
  return true;
}
function rushFrame(now) {
  if (updateRush(now)) rush.frame = requestAnimationFrame(rushFrame);
}
$('#rush-start').onclick = () => {
  if (rush || DAY || S.shift || !S.festivalDone) return;
  const now = performance.now();
  rush = { pourStart:now, boostEnd:0, end:now+60000, seats:Array.from({length:3}, () => newRushGuest(now)), selected:0,
    served:0, missed:0, combo:0, best:0, coins:0 };
  $('.rush-meter i').style.left = (pourBand.low - S.staff.barista * 2) + '%';
  $('.rush-meter i').style.width = (pourBand.high - pourBand.low + S.staff.barista * 4) + '%';
  show('s-rush'); drawRush(); snd('day');
  $('#rush-note').textContent = '손님을 골라 초록 띠에서 눌러요. 주문 수만큼 담아 건네세요.';
  rushFrame(now);
};
$('#rush-seats').onclick = e => {
  const seat = e.target.closest('[data-seat]');
  if (!seat || !updateRush(performance.now()) || !seat.isConnected) return;
  rush.selected = +seat.dataset.seat; drawRush(); snd('click');
  const guest = rush.seats[rush.selected];
  if (guest.special && !guest.answered) openRushQuiz(guest);
};
$('#rush-make').onclick = () => {
  if (!updateRush(performance.now())) return;
  const g = rush.seats[rush.selected];
  if (g.filled >= g.quantity || (g.special && !g.answered)) return;
  if (rush.level < pourBand.low - S.staff.barista * 2 || rush.level > pourBand.high + S.staff.barista * 2) {
    $('#rush-note').textContent = '조금만 더! 초록 띠에 맞춰 보세요.'; return;
  }
  g.filled++; rush.pourStart = performance.now(); snd('ok'); drawRush();
  $('#rush-note').textContent = g.filled === g.quantity ? '완성! 쟁반을 건네세요.' : '하나 담았어요!';
};
$('#rush-serve').onclick = () => {
  const now = performance.now();
  if (!updateRush(now)) return;
  const g = rush.seats[rush.selected];
  if (g.filled !== g.quantity) return;
  rush.served++; rush.combo++; rush.best = Math.max(rush.best,rush.combo);
  rush.coins += priceOf(g.menu) * g.quantity * g.multiplier;
  rush.seats[rush.selected] = newRushGuest(now);
  snd('coin'); drawRush(); $('#rush-note').textContent = '고마워요! 다음 주문이 들어왔어요.';
};

const crew = {
  barista:{ name:'바리스타 봄', art:'heroine', effect:'러시 제작의 초록 띠가 넓어져요.' },
  server:{ name:'서버 가을', art:'hero', effect:'손님이 조금 더 기다려 줘요.' }
};
const crewCosts = [160, 260, 420, 640, 900];
const hourlyIncome = () => attr() * 2 + (S.staff.barista + S.staff.server) * 10 + expansionCount() * 12;
function renderStaff() {
  $('#crew-list').innerHTML = `<p>보유 ${fmt(S.coins)}코인 · 자동 수익 시간당 ${hourlyIncome()}코인</p>` +
    Object.entries(crew).map(([role, member]) => {
      const level = S.staff[role], cost = crewCosts[level];
      return `<article class="crew-card"><img src="${A(member.art)}" alt=""><div><h3>${member.name}</h3>
        <p>${level ? '레벨 ' + level + ' / 5' : '함께 일할 수 있어요'}</p><p>${member.effect}</p>
        <button class="btn" data-hire="${role}" ${level >= 5 || S.coins < cost ? 'disabled' : ''}>${level >= 5 ? '최고 레벨' : (level ? '훈련' : '고용') + ' · ' + cost + '코인'}</button></div></article>`;
    }).join('');
}
$('#t-staff').onclick = () => { snd('click'); show('s-staff'); };
$('#crew-list').onclick = e => {
  const button = e.target.closest('[data-hire]');
  if (!button || button.disabled) return;
  const role = button.dataset.hire, cost = crewCosts[S.staff[role]];
  if (!cost || S.coins < cost) return;
  S.coins -= cost; S.staff[role]++; save(); snd('buy'); renderStaff();
};
function settleAway() {
  if (!S.started) return;
  const hours = Math.max(0, Math.min(2, (Date.now() - S.lastVisit) / 3600000));
  const reward = Math.floor(hourlyIncome() * hours);
  S.coins += reward; S.earned += reward; save();
  if (!reward) return;
  $('#res-box').innerHTML = `<h2 class="h">돌아오셨군요!</h2><p>쉬는 동안 카페에서 ${fmt(reward)}코인을 벌었어요.</p><button class="btn" id="away-ok">확인</button>`;
  $('#res').classList.add('on'); $('#away-ok').onclick = () => $('#res').classList.remove('on');
}
function markVisit() {
  if (!S.started) return;
  try {
    const latest = JSON.parse(localStorage.getItem(KEY));
    if (!latest?.started) return;
    latest.lastVisit = Date.now(); localStorage.setItem(KEY, JSON.stringify(latest)); S.lastVisit = latest.lastVisit;
  } catch {}
}
setInterval(() => { if (!document.hidden) markVisit(); }, 30000);
window.addEventListener('pagehide', markVisit);
document.addEventListener('visibilitychange', () => { if (document.hidden) markVisit(); });

const walkStops = {
  guide:{ x:28,y:74,name:'하늘이',art:'haneul' },
  water:{ x:76,y:63,name:'물뿌리개',icon:'💧' },
  planter:{ x:17,y:91,name:'창가 화분',icon:'🪴' },
  barista:{ x:54,y:66,name:'바리스타 봄',art:'heroine' },
  server:{ x:82,y:90,name:'서버 가을',art:'hero' }
};
const herbNotes = ['하늘이가 씨앗 봉투를 들고 기다려요.', '물뿌리개에 물을 받아요.', '창가 화분에 물을 주어요.', '허브 잎이 펼쳐졌어요. 하늘이에게 보여 주세요.', '창가 정원이 완성됐어요. 언제든 들러 보세요.'];
let walkFrame = 0, walker = {x:48,y:88}, destination = null, nearby = null;
function stopWalk() { cancelAnimationFrame(walkFrame); destination = null; }
function enterWalk() {
  const room = $('#walk-room');
  room.innerHTML = sceneHTML(false) + Object.entries(walkStops).filter(([id]) => !(id in crew) || S.staff[id]).map(([id,p]) =>
    `<button class="walk-stop" data-stop="${id}" style="left:${p.x}%;top:${p.y}%">${p.art ? '<img src="'+A(p.art)+'" alt="">' : p.icon}<small>${p.name}</small></button>`).join('') +
    `<img id="walker" src="${A(S.hero)}" alt="내 캐릭터">`;
  refreshWalk(); room.focus();
}
function refreshWalk(moving = false) {
  const actor = $('#walker'); actor.classList.toggle('walking',moving);
  actor.style.left = walker.x+'%'; actor.style.top = walker.y+'%';
  nearby = Object.keys(walkStops).filter(id => !(id in crew) || S.staff[id]).sort((a,b)=>distance(a)-distance(b))[0];
  if (distance(nearby)>11) nearby = null;
  $('#walk-act').disabled = !nearby;
  $('#walk-act').textContent = nearby ? walkStops[nearby].name+' · 살펴보기' : '가까이 걸어가세요';
  $('#walk-note').textContent = herbNotes[S.herbStep];
}
function distance(id) { return Math.hypot(walker.x-walkStops[id].x,walker.y-walkStops[id].y); }
function walkTo(x,y, paint = refreshWalk, arrived = null) {
  stopWalk();
  destination = {x:Math.max(7,Math.min(93,x)),y:Math.max(60,Math.min(94,y))};
  let previous = performance.now();
  function step(time) {
    if (!destination) return;
    const dx=destination.x-walker.x, dy=destination.y-walker.y, length=Math.hypot(dx,dy);
    const travel=Math.min(length,(time-previous)*.065); previous=time;
    if (length) { walker.x+=dx/length*travel; walker.y+=dy/length*travel; }
    paint(travel<length);
    if (travel<length) walkFrame=requestAnimationFrame(step);
    else { destination=null; if (arrived) arrived(); }
  }
  walkFrame=requestAnimationFrame(step);
}
$('#walk-room').onclick = e => {
  const stop = walkStops[e.target.closest('[data-stop]')?.dataset.stop];
  const rect=e.currentTarget.getBoundingClientRect();
  walkTo(stop ? stop.x+4 : (e.clientX-rect.left)/rect.width*100,stop ? stop.y : (e.clientY-rect.top)/rect.height*100);
};
$('#walk-room').onkeydown = e => {
  const moves={ArrowLeft:[-9,0],ArrowRight:[9,0],ArrowUp:[0,-7],ArrowDown:[0,7]};
  if (!moves[e.key]) return;
  e.preventDefault(); const origin=destination||walker, [dx,dy]=moves[e.key]; walkTo(origin.x+dx,origin.y+dy);
};
$('#walk-act').onclick = () => {
  if (!nearby) return;
  stopWalk();
  const steps=['guide','water','planter','guide'];
  if (nearby===steps[S.herbStep]) {
    const lines=['작은 씨앗을 가져왔어요. 물을 받아서 창가에 같이 심을래요?', '물뿌리개를 채웠어요. 이제 씨앗을 심으러 가요.', '흙에 씨앗을 심고 물을 주었어요. 시간이 흘러 작은 잎이 나왔어요.', '잎에서 향기가 나요! 우리 카페에 정원이 생겼네요.'];
    const message=lines[S.herbStep++]; save(); snd('ok'); enterWalk();
    talk([[nearby==='guide'?'haneul':'me',message]]); return;
  }
  const remarks={barista:'연습한 만큼 초록 띠가 넓어졌어요. 러시 때 제가 도울게요!',server:'기다리는 손님에게 먼저 인사하고 올게요.',guide:herbNotes[S.herbStep],water:'맑은 물이 준비돼 있어요.',planter:S.herbStep>=3?'잎이 햇빛을 받고 있어요.':'햇빛이 잘 드는 빈 화분이에요.'};
  const message=remarks[nearby];
  talk([[nearby in crew ? nearby : nearby==='guide' ? 'haneul' : 'me',message]]);
};
const townIntro = [
  ['rival','바닷길에 빈 가게가 났더군. 브라운빈도 그 자리를 보고 있어.'],
  ['me','저도 가 보고 싶어요. 그런데 여기 손님들은 누가 맞아요?'],
  ['haneul','우선 테라스부터 열어요. 책 읽을 자리 하나면 제가 첫 손님 할게요.'],
  ['grandma','두 번째 가게를 열 때는 손님들이 어디서 쉬고 싶어 하는지 물어보렴.'],
  ['rival','좋아. 바닷길 문 여는 날, 누가 이웃을 더 잘 맞는지 보자고.'],
  ['me','그럼 우리 2호점의 첫 준비는 골목을 걷는 거예요.']
];
let mapIndex = 0, mapFrame = 0, mapMoving = false;
let mapPos = { x:111, y:124 };
function cancelMapWalk() {
  cancelAnimationFrame(mapFrame); mapMoving = false;
}
function tileArt() {
  const parts=[];
  for (let r=0;r<7;r++) for (let c=0;c<7;c++) {
    const x=180+(c-r)*25, y=66+(r+c)*12.5;
    const coast=c>=5 && r>=3, lane=c===3 || r===3;
    const color=coast ? ['#9ecac3','#aed5c9'] : lane ? ['#e7cfaa','#efdbb9'] : ['#afbf91','#bdcda0'];
    parts.push(`<path d="M${x} ${y}l25 12.5-25 12.5-25-12.5z" fill="${color[(r+c)%2]}" stroke="#f6edcb" stroke-opacity=".32"/>`);
  }
  return parts.join('')+'<path d="M111 124L177 162 250 137M177 162L106 181M177 162L237 197" fill="none" stroke="#e8d4ae" stroke-width="12" stroke-linecap="round"/>';
}
function positionMapHero() {
  const el=$('#town-hero');
  el.style.left=mapPos.x/360*100+'%'; el.style.top=mapPos.y/320*100+'%';
}
function openMap() {
  mapIndex=0; mapPos={x:111,y:124}; $('#town-hero').src=A(S.hero);
  $('#town-tiles').innerHTML=tileArt();
  renderDistrict(); positionMapHero(); $('#district-board').focus();
  if (S.festivalDone && !S.seen.townIntro) { S.seen.townIntro=true; save(); talk(townIntro); }
}
function canOpenDistrict(i) {
  const z=DISTRICTS[i];
  return i>0 && !S.districts[z.id] && S.festivalDone && S.districts[DISTRICTS[i-1].id] &&
    S.rushBest>=z.best && S.earned>=z.total && S.coins>=z.cost;
}
function renderDistrict() {
  const z=DISTRICTS[mapIndex], opened=S.districts[z.id];
  $('#town-buildings').innerHTML='<use href="#tree" x="122" y="68" width="30" height="45"/><use href="#tree" x="171" y="49" width="29" height="44"/><use href="#tree" x="62" y="139" width="32" height="48"/>' +
    DISTRICTS.map(d=>`<use href="#${d.id}" x="${d.x-33}" y="${d.y-53}" width="66" height="66" class="${S.districts[d.id]?'':'unopened'}"/>`).join('');
  $('#town-pins').innerHTML=DISTRICTS.map((d,i)=>`<button data-district="${i}" aria-pressed="${i===mapIndex}" style="left:${d.x/360*100}%;top:${(d.y+22)/320*100}%">${S.districts[d.id]?'':'🔒'}${d.name}</button>`).join('');
  const conditions=opened ? z.note : [
    [S.festivalDone,'골목 축제 성공'],[S.districts[DISTRICTS[mapIndex-1].id],DISTRICTS[mapIndex-1].name+' 개점'],
    [S.rushBest>=z.best,`러시 최고 ${S.rushBest||0} / ${z.best}명`],[S.earned>=z.total,`누적 수입 ${fmt(S.earned)} / ${fmt(z.total)}`]
  ].map(([ok,label])=>(ok?'✓ ':'○ ')+label).join('<br>');
  $('#district-info').innerHTML=`<h3>${z.name}</h3><p>${conditions}</p>
    <small>${opened ? '동네 매력도 상한 '+appealLimit()+' · 자동 수익 시간당 '+hourlyIncome()+'코인' : '개점하면 매력도 +8 · 상한 +40 · 시간당 수익 +28코인'}</small>
    <button class="btn" id="district-action" ${mapMoving || (!opened && !canOpenDistrict(mapIndex))?'disabled':''}>${mapMoving?'걸어가는 중…':opened?(mapIndex===0?'카페로 들어가기':'이웃과 이야기하기'):fmt(z.cost)+'코인으로 열기'}</button>
    <small>보유 ${fmt(S.coins)}코인</small>`;
  $('#district-action').onclick=actAtDistrict;
}
function actAtDistrict() {
  if (mapMoving) return;
  const i=mapIndex,z=DISTRICTS[i];
  if (S.districts[z.id]) {
    if (!i) return show('s-cafe');
    return talk([[['me','haneul','grandma','rival'][i],['','창가에서 키운 허브 향이 바람을 타고 여기까지 와요.','두 가게 사이에 쉴 자리가 생겼구나. 내가 매일 들르마.','바닷길을 함께 돌보자고. 내일은 내가 테이블을 닦지.'][i]]]);
  }
  if (!canOpenDistrict(i)) return;
  ask(z.name+'을 '+fmt(z.cost)+'코인으로 열까요?',()=>{
    if (!canOpenDistrict(i)) return;
    S.coins-=z.cost; S.districts[z.id]=true; save(); snd('buy'); renderDistrict();
    talk(i===3 ? [['rival','바닷길에 자네를 기다리는 이웃이 이렇게 많았군. 오늘은 내가 첫 주문을 하지.'],['me','어서 오세요! 바닷가 구름이네의 첫 잔이에요.']]
      : [[i===1?'haneul':'grandma',i===1?'책을 들고 왔어요. 오늘부터 여기가 제 단골 자리예요!':'골목 2호점 첫날이구나. 할머니의 노트에 오늘 날짜도 적어 두렴.']]);
  });
}
function visitDistrict(i) {
  if (mapMoving || i===mapIndex) return;
  mapIndex=i; mapMoving=true; renderDistrict(); snd('click');
  const route=[{x:177,y:162},DISTRICTS[i]];
  let last=performance.now();
  function step(t) {
    const dest=route[0], dx=dest.x-mapPos.x,dy=dest.y-mapPos.y,len=Math.hypot(dx,dy);
    const travel=Math.min(len,Math.max(0,t-last)*.2); last=t;
    if (len) {mapPos.x+=dx/len*travel;mapPos.y+=dy/len*travel;}
    positionMapHero();
    if(travel===len) route.shift();
    if(route.length) mapFrame=requestAnimationFrame(step);
    else {mapMoving=false;renderDistrict();}
  }
  mapFrame=requestAnimationFrame(step);
}
let townOrigin = 's-walk';
function visitTownFrom(origin) {
  townOrigin = origin;
  $('#map-back').setAttribute('aria-label', origin === 's-cafe' ? '카페로 돌아가기' : '산책으로 돌아가기');
  snd('click'); show('s-map');
}
$('#town-open').onclick=()=>visitTownFrom('s-walk');
$('#map-back').onclick=()=>show(townOrigin);
$('#town-pins').onclick=e=>{const b=e.target.closest('[data-district]');if(b)visitDistrict(+b.dataset.district);};
$('#district-board').onkeydown=e=>{
  const moves={ArrowRight:mapIndex|1,ArrowLeft:mapIndex&2,ArrowDown:mapIndex|2,ArrowUp:mapIndex&1};
  if(e.key in moves){e.preventDefault();visitDistrict(moves[e.key]);}
};
settleAway();
// ---------------------------------------------------------------- fit
const stage = $('#stage');
function fit() {
  const s = Math.min(innerWidth / 398, innerHeight / 852);
  stage.style.transform = `scale(${s})`;
  stage.style.setProperty('--touch-min', (44 / s) + 'px');
}
addEventListener('resize', fit); fit();
titleView();
}

