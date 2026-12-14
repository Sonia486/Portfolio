import { useEffect, useState } from 'react'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import BackgroundAnimation from '../components/BackgroundAnimation'

const asset = (fileName) => `${import.meta.env.BASE_URL}images/${fileName}`

// ========== CUSTOM SVG ICONS ==========
const EyeIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
)

const DownloadIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
  </svg>
)

const XIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
)

const BriefcaseIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
)

const AwardIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
  </svg>
)

const SparklesIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
)

// ========== DATA (section wise) ==========
const sections = [
  {
    key: 'internships',
    heading: 'Internships',
    highlight: 'Completed',
    icon: AwardIcon,
    featured: true,
    items: [
      {
        id: 1,
        type: 'Certificate',
        title: 'Internship Completion Certificate',
        company: 'WebEra Solutions PK',
        date: 'Issued 27 Oct 2026',
        description: 'Completion certificate for the 6-week Front End Development Internship Program at WebEra Solutions PK.',
        image: asset('WeberaIntern.png'),
        fileName: 'WebEra-Internship-Certificate.png',
        gradient: 'from-teal-500 to-cyan-500',
        icon: AwardIcon,
      },
    ],
  },
  {
    key: 'offers',
    heading: 'Offer',
    highlight: 'Letters',
    icon: BriefcaseIcon,
    featured: false,
    items: [
      {
        id: 2,
        type: 'Offer Letter',
        title: 'Front End Development Intern',
        company: 'Auspify Technologies',
        date: '31 Aug 2026',
        description: 'Offer letter for the position of Front End Development Intern at Auspify Technologies.',
        image: asset('Auspifyoffer.png'),
        fileName: 'Auspify-Offer-Letter.png',
        gradient: 'from-purple-500 to-cyan-500',
        icon: BriefcaseIcon,
      },
      {
        id: 3,
        type: 'Offer Letter',
        title: 'Front-End Development Intern',
        company: 'WebEra Solutions PK',
        date: '15 Sep 2026',
        description: 'Six-week front-end development internship offer focused on HTML, CSS, JavaScript, Bootstrap and React.js.',
        image: asset('WebEraoffer.png'),
        fileName: 'WebEra-Offer-Letter.png',
        gradient: 'from-fuchsia-500 to-purple-600',
        icon: BriefcaseIcon,
      },
    ],
  },
  {
    key: 'interview',
    heading: 'Interview',
    highlight: 'Certificate',
    icon: SparklesIcon,
    featured: true,
    items: [
      {
        id: 4,
        type: 'AI Interview',
        title: 'Outstanding AI Interview Performance',
        company: 'micro1',
        date: '09 Dec 2026',
        description: 'Certificate for outstanding performance during micro1’s AI interview process.',
        image: asset('Micro1.png'),
        fileName: 'Micro1-AI-Interview-Certificate.png',
        gradient: 'from-amber-500 to-rose-500',
        icon: SparklesIcon,
      },
    ],
  },
]

// ========== SECTION HEADING ==========
function SectionHeading({ heading, highlight, icon: Icon }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: -60 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      style={{ transformPerspective: 800 }}
      className="flex items-center justify-center gap-3 sm:gap-5 mb-8 md:mb-10"
    >
      <span className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent to-purple-400" />

      <motion.span
        animate={{ rotateY: [0, 360] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        className="shrink-0 p-2 sm:p-3 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 text-white shadow-lg shadow-purple-500/30"
      >
        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
      </motion.span>

      <h2 className="font-poppins text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center">
        {heading} <span className="gradient-text">{highlight}</span>
      </h2>

      <span className="h-px flex-1 max-w-[140px] bg-gradient-to-l from-transparent to-cyan-400" />
    </motion.div>
  )
}

// ========== 3D TILT CARD ==========
function DocumentCard({ doc, featured, index, onView }) {
  const Icon = doc.icon
  const reduceMotion = useReducedMotion()

  // mouse position: 0 to 1
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  const spring = { stiffness: 150, damping: 18 }
  const maxTilt = reduceMotion ? 0 : featured ? 6 : 9

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [maxTilt, -maxTilt]), spring)
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-maxTilt, maxTilt]), spring)

  const glareX = useTransform(mouseX, [0, 1], ['0%', '100%'])
  const glareY = useTransform(mouseY, [0, 1], ['0%', '100%'])
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.14), transparent 55%)`

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set((event.clientX - rect.left) / rect.width)
    mouseY.set((event.clientY - rect.top) / rect.height)
  }

  const resetTilt = () => {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: 'easeOut' }}
      className="h-full"
    >
      <div className="h-full" style={{ perspective: 1200 }} onPointerMove={handlePointerMove} onPointerLeave={resetTilt}>
        <motion.article
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="relative h-full group"
        >
          {/* Glowing border */}
          <div className={`absolute -inset-0.5 rounded-3xl bg-gradient-to-br ${doc.gradient} opacity-20 blur-lg group-hover:opacity-50 transition-opacity duration-500`} />

          {/* Card background */}
          <div className="absolute inset-0">
            <div className="glass-card w-full h-full" />
          </div>
          <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
            <div className={`absolute inset-0 bg-gradient-to-br ${doc.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
            <motion.div style={{ background: glare }} className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          <div
            style={{ transformStyle: 'preserve-3d' }}
            className={`relative p-4 sm:p-6 h-full flex flex-col ${featured ? 'lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center' : ''}`}
          >
            {/* Image Preview */}
            <motion.button
              type="button"
              onClick={() => onView(doc)}
              style={{ z: 40 }}
              className={`block w-full rounded-2xl overflow-hidden bg-white p-2 shadow-xl shadow-black/30 ${featured ? 'mb-5 lg:mb-0' : 'mb-5'}`}
              aria-label={`Open ${doc.title}`}
            >
              <img
                src={doc.image}
                alt={`${doc.company} - ${doc.title}`}
                loading="lazy"
                className={`w-full object-contain rounded-xl transition-transform duration-500 group-hover:scale-105 ${featured ? 'h-52 sm:h-72 lg:h-80' : 'h-52 sm:h-72'}`}
              />
            </motion.button>

            {/* Content */}
            <motion.div style={{ z: 30 }} className="flex flex-col flex-grow">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${doc.gradient} text-xs font-medium text-white w-fit`}>
                  <Icon className="w-4 h-4" />
                  {doc.type}
                </div>
                <div className="font-poppins text-xs text-gray-500">0{doc.id}</div>
              </div>

              <h3 className={`font-poppins font-bold text-white mb-2 ${featured ? 'text-xl sm:text-2xl lg:text-3xl' : 'text-xl'}`}>
                {doc.title}
              </h3>

              <div className="text-sm text-cyan-300 font-medium mb-2">{doc.company}</div>

              <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-grow">{doc.description}</p>

              <div className="text-xs text-gray-500 mb-5">{doc.date}</div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3 mt-auto">
                <motion.button
                  type="button"
                  onClick={() => onView(doc)}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-gradient-to-r ${doc.gradient} shadow-lg`}
                >
                  <EyeIcon className="w-4 h-4" />
                  View
                </motion.button>

                <motion.a
                  href={doc.image}
                  download={doc.fileName}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 glass-card rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:border-purple-400/50"
                >
                  <DownloadIcon className="w-4 h-4" />
                  Download
                </motion.a>
              </div>
            </motion.div>
          </div>
        </motion.article>
      </div>
    </motion.div>
  )
}

// ========== PAGE ==========
export default function InternshipsPage() {
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [selected])

  return (
    <div className="relative min-h-screen pt-24 pb-12 px-4 sm:px-6">
      <BackgroundAnimation />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14 md:mb-16"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '70px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto mb-6 rounded-full"
          />

          <h1 className="font-poppins text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Internships & <span className="gradient-text">Certificates</span>
          </h1>

          <p className="text-gray-400 max-w-2xl mx-auto">
            A collection of my internship offer letters, completion certificates, and AI interview achievement.
          </p>
        </motion.div>

        {/* Sections */}
        <div className="space-y-16 md:space-y-24">
          {sections.map((section) => (
            <section key={section.key}>
              <SectionHeading heading={section.heading} highlight={section.highlight} icon={section.icon} />

              <div
                className={
                  section.featured
                    ? 'max-w-2xl lg:max-w-5xl mx-auto'
                    : 'grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto'
                }
              >
                {section.items.map((doc, index) => (
                  <DocumentCard
                    key={doc.id}
                    doc={doc}
                    featured={section.featured}
                    index={index}
                    onView={setSelected}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotateX: 20 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.85, rotateX: 20 }}
              transition={{ duration: 0.35 }}
              style={{ transformPerspective: 1200 }}
              className="relative w-full max-w-5xl max-h-[90vh] overflow-auto rounded-2xl bg-[#0b0b14] border border-white/10 shadow-2xl shadow-purple-500/10"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-4 sm:px-5 py-3 sm:py-4 bg-[#0b0b14]/95 backdrop-blur border-b border-white/10">
                <div className="min-w-0">
                  <h3 className="font-poppins text-base md:text-xl font-bold text-white truncate">
                    {selected.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 truncate">
                    {selected.company} • {selected.date}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <motion.a
                    href={selected.image}
                    download={selected.fileName}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-purple-500 to-cyan-500"
                    aria-label="Download"
                  >
                    <DownloadIcon className="w-4 h-4" />
                    <span className="hidden sm:inline">Download</span>
                  </motion.a>

                  <motion.button
                    type="button"
                    onClick={() => setSelected(null)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 rounded-lg text-gray-300 hover:text-white glass-card"
                    aria-label="Close preview"
                  >
                    <XIcon className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>

              <div className="p-3 md:p-6">
                <img
                  src={selected.image}
                  alt={`${selected.company} - ${selected.title}`}
                  className="w-full h-auto object-contain rounded-xl bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}