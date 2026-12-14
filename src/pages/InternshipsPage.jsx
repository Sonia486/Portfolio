import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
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

const documents = [
  {
    id: 1,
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
    id: 2,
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
  {
    id: 3,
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
]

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
    <div className="relative min-h-screen pt-24 pb-12 px-6">
      <BackgroundAnimation />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '70px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto mb-6 rounded-full"
          />

          <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-4">
            Internships & <span className="gradient-text">Certificates</span>
          </h1>

          <p className="text-gray-400 max-w-2xl mx-auto">
            A collection of my internship offer letters, completion certificates, and AI interview achievement.
          </p>
        </motion.div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {documents.map((doc, index) => {
            const Icon = doc.icon

            return (
              <motion.article
                key={doc.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="glass-card p-5 relative overflow-hidden group flex flex-col h-full"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${doc.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                <div className="relative z-10 flex flex-col flex-grow">
                  {/* Top Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${doc.gradient} bg-opacity-20 text-xs font-medium text-white w-fit`}>
                      <Icon className="w-4 h-4" />
                      {doc.type}
                    </div>

                    <div className="font-poppins text-xs text-gray-500">
                      0{doc.id}
                    </div>
                  </div>

                  {/* Image Preview */}
                  <button
                    type="button"
                    onClick={() => setSelected(doc)}
                    className="block w-full mb-5 rounded-2xl overflow-hidden bg-white p-2 border border-white/10 transition-all duration-500 group-hover:border-purple-400/40"
                    aria-label={`Open ${doc.title}`}
                  >
                    <motion.img
                      src={doc.image}
                      alt={`${doc.company} - ${doc.title}`}
                      loading="lazy"
                      className="w-full h-56 object-contain rounded-xl transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>

                  {/* Content */}
                  <h3 className="font-poppins text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 transition-all">
                    {doc.title}
                  </h3>

                  <div className="text-sm text-cyan-300 font-medium mb-2">
                    {doc.company}
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-grow">
                    {doc.description}
                  </p>

                  <div className="text-xs text-gray-500 mb-5">
                    {doc.date}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3 mt-auto">
                    <motion.button
                      type="button"
                      onClick={() => setSelected(doc)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r ${doc.gradient} transition-all`}
                    >
                      <EyeIcon className="w-4 h-4" />
                      View
                    </motion.button>

                    <motion.a
                      href={doc.image}
                      download={doc.fileName}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 glass-card rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:border-purple-400/50 transition-all"
                    >
                      <DownloadIcon className="w-4 h-4" />
                      Download
                    </motion.a>
                  </div>
                </div>

                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
              </motion.article>
            )
          })}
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
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-5xl max-h-[90vh] overflow-auto rounded-2xl bg-[#0b0b14] border border-white/10 shadow-2xl shadow-purple-500/10"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-4 bg-[#0b0b14]/95 backdrop-blur border-b border-white/10">
                <div>
                  <h3 className="font-poppins text-lg md:text-xl font-bold text-white">
                    {selected.title}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {selected.company} • {selected.date}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <motion.a
                    href={selected.image}
                    download={selected.fileName}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-purple-500 to-cyan-500"
                  >
                    <DownloadIcon className="w-4 h-4" />
                    Download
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

              <div className="p-4 md:p-6">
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