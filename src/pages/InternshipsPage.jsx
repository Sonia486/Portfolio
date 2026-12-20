import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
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

const GraduationCapIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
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
        icon: BriefcaseIcon,
      },
      {
        id: 5,
        type: 'Offer Letter',
        title: 'Web Development and Designing Intern',
        company: 'Oasis Infobyte',
        date: '05 Dec 2026',
        description: 'One-month internship offer in Web Development and Designing under the Oasis Infobyte fellowship program.',
        image: asset('Oasisoffer.png'),
        fileName: 'Oasis-Infobyte-Offer-Letter.png',
        icon: BriefcaseIcon,
      },
    ],
  },
  {
    key: 'interview',
    heading: 'Certificate by',
    highlight: 'USA Company',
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
        icon: SparklesIcon,
      },
    ],
  },
  {
    key: 'diplomas',
    heading: 'Diplomas &',
    highlight: 'Courses',
    icon: GraduationCapIcon,
    featured: false,
    items: [
      {
        id: 6,
        type: 'Diploma',
        title: 'Web Development (4-Month Course)',
        company: 'Bano Qabil Institute, Alkhidmat Foundation',
        date: 'Summer 2026 • BQ Campus Gujrat',
        description: 'Provisional certificate of course completion for the 4-month Web Development course at Bano Qabil Institute, Gujrat.',
        image: asset('banoqabil.png'),
        fileName: 'Bano-Qabil-Web-Development-Certificate.png',
        icon: GraduationCapIcon,
      },
      {
        id: 7,
        type: 'Diploma',
        title: 'Course Completion Certificate',
        company: 'Foundation Institute of Technology (Fauji Foundation)',
        date: '29 May 2023 – 18 Aug 2023 • Gujrat',
        description: 'Certificate for attending and qualifying a course at Foundation Institute of Technology, Gujrat, under Fauji Foundation.',
        image: asset('fuijifoundation.png'),
        fileName: 'Fauji-Foundation-FIT-Certificate.png',
        icon: GraduationCapIcon,
      },
    ],
  },
]

// ========== SECTION HEADING ==========
function SectionHeading({ heading, highlight, icon: Icon }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex items-center gap-3 sm:gap-4 mb-6 md:mb-8"
    >
      <span className="shrink-0 p-2.5 rounded-xl border border-white/10 bg-white/5 text-cyan-300">
        <Icon className="w-5 h-5" />
      </span>

      <h2 className="font-poppins text-xl sm:text-2xl md:text-3xl font-semibold text-white">
        {heading} <span className="gradient-text">{highlight}</span>
      </h2>

      <span className="hidden sm:block h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
    </motion.div>
  )
}

// ========== DOCUMENT CARD ==========
function DocumentCard({ doc, featured, index, onView }) {
  const Icon = doc.icon
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: reduceMotion ? 0 : 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
      style={{ transformPerspective: 1200 }}
      className="h-full"
    >
      <motion.article
        whileHover={reduceMotion ? undefined : { y: -6 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className={`group h-full flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#10101c]/85 backdrop-blur shadow-lg shadow-black/30 transition-[border-color,box-shadow] duration-300 hover:border-cyan-400/40 hover:shadow-2xl hover:shadow-cyan-500/10 ${featured ? 'lg:grid lg:grid-cols-5' : ''}`}
      >
        {/* Image Preview */}
        <button
          type="button"
          onClick={() => onView(doc)}
          className={`flex items-center justify-center w-full overflow-hidden bg-white/[0.03] p-4 sm:p-6 border-white/10 border-b ${featured ? 'lg:col-span-3 lg:border-b-0 lg:border-r' : ''}`}
          aria-label={`Open ${doc.title}`}
        >
          <img
            src={doc.image}
            alt={`${doc.company} - ${doc.title}`}
            loading="lazy"
            className={`w-full object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-[1.03] ${featured ? 'h-52 sm:h-72 lg:h-80' : 'h-52 sm:h-72'}`}
          />
        </button>

        {/* Content */}
        <div className={`flex flex-col flex-grow p-5 sm:p-6 ${featured ? 'lg:col-span-2 lg:justify-center lg:p-8' : ''}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 w-fit rounded-full border border-cyan-400/25 bg-cyan-400/10 text-xs font-medium text-cyan-200">
            <Icon className="w-3.5 h-3.5" />
            {doc.type}
          </div>

          <h3 className="font-poppins text-lg sm:text-xl font-semibold leading-snug text-white mb-1">
            {doc.title}
          </h3>

          <div className="text-sm font-medium text-purple-300 mb-3">{doc.company}</div>

          <p className={`text-sm leading-relaxed text-gray-400 mb-4 ${featured ? '' : 'flex-grow'}`}>
            {doc.description}
          </p>

          <div className="text-xs text-gray-500 pb-4 mb-4 border-b border-white/10">{doc.date}</div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            <motion.button
              type="button"
              onClick={() => onView(doc)}
              whileTap={{ scale: 0.97 }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-cyan-600 hover:brightness-110 transition"
            >
              <EyeIcon className="w-4 h-4" />
              View
            </motion.button>

            <motion.a
              href={doc.image}
              download={doc.fileName}
              whileTap={{ scale: 0.97 }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-gray-300 border border-white/15 hover:text-white hover:bg-white/5 transition"
            >
              <DownloadIcon className="w-4 h-4" />
              Download
            </motion.a>
          </div>
        </div>
      </motion.article>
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
            A collection of my internship offer letters, completion certificates, diplomas, and AI interview achievement.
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