import { motion, useReducedMotion } from 'framer-motion'

// ========== CUSTOM SVG ICONS ==========
const HTMLIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
  </svg>
)

const CSSIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/>
  </svg>
)

const JSIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
  </svg>
)

const ReactIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 0v20m10-10H3m15-7l-7 7-7-7"/>
  </svg>
)

const GitIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"/>
  </svg>
)

const GitHubIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
)

const ResponsiveIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>
  </svg>
)

const CodeIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-4 3 4 3m8-6l4 3-4 3M13 6l-2 12"/>
  </svg>
)

const LayersIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5"/>
  </svg>
)

const PhoneIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6a2 2 0 012 2v14a2 2 0 01-2 2H9a2 2 0 01-2-2V5a2 2 0 012-2zm2 15h2"/>
  </svg>
)

const TargetIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a9 9 0 100 18 9 9 0 000-18zm0 5a4 4 0 100 8 4 4 0 000-8zm0 3.5v1"/>
  </svg>
)

const FlameIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a6 6 0 006-6c0-4-3.5-5.5-4-9-2 1.5-3 3.5-3 5.5-1-.5-1.8-1.6-2-2.8C7.3 10.2 6 12.4 6 15a6 6 0 006 6z"/>
  </svg>
)

const AndroidAppIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18v-6a6 6 0 0112 0v6H6zm2-13l1.5 2m6.5-2l-1.5 2M9.5 12h.01m4.99 0h.01"/>
  </svg>
)

const PythonIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2zm2 4l3 3-3 3m6 0h4"/>
  </svg>
)

const BrainIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 006 0V7a3 3 0 00-3-3zm6 0a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-6 0"/>
  </svg>
)

const NetworkIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 5a2 2 0 11-4 0 2 2 0 014 0zm0 14a2 2 0 11-4 0 2 2 0 014 0zm7-7a2 2 0 11-4 0 2 2 0 014 0zm7-7a2 2 0 11-4 0 2 2 0 014 0zm0 14a2 2 0 11-4 0 2 2 0 014 0zM6.5 6.5l4 4m-4 7l4-4m3-3l4-4m-4 7l4 4"/>
  </svg>
)

const ServerIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 4h14a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1zm0 10h14a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4a1 1 0 011-1zm3-7h.01M8 17h.01"/>
  </svg>
)

// ========== SKILLS DATA ==========
const skillGroups = [
  {
    title: 'Web Development',
    description: 'Responsive, modern websites',
    icon: CodeIcon,
    accent: 'from-purple-500 to-cyan-500',
    text: 'text-cyan-300',
    skills: [
      { icon: HTMLIcon, name: 'HTML' },
      { icon: CSSIcon, name: 'CSS' },
      { icon: JSIcon, name: 'JavaScript' },
      { icon: ReactIcon, name: 'React' },
      { icon: GitIcon, name: 'Git' },
      { icon: GitHubIcon, name: 'GitHub' },
      { icon: ResponsiveIcon, name: 'Responsive' },
    ],
  },
  {
    title: 'Android App Development',
    description: 'Native and cross-platform apps',
    icon: AndroidAppIcon,
    accent: 'from-emerald-500 to-teal-500',
    text: 'text-emerald-300',
    skills: [
      { icon: CodeIcon, name: 'Kotlin' },
      { icon: LayersIcon, name: 'Jetpack Compose' },
      { icon: PhoneIcon, name: 'Flutter' },
      { icon: TargetIcon, name: 'Dart' },
      { icon: FlameIcon, name: 'Firebase' },
      { icon: AndroidAppIcon, name: 'Android Studio' },
    ],
  },
  {
    title: 'AI Development',
    description: 'Machine learning powered solutions',
    icon: BrainIcon,
    accent: 'from-fuchsia-500 to-purple-500',
    text: 'text-fuchsia-300',
    skills: [
      { icon: PythonIcon, name: 'Python' },
      { icon: BrainIcon, name: 'TensorFlow' },
      { icon: NetworkIcon, name: 'Keras' },
      { icon: ServerIcon, name: 'Flask' },
    ],
  },
]

// ========== CATEGORY CARD ==========
function SkillGroup({ group, index }) {
  const reduceMotion = useReducedMotion()
  const GroupIcon = group.icon

  return (
    <motion.article
      initial={{ opacity: 0, y: reduceMotion ? 0 : 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
      className="h-full"
    >
      <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 sm:p-7 shadow-xl shadow-black/30 transition duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-2xl">
        {/* Top accent line and soft glow */}
        <span className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${group.accent}`} />
        <span className={`pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-gradient-to-br ${group.accent} opacity-10 blur-3xl transition-opacity duration-500 group-hover:opacity-25`} />

        {/* Header */}
        <div className="relative flex items-center gap-4 pb-5 mb-5 border-b border-white/10">
          <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${group.accent} text-white shadow-lg`}>
            <GroupIcon className="w-6 h-6" />
          </span>
          <div className="min-w-0">
            <h3 className="font-poppins text-base sm:text-lg font-semibold leading-snug text-white">{group.title}</h3>
            <p className="text-xs text-gray-400 mt-1">{group.description}</p>
          </div>
        </div>

        {/* Skills */}
        <ul className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
          {group.skills.map(({ icon: Icon, name }, skillIndex) => (
            <motion.li
              key={name}
              initial={{ opacity: 0, x: reduceMotion ? 0 : -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.2 + skillIndex * 0.06 }}
            >
              <div className="h-full flex flex-col sm:flex-row items-center gap-2 sm:gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-2 sm:px-3 py-3 sm:py-2.5 text-center sm:text-left transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.08]">
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 ${group.text}`}>
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-sm font-medium text-gray-200">{name}</span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.article>
  )
}

export default function Skills() {
  return (
    <section className="relative z-10 py-16 md:py-20 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '60px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto mb-6 rounded-full"
          />
          <h2 className="font-poppins text-3xl md:text-4xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-gray-400 max-w-md mx-auto">
            Technologies I use to build web applications, Android apps and AI solutions
          </p>
        </motion.div>

        {/* Skill Groups */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
          {skillGroups.map((group, index) => (
            <SkillGroup key={group.title} group={group} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}