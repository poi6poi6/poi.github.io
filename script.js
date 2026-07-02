const galleryItems = [
  { src: "assets/media/image11.png", title: "AI 图像作品与动态化基础", size: "wide" },
  { src: "assets/media/image8.png", title: "角色视觉与场景构图", size: "tall" },
  { src: "assets/media/image14.png", title: "GK 模型原画设计", size: "tall" },
  { src: "assets/media/image15.jpeg", title: "WF 参展相关视觉", size: "tall" },
  { src: "assets/media/image16.png", title: "模型制作证明", size: "tall" },
  { src: "assets/media/image17.jpg", title: "模型展示图", size: "tall" },
  { src: "assets/media/image18.png", title: "PS 人工修复前后展示", size: "wide" },
  { src: "assets/media/image19.png", title: "肢体修复与细节精修", size: "" },
  { src: "assets/media/image20.png", title: "背景修复流程", size: "wide" },
  { src: "assets/media/image21.png", title: "修复后画面展示", size: "" },
  { src: "assets/media/image24.jpeg", title: "商业落地视觉 A", size: "tall" },
  { src: "assets/media/image25.jpeg", title: "商业落地视觉 B", size: "tall" },
];

const moreAiItems = [
  { src: "assets/media/image28.png", title: "更多 AI 图像作品 A" },
  { src: "assets/media/image29.jpeg", title: "更多 AI 图像作品 B" },
  { src: "assets/media/image30.jpeg", title: "更多 AI 图像作品 C" },
  { src: "assets/media/image31.jpeg", title: "更多 AI 图像作品 D" },
  { src: "assets/media/image32.png", title: "更多 AI 图像作品 E" },
  { src: "assets/media/image33.png", title: "更多 AI 图像作品 F" },
];

const archiveItems = [
  {
    title: "首屏定位",
    body: "以 AI 创意内容、自媒体运营、模型测试与工作流搭建作为作品集第一层信息，快速建立个人能力定位。",
  },
  {
    title: "平台入口",
    body: "集中展示 B站、Pixiv 与 X 外链入口，方便访问视频作品、插画作品与 AI 创意内容动态。",
  },
  {
    title: "核心数据",
    body: "展示 X 粉丝、X 浏览量、原创内容数量与 Bilibili 播放量，作为传播效果与内容规模的快速证明。",
  },
  {
    title: "自媒体运营",
    body: "X 个人账号专注 AI 创意内容分享，135000+ 粉丝，浏览量超过 100000000+，覆盖全球创作者用户。",
  },
  {
    title: "AIGC 能力",
    body: "数据科学硕士方向，覆盖机器学习、深度学习、自然语言处理，以及 Stable Diffusion、ComfyUI、LoRA 等工作流。",
  },
  {
    title: "视频与图文",
    body: "以 AI 图像为基础生成动态壁纸与短视频内容，实现从视觉创作到社媒传播的正向循环。",
  },
  {
    title: "精选作品展示",
    body: "集中呈现 AI 原画、GK 模型原画、商业级视觉产出、背景修复与肢体精修等代表作品。",
  },
  {
    title: "更多 AI 图像作品",
    body: "将更多 AIGC 图像作品整理成横向滚动播放区域，便于连续浏览不同角色、构图、质感与风格方向。",
  },
  {
    title: "AutoDS",
    body: "Multi-Agent Automated Data Science Pipeline，负责系统架构选择、Feature Engineering agent 与 Verification agent 的设计实现。",
  },
  {
    title: "AutoDS 技术亮点",
    body: "展示 Planner Agent、Data Cleaning、Feature Engineering 与 Verification Agent 的模块化流程和可解释交付能力。",
  },
  {
    title: "Living Voice",
    body: "RAG 驱动历史人物对话系统，负责后端检索生成、prompt engineering 与技术验证。",
  },
  {
    title: "商业落地质量",
    body: "具备成熟 AI 创作工作流，能从概念构想到最终成品产出商品级质量视觉作品。",
  },
  {
    title: "Bilibili 运营",
    body: "截至 2026 年 1 月 13 日，账号历史累计播放量突破 75.3 万，沉淀精准粉丝 4 万。",
  },
  {
    title: "后续扩展",
    body: "网页已按模块化结构组织，后续可以继续追加项目、替换作品、补充平台数据或加入新的交互展示。",
  },
  {
    title: "Reference",
    body: "图片均为 AI 产出，建模以及模型制作仅做证明。",
  },
];

const galleryGrid = document.querySelector("#galleryGrid");
const moreAiTrack = document.querySelector("#moreAiTrack");
const archiveList = document.querySelector("#archiveList");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("p");
const closeButton = lightbox.querySelector(".close");

galleryGrid.innerHTML = galleryItems
  .map(
    (item) => `
      <article class="gallery-item ${item.size}">
        <button class="gallery-button" type="button" data-src="${item.src}" data-title="${item.title}">
          <img src="${item.src}" alt="${item.title}" loading="lazy" />
        </button>
        <span class="caption">${item.title}</span>
      </article>
    `
  )
  .join("");

moreAiTrack.innerHTML = [...moreAiItems, ...moreAiItems]
  .map(
    (item) => `
      <article class="carousel-item">
        <button class="gallery-button" type="button" data-src="${item.src}" data-title="${item.title}">
          <img src="${item.src}" alt="${item.title}" loading="lazy" />
        </button>
        <span class="caption">${item.title}</span>
      </article>
    `
  )
  .join("");

archiveList.innerHTML = archiveItems
  .map(
    (item, index) => `
      <article class="archive-card">
        <span>MODULE ${String(index + 1).padStart(2, "0")}</span>
        <h3>${item.title}</h3>
        <p>${item.body}</p>
      </article>
    `
  )
  .join("");

function openLightbox(event) {
  const button = event.target.closest(".gallery-button");
  if (!button) return;

  lightboxImage.src = button.dataset.src;
  lightboxImage.alt = button.dataset.title;
  lightboxCaption.textContent = button.dataset.title;
  lightbox.showModal();
}

galleryGrid.addEventListener("click", openLightbox);
moreAiTrack.addEventListener("click", openLightbox);

closeButton.addEventListener("click", () => {
  lightbox.close();
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});
