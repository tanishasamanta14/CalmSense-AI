import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ShieldCheck } from 'lucide-react';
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
        <div className="text-center mb-12 sm:mb-16">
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
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
        {faqItems.map((item, index) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={`rounded-[22px] border transition-all duration-200 overflow-hidden ${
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
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                    isOpen ? 'bg-[#F3EEFF] text-[#7C5CFA] rotate-180' : 'bg-slate-50 text-slate-400'
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </span>
              </button>

              {/* Accordion Answer Content */}
              {isOpen && (
                <div
                  id={`faq-answer-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-question-${item.id}`}
                  className="px-6 pb-6 pt-1 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-[#F8F6FE] animate-in fade-in-50 duration-200"
                >
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Ethical Reassurance Footer */}
      <div className="mt-8 p-4 rounded-2xl bg-[#EDE7FB]/70 border border-[#DDD3F7] text-center text-xs text-[#475569] flex items-center justify-center gap-2">
        <ShieldCheck className="w-4 h-4 text-[#7C5CFA] shrink-0" />
        <span>
          Still have questions? Feel free to try our self-guided check-ins with complete data privacy.
        </span>
      </div>
      </div>
    </section>
  );
}
