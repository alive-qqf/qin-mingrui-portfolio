// 个人作品集交互脚本 —— 原生 JS，无依赖

// ---------- 作品分类数据（图片命名 1.jpg ~ N.jpg，位于 assets/works/<id>/） ----------
const WORKS = [
  {
    id: 'poster', num: '01', title: '工作海报设计', en: 'POSTER DESIGN', count: 8,
    desc: '在职期间的海报与宣传物料设计，涵盖品牌视觉、活动主视觉与社交媒体海报。',
    process: '从需求沟通、创意构思到版式设计、定稿输出，注重信息层级、色彩搭配与视觉节奏。'
  },
  {
    id: 'spoon', num: '02', title: '手工雕刻木勺', en: 'HAND-CARVED SPOON', count: 10,
    desc: '木工手作练习，从选料、塑形到打磨成型，感受材料与工具之间的对话。',
    process: '选料 → 粗坯切割 → 雕刻塑形 → 打磨 → 上油养护。'
  },
  {
    id: 'dye', num: '03', title: '扎染', en: 'INDIGO TIE-DYE', count: 31,
    desc: '非遗蓝染的当代转译，以植物浸染与手工扎结为核心，让传统工艺融入日常。',
    process: '染料浓度 1:10、浸染 10 分钟；通过扎结松紧与浸染时长控制靛蓝渗透层次，探索肌理与纹样的可能性。'
  },
  {
    id: 'statue', num: '04', title: '静态石膏像', en: 'PLASTER STUDY', count: 9,
    desc: '石膏像写生与造型基础训练，锻炼对形体、明暗与空间关系的观察与表现。',
    process: '构图起形 → 铺大关系 → 深入刻画 → 整体调整。'
  }
];

// ---------- 移动端菜单 ----------
const menuBtn = document.getElementById('menuBtn');
const nav = document.querySelector('.nav');
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// ---------- 滚动进入动画 ----------
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => observer.observe(el));
} else {
  reveals.forEach(el => el.classList.add('in'));
}

// ---------- 图片灯箱 ----------
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = '<button class="lb-close" aria-label="关闭">✕</button><img class="lb-img" alt="">';
document.body.appendChild(lightbox);
const lbImg = lightbox.querySelector('.lb-img');
const openLb = (src, alt) => { lbImg.src = src; lbImg.alt = alt || ''; lightbox.classList.add('open'); document.body.style.overflow = 'hidden'; };
const closeLb = () => { lightbox.classList.remove('open'); document.body.style.overflow = ''; };
lightbox.querySelector('.lb-close').addEventListener('click', closeLb);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLb(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeLb(); closeWork(); } });

// ---------- 生成作品分类卡片 ----------
const worksGrid = document.getElementById('worksGrid');
if (worksGrid) {
  WORKS.forEach(w => {
    const card = document.createElement('a');
    card.className = 'work-cat-card reveal';
    card.href = '#' + w.id;
    card.innerHTML =
      '<img src="assets/works/' + w.id + '/1.jpg" alt="' + w.title + '" loading="lazy">' +
      '<div class="cat-cover">' +
        '<span class="cat-num">' + w.num + '</span>' +
        '<h3>' + w.title + '</h3>' +
        '<small>' + w.en + ' · ' + w.count + ' 张</small>' +
      '</div>';
    card.addEventListener('click', (e) => { e.preventDefault(); openWork(w); });
    worksGrid.appendChild(card);
    card.classList.add('in');
  });
}

// ---------- 作品详情弹层 ----------
const workOverlay = document.getElementById('workOverlay');
const ovNum = document.getElementById('ovNum');
const ovTitle = document.getElementById('ovTitle');
const ovEn = document.getElementById('ovEn');
const ovDesc = document.getElementById('ovDesc');
const ovGallery = document.getElementById('ovGallery');
const ovProcess = document.getElementById('ovProcess');

function openWork(w) {
  ovNum.textContent = w.num;
  ovTitle.textContent = w.title;
  ovEn.textContent = w.en;
  ovDesc.textContent = w.desc;
  ovProcess.textContent = w.process;
  ovGallery.innerHTML = '';
  for (let i = 1; i <= w.count; i++) {
    const img = document.createElement('img');
    img.src = 'assets/works/' + w.id + '/' + i + '.jpg';
    img.alt = w.title + ' 图 ' + i;
    img.loading = 'lazy';
    img.addEventListener('click', () => openLb(img.src, img.alt));
    img.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(img.src, img.alt); } });
    ovGallery.appendChild(img);
  }
  workOverlay.classList.add('open');
  workOverlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  workOverlay.scrollTop = 0;
}

function closeWork() {
  workOverlay.classList.remove('open');
  workOverlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.getElementById('overlayClose').addEventListener('click', closeWork);
workOverlay.addEventListener('click', (e) => { if (e.target === workOverlay) closeWork(); });

// ---------- 回到顶部按钮 ----------
const toTop = document.createElement('button');
toTop.className = 'to-top';
toTop.innerHTML = '↑';
toTop.setAttribute('aria-label', '回到顶部');
document.body.appendChild(toTop);
window.addEventListener('scroll', () => { toTop.classList.toggle('show', window.scrollY > 600); }, { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ---------- 平滑滚动 ----------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const id = anchor.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---------- 滚动时导航高亮 ----------
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav a');
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = '#' + entry.target.id;
        navLinks.forEach(a => a.style.color = a.getAttribute('href') === id ? '#1b2f6b' : '');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => sectionObserver.observe(s));
}

console.log('Portfolio loaded ✦');
