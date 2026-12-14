// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}


const PERSONAL_WORKS: WorksLang = {
  title: 'Projects',
  closeLabel: 'Back',
  openLabel: 'Explore',
  hint: 'Keep scrolling',
  awardsLabel: 'Achievements',
  visitLabel: 'Visit project',
  detailPlaceholder: 'Project description',
  phImageLabel: 'Project preview',
  phButtonLabel: 'View project',
  countLabel: (n) => `${n} ${n === 1 ? 'project' : 'projects'}`,

  sections: [
    {
      id: 'ad',
      no: '01',
      title: 'Web & Mobile Development',
      tagline: 'Full-stack development',
      items: [
        {
          name: 'Fowlboys',
          meta: 'Restaurant Web & Mobile Application',
          tags: ['PHP', 'MySQL', 'Flutter', 'REST API'],
          slug: 'fowlboys',
        },
      ],
      footer: 'PHP · MySQL · Flutter · MVC Architecture',
    },

    {
      id: 'maker',
      no: '02',
      title: 'AI & Intelligent Systems',
      tagline: 'Artificial intelligence and machine learning',
      items: [
        {
          name: 'Moodify',
          meta: 'Intelligent Music Recommendation System',
          tags: ['AI', 'Fuzzy Logic', 'Web Application'],
          slug: 'moodify',
          link: 'https://moodify-rho-ochre.vercel.app/',
        },
        {
          name: 'Animal Image Classifier',
          meta: 'Image Classification Learning Project',
          tags: ['Python', 'PyTorch', 'Flask'],
          slug: 'animal-classifier',
        },
      ],
      footer: 'Artificial Intelligence · Fuzzy Logic · Machine Learning',
    },

    {
      id: 'product',
      no: '03',
      title: 'Automation & APIs',
      tagline: 'Integrations and practical automation',
      items: [
        {
          name: 'API Health Monitor',
          meta: 'Personal Project — In Development',
          tags: ['Python', 'SQLite', 'REST API'],
          slug: 'api-health-monitor',
        },
      ],
      footer: 'Python · REST APIs · SQLite · Automation',
    },

    {
      id: 'graphics',
      no: '04',
      title: 'Learning & Certifications',
      tagline: 'Continuous professional development',
      items: [
        {
          name: 'n8n Level 1 Certification',
          meta: 'Workflow Automation',
          tags: ['n8n', 'Automation', 'API Integration'],
          slug: 'n8n-certification',
        },
        {
          name: 'Git & GitHub',
          meta: 'Version Control Learning Project',
          tags: ['Git', 'GitHub', 'Version Control'],
          slug: 'git-practice',
        },
      ],
      footer: 'Git · GitHub · n8n · Postman',
    },
  ],
}

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  en: PERSONAL_WORKS,
  zh: PERSONAL_WORKS,
}


// 板块配图（横向画廊每张卡片左侧的整高封面）。放到 public/works/covers/ 下。
// 缺图时左栏用大编号渐变占位，放入图片后自动点亮。
export const SECTION_COVERS: Record<string, string> = {
  ad: `${import.meta.env.BASE_URL}works/covers/fowlboys.jpg`,
  maker: `${import.meta.env.BASE_URL}works/covers/modify.png`,
  product: `${import.meta.env.BASE_URL}works/covers/Automation.png`,
  graphics: `${import.meta.env.BASE_URL}works/covers/n8n-certificate.png`,
}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
