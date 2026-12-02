import { motion } from 'motion/react';
import { ArrowUpRight, BookOpen, BrainCircuit, Activity, Sparkles } from 'lucide-react';

const COMPARISON_METRICS = [
  {
    label: 'Mean Classification Accuracy',
    baseline: 42.66,
    improved: 58.29,
    unit: '%',
    delta: '+15.63 pp',
  },
  {
    label: 'Macro F1 Score',
    baseline: 40.57,
    improved: 56.16,
    unit: '%',
    delta: '+15.59 pp',
  },
  {
    label: 'Specificity (Macro OvR)',
    baseline: 80.91,
    improved: 86.09,
    unit: '%',
    delta: '+5.18 pp',
  },
  {
    label: "Cohen's Kappa (κ)",
    baseline: 23.64,
    improved: 44.34,
    unit: '%',
    displayBaseline: '0.2364',
    displayImproved: '0.4434',
    delta: '+0.2070',
  },
];

const PIPELINE_STEPS = [
  'GDF Ingest (250 Hz)',
  'EOG Artifact Removal',
  '8–30 Hz Butterworth',
  'FBCSP (4 Bands)',
  'Shrinkage LDA',
];

export default function ResearchScene() {
  return (
    <section
      id="research"
      className="relative py-28 md:py-36 px-4 md:px-10 border-t border-[#201f1f] bg-[#0e0e0e]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#d2bbff] uppercase mb-3">
              <BookOpen className="w-3.5 h-3.5" />
              <span>03 // RESEARCH &amp; PUBLICATIONS</span>
            </div>
            <h2 className="font-['Space_Grotesk'] text-3xl md:text-5xl font-bold tracking-tight text-white">
              EEG Motor-Imagery <span className="text-[#8e9192] font-normal">Classification</span>
            </h2>
          </div>

          <a
            href="https://github.com/Aryaa1704/eeg"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-action="VIEW"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#e5e2e1] border border-[#2a2a2a] hover:border-[#d2bbff] hover:text-[#d2bbff] px-4 py-2.5 transition-colors self-start md:self-auto"
          >
            <span>GITHUB REPOSITORY</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        {/* Main Minimalist Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Paper Abstract & Methodology */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="p-6 md:p-8 border border-[#201f1f] bg-[#131314]/60 backdrop-blur-sm">
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="font-mono text-[10px] tracking-widest text-[#d2bbff] uppercase px-2.5 py-1 bg-[#d2bbff]/10 border border-[#d2bbff]/20">
                  BCI COMPETITION IV · DATASET 2A
                </span>
                <span className="font-mono text-[11px] text-[#8e9192]">
                  p = 0.0182 (t = 2.957)
                </span>
              </div>

              <h3 className="font-['Space_Grotesk'] text-xl md:text-2xl font-semibold text-white mb-4 leading-snug">
                Impact of Early Visual-Cue Training Windows on 4-Class Motor-Imagery Decoding
              </h3>

              <p className="text-sm md:text-base text-[#a1a1aa] leading-relaxed mb-6">
                Investigates whether incorporating an earlier training window (2.0–5.0 s, capturing
                visual-presentation cue onset) improves Filter Bank Common Spatial Pattern (FBCSP)
                classification over standard post-cue windows (3.0–6.0 s) across 9 subjects (A01–A09)
                and 4 motor-imagery classes (Left Hand, Right Hand, Feet, Tongue).
              </p>

              {/* Minimalist Pipeline Strip */}
              <div className="pt-5 border-t border-[#201f1f]">
                <div className="font-mono text-[10px] tracking-widest text-[#8e9192] uppercase mb-3 flex items-center gap-1.5">
                  <BrainCircuit className="w-3.5 h-3.5 text-[#d2bbff]" />
                  <span>SIGNAL PROCESSING PIPELINE</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {PIPELINE_STEPS.map((step, idx) => (
                    <motion.span
                      key={step}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: 0.15 + idx * 0.06 }}
                      className="font-mono text-[11px] text-[#e5e2e1] bg-[#1a1a1c] border border-[#2a2a2a] px-2.5 py-1"
                    >
                      {step}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>

            {/* Key Stat Highlights */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'MEAN GAIN', value: '+15.63 pp', sub: 'Across A01–A09' },
                { label: 'PEAK SUBJECT', value: '82.22%', sub: 'Subject A03' },
                { label: 'MAX BOOST', value: '+51.82 pp', sub: 'Subject A07' },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.2 + idx * 0.08 }}
                  className="p-4 border border-[#201f1f] bg-[#131314]/40"
                >
                  <div className="font-mono text-[10px] text-[#8e9192] tracking-wider mb-1">
                    {stat.label}
                  </div>
                  <div className="font-['Space_Grotesk'] text-xl md:text-2xl font-bold text-[#d2bbff]">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[10px] text-[#71717a] mt-0.5">{stat.sub}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Animated Motion Comparison */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 p-6 md:p-8 border border-[#201f1f] bg-[#131314]/60 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-[#e5e2e1] uppercase">
                <Activity className="w-3.5 h-3.5 text-[#d2bbff]" />
                <span>FBCSP OPERATIONAL COMPARISON</span>
              </div>
              <div className="flex items-center gap-4 font-mono text-[10px]">
                <span className="flex items-center gap-1.5 text-[#8e9192]">
                  <span className="w-2 h-2 bg-[#3f3f46] inline-block" />
                  3.0–6.0s
                </span>
                <span className="flex items-center gap-1.5 text-[#d2bbff]">
                  <span className="w-2 h-2 bg-[#d2bbff] inline-block" />
                  2.0–5.0s (Visual Cue)
                </span>
              </div>
            </div>

            <div className="space-y-7">
              {COMPARISON_METRICS.map((metric, idx) => (
                <div key={metric.label} className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-['Space_Grotesk'] text-[#e5e2e1] font-medium">
                      {metric.label}
                    </span>
                    <span className="font-mono text-[11px] text-[#d2bbff] bg-[#d2bbff]/10 px-2 py-0.5">
                      {metric.delta}
                    </span>
                  </div>

                  {/* Baseline Bar */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1.5 bg-[#1c1c1e] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${metric.baseline}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.15 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full bg-[#52525b]"
                      />
                    </div>
                    <span className="font-mono text-[11px] text-[#8e9192] w-14 text-right">
                      {metric.displayBaseline ?? `${metric.baseline}${metric.unit}`}
                    </span>
                  </div>

                  {/* Improved Bar */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-[#1c1c1e] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${metric.improved}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.05, delay: 0.25 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full bg-gradient-to-r from-[#8b5cf6] to-[#d2bbff]"
                      />
                    </div>
                    <span className="font-mono text-[11px] text-white font-semibold w-14 text-right">
                      {metric.displayImproved ?? `${metric.improved}${metric.unit}`}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-5 border-t border-[#201f1f] flex items-center justify-between font-mono text-[10px] text-[#8e9192]">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#d2bbff]" />
                <span>4-Band FBCSP (8–12, 12–16, 16–24, 24–30 Hz)</span>
              </span>
              <span>IEEE Access Sliding-Window Included</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
