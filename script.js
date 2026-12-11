import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ============ 作品数据 ============
const WORKS = [
  { id: 'poster', num: '01', title: '工作海报设计', en: 'POSTER DESIGN', count: 8,
    tags: ['Photoshop', 'AI', '版式设计', '品牌视觉'],
    concept: '围绕品牌与活动的传播目标，先明确海报的核心信息与目标人群，再提炼最能打动人心的视觉符号。通过主次分明的信息层级、契合主题的色彩体系与富有节奏的版式构图，让海报在纷杂的信息环境中一眼被看见、被记住。',
    process: '① 需求沟通：明确主题、目标人群与投放场景；② 创意构思：头脑风暴、提炼核心视觉符号、绘制草图；③ 版式设计：确定构图骨架、字体与配色方案；④ 细节打磨：反复调整字距、留白与视觉重心；⑤ 定稿输出：适配不同尺寸与媒介的导出规范。',
    summary: '通过多张海报与宣传物料的完整实践，我建立起了「从需求到成稿」的系统设计流程，对信息层级、色彩心理与视觉节奏的掌控更加熟练，也深刻理解了设计为传播服务这一核心——好看只是起点，有效传达才是目的。' },
  { id: 'spoon', num: '02', title: '手工雕刻木勺', en: 'HAND-CARVED SPOON', count: 10,
    tags: ['木工', '手工雕刻', '胡桃木', '雕刻刀'],
    concept: '从一块原木到一把趁手的木勺，我尝试在手作中找回人与材料的直接对话。尊重木纹的走向与木性的软硬，让每一刀的力度都服务于最终的握持体验，也让每把勺子因手作而独一无二。',
    process: '① 选料：挑选纹理清晰、无结疤的木料；② 粗坯：用锯子切出勺子的大致轮廓；③ 雕刻：用雕刻刀由浅入深挖出勺窝、削出勺柄曲线；④ 打磨：从粗砂到细砂逐级打磨至温润；⑤ 上油：涂抹木蜡油养护，防水并凸显木纹。',
    summary: '木勺的制作让我真正理解了「器以用为美」——设计不只关乎造型，更关乎材料、工艺与使用体验的统一。反复的雕刻与打磨也磨炼了耐心与专注，让我体会到手作造物背后时间与温度的价值。' },
  { id: 'dye', num: '03', title: '扎染', en: 'INDIGO TIE-DYE', count: 31,
    tags: ['蓝染', '扎结', '植物染料', '天然靛蓝'],
    concept: '扎染是我研究「非遗蓝染当代转译」的起点。传统蓝染因应用场景单一而逐渐脱离日常，我希望在保留植物浸染与手工扎结核心工艺的前提下，通过简化纹样、适配功能与更新审美，让这项古老技艺重新进入当代生活。',
    process: '① 备料：选用有机棉麻、天然靛蓝染料，按 1:10 调配染液；② 扎结：用线绳对布料进行松紧不同的捆扎，形成防染区；③ 浸染：入缸浸染约 10 分钟，取出氧化呈蓝；④ 复染：多次浸染加深层次；⑤ 拆线清洗：拆开扎结、清水漂洗、晾干定色。',
    summary: '扎染最大的魅力在于偶然性——扎结的松紧、浸染的时长共同决定了靛蓝在布面上留下的独一无二的痕迹。通过系统实验与参数记录，我把这种偶然转化为可复现的肌理语言，也让蓝染从「被观看的展品」变为「可使用的日常」，为非遗的活态传承提供了一种可能。' },
  { id: 'statue', num: '04', title: '静态石膏像', en: 'PLASTER STUDY', count: 9,
    tags: ['素描', '造型基础', '明暗关系', '观察方法'],
    concept: '石膏像写生是造型训练的基本功，旨在通过长期作业建立对形体结构、明暗关系与空间层次的敏感度。稳定的光源与纯白的形体，让我能专注于观察与表现，而非被色彩干扰。',
    process: '① 构图起形：确定主体在画面中的位置与比例，抓准大轮廓；② 铺大关系：区分受光与背光，建立整体明暗基调；③ 深入刻画：从明暗交界线入手，表现形体转折与质感；④ 整体调整：退远观察，协调虚实与主次，把握整体。',
    summary: '石膏像练习夯实了我的造型基础，更重要的是养成了严谨的观察方法——先整体后局部、先比较再刻画。这种对形体与空间的理解，直接迁移到了之后的产品造型与视觉设计中，成为我设计能力的重要基石。' }
];

// ============ 场景 ============
const container = document.getElementById('island');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xbfe6f5);
scene.fog = new THREE.Fog(0xbfe6f5, 55, 160);

const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 500);
camera.position.set(20, 12, 27);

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
controls.minDistance = 11;
controls.maxDistance = 55;
controls.maxPolarAngle = Math.PI * 0.49;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.6;

// 光照
const sunLight = new THREE.DirectionalLight(0xfff4d6, 1.8);
sunLight.position.set(18, 26, 12);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(1024, 1024);
sunLight.shadow.camera.left = -24; sunLight.shadow.camera.right = 24;
sunLight.shadow.camera.top = 24; sunLight.shadow.camera.bottom = -24;
scene.add(sunLight);
const ambientLight = new THREE.AmbientLight(0xcfe8ff, 0.85);
scene.add(ambientLight);
const hemiLight = new THREE.HemisphereLight(0xbfe3ff, 0x4a7a3a, 0.5);
scene.add(hemiLight);

function mat(color, rough = 0.9) { return new THREE.MeshStandardMaterial({ color, roughness: rough }); }

// ============ 渐变天空 ============
const sky = new THREE.Mesh(
  new THREE.SphereGeometry(240, 32, 16),
  new THREE.ShaderMaterial({
    uniforms: { top: { value: new THREE.Color(0x3f9ed6) }, mid: { value: new THREE.Color(0x8fd0ea) }, bot: { value: new THREE.Color(0xeaf8fd) } },
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 mid; uniform vec3 bot; varying vec3 vP; void main(){ float h = normalize(vP).y; vec3 c = h > 0.12 ? mix(mid, top, smoothstep(0.12, 0.85, h)) : mix(bot, mid, smoothstep(-0.3, 0.12, h)); gl_FragColor = vec4(c, 1.0); }',
    side: THREE.BackSide, depthWrite: false
  })
);
scene.add(sky);

// ============ 太阳 ============
const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(2.6, 24, 24), new THREE.MeshBasicMaterial({ color: 0xfff6cf }));
sunMesh.position.set(-46, 46, -90);
scene.add(sunMesh);
const sunGlow = new THREE.Mesh(new THREE.SphereGeometry(5.2, 24, 24), new THREE.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0.22 }));
sunGlow.position.copy(sunMesh.position);
scene.add(sunGlow);

// 月亮（夜间显示）
const moon = new THREE.Mesh(new THREE.SphereGeometry(3, 24, 24), new THREE.MeshBasicMaterial({ color: 0xfff6cf }));
moon.position.set(-44, 46, -92);
moon.visible = false;
scene.add(moon);

// 星空（夜间显示）
const starsGeo = new THREE.BufferGeometry();
const starCount = 450;
const starPos = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i++) {
  const th = Math.random() * Math.PI * 2;
  const ph = Math.acos(Math.random() * 0.95 + 0.03);
  const r = 190;
  starPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
  starPos[i * 3 + 1] = Math.abs(r * Math.cos(ph));
  starPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
}
starsGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
const stars = new THREE.Points(starsGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.9, sizeAttenuation: false, transparent: true, opacity: 0.9 }));
stars.visible = false;
scene.add(stars);

// ============ 海洋 ============
const oceanGeo = new THREE.PlaneGeometry(300, 300, 56, 56);
oceanGeo.rotateX(-Math.PI / 2);
const ocean = new THREE.Mesh(oceanGeo, new THREE.MeshStandardMaterial({ color: 0x2e9ad0, roughness: 0.32, metalness: 0.05 }));
ocean.position.y = -0.45;
scene.add(ocean);
const oceanVerts = oceanGeo.attributes.position;

// ============ 海岛 ============
const island = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 8.2, 3.5, 42), mat(0x79a963));
island.position.y = 0;
island.castShadow = island.receiveShadow = true;
scene.add(island);

const topDisc = new THREE.Mesh(new THREE.CylinderGeometry(4.0, 3.8, 0.5, 42), mat(0x8fc76a));
topDisc.position.y = 1.9;
topDisc.castShadow = topDisc.receiveShadow = true;
scene.add(topDisc);

const beach = new THREE.Mesh(new THREE.CylinderGeometry(8.4, 9.6, 0.8, 42), mat(0xf0d9a8, 1));
beach.position.y = -0.5;
beach.receiveShadow = true;
scene.add(beach);

// 岸边的白色浪花环
const foam = new THREE.Mesh(new THREE.TorusGeometry(8.5, 0.3, 10, 48), mat(0xffffff, 0.5));
foam.rotation.x = Math.PI / 2;
foam.position.y = -0.15;
scene.add(foam);

// ============ 樱花树 ============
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
const sakura = makeSakura();
sakura.position.set(-1.5, 1.9, -1.6);
scene.add(sakura);

// ============ 通用树木 ============
function makeTree() {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 1.8, 8), mat(0x8a5a3b));
  trunk.position.y = 0.9; trunk.castShadow = true; g.add(trunk);
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.65, 10, 10), mat(0x4f9e55));
  canopy.position.y = 1.95; canopy.scale.y = 0.85; canopy.castShadow = true; g.add(canopy);
  return g;
}
const tree1 = makeTree(); tree1.position.set(2.3, 1.9, -0.9); scene.add(tree1);
const tree2 = makeTree(); tree2.position.set(-2.5, 1.9, 1.1); tree2.scale.setScalar(0.8); scene.add(tree2);

// ============ 棕榈树 ============
function makePalm() {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 2.2, 8), mat(0x9a7b4f));
  trunk.position.y = 1.1; trunk.rotation.z = 0.16; trunk.castShadow = true; g.add(trunk);
  const leafMat = mat(0x5a9e4a);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.4, 4), leafMat);
    leaf.position.set(Math.cos(a) * 0.35, 2.25, Math.sin(a) * 0.35);
    leaf.rotation.z = Math.PI / 2 - 0.5;
    leaf.rotation.y = -a + Math.PI / 2;
    g.add(leaf);
  }
  return g;
}
const palm = makePalm(); palm.position.set(2.0, 1.95, 1.5); palm.rotation.y = 0.6; scene.add(palm);

// ============ 小木屋（工作室） ============
function makeHouse() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.95, 1.1), mat(0xf7e8cf));
  body.position.y = 0.48; body.castShadow = body.receiveShadow = true; g.add(body);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.05, 0.8, 4), mat(0xc2453a));
  roof.position.y = 1.35; roof.rotation.y = Math.PI / 4; roof.castShadow = true; g.add(roof);
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.55, 0.06), mat(0x8a5a3b));
  door.position.set(0, 0.28, 0.56); g.add(door);
  const win = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.26, 0.05), mat(0xbfe3ff));
  win.position.set(0.38, 0.6, 0.56); g.add(win);
  return g;
}
const house = makeHouse(); house.position.set(-1.7, 1.95, 1.3); house.rotation.y = -0.5; scene.add(house);

// ============ 路牌 ============
function makeSign() {
  const g = new THREE.Group();
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.3, 6), mat(0x8a5a3b));
  post.position.y = 0.65; g.add(post);
  const board = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.42, 0.07), mat(0xf7e8cf));
  board.position.y = 1.35; g.add(board);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.09, 0.02), mat(0xc2453a));
  bar.position.y = 1.32; bar.position.z = 0.05; g.add(bar);
  return g;
}
const sign = makeSign(); sign.position.set(-0.2, 1.9, 2.0); sign.rotation.y = 3.0; scene.add(sign);

// ============ 花草岩石 ============
const flowerColors = [0xff8fb5, 0xffd166, 0xffffff, 0xb79cff, 0xffa07a];
for (let i = 0; i < 18; i++) {
  const a = Math.random() * Math.PI * 2, r = 0.9 + Math.random() * 2.1;
  const f = new THREE.Mesh(new THREE.SphereGeometry(0.085, 6, 6), mat(flowerColors[i % flowerColors.length]));
  f.position.set(Math.cos(a) * r, 2.16, Math.sin(a) * r);
  scene.add(f);
}
for (let i = 0; i < 14; i++) {
  const a = Math.random() * Math.PI * 2, r = 0.6 + Math.random() * 2.4;
  const gr = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.3, 5), mat(0x6aad4e));
  gr.position.set(Math.cos(a) * r, 2.1, Math.sin(a) * r);
  scene.add(gr);
}
function makeRock(x, z, s) {
  const r = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), mat(0x9aa0a8, 0.95));
  r.position.set(x, 2.0, z);
  r.rotation.set(Math.random(), Math.random(), Math.random());
  r.castShadow = true; scene.add(r);
}
makeRock(-2.9, -0.4, 0.32); makeRock(1.2, -2.0, 0.24); makeRock(-1.0, -2.3, 0.2);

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
  const dress = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.8, 12), mat(0xff8fb5));
  dress.position.y = 0.45; dress.castShadow = true; g.add(dress);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 20, 20), mat(0xffd9b3, 0.7));
  head.position.y = 1.15; g.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.5), mat(0x4a3020, 0.8));
  hair.position.y = 1.16; g.add(hair);
  const pig1 = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), mat(0x4a3020, 0.8));
  pig1.position.set(-0.3, 1.2, 0); g.add(pig1);
  const pig2 = pig1.clone(); pig2.position.set(0.3, 1.2, 0); g.add(pig2);
  const eyeMat = mat(0x22242a, 0.5);
  const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), eyeMat); e1.position.set(-0.11, 1.18, 0.28); g.add(e1);
  const e2 = e1.clone(); e2.position.set(0.11, 1.18, 0.28); g.add(e2);
  const blush = mat(0xffa0a0, 0.7);
  const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), blush); b1.position.set(-0.18, 1.06, 0.27); g.add(b1);
  const b2 = b1.clone(); b2.position.set(0.18, 1.06, 0.27); g.add(b2);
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
const book = place(makeBook(), -1.6, 2.1, 0.7, '📖 作品集', 'modalWorks');
const character = place(makeCharacter(), 0.6, 1.9, 0.1, '👤 关于我', 'modalAbout');
const paper = place(makePaper(), 1.7, 2.1, 0.9, '📄 简历', 'modalResume');
const phone = place(makePhone(), 0.1, 2.2, -1.5, '☎️ 联系', 'modalContact');
const qiushui = place(makeQiushui(), 2.6, 2.0, -0.6, '🌿 秋水', null);

// ============ 云朵 ============
function makeCloud(x, y, z, s) {
  const g = new THREE.Group();
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, transparent: true, opacity: 0.92 });
  [[0, 0, 0, 1], [0.9, 0.1, 0, 0.7], [-0.9, 0.1, 0, 0.7], [0.4, 0.35, 0, 0.6], [-0.4, 0.35, 0, 0.6]].forEach(([cx, cy, cz, r]) => {
    const p = new THREE.Mesh(new THREE.SphereGeometry(r * s, 10, 10), m); p.position.set(cx * s, cy * s, cz * s); g.add(p);
  });
  g.position.set(x, y, z);
  scene.add(g);
  return g;
}
const clouds = [
  makeCloud(-24, 14, -18, 3.4), makeCloud(18, 16, -24, 4), makeCloud(-8, 18, -30, 3),
  makeCloud(26, 13, 10, 3.2), makeCloud(-30, 17, 8, 3.8), makeCloud(6, 19, -38, 3.5)
];

// ============ 远处小岛 ============
function makeFarIsland(x, z, s) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.ConeGeometry(3 * s, 2 * s, 16), mat(0x8fb97a));
  base.position.y = 0; g.add(base);
  const sand = new THREE.Mesh(new THREE.CylinderGeometry(3.3 * s, 3.3 * s, 0.4 * s, 16), mat(0xf0d9a8));
  sand.position.y = -0.5 * s; g.add(sand);
  g.position.set(x, -0.4, z);
  scene.add(g);
  return g;
}
makeFarIsland(-38, -26, 2.6); makeFarIsland(40, -34, 2.0); makeFarIsland(-46, 20, 1.6);

// ============ 帆船 ============
function makeBoat() {
  const g = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.ConeGeometry(0.7, 1.7, 4), mat(0xc2453a));
  hull.rotation.x = Math.PI / 2; hull.position.y = 0.2; g.add(hull);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 6), mat(0x6b4a2f));
  mast.position.y = 1.2; g.add(mast);
  const sail = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.7, 3), mat(0xffffff, 0.6));
  sail.rotation.x = Math.PI / 2; sail.position.y = 1.4; g.add(sail);
  return g;
}
const boat = makeBoat(); boat.position.set(12, -0.2, 14); scene.add(boat);

// ============ 海鸥 ============
function makeBird() {
  const g = new THREE.Group();
  const m = mat(0xffffff);
  const l = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.03, 0.2), m); l.rotation.z = 0.5; l.position.x = -0.22; g.add(l);
  const r = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.03, 0.2), m); r.rotation.z = -0.5; r.position.x = 0.22; g.add(r);
  return g;
}
const birds = [makeBird(), makeBird(), makeBird()];
birds.forEach((b, i) => { b.position.set(-6 + i * 5, 9 + i * 1.5, -8 - i * 4); scene.add(b); });

// ============ 飘落樱花 ============
const petalCount = 140;
const petalGeo = new THREE.BufferGeometry();
const petalPos = new Float32Array(petalCount * 3);
for (let i = 0; i < petalCount; i++) {
  petalPos[i * 3] = (Math.random() - 0.5) * 44;
  petalPos[i * 3 + 1] = Math.random() * 30;
  petalPos[i * 3 + 2] = (Math.random() - 0.5) * 44;
}
petalGeo.setAttribute('position', new THREE.BufferAttribute(petalPos, 3));
const petals = new THREE.Points(petalGeo, new THREE.PointsMaterial({ color: 0xffb7d5, size: 0.38, transparent: true, opacity: 0.9 }));
scene.add(petals);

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
  const hits = raycaster.intersectObjects(clickables, true);
  if (hits.length) {
    let o = hits[0].object;
    while (o && !o.userData.modal) o = o.parent;
    if (o && o.userData.modal) openModal(o.userData.modal);
  }
}

// ============ 模态框 ============
function openModal(id) { const m = document.getElementById(id); if (m) { m.classList.add('open'); document.body.style.overflow = 'hidden'; } }
function closeModal(m) { m.classList.remove('open'); document.body.style.overflow = ''; }
document.querySelectorAll('.modal').forEach(m => {
  m.querySelectorAll('[data-close]').forEach(c => c.addEventListener('click', () => closeModal(m)));
});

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
const ovConceptImg = document.getElementById('ovConceptImg'), ovProcessImg = document.getElementById('ovProcessImg');
const ovGallery = document.getElementById('ovGallery');
function openWork(w) {
  ovNum.textContent = w.num; ovTitle.textContent = w.title; ovEn.textContent = w.en;
  ovTags.innerHTML = '';
  (w.tags || []).forEach(t => { const s = document.createElement('span'); s.textContent = t; ovTags.appendChild(s); });
  ovConcept.textContent = w.concept; ovProcess.textContent = w.process; ovSummary.textContent = w.summary;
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
lightbox.innerHTML = '<button class="lb-close" aria-label="关闭">✕</button><img class="lb-img" alt="">';
document.body.appendChild(lightbox);
const lbImg = lightbox.querySelector('.lb-img');
function openLb(src, alt) { lbImg.src = src; lbImg.alt = alt || ''; lightbox.classList.add('open'); document.body.style.overflow = 'hidden'; }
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
  const skyMat = sky.material;
  if (night) {
    skyMat.uniforms.top.value.set(0x0a1a3a);
    skyMat.uniforms.mid.value.set(0x1b3a6b);
    skyMat.uniforms.bot.value.set(0x2a4a7a);
    scene.fog.color.set(0x14264a);
    scene.background = new THREE.Color(0x0a1a3a);
    sunLight.intensity = 0.35; sunLight.color.set(0x9db8ff);
    ambientLight.intensity = 0.35; ambientLight.color.set(0x3a4a7a);
    hemiLight.intensity = 0.22;
    sunMesh.visible = false; sunGlow.visible = false;
    moon.visible = true; stars.visible = true;
  } else {
    skyMat.uniforms.top.value.set(0x3f9ed6);
    skyMat.uniforms.mid.value.set(0x8fd0ea);
    skyMat.uniforms.bot.value.set(0xeaf8fd);
    scene.fog.color.set(0xbfe6f5);
    scene.background = new THREE.Color(0xbfe6f5);
    sunLight.intensity = 1.8; sunLight.color.set(0xfff4d6);
    ambientLight.intensity = 0.85; ambientLight.color.set(0xcfe8ff);
    hemiLight.intensity = 0.5;
    sunMesh.visible = true; sunGlow.visible = true;
    moon.visible = false; stars.visible = false;
  }
  dayNightBtn.textContent = night ? '☀️' : '🌙';
}
dayNightBtn.addEventListener('click', () => setDayNight(!isNight));

// ============ 背景音乐（海浪白噪音） ============
const musicBtn = document.getElementById('musicBtn');
let audioCtx = null, musicOn = false, musicGain = null;
function initMusic() {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const len = audioCtx.sampleRate * 6;
  const buffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const noise = audioCtx.createBufferSource();
  noise.buffer = buffer; noise.loop = true;
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass'; filter.frequency.value = 320; filter.Q.value = 0.6;
  musicGain = audioCtx.createGain(); musicGain.gain.value = 0;
  const lfo = audioCtx.createOscillator(); lfo.frequency.value = 0.1;
  const lfoGain = audioCtx.createGain(); lfoGain.gain.value = 0.07;
  lfo.connect(lfoGain); lfoGain.connect(musicGain.gain);
  noise.connect(filter); filter.connect(musicGain); musicGain.connect(audioCtx.destination);
  noise.start(); lfo.start();
}
musicBtn.addEventListener('click', () => {
  if (!audioCtx) initMusic();
  musicOn = !musicOn;
  const t = audioCtx.currentTime;
  musicGain.gain.cancelScheduledValues(t);
  musicGain.gain.linearRampToValueAtTime(musicOn ? 0.16 : 0, t + 0.8);
  musicBtn.textContent = musicOn ? '🔊' : '🔇';
});

// ============ 动画循环 ============
const clock = new THREE.Clock();
const labelWorld = new THREE.Vector3();
function animate() {
  const t = clock.getElapsedTime();
  controls.update();

  // 海洋波浪
  const pos = oceanVerts;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i);
    pos.setZ(i, Math.sin(x * 0.18 + t * 1.2) * 0.4 + Math.cos(y * 0.18 + t * 1.5) * 0.4);
  }
  pos.needsUpdate = true;
  ocean.rotation.z = Math.sin(t * 0.25) * 0.012;

  // 人物浮动 + 物品微动
  character.position.y = 1.9 + Math.sin(t * 1.8) * 0.08;
  character.rotation.y = Math.sin(t * 0.8) * 0.25;
  book.rotation.y = Math.sin(t * 0.6) * 0.12;
  phone.rotation.y = Math.sin(t * 0.7 + 1) * 0.15;
  qiushui.position.y = 2.0 + Math.sin(t * 1.5 + 2) * 0.07;
  qiushui.rotation.y = Math.sin(t * 0.9 + 1) * 0.3;

  // 树微摆
  sakura.rotation.z = Math.sin(t * 0.5) * 0.02;
  palm.rotation.z = Math.sin(t * 0.6 + 1) * 0.03;

  // 云朵漂移
  clouds.forEach((c, i) => { c.position.x += Math.sin(t * 0.1 + i) * 0.004; });

  // 帆船起伏
  boat.position.y = -0.2 + Math.sin(t * 1.1) * 0.12;
  boat.rotation.z = Math.sin(t * 0.9) * 0.06;

  // 海鸥绕飞
  birds.forEach((b, i) => {
    const a = t * 0.4 + i * 2.1;
    b.position.x = Math.cos(a) * (16 + i * 3);
    b.position.z = Math.sin(a) * (14 + i * 3);
    b.position.y = 9 + i * 1.5 + Math.sin(t * 1.5 + i) * 1.2;
    b.rotation.y = -a + Math.PI / 2;
  });

  // 樱花飘落
  const p = petalGeo.attributes.position.array;
  for (let i = 0; i < petalCount; i++) {
    p[i * 3 + 1] -= 0.03;
    p[i * 3] += Math.sin(t + i) * 0.004;
    if (p[i * 3 + 1] < -1) { p[i * 3 + 1] = 26 + Math.random() * 6; p[i * 3] = (Math.random() - 0.5) * 44; p[i * 3 + 2] = (Math.random() - 0.5) * 44; }
  }
  petalGeo.attributes.position.needsUpdate = true;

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
