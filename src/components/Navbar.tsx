/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { NavigationTab } from "../types";
import { BRAND_NAME } from "../data";

interface NavbarProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const tabs: { id: NavigationTab; label: string }[] = [
    { id: "about", label: "About" },
    { id: "capabilities", label: "Demo" },
    { id: "work", label: "Work" },
    { id: "contact", label: "Contact" }
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-6 py-6 sm:px-12 select-none pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Brand Logo - Serif */}
        <div 
          onClick={() => setActiveTab(null)}
          className="text-white font-serif text-[22px] tracking-wide font-normal cursor-pointer text-left hover:text-white/80 transition-colors duration-350 active:scale-95"
          id="logo-brand-tetroix"
        >
          {BRAND_NAME}
        </div>

        {/* Floating Capsule Menu (Glassmorphism) */}
        <nav className="glass-pill px-1.5 py-1 rounded-full flex items-center gap-1.5 my-auto shadow-lg shadow-black/25">
          {tabs.map((tab) => {
            const isTabActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as NavigationTab)}
                className={`relative px-4 py-1.5 sm:px-5 sm:py-2 text-[13px] font-sans font-normal rounded-full transition-all duration-350 cursor-pointer focus:outline-none ${
                  isTabActive 
                    ? "text-white" 
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
                style={{ WebkitTapHighlightColor: "transparent" }}
                id={`nav-tab-${tab.id}`}
              >
                {/* Active indicator pill (magnetic motion) with lighter white frosted glass */}
                {isTabActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-white/[0.08] border border-white/[0.12] rounded-full z-0"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Button - Right */}
        <button
          onClick={() => setActiveTab("contact")}
          className="hidden md:block px-5 py-1.5 rounded-full border border-yellow-800/40 hover:border-yellow-600/60 text-yellow-500/90 font-sans text-xs tracking-wide cursor-pointer transition-all duration-350 bg-black/40 glow-hover active:scale-95"
          id="cta-get-in-touch"
        >
          Get in touch
        </button>
      </div>
    </header>
  );
};
