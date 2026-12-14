import { motion, useReducedMotion } from 'framer-motion'

// ========== CUSTOM SVG ICONS ==========
const CodeIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-4 3 4 3m8-6l4 3-4 3M13 6l-2 12"/>
  </svg>
)

const AndroidAppIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18v-6a6 6 0 0112 0v6H6zm2-13l1.5 2m6.5-2l-1.5 2M9.5 12h.01m4.99 0h.01"/>
  </svg>
)

const BrainIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 006 0V7a3 3 0 00-3-3zm6 0a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-6 0"/>
  </svg>
)

const ResponsiveIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>
  </svg>
)

// ========== TECHNOLOGY LOGOS ==========
const logo = (name, type = 'original') =>
  `https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/${name}/${name}-${type}.svg`

// ========== SKILLS DATA ==========
const skillGroups = [
  {
    title: 'Web Development',
    description: 'Responsive, modern websites',
    icon: CodeIcon,
    accent: 'from-purple-500 to-cyan-500',
    text: 'text-cyan-300',
    skills: [
      { name: 'HTML', image: logo('html5') },
      { name: 'CSS', image: logo('css3') },
      { name: 'JavaScript', image: logo('javascript') },
      { name: 'React', image: logo('react') },
      { name: 'Git', image: logo('git') },
      { name: 'GitHub', image: logo('github'), invert: true },
      { name: 'Responsive', icon: ResponsiveIcon },
    ],
  },
  {
    title: 'Android App Development',
    description: 'Native and cross-platform apps',
    icon: AndroidAppIcon,
    accent: 'from-emerald-500 to-teal-500',
    text: 'text-emerald-300',
    skills: [
      { name: 'Kotlin', image: logo('kotlin') },
      { name: 'Jetpack Compose', image: logo('jetpackcompose') },
      { name: 'Flutter', image: logo('flutter') },
      { name: 'Dart', image: logo('dart') },
      { name: 'Firebase', image: logo('firebase') },
      { name: 'Android Studio', image: logo('androidstudio') },
    ],
  },
  {
    title: 'AI Development',
    description: 'Machine learning powered solutions',
    icon: BrainIcon,
    accent: 'from-fuchsia-500 to-purple-500',
    text: 'text-fuchsia-300',
    skills: [
      { name: 'Python', image: logo('python') },
      { name: 'TensorFlow', image: logo('tensorflow') },
      { name: 'Keras', image: logo('keras') },
      { name: 'Flask', image: logo('flask'), invert: true },
    ],
  },
]

// ========== CATEGORY ROW ==========
function SkillGroup({ group, index }) {
  const reduceMotion = useReducedMotion()
  const GroupIcon = group.icon

  return (
    <motion.article
      initial={{ opacity: 0, y: reduceMotion ? 0 : 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-xl shadow-black/30 lg:grid lg:grid-cols-[280px_1fr]"
    >
      {/* Category */}
      <div className="relative flex items-center gap-4 p-5 sm:p-7 border-b lg:border-b-0 lg:border-r border-white/10 bg-white/[0.02]">
        <span className={`absolute left-0 inset-y-0 w-[3px] bg-gradient-to-b ${group.accent}`} />
        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${group.accent} text-white shadow-lg`}>
          <GroupIcon className="w-6 h-6" />
        </span>
        <div className="min-w-0">
          <h3 className="font-poppins text-base sm:text-lg font-semibold leading-snug text-white">{group.title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-400">{group.description}</p>
        </div>
      </div>

      {/* Skills */}
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 content-center gap-3 p-4 sm:p-6">
        {group.skills.map(({ name, image, icon: Icon, invert }) => (
          <li
            key={name}
            className="group flex flex-col sm:flex-row items-center gap-2 sm:gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-4 sm:py-3 text-center sm:text-left transition duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.08] hover:shadow-lg hover:shadow-black/40"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.07] transition-transform duration-300 group-hover:scale-110">
              {image ? (
                <img src={image} alt="" loading="lazy" className={`h-6 w-6 object-contain ${invert ? 'invert' : ''}`} />
              ) : (
                <Icon className="h-6 w-6 text-emerald-300" />
              )}
            </span>
            <span className="text-sm font-medium leading-snug text-gray-200">{name}</span>
          </li>
        ))}
      </ul>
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
        <div className="space-y-5 md:space-y-6">
          {skillGroups.map((group, index) => (
            <SkillGroup key={group.title} group={group} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}