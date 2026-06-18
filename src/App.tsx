/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  CheckCircle, 
  HelpCircle, 
  ChevronDown, 
  Gift, 
  ArrowRight, 
  Lock, 
  Sparkles,
  Flame,
  Check
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// The redirect link provided by the user
const REDIRECT_LINK = "https://giftclick.org/aff_c?offer_id=880&aff_id=98902";

interface FAQItem {
  question: string;
  answer: string;
}

export default function App() {
  // Frequently Asked Questions
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const faqData: FAQItem[] = [
    {
      question: "How long does verification take to unlock my Best Buy discount coupons?",
      answer: "Coupon validation takes around 10–15 minutes. Once you finish our simple sponsor deals (which often feature completely free registrations or trials), our system instantly generates and prints your active high-value discount coupons."
    },
    {
      question: "What are regional sponsor deals?",
      answer: "These are promotional campaigns funded by advertisement partners. Completing these offers unlocks access to high-tier store discount codes and exclusive 2026 coupons at zero direct cost to you."
    },
    {
      question: "How will I apply my $500 Best Buy Store Coupon?",
      answer: "Your validated $500 coupon code and scannable register barcode will be instantly emailed to your registered address. Simply enter the coupon code during online checkout or let the in-store associate scan the barcode directly from your phone screen."
    },
    {
      question: "Are there any minimum purchase restrictions on this coupon?",
      answer: "No. This exclusive promotional coupon works with flat savings of up to $500 off your entire order with zero minimum spend threshold required across eligible products."
    },
    {
      question: "Is this promotional coupon code valid in my country?",
      answer: "Yes, this program runs nationwide. Localized premium coupons are automatically selected and authorized based on your device's geographical region."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#001e62] text-white leading-relaxed select-none antialiased relative overflow-x-hidden">
      
      {/* Background radial soft lights representing the Immersive UI environment */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-[100px] pointer-events-none z-0"></div>

      {/* HEADER BANNER */}
      <header className="py-6 px-4 text-center z-10">
        <div className="bg-[#fff200] inline-block px-5 py-2.5 transform -skew-x-12 shadow-[0_4px_20px_rgba(255,242,0,0.2)] rounded-[3px]">
          <span className="text-[#0046be] font-black text-2xl tracking-tighter transform skew-x-12 select-none inline-block leading-none">
            BEST BUY
          </span>
        </div>
        <div className="w-12 h-1 bg-[#fff200] rounded-full mx-auto mt-4 opacity-80" />
      </header>

      {/* HERO SECTION */}
      <section className="text-center px-4 pt-4 pb-6 z-10 max-w-xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-yellow-400/10 border border-yellow-400/30 text-[#fff200] text-[11px] font-bold tracking-wider uppercase rounded-full mb-4">
          <Flame className="w-3.5 h-3.5 text-[#fff200] animate-pulse" />
          <span>Exclusive Promo Deal</span>
        </div>
        
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-3 font-display">
          Complete Your Registration
        </h1>
        <p className="text-blue-100/70 text-sm sm:text-base leading-relaxed px-1">
          Follow these simple steps to claim your <strong>$500 Best Buy Discount Coupon</strong> and save big on the latest smartphones, consoles, & smart TVs!
        </p>
      </section>

      {/* THE 4 DIRECT STEPS (Clean, minimalist responsive cards matching original layout) */}
      <section className="px-4 py-2 z-10 max-w-sm sm:max-w-md mx-auto w-full flex flex-col gap-3">
        
        <div className="flex items-center gap-4 bg-[#0a276c]/40 border border-blue-400/15 rounded-xl px-5 py-4 transition-all hover:bg-[#0a276c]/60 hover:border-blue-400/25 shadow-inner">
          <div className="w-9 h-9 min-w-[36px] rounded-full bg-gradient-to-br from-yellow-300 to-[#fff200] text-blue-950 font-black text-sm flex items-center justify-center shadow-md select-none">
            1
          </div>
          <p className="text-sm sm:text-base font-bold text-white tracking-wide">
            Click on "Claim Coupon Now" below
          </p>
        </div>

        <div className="flex items-center gap-4 bg-[#0a276c]/40 border border-blue-400/15 rounded-xl px-5 py-4 transition-all hover:bg-[#0a276c]/60 hover:border-blue-400/25 shadow-inner">
          <div className="w-9 h-9 min-w-[36px] rounded-full bg-gradient-to-br from-yellow-300 to-[#fff200] text-blue-950 font-black text-sm flex items-center justify-center shadow-md select-none">
            2
          </div>
          <p className="text-sm sm:text-base font-bold text-white tracking-wide">
            Enter your email and basic details
          </p>
        </div>

        <div className="flex items-center gap-4 bg-[#0a276c]/40 border border-blue-400/15 rounded-xl px-5 py-4 transition-all hover:bg-[#0a276c]/60 hover:border-blue-400/25 shadow-inner">
          <div className="w-9 h-9 min-w-[36px] rounded-full bg-gradient-to-br from-yellow-300 to-[#fff200] text-blue-950 font-black text-sm flex items-center justify-center shadow-md select-none">
            3
          </div>
          <p className="text-sm sm:text-base font-bold text-white tracking-wide">
            Complete 3–5 short sponsored offers
          </p>
        </div>

        <div className="flex items-center gap-4 bg-[#0a276c]/40 border border-blue-400/15 rounded-xl px-5 py-4 transition-all hover:bg-[#0a276c]/60 hover:border-blue-400/25 shadow-inner">
          <div className="w-9 h-9 min-w-[36px] rounded-full bg-gradient-to-br from-[#00f2fe] to-[#4facfe] text-white font-black text-sm flex items-center justify-center shadow-md select-none">
            4
          </div>
          <p className="text-sm sm:text-base font-bold text-[#fff200] tracking-wide flex items-center gap-1.5">
            Enjoy your $500 discount code! 🎉
          </p>
        </div>

      </section>

      {/* COMPACT DIRECT CTA BUTTON (Highly optimized for high attention flow & top clicks) */}
      <section className="px-4 py-8 z-10 max-w-sm sm:max-w-md mx-auto w-full text-center">
        <a 
          id="claimBtn"
          href={REDIRECT_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-full bg-[#fff200] text-blue-950 hover:bg-[#ffe600] font-black text-base sm:text-lg tracking-wider uppercase shadow-[0_0_25px_rgba(255,242,0,0.3)] hover:shadow-[0_0_35px_rgba(255,242,0,0.55)] duration-200 transform hover:scale-[1.03] active:scale-[0.98] transition cursor-pointer select-none leading-none"
        >
          <span>CLAIM $500 COUPON NOW</span>
          <ArrowRight className="w-5.5 h-5.5 stroke-[3px]" />
        </a>

        <p className="text-[11px] text-blue-200/50 mt-4 leading-relaxed font-medium">
          By clicking above, you agree to complete verification steps to redeem your coupon code hold. No hidden purchase fees apply.
        </p>
      </section>

      <div className="w-16 h-1 bg-blue-400/20 rounded-full mx-auto my-6"></div>

      {/* FAQ COLLAPSIBLE COMPONENT (Original interactive FAQs with modern clean theme transition) */}
      <section className="max-w-md sm:max-w-lg mx-auto w-full px-4 pb-12 z-10">
        <div className="flex items-center gap-2 mb-5 justify-center sm:justify-start">
          <HelpCircle className="w-5 h-5 text-[#fff200]" />
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight font-display">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqData.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div 
                key={idx} 
                className={`bg-[#0a276c]/20 backdrop-blur-sm rounded-xl border transition-all duration-150 ${isOpen ? "border-[#fff200]/80 bg-[#0a276c]/40" : "border-blue-400/15 hover:border-blue-400/30"}`}
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full text-left py-3.5 px-4.5 font-bold text-xs sm:text-sm text-white flex items-center justify-between gap-3 cursor-pointer focus:outline-none"
                >
                  <span className="leading-snug">{item.question}</span>
                  <ChevronDown className={`w-4.5 h-4.5 text-blue-300 transition-transform duration-200 flex-shrink-0 ${isOpen ? "transform rotate-180 text-[#fff200]" : ""}`} />
                </button>
                
                {isOpen && (
                  <div className="px-4.5 pb-4 text-[11px] sm:text-xs text-blue-100/80 leading-relaxed pt-2 border-t border-blue-400/10">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-auto bg-[#001442] text-blue-300/40 text-[10px] sm:text-xs py-8 px-4 border-t border-blue-400/10 text-center select-none z-10">
        <div className="max-w-md sm:max-w-lg mx-auto flex flex-col items-center gap-4">
          <div className="bg-[#fff200]/10 border border-[#fff200]/25 px-3 py-1 flex items-center justify-center transform -skew-x-12 rounded-[2px]">
            <span className="text-[#fff200] font-black text-[10px] tracking-tighter transform skew-x-12 select-none">
              BEST BUY PROMOTIONAL REWARDS
            </span>
          </div>

          <p className="leading-relaxed">
            © 2026 Shopper Retention Council. All rights reserved. Best Buy® is a registered trademark of Best Buy Co., Inc. This promotional rewards campaign operates independently to deliver verified marketing offers to consumers in return for verified host activity.
          </p>

          <div className="flex items-center justify-center gap-4 text-[10px] text-blue-300/30 font-medium">
            <a href="#" className="hover:text-blue-200 transition underline">Terms & Conditions</a>
            <span>•</span>
            <a href="#" className="hover:text-blue-200 transition underline">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-blue-200 transition underline">Support Hub</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
