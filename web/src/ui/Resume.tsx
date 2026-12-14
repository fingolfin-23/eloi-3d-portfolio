import { motion } from 'framer-motion'

import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'



// 履历数据（双语）。英文为译稿，可按需润色。
interface ResumeGroup {
  heading?: string
  logo?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}

const PERSONAL_RESUME: { title: string; entries: ResumeEntry[] } = {
  title: 'Résumé',
  entries: [
    {
      period: '2025 – 2027 (Expected)',
      place: 'INTI International College Subang',
      role: 'Diploma in Computer Science',
      points: [
        'Subang Jaya, Selangor, Malaysia',
        'Focused on software development, intelligent systems and cybersecurity',
      ],
    },
    {
      period: '2025 – Present',
      place: 'Academic Achievements',
      role: 'Academic Excellence',
      points: [
        'CGPA: 3.55 / 4.00',
        "Dean's Honor Roll",
        '47 credit hours completed',
      ],
    },
    {
      period: '2025 – Present',
      place: 'Technical Skills',
      role: 'Software Development & Technology',
      points: [
        'Programming: Python, Java, C++, PHP',
        'Web Development: HTML, CSS, JavaScript',
        'Databases: MySQL, Oracle SQL, SQLite',
        'Mobile Development: Flutter',
        'Version Control: Git and GitHub',
        'API Integration: REST APIs and Postman',
      ],
    },
    {
      period: '2026',
      place: 'Selected Projects',
      role: 'Academic & Personal Development',
      groups: [
        {
          heading: 'Fowlboys',
          sub: 'Full-stack Web & Mobile Application',
          items: [
            'Restaurant management and reservation system',
            'Admin dashboard and Flutter mobile application',
          ],
        },
        {
          heading: 'Moodify',
          sub: 'Intelligent Music Recommendation System',
          items: [
            'Mood-based recommendations using fuzzy logic',
          ],
          link: 'https://moodify-rho-ochre.vercel.app/',
        },
        {
          heading: 'API Health Monitor',
          sub: 'Python Personal Project',
          items: [
            'API availability monitoring and database integration',
            'Currently in development',
          ],
        },
      ],
    },
    {
      period: '2026 – Present',
      place: 'Professional Development',
      role: 'AI, Automation & Software Engineering',
      points: [
        'n8n Level 1 (N8N101) Certification',
        'Workflow automation and API integration',
        'Exploring AI-powered applications',
        'Continuous learning in software development',
      ],
    },
  ],
}

const RESUME: Record<'en' | 'zh', { title: string; entries: ResumeEntry[] }> = {
  en: PERSONAL_RESUME,
  zh: PERSONAL_RESUME,
}

const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading = group.link ? (
    <a
      className="about-link"
      href={group.link}
      target="_blank"
      rel="noopener noreferrer"
    >
      {group.heading}
    </a>
  ) : (
    <span>{group.heading}</span>
  )
  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
