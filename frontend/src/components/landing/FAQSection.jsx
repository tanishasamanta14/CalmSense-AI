import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { faqItems } from '../../data/landingData';

export default function FAQSection() {
  // Store open question ID. Defaults to first item open.
  const [openId, setOpenId] = useState(faqItems[0]?.id || null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#F1F1F8]">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F3EEFF] border border-[#E9DEFF] text-[#7C5CFA] text-[11px] font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#7C5CFA]" />
            <span>GOT QUESTIONS?</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Frequently Asked <span className="bg-gradient-to-r from-[#7C5CFA] to-[#0D9488] bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] mt-2 max-w-xl mx-auto">
            Everything you need to know about CalmSense AI, our non-diagnostic approach, and how we protect your privacy.
          </p>
        </motion.div>

        {/* Accordion List */}
        <div className="space-y-3.5">
        {faqItems.map((item, index) => {
          const isOpen = openId === item.id;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={`rounded-[22px] border transition-colors duration-200 overflow-hidden ${
                isOpen
                  ? 'bg-white border-[#D1C0F4] shadow-md shadow-purple-950/5'
                  : 'bg-white/80 border-[#ECECF3] hover:border-[#D1C0F4]/60 hover:bg-white'
              }`}
            >
              {/* Question Toggle Button */}
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${item.id}`}
                id={`faq-question-${item.id}`}
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFA]"
              >
                <span className="text-sm sm:text-base font-bold text-[#0F172A] flex items-center gap-3">
                  <span className="text-xs font-semibold text-[#7C5CFA] bg-[#F5EDFF] w-6 h-6 rounded-full flex items-center justify-center shrink-0">
                    {index + 1}
                  </span>
                  <span>{item.question}</span>
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.22, ease: 'easeInOut' }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                    isOpen ? 'bg-[#F3EEFF] text-[#7C5CFA]' : 'bg-slate-50 text-slate-400'
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.span>
              </button>

              {/* Accordion Answer Content */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    id={`faq-answer-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-question-${item.id}`}
                    className="overflow-hidden border-t border-[#F8F6FE]"
                  >
                    <div className="px-6 pb-6 pt-3 text-xs sm:text-sm text-[#475569] leading-relaxed">
                      <p>{item.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);
}
