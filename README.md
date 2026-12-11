# 秦明蕊 · 个人作品集网站

> 产品设计 · 非遗蓝染当代转译 · 技术 + 艺术 + 文化

纯静态网站（HTML / CSS / JavaScript），无构建步骤，可直接部署到 GitHub Pages。

## 在线访问

https://alive-qqf.github.io/qin-mingrui-portfolio/

## 目录结构

```
├── index.html          # 主页面
├── styles.css          # 样式（Y2K / 数字拼贴风格）
├── script.js           # 交互（菜单 / 分类卡片 / 详情弹层 / 灯箱 / 回到顶部）
├── assets/
│   └── works/          # 四类作品图片（每类 1.jpg ~ N.jpg）
│       ├── poster/     # 工作海报设计（8 张）
│       ├── spoon/      # 手工雕刻木勺（10 张）
│       ├── dye/        # 扎染（31 张）
│       └── statue/     # 静态石膏像（9 张）
└── README.md
```

## 页面结构

- **首屏**：个人设计定位
- **关于我**：个人陈述 + 三大设计原则
- **作品集**：四类作品分类卡片，点击进入详情弹层（缩略图网格 + 制作过程 + 点开大图）
- **设计过程**：用户洞察 / 草图与交互 / 关键参数 / 调试记录 + 四维价值
- **简历**：教育 / 工作 / 技能 / 奖项
- **联系**：邮箱、电话、所在地

## 添加 / 修改作品

作品数据集中在 `script.js` 顶部的 `WORKS` 数组：

```js
{ id: 'poster', num: '01', title: '工作海报设计', en: 'POSTER DESIGN', count: 8,
  desc: '...', process: '...' }
```

- `id` 对应 `assets/works/<id>/` 目录名
- `count` 为该分类图片数量，图片按 `1.jpg`、`2.jpg`… 命名
- 新增一类：新建目录 + 图片，再在 `WORKS` 里加一项即可

## 本地预览

直接用浏览器打开 `index.html`，或在目录下运行：

```bash
python -m http.server 8000
# 访问 http://localhost:8000
```

## 部署到 GitHub Pages

1. 新建公开仓库，将本目录文件上传到根目录
2. `Settings → Pages → Build and deployment → Source 选 Deploy from a branch → main / (root)`
3. 保存后几分钟即可通过 `https://<用户名>.github.io/<仓库名>/` 访问
