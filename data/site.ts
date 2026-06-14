export const site = {
  brand: {
    name: "YSY",
  },
  avatar: {
    src: "/images/ysy-avatar.png",
    alt: {
      zh: "YSY 的女性动漫头像",
      en: "Anime-style portrait avatar of YSY",
    },
  },
  links: {
    github: {
      label: "GitHub",
      href: "https://github.com/ysygpt0128-art",
      display: "github.com/ysygpt0128-art",
    },
  },
  socials: [
    {
      id: "x",
      label: "X",
      href: "",
      enabled: false,
    },
    {
      id: "bilibili",
      label: "Bilibili",
      href: "",
      enabled: false,
    },
    {
      id: "xiaohongshu",
      label: "Xiaohongshu",
      href: "",
      enabled: false,
    },
  ],
  projects: [
    {
      name: "pet_care",
      repo: "ysygpt0128-art/pet_care",
      href: "https://github.com/ysygpt0128-art/pet_care",
    },
  ],
  locales: {
    zh: {
      meta: {
        title: "YSY | 水凝胶专家 / 材料学博士",
        description:
          "YSY 是一位水凝胶专家与材料学博士，连接材料科学、AI 工具与高质量创作。",
      },
      languageLabel: "中文",
      nav: {
        signal: "Personal Brand",
      },
      hero: {
        eyebrow: "Hydrogel Materials · AI Tools · Open Source",
        role: "水凝胶专家 / 材料学博士",
        headline: "YSY",
        summary:
          "把材料科学的严谨、AI 工具的效率和创作者表达连接起来。",
        primaryAction: "关注 GitHub",
        secondaryAction: "查看开源项目",
      },
      cards: [
        {
          id: "identity",
          icon: "sparkle",
          label: "01",
          title: "我是谁",
          body: "材料学博士，长期关注水凝胶与先进材料，把科研判断转化为清晰、可传播的表达。",
        },
        {
          id: "focus",
          icon: "atom",
          label: "02",
          title: "我做什么",
          body: "围绕材料科学、AI 辅助工作流和高质量内容创作，构建更高效的知识生产方式。",
        },
        {
          id: "project",
          icon: "code",
          label: "Open Source",
          title: "开源项目",
          body: "pet_care 是当前公开项目入口，用轻量代码实践真实场景中的产品想法。",
        },
        {
          id: "follow",
          icon: "github",
          label: "Follow",
          title: "在哪里关注我",
          body: "GitHub 是当前主要更新入口，后续平台可以直接在 data/site.ts 中开启。",
        },
      ],
      metrics: [
        { value: "Hydrogel", label: "核心研究方向" },
        { value: "PhD", label: "材料学背景" },
        { value: "Open", label: "公开构建" },
      ],
      footer: "Built as a minimal personal signal for YSY.",
    },
    en: {
      meta: {
        title: "YSY | Hydrogel Expert / PhD in Materials Science",
        description:
          "YSY is a hydrogel expert and materials science PhD connecting research, AI tooling, and high-quality creator work.",
      },
      languageLabel: "EN",
      nav: {
        signal: "Personal Brand",
      },
      hero: {
        eyebrow: "Hydrogel Materials · AI Tools · Open Source",
        role: "Hydrogel Expert / PhD in Materials Science",
        headline: "YSY",
        summary:
          "I connect rigorous materials science with practical AI tooling and creator-grade communication.",
        primaryAction: "Follow on GitHub",
        secondaryAction: "View open source",
      },
      cards: [
        {
          id: "identity",
          icon: "sparkle",
          label: "01",
          title: "Who I Am",
          body: "A materials science PhD focused on hydrogels and advanced materials, translating research judgment into clear public signals.",
        },
        {
          id: "focus",
          icon: "atom",
          label: "02",
          title: "What I Do",
          body: "I work across materials science, AI-assisted workflows, and polished creator output to build a sharper knowledge engine.",
        },
        {
          id: "project",
          icon: "code",
          label: "Open Source",
          title: "Open Project",
          body: "pet_care is the current public project entry, a lightweight code path for testing product ideas in real scenarios.",
        },
        {
          id: "follow",
          icon: "github",
          label: "Follow",
          title: "Where to Follow",
          body: "GitHub is the main update channel for now. More platforms can be enabled directly in data/site.ts.",
        },
      ],
      metrics: [
        { value: "Hydrogel", label: "Research focus" },
        { value: "PhD", label: "Materials science" },
        { value: "Open", label: "Building in public" },
      ],
      footer: "Built as a minimal personal signal for YSY.",
    },
  },
} as const;

export type Locale = keyof typeof site.locales;
