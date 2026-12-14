import { motion, useReducedMotion } from 'framer-motion'

// ========== CUSTOM SVG ICONS ==========
const LightbulbIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
  </svg>
)

const ZapIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>
  </svg>
)

const RocketIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16 8l2-2"/>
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

const BranchIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 3v12m0 0a3 3 0 100 6 3 3 0 000-6zm12-6a3 3 0 100-6 3 3 0 000 6zm0 0a9 9 0 01-9 9"/>
  </svg>
)

const reasons = [
  {
    icon: LightbulbIcon,
    title: 'Clean UI',
    description: 'I design pixel-perfect, modern interfaces that are visually appealing and easy to navigate.',
    color: 'from-purple-500 to-pink-500',
    tags: ['HTML', 'CSS', 'Modern UI'],
  },
  {
    icon: ZapIcon,
    title: 'Responsive Design',
    description: 'Every project I build works flawlessly across all devices - mobile, tablet, and desktop.',
    color: 'from-cyan-500 to-blue-500',
    tags: ['Mobile', 'Tablet', 'Desktop'],
  },
  {
    icon: RocketIcon,
    title: 'React Development',
    description: 'I create dynamic, interactive web apps using modern React with smooth animations.',
    color: 'from-purple-500 to-cyan-500',
    tags: ['React', 'JavaScript'],
  },
  {
    icon: AndroidAppIcon,
    title: 'Android App Development',
    description: 'I build user-friendly mobile apps with Kotlin, Jetpack Compose and Flutter, using Firebase for backend services.',
    color: 'from-emerald-500 to-teal-500',
    tags: ['Kotlin', 'Flutter', 'Firebase'],
  },
  {
    icon: BrainIcon,
    title: 'AI Development',
    description: 'I build AI-powered solutions with Python, using TensorFlow, Keras and Flask to turn ideas into smart features.',
    color: 'from-fuchsia-500 to-purple-500',
    tags: ['Python', 'TensorFlow', 'Flask'],
  },
  {
    icon: BranchIcon,
    title: 'Organized Workflow',
    description: 'I manage my code with Git and GitHub, keeping projects structured, trackable and easy to maintain.',
    color: 'from-blue-500 to-indigo-500',
    tags: ['Git', 'GitHub'],
  },
]

export default function WhyHireMe() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative z-10 py-16 md:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '60px' }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto mb-6 rounded-full"
          />
          <h2 className="font-poppins text-3xl md:text-4xl font-bold mb-4">
            Why <span className="gradient-text">Hire Me?</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Web, Android and AI skills brought together to build complete, user-friendly products
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">
          {reasons.map((reason, index) => (
            <motion.article
              key={reason.title}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.15, ease: 'easeOut' }}
              className="h-full"
            >
              <div className="group relative h-full flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6 sm:p-7 shadow-xl shadow-black/30 transition duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-2xl">
                {/* Top accent line and soft glow */}
                <span className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${reason.color}`} />
                <span className={`pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-gradient-to-br ${reason.color} opacity-10 blur-3xl transition-opacity duration-500 group-hover:opacity-25`} />

                <div className={`relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${reason.color} mb-5 shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                  <reason.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="relative font-poppins font-semibold text-lg mb-2 text-white">
                  {reason.title}
                </h3>

                <p className="relative text-gray-400 text-sm leading-relaxed mb-5 flex-grow">
                  {reason.description}
                </p>

                <ul className="relative flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {reason.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}