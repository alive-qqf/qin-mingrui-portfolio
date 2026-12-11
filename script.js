import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ============ 作品数据 ============
const WORKS = [
  { id: 'statue', num: '01', title: '静态石膏像', en: 'PLASTER STUDY', count: 9,
    tags: ['石膏雕塑', '减材造型', '三视图', '手工打磨'],
    concept: '以自然流动形态为灵感，把云气、水纹与生物的曲线转化为抽象有机体量。先在方格纸上绘制正、侧、俯三视图并标注尺寸，确定体块穿插、孔洞与悬挑关系；追求各个角度都有连续的动势轮廓，以圆润实体与通透负形的对比营造轻盈感。',
    steps: [
      { t: '三视图定位与转描', d: '按三视图定位比例，将轮廓转描到石膏块表面。' },
      { t: '粗凿去料定大形', d: '用凿子与锤子沿轮廓粗凿去料，先定大形再处理局部。' },
      { t: '减材打通负空间', d: '围绕曲面和孔洞逐步减材，打通负空间并修正连接处。' },
      { t: '表面修整', d: '用刮刀、砂纸修整表面，保留适度手工痕迹。' },
      { t: '重心与稳定性检查', d: '对照草图检查重心与稳定性。' }
    ],
    summary: '从二维三视图到三维实体，理解了比例、体积、负空间与重心的关系。石膏减材不可逆，必须「先整体、后局部、留余量」。成品线条流畅、孔洞通透，较好表达了抽象雕塑的空间动势；不足是局部连接偏薄、底面积偏小，后续可加固底座、细化转折。',
    takeaway: '先整体 · 后局部 · 留余量' },
  { id: 'spoon', num: '02', title: '木之形', en: 'The Form of Wood', count: 10,
    tags: ['木工', '手工雕刻', '镂空', '系列设计'],
    concept: '以「实用器物＋自然纹饰」为核心，做两把系列木勺：一把取叶与果实的形态，一把取飞鸟与卷草的缠绕姿态。勺柄纹样顺势延伸为勺颈与勺碗，让功能曲线与装饰线条合为一体；深色木料则突出纹理与雕刻层次。',
    steps: [
      { t: '草图确定纹样比例', d: '在速写本上确定纹样、比例与勺碗大小。' },
      { t: '转印与锯切毛坯', d: '把图样转印到木料上，用线锯沿轮廓锯出毛坯。' },
      { t: '雕刻柄部起伏', d: '以台钳固定，用刻刀、凿子雕出柄部起伏。' },
      { t: '挖凿勺碗', d: '挖凿勺碗，逐层加深并修薄边缘。' },
      { t: '镂空与刻细节', d: '镂空鸟形与叶间空隙，刻出叶脉、羽毛细节。' },
      { t: '打磨与上油养护', d: '由粗到细顺木纹打磨、边角倒圆，最后上油或蜡养护。' }
    ],
    summary: '完整经历了选料、转印、锯切、凿刻、挖勺、镂空、打磨与表面处理。镂空和勺碗最考验力度控制，过薄易裂、过厚失巧。成品兼具实用与观赏，「叶」与「鸟」两种纹样形成系列呼应；下次可让勺碗更轻薄均匀，握柄更贴合手形。',
    takeaway: '观察自然 · 理解材料 · 以手塑形' },
  { id: 'dye', num: '03', title: '扎染', en: 'INDIGO TIE-DYE', count: 31,
    tags: ['蓝染', '扎结', '防染', '植物染料'],
    concept: '以蓝白防染为语言，围绕花卉、曼陀罗、蝴蝶与放射纹样展开。通过折叠、卷绕、缝扎获得不同留白：中心对称的花朵、放射状圆盘、条纹与不规则冰裂纹。作品既有装裱布面，也延伸到包袋等日常物品，强调手工的偶然性与唯一性。',
    steps: [
      { t: '图形设计与选布', d: '先设计图形并选用棉布。' },
      { t: '折叠捆扎缝扎', d: '按纹样折叠、捆扎或缝扎，细线花卉辅以防染描线。' },
      { t: '浸染与氧化', d: '放入靛蓝染缸反复浸染、提拉氧化，使蓝色逐层加深。' },
      { t: '拆扎漂洗晾干', d: '随后拆扎、漂洗浮色、晾干熨平。' },
      { t: '装裱或缝制', d: '最后挑选纹样清晰的布片装裱或缝制成包袋。' }
    ],
    summary: '扎染的关键是「扎决定形、染决定层次」，扎结松紧、折叠方式与浸染次数共同影响最终效果，不确定性既是魅力也是难点。细线花卉需要更精细的防染控制；从布片到应用品，体会到图案设计向生活器物延展的可能。',
    takeaway: '扎决定形 · 染决定层次' },
  { id: 'poster', num: '04', title: '商业海报设计', en: 'POSTER', count: 8,
    tags: ['Photoshop', '品牌视觉', '竖版海报', '节庆设计'],
    concept: '为酒店餐饮与节庆活动设计八张竖版海报，涵盖尾牙宴、西南火锅、面包盲盒、婚礼秀、端午、新年礼盒、跨年自助与女神节。统一在顶部放置品牌标识，以主题决定色调：暖金用于宴席与年礼，灰蓝配黄用于火锅，薄绿用于婚礼，青绿水墨用于端午，朱红剪纸用于跨年，粉色用于女神节；信息层级为「主题—价格／日期—地点—二维码」。',
    steps: [
      { t: '明确主题与受众', d: '明确活动主题、受众与核心信息。' },
      { t: '整合视觉素材', d: '整合实拍场景、菜品摄影与节庆图形素材。' },
      { t: '版式与字体排布', d: '在竖版画面中划分标题区、主视觉区与信息区，进行中英文字体组合。' },
      { t: '调色营造氛围', d: '调色并叠加光斑或纹理以营造氛围。' },
      { t: '核对与导出', d: '核对时间、价格、地址、电话与二维码，导出适配移动端发布的成品。' }
    ],
    summary: '这一组练习了品牌统一与主题差异化之间的平衡：同一标识与版式骨架保证识别度，色彩与图形让每张海报各具情境。海报首先是信息传达，其次才是审美；部分画面文字信息偏密，手机上可进一步压缩副文案、突出主标题与行动指令。',
    takeaway: '传达为先 · 审美为后',
    posters: [
      { title: '希遇 · 婚礼秀', en: 'WEDDING SHOW', cat: '活动主视觉', desc: '以羽毛般的柔和肌理与流动的绿色笔触营造浪漫、轻盈的婚礼氛围。' },
      { title: '端午节主题海报', en: 'RICE DUMPLING FESTIVAL', cat: '节日主题', desc: '以水墨浪潮与龙舟剪影建立节日联想，传统文化元素与现代留白相结合。' },
      { title: '天马跃步 · 祥瑞叩门', en: 'GIFT BOXES', cat: '节庆礼盒', desc: '以高饱和中国红、金色纹样与礼盒产品摄影强化节庆仪式感和礼赠属性。' },
      { title: '以梦为马 · 不负韶华', en: 'NEW YEAR BANQUET', cat: '节日活动', desc: '将传统纹样、红色骏马插画与复古纸感结合，塑造具有文化气质的新年视觉。' },
      { title: '自成光芒 · 璀璨如她', en: 'WOMEN\u2019S DAY', cat: '节日营销', desc: '以女性侧影、柔粉渐变和产品静物构建温柔而精致的女性节日氛围。' },
      { title: '尾牙欢聚 · 悦享佳时', en: 'BANQUET', cat: '酒店宴会', desc: '通过宴会场景摄影、香槟金色调与清晰的信息层级传递高端宴会体验。' },
      { title: '西南风情 · 特色火锅', en: 'SPECIALTY HOT POTS', cat: '餐饮推广', desc: '以深蓝背景衬托食材摄影，搭配手绘锅具线稿与金色文字形成视觉对比。' },
      { title: '麦香本味 · 面包盲盒', en: 'BREAD BLIND BOX', cat: '餐饮推广', desc: '以暖棕色摄影背景、面包特写和醒目的价格信息突出产品的香气与购买吸引力。' }
    ] }
];

// ============ 场景 ============
const container = document.getElementById('island');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffe9ef);
scene.fog = new THREE.Fog(0xffe9ef, 40, 120);

const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 500);
camera.position.set(12, 9, 16);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1.6, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 9;
controls.maxDistance = 40;
controls.maxPolarAngle = Math.PI * 0.46;
controls.autoRotate = false;
controls.autoRotateSpeed = 0.5;

// 光照（暖色日间）
const sunLight = new THREE.DirectionalLight(0xfff0d0, 1.7);
sunLight.position.set(10, 14, 8);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(1024, 1024);
sunLight.shadow.camera.left = -20; sunLight.shadow.camera.right = 20;
sunLight.shadow.camera.top = 20; sunLight.shadow.camera.bottom = -20;
scene.add(sunLight);
const ambientLight = new THREE.AmbientLight(0xfff2e0, 0.95);
scene.add(ambientLight);
const hemiLight = new THREE.HemisphereLight(0xfff0e0, 0xd8b98a, 0.55);
scene.add(hemiLight);

function mat(color, rough = 0.9) { return new THREE.MeshStandardMaterial({ color, roughness: rough }); }

// ============ 房间（地板 + 墙） ============
const floor = new THREE.Mesh(new THREE.BoxGeometry(16, 0.5, 14), mat(0xd9b98a));
floor.position.y = -0.25; floor.receiveShadow = true; scene.add(floor);
const backWall = new THREE.Mesh(new THREE.BoxGeometry(16, 7, 0.6), mat(0xf7ecd8));
backWall.position.set(0, 3.5, -7); backWall.receiveShadow = true; scene.add(backWall);
const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.6, 7, 14), mat(0xf2e6cf));
leftWall.position.set(-8, 3.5, 0); leftWall.receiveShadow = true; scene.add(leftWall);

// 窗户（后墙）
function makeWindow() {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.2, 0.2), mat(0x8a5a3b)); g.add(frame);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.8, 0.1), new THREE.MeshStandardMaterial({ color: 0xbfe6f5, roughness: 0.15, metalness: 0.1 }));
  glass.position.z = 0.08; g.add(glass);
  const v = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.8, 0.14), mat(0x8a5a3b)); v.position.z = 0.12; g.add(v);
  const h = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, 0.14), mat(0x8a5a3b)); h.position.z = 0.12; g.add(h);
  return g;
}
const win = makeWindow(); win.position.set(3.3, 4.6, -6.65); scene.add(win);

// 墙面海报 + 便利贴
function makePoster(x, y, w, h, color) {
  const p = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), mat(color));
  p.position.set(x, y, -6.6); scene.add(p);
}
makePoster(2.5, 4.5, 1.2, 1.6, 0xffb7d5);
makePoster(4.0, 3.8, 1.0, 1.0, 0x9fd4f0);
makePoster(5.2, 4.9, 0.9, 0.7, 0xffd166);
makePoster(0.8, 3.4, 0.8, 1.0, 0xb79cff);
makePoster(6.2, 3.6, 1.0, 1.2, 0x6ec9a8);
makePoster(-5.2, 4.2, 0.9, 1.1, 0xff9d6e);
makePoster(-3.6, 3.0, 0.7, 0.9, 0x9fd4f0);
// 卡通装饰：笑脸、爱心、星星
const smiley = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 16), mat(0xffd166));
smiley.position.set(-1.0, 5.9, -6.6); scene.add(smiley);
const smileEye1 = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), mat(0x22242a));
smiley.position.set(-1.1, 6.0, -6.5); smileEye1.position.set(-1.1, 6.0, -6.45); scene.add(smileEye1);
const smileEye2 = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), mat(0x22242a));
smileEye2.position.set(-0.9, 6.0, -6.45); scene.add(smileEye2);
const heart = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), mat(0xff6b8a));
heart.position.set(3.0, 5.9, -6.6); heart.scale.set(1, 0.8, 1); scene.add(heart);
const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.18), mat(0xffd166));
star.position.set(4.3, 6.0, -6.6); scene.add(star);
for (let i = 0; i < 5; i++) {
  const note = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.06), mat(i % 2 ? 0xffe28a : 0xffc0d8));
  note.position.set(-6.2 + i * 0.55, 4.6 - (i % 3) * 0.5, -6.6);
  note.rotation.z = (i - 2) * 0.15; scene.add(note);
}

// ============ 书桌 + 电脑 + 台灯 ============
function makeDesk() {
  const g = new THREE.Group();
  const top = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.15, 2.0), mat(0xc9a06a));
  top.position.y = 1.0; top.castShadow = top.receiveShadow = true; g.add(top);
  [[-2.2, -0.9], [2.2, -0.9], [-2.2, 0.9], [2.2, 0.9]].forEach(([x, z]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.0, 0.12), mat(0x8a5a3b));
    leg.position.set(x, 0.5, z); g.add(leg);
  });
  return g;
}
const desk = makeDesk(); desk.position.set(0, 0, -5.2); scene.add(desk);

function makeMonitor() {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.4, 0.08, 16), mat(0x44444c)); base.position.y = 0.04; g.add(base);
  const stand = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.5, 0.1), mat(0x44444c)); stand.position.y = 0.3; g.add(stand);
  const screen = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.9, 0.08), mat(0x181820)); screen.position.y = 0.75; g.add(screen);
  const glow = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.8, 0.02), new THREE.MeshStandardMaterial({ color: 0x8fd0e8, emissive: 0x2a6f9e, emissiveIntensity: 0.5 }));
  glow.position.set(0, 0.75, 0.07); g.add(glow);
  return g;
}
const monitor = makeMonitor(); monitor.position.set(0, 1.08, -5.2); scene.add(monitor);

function makeLamp() {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 0.1, 16), mat(0x44444c)); base.position.y = 0.05; g.add(base);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.0, 8), mat(0x44444c)); arm.position.y = 0.55; g.add(arm);
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.35, 16), mat(0xffd166)); shade.position.y = 1.1; g.add(shade);
  return g;
}
const lamp = makeLamp(); lamp.position.set(1.5, 1.08, -5.2); scene.add(lamp);
const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.25, 16), mat(0xff8fb5));
mug.position.set(-1.5, 1.2, -5.2); scene.add(mug);
const keyboard = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.05, 0.3), mat(0x333338));
keyboard.position.set(0.15, 1.08, -4.7); scene.add(keyboard);

// ============ 立式钢琴（左墙） ============
function makePiano() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.2, 1.0), mat(0x2a2a2e)); body.position.y = 0.6; body.castShadow = true; g.add(body);
  const keys = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.1, 0.4), mat(0xffffff)); keys.position.set(0, 0.45, 0.48); g.add(keys);
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.15, 1.0), mat(0x3a3a3e)); top.position.y = 1.28; g.add(top);
  return g;
}
const piano = makePiano(); piano.position.set(-5.2, 0, -3.2); piano.rotation.y = 0.5; scene.add(piano);

// 地毯
const rug = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 0.04, 32), mat(0x9a7b6a));
rug.position.set(1.5, 0.02, -2); scene.add(rug);

// 椅子
function makeChair() {
  const g = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.1, 0.8), mat(0xc9a06a)); seat.position.y = 0.6; g.add(seat);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.9, 0.1), mat(0xc9a06a)); back.position.set(0, 1.05, -0.35); g.add(back);
  [[-0.35, -0.35], [0.35, -0.35], [-0.35, 0.35], [0.35, 0.35]].forEach(([x, z]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.6, 8), mat(0x8a5a3b)); leg.position.set(x, 0.3, z); g.add(leg);
  });
  return g;
}
const chair = makeChair(); chair.position.set(0, 0, 2.7); scene.add(chair);

// 书架
function makeBookshelf() {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.2, 0.5), mat(0x8a5a3b)); frame.position.y = 1.1; g.add(frame);
  const colors = [0xff8fb5, 0x9fd4f0, 0xffd166, 0xb79cff, 0x6ec9a8];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      const book = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.4 + (col % 3) * 0.08, 0.26), mat(colors[(row * 4 + col) % 5]));
      book.position.set(-0.5 + col * 0.34, 0.35 + row * 0.75, 0); g.add(book);
    }
  }
  return g;
}
const bookshelf = makeBookshelf(); bookshelf.position.set(-6.4, 0, -1); bookshelf.rotation.y = 0.4; scene.add(bookshelf);

// 盆栽
function makePlant() {
  const g = new THREE.Group();
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.25, 0.5, 12), mat(0xc97b5a)); pot.position.y = 0.25; g.add(pot);
  const leaves = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 10), mat(0x5a9e4a)); leaves.position.y = 0.85; leaves.scale.y = 0.7; g.add(leaves);
  return g;
}
const plant = makePlant(); plant.position.set(-5.5, 0, 2.2); scene.add(plant);

// 挂钟
const clockFace = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 24), mat(0xffffff));
clockFace.rotation.x = Math.PI / 2; clockFace.position.set(0, 5.5, -6.62); scene.add(clockFace);
const clockHand = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.3, 0.02), mat(0x22242a));
clockHand.position.set(0, 5.55, -6.56); scene.add(clockHand);

// ============ 大黄鸭（水边彩蛋） ============
function makeDuck() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.6, 16, 16), mat(0xffd54a));
  body.scale.set(1.25, 0.85, 1.5); body.position.y = 0.35; g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 16), mat(0xffd54a));
  head.position.set(0, 0.85, 0.75); g.add(head);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.28, 8), mat(0xff8f3d));
  beak.rotation.x = Math.PI / 2; beak.position.set(0, 0.8, 1.08); g.add(beak);
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), mat(0x22242a));
  eye.position.set(0.14, 0.9, 0.92); g.add(eye);
  return g;
}
const duck = makeDuck(); duck.position.set(7, -0.02, 7); scene.add(duck);
const duckRipple = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.06, 8, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 }));
duckRipple.rotation.x = Math.PI / 2; duckRipple.position.copy(duck.position); duckRipple.visible = false; scene.add(duckRipple);
let duckRiding = false, duckRideStart = 0;

// ============ 投篮（小游戏） ============
function makeHoop() {
  const g = new THREE.Group();
  const board = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.0, 0.1), mat(0xffffff)); board.position.y = 2.0; g.add(board);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.04, 8, 20), mat(0xff8f3d));
  rim.rotation.x = Math.PI / 2; rim.position.set(0, 1.5, 0.42); g.add(rim);
  return g;
}
const hoop = makeHoop(); hoop.position.set(6.6, 0, -4.5); scene.add(hoop);
const ball = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 16), mat(0xff8f3d));
ball.position.set(1.6, 0.2, 1.8); ball.castShadow = true; scene.add(ball);
let ballShooting = false, ballStart = 0, ballFrom = new THREE.Vector3(), score = 0;

// ============ 玻璃三角屋顶（两坡，透明） ============
const glassMat = new THREE.MeshStandardMaterial({ color: 0xcfe8ff, roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.32, side: THREE.DoubleSide });
const roofL = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.15, 15), glassMat);
roofL.position.set(-4, 7.55, 0); roofL.rotation.z = 0.13; scene.add(roofL);
const roofR = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.15, 15), glassMat);
roofR.position.set(4, 7.55, 0); roofR.rotation.z = -0.13; scene.add(roofR);

// ============ 门（后墙，可推开） ============
const doorHinge = new THREE.Group();
const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.2, 0.15), mat(0x8a5a3b));
doorPanel.position.set(0.6, 1.1, 0); doorPanel.castShadow = true; doorHinge.add(doorPanel);
const doorKnob = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), mat(0xffd166));
doorKnob.position.set(1.02, 1.1, 0.1); doorHinge.add(doorKnob);
doorHinge.position.set(-5.3, 0, -6.85); scene.add(doorHinge);
let doorOpen = false;

// 圣诞花环（门上）
const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.08, 8, 20), mat(0x2f7d3a));
wreath.position.set(-5.3, 2.4, -6.75); scene.add(wreath);
for (let i = 0; i < 5; i++) {
  const a = (i / 5) * Math.PI * 2;
  const berry = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), mat(0xff6b8a));
  berry.position.set(-5.3 + Math.cos(a) * 0.3, 2.4 + Math.sin(a) * 0.3, -6.7); scene.add(berry);
}

// ============ 圣诞树 ============
function makeChristmasTree() {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 0.6, 8), mat(0x8a5a3b));
  trunk.position.y = 0.3; g.add(trunk);
  const green = mat(0x2f7d3a);
  const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.2, 12), green); c1.position.y = 1.25; g.add(c1);
  const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.7, 1.0, 12), green); c2.position.y = 2.05; g.add(c2);
  const c3 = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.8, 12), green); c3.position.y = 2.75; g.add(c3);
  const ornColors = [0xff6b8a, 0xffd166, 0x9fd4f0, 0xff9d6e];
  for (let i = 0; i < 10; i++) {
    const a = Math.random() * Math.PI * 2;
    const y = 0.9 + Math.random() * 2.0;
    const r = 0.1 + Math.random() * 0.28;
    const orn = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), mat(ornColors[i % 4]));
    orn.position.set(Math.cos(a) * r, y, Math.sin(a) * r); g.add(orn);
  }
  const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.16), mat(0xffd166));
  star.position.y = 3.35; g.add(star);
  return g;
}
const xmasTree = makeChristmasTree(); xmasTree.position.set(6.5, 0, 0.8); scene.add(xmasTree);

// ============ 玩耍的小孩 ============
function makeChild() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.5, 10), mat(0x6ec9a8));
  body.position.y = 0.4; g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 16), mat(0xffe6c9));
  head.position.y = 0.9; g.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.27, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), mat(0x3b2a1e));
  hair.position.y = 0.92; g.add(hair);
  const eyeMat = mat(0x22242a);
  const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), eyeMat); e1.position.set(-0.09, 0.95, 0.22); g.add(e1);
  const e2 = e1.clone(); e2.position.set(0.09, 0.95, 0.22); g.add(e2);
  const blush = mat(0xffa0a0);
  const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), blush); b1.position.set(-0.14, 0.82, 0.2); g.add(b1);
  const b2 = b1.clone(); b2.position.set(0.14, 0.82, 0.2); g.add(b2);
  return g;
}
const child = makeChild(); child.position.set(5.2, 0, 2.2); scene.add(child);
const childBall = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 12), mat(0xff6b8a));
childBall.position.set(5.8, 0.15, 2.6); scene.add(childBall);

// ============ 樱花树（右侧） ============
function makeSakura() {
  const g = new THREE.Group();
  const trunkMat = mat(0x8a5a3b, 0.85);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.42, 2.7, 8), trunkMat);
  trunk.position.y = 1.35; trunk.castShadow = true; g.add(trunk);
  const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.18, 1.5, 6), trunkMat);
  b1.position.set(0.6, 2.4, 0); b1.rotation.z = 0.7; g.add(b1);
  const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.18, 1.3, 6), trunkMat);
  b2.position.set(-0.55, 2.3, 0.2); b2.rotation.z = -0.6; b2.rotation.x = 0.2; g.add(b2);
  const bloomMat = new THREE.MeshStandardMaterial({ color: 0xffb7d5, roughness: 0.6, emissive: 0x33101f, emissiveIntensity: 0.12 });
  [[0, 3.0, 0, 0.95], [0.65, 2.8, 0.1, 0.62], [-0.65, 2.8, -0.1, 0.62], [0.1, 3.45, 0.2, 0.58], [-0.2, 3.4, -0.2, 0.52], [0.35, 3.3, -0.35, 0.45]].forEach(([x, y, z, s]) => {
    const b = new THREE.Mesh(new THREE.SphereGeometry(s, 12, 12), bloomMat);
    b.position.set(x, y, z); b.castShadow = true; g.add(b);
  });
  return g;
}
const sakura = makeSakura(); sakura.position.set(5.4, 0, -4.2); scene.add(sakura);
const sakura2 = makeSakura(); sakura2.position.set(6.4, 0, -1.2); sakura2.scale.setScalar(0.78); scene.add(sakura2);

// ============ 沙滩 + 水（右侧开放区） ============
const sand = new THREE.Mesh(new THREE.BoxGeometry(12, 0.35, 10), mat(0xf0d9a8, 1));
sand.position.set(6, -0.18, 3); sand.receiveShadow = true; scene.add(sand);
const waterGeo = new THREE.PlaneGeometry(14, 14, 44, 44);
waterGeo.rotateX(-Math.PI / 2);
const water = new THREE.Mesh(waterGeo, new THREE.MeshStandardMaterial({ color: 0x4fb3e0, roughness: 0.3, metalness: 0.05 }));
water.position.set(6, -0.08, 8); scene.add(water);
const oceanVerts = waterGeo.attributes.position;

// 太阳（右侧窗口外）
const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(2.2, 24, 24), new THREE.MeshBasicMaterial({ color: 0xfff6cf }));
sunMesh.position.set(16, 12, -14); scene.add(sunMesh);
const sunGlow = new THREE.Mesh(new THREE.SphereGeometry(4.2, 24, 24), new THREE.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0.22 }));
sunGlow.position.copy(sunMesh.position); scene.add(sunGlow);

// 月亮 + 星空（夜间）
const moon = new THREE.Mesh(new THREE.SphereGeometry(2.4, 24, 24), new THREE.MeshBasicMaterial({ color: 0xfff6cf }));
moon.position.set(16, 12, -14); moon.visible = false; scene.add(moon);
const starsGeo = new THREE.BufferGeometry();
const starCount = 300;
const starPos = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i++) {
  const th = Math.random() * Math.PI * 2;
  const ph = Math.acos(Math.random() * 0.95 + 0.03);
  const r = 60;
  starPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
  starPos[i * 3 + 1] = Math.abs(r * Math.cos(ph));
  starPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
}
starsGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
const stars = new THREE.Points(starsGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.35, sizeAttenuation: false, transparent: true, opacity: 0.9 }));
stars.visible = false; scene.add(stars);

// ============ 飘落樱花 ============
const petalCount = 110;
const petalGeo = new THREE.BufferGeometry();
const petalPos = new Float32Array(petalCount * 3);
for (let i = 0; i < petalCount; i++) {
  petalPos[i * 3] = (Math.random() - 0.5) * 18;
  petalPos[i * 3 + 1] = Math.random() * 10;
  petalPos[i * 3 + 2] = (Math.random() - 0.5) * 14;
}
petalGeo.setAttribute('position', new THREE.BufferAttribute(petalPos, 3));
const petals = new THREE.Points(petalGeo, new THREE.PointsMaterial({ color: 0xffb7d5, size: 0.18, transparent: true, opacity: 0.9 }));
scene.add(petals);

// 雪花（夜间）
const snowCount = 200;
const snowGeo = new THREE.BufferGeometry();
const snowPos = new Float32Array(snowCount * 3);
for (let i = 0; i < snowCount; i++) {
  snowPos[i * 3] = (Math.random() - 0.5) * 20;
  snowPos[i * 3 + 1] = Math.random() * 12;
  snowPos[i * 3 + 2] = (Math.random() - 0.5) * 16;
}
snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.15, transparent: true, opacity: 0.9 }));
snow.visible = false;
scene.add(snow);

// ============ 可点击物品 ============
function makeBook() {
  const g = new THREE.Group();
  const cover = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.16, 0.95), mat(0x2f6fb0)); cover.castShadow = true; g.add(cover);
  const pages = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.14, 0.85), mat(0xf5f1e6)); pages.position.y = 0.01; g.add(pages);
  const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.08), mat(0xff6b8a)); ribbon.position.set(0.55, 0.16, 0); g.add(ribbon);
  return g;
}
function makePaper() {
  const g = new THREE.Group();
  const sheet = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.05, 0.7), mat(0xffffff)); sheet.castShadow = true; g.add(sheet);
  for (let i = 0; i < 3; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.7 - i * 0.1, 0.02, 0.06), mat(0x9aa7c7)); l.position.set(0, 0.05, -0.18 + i * 0.18); g.add(l); }
  return g;
}
function makePhone() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.05, 0.12), mat(0x3b3f4a, 0.4)); body.castShadow = true; g.add(body);
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.82, 0.02), mat(0x8fd0e8, 0.3)); screen.position.z = 0.07; g.add(screen);
  return g;
}
function makeCharacter() {
  const g = new THREE.Group();
  const skin = mat(0xf0c9a0, 0.6);
  const legs = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.7, 10), mat(0x3f4a5a));
  legs.position.y = 0.35; g.add(legs);
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.22, 0.55, 12), mat(0xe8e2d8, 0.8));
  torso.position.y = 0.95; g.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 24), skin);
  head.position.y = 1.4; g.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.21, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.52), mat(0x3a2a1e));
  hair.position.y = 1.42; g.add(hair);
  const eyeMat = mat(0x2a2620);
  const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), eyeMat); e1.position.set(-0.07, 1.43, 0.18); g.add(e1);
  const e2 = e1.clone(); e2.position.set(0.07, 1.43, 0.18); g.add(e2);
  return g;
}
function makeQiushui() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.4, 6, 10), mat(0x6ec9a8));
  body.position.y = 0.5; body.castShadow = true; g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.31, 20, 20), mat(0xffe6c9, 0.7));
  head.position.y = 1.05; g.add(head);
  const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.42, 6), mat(0x5a9e4a));
  leaf.position.y = 1.4; leaf.rotation.z = 0.3; g.add(leaf);
  const eyeMat = mat(0x22242a, 0.5);
  const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), eyeMat); e1.position.set(-0.11, 1.1, 0.25); g.add(e1);
  const e2 = e1.clone(); e2.position.set(0.11, 1.1, 0.25); g.add(e2);
  const blush = mat(0xffa0a0, 0.7);
  const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), blush); b1.position.set(-0.18, 0.98, 0.24); g.add(b1);
  const b2 = b1.clone(); b2.position.set(0.18, 0.98, 0.24); g.add(b2);
  return g;
}
function makeMap() {
  const g = new THREE.Group();
  const map = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.08, 0.6), mat(0x9fd4f0));
  map.rotation.y = 0.3; map.castShadow = true; g.add(map);
  const fold = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.06, 0.58), mat(0xffffff));
  fold.rotation.y = 0.3; g.add(fold);
  return g;
}
function makeRobot() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.65, 0.45), mat(0x9aa0a8));
  body.position.y = 0.4; body.castShadow = true; g.add(body);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.35, 0.35), mat(0xb0b6be));
  head.position.y = 0.95; g.add(head);
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 6), mat(0xffd166));
  antenna.position.y = 1.25; g.add(antenna);
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), mat(0x22242a));
  eye.position.set(0, 1.0, 0.18); g.add(eye);
  return g;
}

const labelContainer = document.getElementById('labels');
const clickables = [];
function place(obj, x, y, z, label, modal) {
  obj.position.set(x, y, z);
  obj.userData = { label, modal };
  scene.add(obj);
  const el = document.createElement('div');
  el.className = 'label'; el.textContent = label;
  labelContainer.appendChild(el);
  obj.userData.labelEl = el;
  clickables.push(obj);
  return obj;
}
const book = place(makeBook(), 0.4, 1.1, -5.2, '📖 作品集', 'modalWorks');
const character = place(makeCharacter(), 1.8, 0, -1.2, '👤 关于我', 'modalAbout');
const paper = place(makePaper(), -1.2, 1.1, -5.2, '📄 简历', 'modalResume');
const phone = place(makePhone(), 1.0, 1.1, -5.0, '☎️ 联系', 'modalContact');
const qiushui = place(makeQiushui(), 4.2, 0, 1.5, '🌿 秋水', 'modalGame');
const map = place(makeMap(), -2.6, 1.1, 1.5, '🗺️ 足迹', 'modalFootprint');
const robot = place(makeRobot(), 3.2, 0, 2.6, '🤖 AI 分身', 'modalChat');

// ============ 对话气泡（角色头顶） ============
const bubble = document.createElement('div');
bubble.className = 'speech-bubble';
bubble.textContent = '花瓣落在头顶上啦～';
document.body.appendChild(bubble);
const bubbleLines = ['花瓣落在头顶上啦～', '风里都是花香～', '欢迎来我的工作台逛逛～', '有想法就去实现吧～'];
let bubbleIdx = 0;

// ============ 拾取（点击） ============
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downX = 0, downY = 0;
renderer.domElement.addEventListener('pointerdown', e => { downX = e.clientX; downY = e.clientY; });
renderer.domElement.addEventListener('pointerup', e => {
  const dx = e.clientX - downX, dy = e.clientY - downY;
  if (dx * dx + dy * dy < 36) pick(e);
});
renderer.domElement.addEventListener('pointermove', e => {
  pointer.x = (e.clientX / innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(clickables, true);
  renderer.domElement.style.cursor = hits.length ? 'pointer' : 'var(--cursor-palm)';
});
function pick(e) {
  pointer.x = (e.clientX / innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  // 钢琴：弹音符
  if (raycaster.intersectObjects([piano], true).length) { playPianoNote(); return; }
  // 大黄鸭：夜间出海彩蛋
  if (raycaster.intersectObjects([duck], true).length) { if (isNight && !duckRiding) rideDuck(); return; }
  // 投篮
  if (raycaster.intersectObjects([ball], true).length) { shootBall(); return; }
  // 小孩：说话
  if (raycaster.intersectObjects([child], true).length) { bubble.textContent = '欢迎参观我的房间～'; return; }
  // 门：推开 / 关上
  if (raycaster.intersectObjects([doorPanel, doorKnob], true).length) { doorOpen = !doorOpen; return; }
  const hits = raycaster.intersectObjects(clickables, true);
  if (hits.length) {
    let o = hits[0].object;
    while (o && !o.userData.modal) o = o.parent;
    if (o && o.userData.modal) { focusObj = o; focusModal = o.userData.modal; focusStart = performance.now(); controls.autoRotate = false; }
  }
}

// 钢琴音符 + 声音
const pianoNotes = ['♪', '♫', '♩'];
let audioCtxPiano = null;
function playPianoNote() {
  piano.getWorldPosition(labelWorld);
  labelWorld.y += 1.6;
  labelWorld.project(camera);
  const note = document.createElement('div');
  note.className = 'piano-note';
  note.textContent = pianoNotes[Math.floor(Math.random() * 3)];
  note.style.left = (labelWorld.x * 0.5 + 0.5) * innerWidth + 'px';
  note.style.top = (-labelWorld.y * 0.5 + 0.5) * innerHeight + 'px';
  document.body.appendChild(note);
  setTimeout(() => note.remove(), 1200);
  try {
    if (!audioCtxPiano) audioCtxPiano = new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtxPiano.createOscillator();
    const g = audioCtxPiano.createGain();
    o.type = 'triangle';
    o.frequency.value = 380 + Math.floor(Math.random() * 12) * 45;
    g.gain.value = 0.14;
    g.gain.exponentialRampToValueAtTime(0.001, audioCtxPiano.currentTime + 0.5);
    o.connect(g); g.connect(audioCtxPiano.destination);
    o.start(); o.stop(audioCtxPiano.currentTime + 0.5);
  } catch (err) {}
}

let focusObj = null, focusModal = null, focusStart = 0;

function rideDuck() {
  duckRiding = true; duckRideStart = performance.now();
  bubble.textContent = '坐大黄鸭出海啦～';
}
function shootBall() {
  if (ballShooting) return;
  ballShooting = true; ballStart = performance.now();
  ballFrom.copy(ball.position);
}

// ============ 模态框 ============
function openModal(id) { const m = document.getElementById(id); if (m) { m.classList.add('open'); document.body.style.overflow = 'hidden'; } }
function closeModal(m) { m.classList.remove('open'); document.body.style.overflow = ''; }
document.querySelectorAll('.modal').forEach(m => {
  m.querySelectorAll('[data-close]').forEach(c => c.addEventListener('click', () => closeModal(m)));
});
document.querySelectorAll('.top-nav a').forEach(a => {
  a.addEventListener('click', () => { const id = a.dataset.modal; if (id) openModal(id); });
});

// ============ 足迹（明信片） ============
const POSTCARDS = [
  { city: '大理', desc: '苍山洱海，风花雪月，一路向南。', coord: '25.6°N · 100.2°E', color: 'linear-gradient(135deg,#4fb3e0,#8fd0ea)' },
  { city: '北京', desc: '故宫红墙，胡同烟火气。', coord: '39.9°N · 116.4°E', color: 'linear-gradient(135deg,#c2453a,#ff9d6e)' },
  { city: '澳门', desc: '中西交汇，街巷里的旧时光。', coord: '22.2°N · 113.5°E', color: 'linear-gradient(135deg,#8a7bd8,#6ec9a8)' }
];
const postcardsEl = document.getElementById('postcards');
const pcImage = document.getElementById('pcImage');
const pcTitle = document.getElementById('pcTitle');
const pcDesc = document.getElementById('pcDesc');
const pcCoord = document.getElementById('pcCoord');
function showPostcard(i) {
  const p = POSTCARDS[i];
  pcImage.style.background = p.color;
  pcTitle.textContent = p.city;
  pcDesc.textContent = p.desc;
  pcCoord.textContent = p.coord;
  document.querySelectorAll('.postcard-btn').forEach(b => b.classList.toggle('active', +b.dataset.i === i));
}
POSTCARDS.forEach((p, i) => {
  const b = document.createElement('button');
  b.className = 'postcard-btn' + (i === 0 ? ' active' : '');
  b.dataset.i = i; b.textContent = p.city;
  b.addEventListener('click', () => showPostcard(i));
  postcardsEl.appendChild(b);
});
showPostcard(0);

// ============ AI 分身（聊天） ============
const CHAT = [
  { q: '你是谁呀？', a: '我是秋水的 AI 分身～她把我放在这个工作台里，陪你逛逛她的作品。' },
  { q: '你的设计理念？', a: '让「技术 · 艺术 · 文化」融为一体，用数字技术承载传统工艺。' },
  { q: '最满意的作品？', a: '每一件都很用心，不过扎染最能代表她的「非遗蓝染当代转译」方向～' },
  { q: '怎么联系她？', a: '点房间里的「☎️ 联系」，或发邮件到 1448750435@qq.com～' }
];
const chatBox = document.getElementById('chatBox');
const chatAsks = document.getElementById('chatAsks');
function addChat(text, who) {
  const d = document.createElement('div');
  d.className = 'chat-msg ' + who;
  d.textContent = text;
  chatBox.appendChild(d);
  chatBox.scrollTop = chatBox.scrollHeight;
}
CHAT.forEach(c => {
  const b = document.createElement('button');
  b.className = 'ask-btn';
  b.textContent = c.q;
  b.addEventListener('click', () => { addChat(c.q, 'user'); setTimeout(() => addChat(c.a, 'bot'), 400); });
  chatAsks.appendChild(b);
});
addChat('你好呀，我是秋水～有什么想问我的吗？', 'bot');

// ============ 小游戏（戳泡泡） ============
let gameScore = 0;
const gameArea = document.getElementById('gameArea');
const gameScoreEl = document.getElementById('gameScore');
function startGame() {
  gameScore = 0; gameScoreEl.textContent = '0';
  gameArea.innerHTML = '';
  const colors = ['#ff8fb5', '#9fd4f0', '#ffd166', '#b79cff'];
  for (let i = 0; i < 20; i++) {
    const b = document.createElement('div');
    b.className = 'bubble';
    b.style.background = colors[i % 4];
    b.style.left = (Math.random() * 88 + 4) + '%';
    b.style.top = (Math.random() * 80 + 5) + '%';
    b.style.animationDelay = (Math.random() * 2) + 's';
    b.addEventListener('click', () => { b.remove(); gameScore++; gameScoreEl.textContent = gameScore; if (!gameArea.querySelector('.bubble')) setTimeout(startGame, 600); });
    gameArea.appendChild(b);
  }
}
document.getElementById('gameReset').addEventListener('click', startGame);
startGame();

// ============ 作品卡片 + 详情 + 灯箱 ============
const worksGrid = document.getElementById('worksGrid');
WORKS.forEach(w => {
  const card = document.createElement('a');
  card.className = 'work-cat-card'; card.href = '#';
  card.innerHTML = '<img src="assets/works/' + w.id + '/1.jpg" alt="' + w.title + '" loading="lazy">' +
    '<div class="cat-cover"><span class="cat-num">' + w.num + '</span><h3>' + w.title + '</h3><small>' + w.en + ' · ' + w.count + ' 张</small></div>';
  card.addEventListener('click', e => { e.preventDefault(); openWork(w); });
  worksGrid.appendChild(card);
});

const workOverlay = document.getElementById('workOverlay');
const ovNum = document.getElementById('ovNum'), ovTitle = document.getElementById('ovTitle'), ovEn = document.getElementById('ovEn');
const ovTags = document.getElementById('ovTags');
const ovConcept = document.getElementById('ovConcept'), ovProcess = document.getElementById('ovProcess'), ovSummary = document.getElementById('ovSummary');
const ovTakeaway = document.getElementById('ovTakeaway');
const ovConceptImg = document.getElementById('ovConceptImg'), ovProcessImg = document.getElementById('ovProcessImg');
const ovGallery = document.getElementById('ovGallery');
const posterFilters = document.getElementById('posterFilters');
const posterGallery = document.getElementById('posterGallery');
function renderPosters(posters, cat) {
  posterGallery.innerHTML = '';
  const list = (cat && cat !== '全部作品') ? posters.filter(p => p.cat === cat) : posters;
  list.forEach(p => {
    const imgNum = posters.indexOf(p) + 1;
    const card = document.createElement('div');
    card.className = 'poster-card';
    card.innerHTML = '<div class="pc-img"><img src="assets/works/poster/' + imgNum + '.jpg" alt="' + p.title + '" loading="lazy"></div><div class="pc-meta"><h3>' + p.title + '</h3><p>' + p.en + '</p><span>' + p.cat + '</span></div>';
    card.addEventListener('click', () => openLb('assets/works/poster/' + imgNum + '.jpg', p.title, p.title + ' / ' + p.en + ' · ' + p.desc));
    posterGallery.appendChild(card);
  });
}
function openWork(w) {
  ovNum.textContent = w.num; ovTitle.textContent = w.title; ovEn.textContent = w.en;
  ovTags.innerHTML = '';
  (w.tags || []).forEach(t => { const s = document.createElement('span'); s.textContent = t; ovTags.appendChild(s); });
  ovConcept.textContent = w.concept; ovSummary.textContent = w.summary;
  ovProcess.innerHTML = '';
  (w.steps || []).forEach((s, i) => {
    const item = document.createElement('div');
    item.className = 'step-item';
    item.innerHTML = '<span class="step-no">' + String(i + 1).padStart(2, '0') + '</span><div><b>' + s.t + '</b><p>' + s.d + '</p></div>';
    ovProcess.appendChild(item);
  });
  ovTakeaway.textContent = w.takeaway || '';
  // 海报分类图集 vs 普通瀑布流
  if (w.posters) {
    ovGallery.style.display = 'none';
    posterFilters.style.display = 'flex';
    posterGallery.style.display = 'grid';
    posterFilters.innerHTML = '';
    const cats = ['全部作品'].concat([...new Set(w.posters.map(p => p.cat))]);
    cats.forEach(cat => {
      const b = document.createElement('button');
      b.className = 'poster-filter' + (cat === '全部作品' ? ' active' : '');
      b.textContent = cat;
      b.addEventListener('click', () => {
        document.querySelectorAll('.poster-filter').forEach(x => x.classList.toggle('active', x === b));
        renderPosters(w.posters, cat);
      });
      posterFilters.appendChild(b);
    });
    renderPosters(w.posters, '全部作品');
  } else {
    ovGallery.style.display = '';
    posterFilters.style.display = 'none';
    posterGallery.style.display = 'none';
    ovGallery.innerHTML = '';
    for (let i = 1; i <= w.count; i++) {
      const img = document.createElement('img');
      img.src = 'assets/works/' + w.id + '/' + i + '.jpg';
      img.alt = w.title + ' 图 ' + i; img.loading = 'lazy';
      img.addEventListener('click', () => openLb(img.src, img.alt));
      ovGallery.appendChild(img);
    }
  }
  ovConceptImg.src = 'assets/works/' + w.id + '/1.jpg';
  ovConceptImg.alt = w.title + ' 构思';
  ovProcessImg.src = 'assets/works/' + w.id + '/2.jpg';
  ovProcessImg.alt = w.title + ' 过程';
  ovGallery.innerHTML = '';
  for (let i = 1; i <= w.count; i++) {
    const img = document.createElement('img');
    img.src = 'assets/works/' + w.id + '/' + i + '.jpg';
    img.alt = w.title + ' 图 ' + i; img.loading = 'lazy';
    img.addEventListener('click', () => openLb(img.src, img.alt));
    ovGallery.appendChild(img);
  }
  workOverlay.classList.add('open'); workOverlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden'; workOverlay.scrollTop = 0;
}
function closeWork() { workOverlay.classList.remove('open'); workOverlay.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
document.getElementById('overlayClose').addEventListener('click', closeWork);
workOverlay.addEventListener('click', e => { if (e.target === workOverlay) closeWork(); });

const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = '<button class="lb-close" aria-label="关闭">✕</button><img class="lb-img" alt=""><div class="lb-caption"></div>';
document.body.appendChild(lightbox);
const lbImg = lightbox.querySelector('.lb-img');
const lbCaption = lightbox.querySelector('.lb-caption');
function openLb(src, alt, caption) { lbImg.src = src; lbImg.alt = alt || ''; lbCaption.textContent = caption || ''; lightbox.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeLb() { lightbox.classList.remove('open'); document.body.style.overflow = ''; }
lightbox.querySelector('.lb-close').addEventListener('click', closeLb);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLb(); });

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeLb(); closeWork(); document.querySelectorAll('.modal.open').forEach(closeModal); }
});

// ============ 白天 / 黑夜切换 ============
const dayNightBtn = document.getElementById('dayNightBtn');
let isNight = false;
function setDayNight(night) {
  isNight = night;
  if (night) {
    scene.background = new THREE.Color(0x141a2e);
    scene.fog.color.set(0x141a2e);
    sunLight.intensity = 0.3; sunLight.color.set(0x9db8ff);
    ambientLight.intensity = 0.3; ambientLight.color.set(0x3a4a7a);
    hemiLight.intensity = 0.2;
    sunMesh.visible = false; sunGlow.visible = false;
    moon.visible = true; stars.visible = true;
    snow.visible = true; petals.visible = false;
  } else {
    scene.background = new THREE.Color(0xffe9ef);
    scene.fog.color.set(0xffe9ef);
    sunLight.intensity = 1.7; sunLight.color.set(0xffe0e0);
    ambientLight.intensity = 0.95; ambientLight.color.set(0xfff0f4);
    hemiLight.intensity = 0.55;
    sunMesh.visible = true; sunGlow.visible = true;
    moon.visible = false; stars.visible = false;
    snow.visible = false; petals.visible = true;
  }
  dayNightBtn.textContent = night ? '☀️' : '🌙';
}
dayNightBtn.addEventListener('click', () => setDayNight(!isNight));

// ============ 背景音乐（可爱卡通音效） ============
const musicBtn = document.getElementById('musicBtn');
let audioCtx = null, musicOn = false, musicTimer = null;
function initMusic() { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }
function startMusic() {
  if (!audioCtx) initMusic();
  const notes = [523.25, 587.33, 659.25, 783.99, 880, 783.99, 659.25, 587.33];
  let idx = 0;
  musicTimer = setInterval(() => {
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = 'sine';
    o.frequency.value = notes[idx % notes.length];
    g.gain.value = 0.07;
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + 0.5);
    idx++;
  }, 480);
}
function stopMusic() { clearInterval(musicTimer); musicTimer = null; }
musicBtn.addEventListener('click', () => {
  musicOn = !musicOn;
  if (musicOn) startMusic(); else stopMusic();
  musicBtn.textContent = musicOn ? '🔊' : '🔇';
});

// ============ 动画循环 ============
const clock = new THREE.Clock();
const labelWorld = new THREE.Vector3();
function animate() {
  const t = clock.getElapsedTime();
  controls.update();

  // 大黄鸭出海动画
  if (duckRiding) {
    const dd = (performance.now() - duckRideStart) / 4200;
    if (dd >= 1) { duckRiding = false; duck.position.set(7, -0.02, 7); duckRipple.visible = false; }
    else {
      duck.position.x = 7 + dd * 6; duck.position.z = 7 + dd * 8;
      duck.position.y = -0.02 + Math.sin(dd * 10) * 0.08;
      duck.rotation.y = dd * 2;
      duckRipple.visible = true; duckRipple.position.copy(duck.position); duckRipple.position.y = -0.05;
      duckRipple.scale.setScalar(1 + dd * 4); duckRipple.material.opacity = 0.7 * (1 - dd);
    }
  } else {
    duck.position.y = -0.02 + Math.sin(t * 1.5) * 0.06;
    duck.rotation.y = Math.sin(t * 0.5) * 0.2;
  }

  // 投篮动画
  if (ballShooting) {
    const bd = (performance.now() - ballStart) / 1100;
    if (bd >= 1) {
      ballShooting = false; score++;
      bubble.textContent = '好球！🏀 +1（得分 ' + score + '）';
      ball.position.set(1.6, 0.2, 1.8);
    } else {
      const target = new THREE.Vector3(6.6, 1.6, -4.5);
      ball.position.lerpVectors(ballFrom, target, bd);
      ball.position.y += Math.sin(bd * Math.PI) * 2.3;
    }
  } else {
    ball.rotation.x += 0.02;
  }

  // 门开合
  doorHinge.rotation.y += ((doorOpen ? 1.5 : 0) - doorHinge.rotation.y) * 0.08;
  // 小孩玩耍（跳动）+ 皮球弹跳
  child.position.y = Math.abs(Math.sin(t * 2.5)) * 0.22;
  child.rotation.y = Math.sin(t * 0.8) * 0.3;
  childBall.position.y = 0.15 + Math.abs(Math.sin(t * 3 + 1)) * 0.35;

  // 点击聚焦（镜头平滑靠近）
  if (focusObj) {
    const ft = (performance.now() - focusStart) / 650;
    if (ft >= 1) {
      openModal(focusModal);
      focusObj = null; focusModal = null;
      controls.autoRotate = false;
    } else {
      const fpos = new THREE.Vector3();
      focusObj.getWorldPosition(fpos);
      controls.target.lerp(fpos, 0.12);
      const dir = new THREE.Vector3().subVectors(camera.position, fpos);
      if (dir.length() > 8) { dir.normalize(); camera.position.lerp(fpos.clone().add(dir.multiplyScalar(8)), 0.08); }
    }
  }

  // 水面波动
  const pos = oceanVerts;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i);
    pos.setZ(i, Math.sin(x * 0.18 + t * 1.2) * 0.25 + Math.cos(y * 0.18 + t * 1.5) * 0.25);
  }
  pos.needsUpdate = true;

  // 角色在地面走动 + 转身
  character.position.x = 1.5 + Math.sin(t * 0.5) * 1.6;
  character.position.z = -1.2 + Math.cos(t * 0.4) * 1.2;
  character.rotation.y = Math.sin(t * 0.5) * 0.6;
  character.position.y = Math.abs(Math.sin(t * 2)) * 0.05;

  // 物品微动
  book.rotation.y = Math.sin(t * 0.6) * 0.1;
  phone.rotation.y = Math.sin(t * 0.7 + 1) * 0.1;
  qiushui.position.y = Math.abs(Math.sin(t * 1.5 + 2)) * 0.06;
  qiushui.rotation.y = Math.sin(t * 0.9 + 1) * 0.3;

  // 树微摆
  sakura.rotation.z = Math.sin(t * 0.5) * 0.02;
  sakura2.rotation.z = Math.sin(t * 0.6 + 1) * 0.02;

  // 樱花飘落
  const p = petalGeo.attributes.position.array;
  for (let i = 0; i < petalCount; i++) {
    p[i * 3 + 1] -= 0.025;
    p[i * 3] += Math.sin(t + i) * 0.004;
    if (p[i * 3 + 1] < 0) { p[i * 3 + 1] = 9 + Math.random() * 3; p[i * 3] = (Math.random() - 0.5) * 16; p[i * 3 + 2] = (Math.random() - 0.5) * 14; }
  }
  petalGeo.attributes.position.needsUpdate = true;

  // 雪花飘落（夜间）
  const sp = snowGeo.attributes.position.array;
  for (let i = 0; i < snowCount; i++) {
    sp[i * 3 + 1] -= 0.03;
    sp[i * 3] += Math.sin(t * 0.8 + i) * 0.005;
    if (sp[i * 3 + 1] < 0) { sp[i * 3 + 1] = 11 + Math.random() * 2; sp[i * 3] = (Math.random() - 0.5) * 20; sp[i * 3 + 2] = (Math.random() - 0.5) * 16; }
  }
  snowGeo.attributes.position.needsUpdate = true;

  // 对话气泡（每 6 秒换一句）
  const idx = Math.floor(t / 6) % bubbleLines.length;
  if (idx !== bubbleIdx) { bubbleIdx = idx; bubble.textContent = bubbleLines[bubbleIdx]; }

  // 气泡定位（跟随角色）
  character.getWorldPosition(labelWorld);
  labelWorld.y += 2.1;
  labelWorld.project(camera);
  if (labelWorld.z < 1 && labelWorld.z > -1) {
    bubble.style.opacity = '1';
    bubble.style.transform = 'translate(-50%, -100%) translate(' + ((labelWorld.x * 0.5 + 0.5) * innerWidth) + 'px,' + ((-labelWorld.y * 0.5 + 0.5) * innerHeight) + 'px)';
  } else {
    bubble.style.opacity = '0';
  }

  // 更新标签
  clickables.forEach(obj => {
    obj.getWorldPosition(labelWorld);
    labelWorld.y += 1.5;
    labelWorld.project(camera);
    const el = obj.userData.labelEl;
    if (labelWorld.z < 1 && labelWorld.z > -1) {
      el.style.opacity = '1';
      el.style.transform = 'translate(-50%, -100%) translate(' + ((labelWorld.x * 0.5 + 0.5) * innerWidth) + 'px,' + ((-labelWorld.y * 0.5 + 0.5) * innerHeight) + 'px)';
    } else {
      el.style.opacity = '0';
    }
  });

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
animate();

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
