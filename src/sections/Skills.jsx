import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'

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
    accent: 'from-purple-400 to-cyan-400',
    skills: [
      { icon: HTMLIcon, name: 'HTML', color: 'from-orange-500 to-red-500' },
      { icon: CSSIcon, name: 'CSS', color: 'from-blue-500 to-cyan-500' },
      { icon: JSIcon, name: 'JavaScript', color: 'from-yellow-500 to-amber-500' },
      { icon: ReactIcon, name: 'React', color: 'from-cyan-500 to-purple-500' },
      { icon: GitIcon, name: 'Git', color: 'from-orange-600 to-red-600' },
      { icon: GitHubIcon, name: 'GitHub', color: 'from-gray-500 to-gray-700' },
      { icon: ResponsiveIcon, name: 'Responsive', color: 'from-green-500 to-emerald-500' },
    ],
  },
  {
    title: 'Android App Development',
    accent: 'from-emerald-400 to-cyan-400',
    skills: [
      { icon: CodeIcon, name: 'Kotlin', color: 'from-purple-500 to-fuchsia-500' },
      { icon: LayersIcon, name: 'Jetpack Compose', color: 'from-emerald-500 to-teal-500' },
      { icon: PhoneIcon, name: 'Flutter', color: 'from-sky-500 to-blue-600' },
      { icon: TargetIcon, name: 'Dart', color: 'from-cyan-500 to-blue-500' },
      { icon: FlameIcon, name: 'Firebase', color: 'from-amber-500 to-orange-600' },
      { icon: AndroidAppIcon, name: 'Android Studio', color: 'from-green-500 to-emerald-600' },
    ],
  },
  {
    title: 'AI Development',
    accent: 'from-pink-400 to-purple-400',
    skills: [
      { icon: PythonIcon, name: 'Python', color: 'from-blue-500 to-indigo-500' },
      { icon: BrainIcon, name: 'TensorFlow', color: 'from-orange-500 to-amber-500' },
      { icon: NetworkIcon, name: 'Keras', color: 'from-rose-500 to-pink-600' },
      { icon: ServerIcon, name: 'Flask', color: 'from-slate-500 to-slate-700' },
    ],
  },
]

// ========== 3D GLASS CARD ==========
function GlassSkillCard({ icon: Icon, name, color, index }) {
  const reduceMotion = useReducedMotion()
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const spring = { stiffness: 200, damping: 20 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), spring)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), spring)

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const resetTilt = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.li
      initial={{ opacity: 0, y: 30, rotateX: reduceMotion ? 0 : -35 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: 'easeOut' }}
      style={{ transformPerspective: 800 }}
      className="w-[calc(50%-0.375rem)] sm:w-36 lg:w-[8.75rem]"
    >
      <div className="h-full" style={{ perspective: 800 }} onPointerMove={handlePointerMove} onPointerLeave={resetTilt}>
        <motion.div
          style={{ rotateX, rotateY }}
          whileHover={reduceMotion ? undefined : { y: -6 }}
          className="group relative h-full flex flex-col items-center gap-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-xl px-3 py-5 shadow-lg shadow-black/30 transition-[border-color,box-shadow] duration-300 hover:border-white/30 hover:shadow-xl hover:shadow-purple-500/20"
        >
          {/* Glass shine */}
          <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent" />
          <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-all duration-700 group-hover:left-[150%]" />

          <motion.span
            animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: index * 0.2 }}
            className={`relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${color} text-white shadow-lg shadow-black/40 ring-1 ring-white/20`}
          >
            <Icon className="w-6 h-6" />
          </motion.span>

          <span className="relative text-center text-sm font-medium text-gray-200">{name}</span>
        </motion.div>
      </div>
    </motion.li>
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
        <div className="space-y-8 md:space-y-10">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-3xl border border-white/10 bg-white/[0.02] p-3 sm:p-6 md:p-8 shadow-2xl shadow-black/20"
            >
              <div className="flex flex-col items-center mb-6">
                <h3 className="font-poppins text-lg sm:text-xl font-semibold text-white text-center">
                  {group.title}
                </h3>
                <span className={`mt-2 h-0.5 w-12 rounded-full bg-gradient-to-r ${group.accent}`} />
              </div>

              <ul className="flex flex-wrap justify-center gap-3 sm:gap-4">
                {group.skills.map((skill, index) => (
                  <GlassSkillCard key={skill.name} {...skill} index={index} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}