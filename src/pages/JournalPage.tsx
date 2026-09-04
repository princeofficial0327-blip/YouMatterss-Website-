import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Clock, BookOpen, Sparkles } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { TiltCard } from '../components/3d/TiltCard';
import { HeavyButton } from '../components/3d/MagneticButton';
import { usePageTransition } from '../components/PageTransitionOverlay';

interface JournalPageProps {
  onOpenMenu: () => void;
}

interface ArticleItem {
  id: string;
  number: string;
  title: string;
  readTime: string;
  category: string;
  date: string;
  summary: string;
  body: string[];
}

const articlesData: ArticleItem[] = [
  {
    id: 'luxury-brands-outperform',
    number: '01',
    title: 'WHY LUXURY BRANDS OUTPERFORM IN DIGITAL',
    readTime: '6 MIN READ',
    category: 'BRAND ARCHITECTURE',
    date: 'OCTOBER 2025',
    summary:
      'In a digital landscape flooded with interchangeable SaaS templates and generic direct-to-consumer aesthetics, luxury positioning is no longer an ornamental indulgence—it is the ultimate defensive moat.',
    body: [
      'The traditional playbook for consumer and enterprise acquisition is broken. For the past decade, internet companies adhered to a uniform design dogma: pastel gradients, friendly rounded typography, and conversational copy. The result has been catastrophic homogenization. Today, every software platform and consumer brand looks, sounds, and feels like every other.',
      'When your brand looks identical to your competitors, your only remaining competitive vector is price. You are forced into an exhausting race to the bottom, constantly slashing margins and burning capital on paid acquisition just to maintain market share.',
      'Luxury positioning breaks this cycle entirely. Luxury is not about high price tags; luxury is about radical intentionality, uncompromising craft, and deliberate restraint. A luxury digital presence signals scarcity, conviction, and prestige. It creates an emotional halo that transforms commercial transactions into aspirational affiliations.',
      'Data across hundreds of high-performing campaigns demonstrates that brands with luxury-grade art direction achieve up to 3.4x higher conversion efficiency on cold traffic and significantly higher lifetime customer retention. Why? Because prestige creates immediate pricing power.',
    ],
  },
  {
    id: 'death-of-generic-marketing',
    number: '02',
    title: 'THE DEATH OF GENERIC MARKETING',
    readTime: '5 MIN READ',
    category: 'MARKET DYNAMICS',
    date: 'NOVEMBER 2025',
    summary:
      'Generic marketing relies on brute-force advertising spend to compensate for lack of conviction. As customer acquisition costs escalate, only brands with authentic points of view will survive.',
    body: [
      'The era of cheap, algorithmic arbitrage is definitively over. Privacy shifts, escalating auction costs on Meta and Google, and consumer ad fatigue have collectively eliminated the viability of mediocre creative.',
      'In previous years, an agency could take a commoditized product, wrap it in a cookie-cutter landing page, run uninspired static ads, and turn a profit through volume. Today, that playbook results in immediate capital incineration.',
      'Consumers have developed subconscious immunity to generic marketing jargon. Words like "seamless," "innovative," and "next-generation" register as white noise. What cuts through the clutter is visceral, unapologetic aesthetic authority.',
      'To build a sustainable enterprise today, you must replace generic marketing with deliberate cultural positioning. You must have the courage to take a stand, eliminate unnecessary messaging, and craft creative assets that command genuine emotional pause.',
    ],
  },
  {
    id: 'build-a-brand-that-lasts',
    number: '03',
    title: 'HOW TO BUILD A BRAND THAT LASTS',
    readTime: '8 MIN READ',
    category: 'ENDURING VALUE',
    date: 'DECEMBER 2025',
    summary:
      'A logo is transient, but an underlying design philosophy compounds in value across decades. Here is how modern enterprises build enduring cultural relevance.',
    body: [
      'Most companies mistake brand identity for a graphic design exercise. They hire a freelancer to sketch a logo, select two corporate hex codes, and declare their brand complete. Within eighteen months, the visual system feels outdated and fragmented.',
      'An enduring brand is not built from surface-level cosmetics; it is forged through an unshakeable point of view. A true brand answers three fundamental questions: What does this enterprise stand against? What aesthetic standard will it never violate? And what emotional transformation does it deliver to those who engage with it?',
      'When Steve Jobs returned to Apple, his first move was not to cut prices or redesign the company website; it was to strip away ninety percent of the product line and launch Think Different. The campaign featured almost no product specifications because Jobs understood that technical specs change every quarter, but brand philosophy endures for generations.',
      'At YOUMATTERS, we engineer brand architectures designed to withstand market volatility. We establish mathematical typographic systems, rigorous verbal voice guides, and distinctive visual motifs that allow our partners to evolve their product offerings without diluting their core market equity.',
    ],
  },
  {
    id: 'performance-needs-creative',
    number: '04',
    title: 'WHY PERFORMANCE MARKETING NEEDS CREATIVE EXCELLENCE',
    readTime: '6 MIN READ',
    category: 'GROWTH SYSTEMS',
    date: 'JANUARY 2026',
    summary:
      'Media buyers love to obsess over bidding strategies, attribution windows, and audience exclusions. But in modern automated ad networks, creative is the only targeting lever that matters.',
    body: [
      'The modern performance marketer is often blinded by technical dashboards. They spend hours fine-tuning cost-per-click thresholds, tweaking broad match keywords, and experimenting with server-side attribution models.',
      'While technical infrastructure is non-negotiable, the machine learning algorithms of Meta Advantage+ and Google Performance Max have rendered manual targeting obsolete. The algorithm finds your customers based entirely on the creative hooks, visual pacing, and narrative architecture of your ads.',
      'Creative is the targeting. If your ad creative looks like amateur user-generated content or generic corporate stock footage, you will attract low-intent, price-sensitive shoppers who churn immediately.',
      'When you inject luxury-level art direction, cinematic motion design, and psychologically tuned copy into your paid media, your Cost Per Acquisition (CPA) drops while Average Order Value (AOV) surges. Creative excellence is the highest-ROI investment a performance team can make.',
    ],
  },
  {
    id: 'the-formula-creative-digital-performance',
    number: '05',
    title: 'THE FORMULA: CREATIVE + DIGITAL + PERFORMANCE',
    readTime: '7 MIN READ',
    category: 'THE YOUMATTERS FORMULA',
    date: 'FEBRUARY 2026',
    summary:
      'Creative captures the imagination. Digital delivers frictionless interaction. Performance scales predictable revenue. How the tripartite model powers exponential growth.',
    body: [
      'The traditional agency ecosystem is artificially fractured. On one side sit boutique creative studios who pride themselves on avant-garde aesthetic taste, yet boast zero understanding of conversion metrics or revenue funnels. On the other side sit hyper-quantitative performance agencies who churn out unsightly, low-rent advertisements that destroy brand equity for short-term lead spikes.',
      'YOUMATTERS was conceived to eradicate this false dichotomy. We believe that true commercial dominance requires an integrated tripartite formula: Creative + Digital + Performance.',
      '1. CREATIVE stops the scroll, commands immediate respect, and establishes pricing authority.',
      '2. DIGITAL translates that aesthetic authority into sub-second, frictionless digital interfaces that turn curiosity into high-conviction action.',
      '3. PERFORMANCE deploys rigorous attribution and automated acquisition funnels that scale your customer base with compounding return on investment.',
      'When these three engines fire in unison, a company ceases to be a mere vendor. It becomes an undeniable cultural and commercial force in its sector.',
    ],
  },
];

export const JournalPage: React.FC<JournalPageProps> = ({ onOpenMenu }) => {
  const { navigateWithTransition } = usePageTransition();
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col relative overflow-x-hidden selection:bg-[#5E0ED7] selection:text-white">
      {/* Top Navbar */}
      <div className="sticky top-0 z-30">
        <Navbar onOpenMenu={onOpenMenu} darkTheme={true} />
      </div>

      {/* Page Hero */}
      <section className="w-full pt-20 sm:pt-28 pb-16 sm:pb-24 px-5 sm:px-8 md:px-12 border-b border-neutral-900 bg-[#000000] relative overflow-hidden">
        {/* Ambient atmospheric glow */}
        <div className="absolute top-10 right-1/4 w-[600px] h-[600px] bg-[#2563EB]/[0.05] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
            <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
              06 / JOURNAL
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white mb-6 font-['Inter',sans-serif]">
            THOUGHTS ON BRAND, CULTURE AND PERFORMANCE.
          </h1>

          <p className="text-lg sm:text-2xl md:text-3xl font-extrabold tracking-tight text-[#B8B8B8] max-w-4xl leading-relaxed uppercase">
            ESSAYS, DISPATCHES, AND STRATEGIC BLUEPRINTS FROM THE YOUMATTERS EXECUTIVE OFFICE.
          </p>
        </div>
      </section>

      {/* Articles Gallery */}
      <section className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12 bg-[#030303] border-b border-neutral-900">
        <div className="max-w-7xl mx-auto space-y-10">
          {articlesData.map((article) => (
            <TiltCard
              key={article.id}
              className="bg-[#050505] hover:bg-[#080808] border border-neutral-900 hover:border-[#5E0ED7] p-8 sm:p-12 transition-all cursor-pointer group shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
              onClick={() => setSelectedArticle(article)}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-3 space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-black text-[#5E0ED7]">
                      ESSAY #{article.number}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7]" />
                  </div>
                  <span className="text-xs font-mono font-bold text-[#777777] uppercase block">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#B8B8B8] pt-2">
                    <Clock className="w-3.5 h-3.5 text-[#5E0ED7]" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase text-white group-hover:text-[#5E0ED7] transition-colors leading-tight">
                    {article.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed font-bold uppercase tracking-wide">
                    {article.summary}
                  </p>
                </div>

                <div className="lg:col-span-2 flex lg:justify-end items-center pt-4 lg:pt-0">
                  <div className="flex items-center gap-2 text-xs font-black tracking-widest text-white group-hover:text-[#5E0ED7] transition-colors uppercase">
                    <span>READ ESSAY</span>
                    <div className="w-8 h-8 rounded-full bg-[#080808] border border-neutral-800 flex items-center justify-center group-hover:bg-[#5E0ED7] group-hover:border-[#5E0ED7] transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* FULL ESSAY MODAL / READING EXPERIENCE */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#050505] border border-neutral-800 w-full max-w-4xl max-h-[90vh] overflow-y-auto p-8 sm:p-14 shadow-[0_20px_60px_rgba(0,0,0,0.95)] relative text-white"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-6 right-6 w-9 h-9 rounded-full border border-neutral-800 bg-[#080808] flex items-center justify-center text-white hover:bg-[#5E0ED7] hover:border-[#5E0ED7] transition-all cursor-pointer"
                aria-label="Close article"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-6">
                {/* Meta */}
                <div className="flex items-center gap-3 text-xs font-mono font-black text-[#5E0ED7]">
                  <span>DISPATCH #{selectedArticle.number}</span>
                  <span>•</span>
                  <span>{selectedArticle.category}</span>
                  <span>•</span>
                  <span>{selectedArticle.readTime}</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight">
                  {selectedArticle.title}
                </h1>

                <p className="text-sm sm:text-base font-bold uppercase text-[#B8B8B8] leading-relaxed p-6 bg-[#080808] border border-neutral-900">
                  {selectedArticle.summary}
                </p>

                {/* Body Paragraphs */}
                <div className="space-y-6 text-sm sm:text-base text-[#B8B8B8] font-bold uppercase tracking-wide leading-relaxed pt-4 border-t border-neutral-900">
                  {selectedArticle.body.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {/* Footer Action */}
                <div className="pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="text-xs font-mono font-bold text-[#777777] uppercase">
                    PUBLISHED BY YOUMATTERS RESEARCH & STRATEGY
                  </div>

                  <HeavyButton
                    onClick={() => {
                      setSelectedArticle(null);
                      navigateWithTransition('/contact', '09', 'CONTACT');
                    }}
                    className="px-6 py-3 bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs font-black tracking-[0.2em] uppercase border border-[#5E0ED7]"
                  >
                    <span>WORK WITH US</span>
                    <ArrowUpRight className="w-4 h-4 ml-1" />
                  </HeavyButton>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};
