/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Sparkles, AlertCircle, Shield, Settings, Server, Globe, Landmark } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { BackgroundVideo } from "./components/BackgroundVideo";
import { ContactForm } from "./components/ContactForm";
import { FinancialAnalyzer } from "./components/FinancialAnalyzer";
import { CAPABILITIES, WORK_PROJECTS, ABOUT_STORY, METRICS, COMPILER_TEMPLATES } from "./data";
import { NavigationTab } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>(null);
  const [isIntroLoaded, setIsIntroLoaded] = useState(false);

  const [selectedTemplateIdx, setSelectedTemplateIdx] = useState<number>(0);
  const [compilerInput, setCompilerInput] = useState<string>(COMPILER_TEMPLATES[0].rawInput);
  const [isCompiling, setIsCompiling] = useState<boolean>(false);
  const [isCompiled, setIsCompiled] = useState<boolean>(false);

  const handleSelectTemplate = (idx: number) => {
    setSelectedTemplateIdx(idx);
    setCompilerInput(COMPILER_TEMPLATES[idx].rawInput);
    setIsCompiled(false);
    setIsCompiling(false);
  };

  const handleCompile = () => {
    if (isCompiling) return;
    setIsCompiling(true);
    setIsCompiled(false);
    setTimeout(() => {
      setIsCompiling(false);
      setIsCompiled(true);
    }, 1200);
  };

  // Background video url representing card systems
  const VIDEO_URL = "https://cdn.dribbble.com/userupload/13784870/file/original-ab92376a036ce37d9aaf4da058f93485.mp4";

  // Immediate gentle fade-in upon loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsIntroLoaded(true);
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  // Intersection Observer to highlight active navigation tab during scrolling
  useEffect(() => {
    const sections = ["about", "capabilities", "work", "contact"];
    
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -40% 0px", // Triggers when section occupies the active view space
      threshold: 0.1
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveTab(entry.target.id as NavigationTab);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    // Track scroll back to top to clear active nav pills
    const handleScroll = () => {
      if (window.scrollY < 200) {
        setActiveTab(null);
      }
    };

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener("scroll", handleScroll);

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Smooth scroll handler mapped to Navbar links
  const handleTabClick = (tabId: NavigationTab) => {
    setActiveTab(tabId);
    if (tabId) {
      const el = document.getElementById(tabId);
      if (el) {
        const offset = 100; // Account for fixed header height
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = el.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden font-sans selection:bg-white/20 selection:text-white">
      
      {/* Fixed High-end 3D looping gold-card background video */}
      <BackgroundVideo videoUrl={VIDEO_URL} />

      {/* Fixed Header Glass Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={handleTabClick} />

      {/* 1. Hero Landing Page Section */}
      <section className="relative w-full min-h-screen z-20 flex flex-col justify-between pt-32 pb-16 sm:pb-24 px-6 sm:px-12 max-w-7xl mx-auto">
        
        {/* Spacer top */}
        <div />

        {/* Grid Split Layout matching the exact prompt visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end text-left w-full">
          
          {/* Column Left: High end Title and label */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={isIntroLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <span className="font-sans text-[11px] tracking-[3px] text-zinc-500 uppercase select-none mb-5">
              Document Synthesis
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[76px] leading-[1.08] tracking-tight text-white font-light select-none mb-8">
              Information <br />
              built for focus.
            </h1>
            <p className="font-sans text-xs sm:text-[13px] text-zinc-400 font-light leading-relaxed max-w-sm">
              Tetroix synthesizes chaotic files, logs, and memos into immaculate, distraction-free reports. Built by a tiny team who believe in quiet, deep reading.
            </p>
          </motion.div>

          {/* Column Right: Elegant micro-context box with subtle divider */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isIntroLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="lg:col-span-5 lg:col-start-8 border border-zinc-900/60 bg-black/65 backdrop-blur-md p-8 sm:p-9 rounded-2xl flex flex-col items-start text-left"
          >
            <h3 className="font-serif text-xl sm:text-2xl text-white leading-snug tracking-wide font-light select-none">
              Discover the beauty of pristine, quiet reports.
            </h3>

            <div className="w-full h-[0.5px] bg-zinc-800/40 my-6" />

            <p className="font-sans text-xs text-zinc-400 font-light leading-relaxed mb-6">
              From automated business summaries to high-density dossiers, Tetroix frames your raw records into structured, perfect editorial-grade layouts.
            </p>

            <button
              onClick={() => handleTabClick("capabilities")}
              className="relative py-1 font-sans text-xs text-zinc-400 hover:text-white select-none group flex items-center gap-2 cursor-pointer transition-all focus:outline-none"
            >
              <span>Explore layouts</span>
              <span className="absolute bottom-0 left-0 w-full h-[0.5px] bg-zinc-700 transition-all group-hover:bg-white duration-300" />
            </button>
          </motion.div>

        </div>

        {/* Dynamic down scroll cue */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={isIntroLoaded ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 1.2 }}
          className="flex flex-col items-center justify-center pt-8 pointer-events-none select-none"
        >
          <span className="font-mono text-[9px] tracking-[4px] text-zinc-600 uppercase mb-2 animate-pulse">
            Scroll to explore
          </span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-zinc-700 to-transparent" />
        </motion.div>

      </section>

      {/* 2. Stats & About Section (As photographed in reference) */}
      <section id="about" className="relative w-full z-20 py-24 sm:py-32 border-t border-zinc-900/40 bg-black px-6 sm:px-12">
        <div className="max-w-7xl mx-auto">
          
          {/* Top massive statistics row exactly mirroring the design layout */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8 border-b border-zinc-900/60 pb-16 sm:pb-20">
            {METRICS.map((metric, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
                className="flex flex-col items-start border-l border-zinc-900/30 pl-6 first:border-0 first:pl-0"
              >
                <span className="font-serif text-[42px] sm:text-5xl lg:text-[68px] font-extralight text-white leading-none tracking-tight">
                  {metric.value}
                </span>
                <span className="font-sans text-[11px] tracking-[2px] text-zinc-500 uppercase mt-4 select-none">
                  {metric.label}
                </span>
                <span className="font-sans text-[10px] text-zinc-650 mt-1">
                  {metric.subValue}
                </span>
              </motion.div>
            ))}
          </div>

          {/* About grid details layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-20 sm:pt-24 items-start">
            
            {/* Left Column: Heading & Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6 text-left"
            >
              <span className="font-sans text-[10px] tracking-[4px] text-zinc-500 uppercase select-none block">
                ABOUT
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.1] tracking-tight text-white font-light mb-8">
                We believe reports <br />
                should be <span className="italic font-serif">read.</span>
              </h2>
              
              <div className="space-y-6 pt-2">
                <p className="font-sans text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
                  We are a focused two-person startup. No bloated corporate structures, no flashy system monitors, and no noisy dashboard widgets. We build a clean reporting utility that formats raw, chaotic information into immaculate documents.
                </p>
                <p className="font-sans text-xs sm:text-sm text-zinc-500 font-light leading-relaxed">
                  Designed for quiet focus, our engine reads notes, tables, logs, and sheets, instantly formatting them into beautifully spaced, professional-grade reports set in classic Times Roman typeface.
                </p>
              </div>
            </motion.div>

            {/* Right Column: Dynamic Stacked Value Highlights from about story */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="lg:col-span-5 lg:col-start-8 space-y-10 text-left pt-8 lg:pt-16"
            >
              {ABOUT_STORY.values.map((v, i) => (
                <div key={i} className="space-y-3">
                  {i > 0 && <div className="w-full h-[0.5px] bg-zinc-900/60 mb-6" />}
                  <h4 className="font-sans font-bold text-sm sm:text-base text-zinc-100 uppercase tracking-wider">{v.title}</h4>
                  <p className="font-sans text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              ))}
            </motion.div>

          </div>

        </div>
      </section>

      {/* 3. Capabilities Section */}
      <section id="capabilities" className="relative w-full z-20 py-24 sm:py-32 bg-black border-t border-zinc-900/40 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto">
          
          <div className="space-y-4 max-w-2xl text-left mb-16 sm:mb-20">
            <span className="font-sans text-[10px] tracking-[4px] text-zinc-500 uppercase select-none block">
              Document Formatter
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-white font-light tracking-tight">
              Pristine document specs designed for clean summaries.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
              We format and sanitize textual inputs into beautiful, logical editorial sections.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CAPABILITIES.map((cap, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: idx * 0.08 }}
                className="glass-panel p-6 sm:p-8 border border-white/[0.08] hover:border-white/20 transition-all duration-300 flex flex-col justify-between group cursor-default"
              >
                <div className="space-y-4 text-left">
                  <div className="flex items-center justify-between">
                    <h4 className="font-sans font-bold uppercase text-base sm:text-lg text-white">
                      {cap.title}
                    </h4>
                    <span className="text-[9px] font-mono text-zinc-400 bg-white/[0.04] border border-white/[0.10] px-2 py-0.5 rounded-md">
                      ACTIVE V.{idx + 1}
                    </span>
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                    {cap.description}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/[0.06] flex justify-between items-center text-[10px] font-mono text-zinc-400">
                  <span className="tracking-wide">COMPILE RUNTIME SPEC:</span>
                  <span className="text-zinc-500 font-light">{cap.technicalSpec}</span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 3.5 Live Report Compiler Demo */}
      <section className="relative w-full z-20 py-24 sm:py-32 bg-black border-t border-zinc-900/40 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto">
          
          <div className="space-y-4 max-w-2xl text-left mb-16 sm:mb-20">
            <span className="font-sans text-[10px] tracking-[4px] text-zinc-500 uppercase select-none block">
              Interactive Compiler Demo
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-white font-light tracking-tight animate-fade-in">
              Experience the reduction of noise.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
              Try our core parsing framework below. Switch between messy logs, scribbled notes, or unstructured team transcripts, and see how our pristine formatting synthesis leaves only what matters.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            
            {/* Input card controls */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col gap-6"
            >
              <div className="glass-panel p-6 border border-white/[0.08] bg-zinc-950/40 backdrop-blur-xl text-left">
                <span className="font-mono text-[9px] text-zinc-500 block mb-4 uppercase tracking-widest">
                  Select raw source
                </span>
                
                <div className="flex flex-col gap-2.5 mb-6">
                  {COMPILER_TEMPLATES.map((tpl, i) => (
                    <button
                      key={i}
                      onClick={() => handleSelectTemplate(i)}
                      className={`w-full py-3 px-4 rounded-lg border text-left font-sans text-xs transition-all duration-300 flex justify-between items-center cursor-pointer focus:outline-none ${
                        selectedTemplateIdx === i
                          ? "bg-white/10 border-white/30 text-white"
                          : "bg-zinc-950/40 border-white/[0.04] text-zinc-400 hover:border-white/10 hover:bg-zinc-900/40"
                      }`}
                    >
                      <span>{tpl.name}</span>
                      <span className="font-mono text-[9px] text-zinc-500 group-hover:text-zinc-400">
                        {tpl.rawType}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[9px] font-mono uppercase tracking-wider text-zinc-500">
                    Input Payload
                  </label>
                  <textarea
                    value={compilerInput}
                    onChange={(e) => {
                      setCompilerInput(e.target.value);
                      setIsCompiled(false);
                    }}
                    rows={4}
                    className="w-full bg-zinc-950 border border-white/[0.08] rounded-lg p-3 text-zinc-300 font-sans text-xs focus:ring-1 focus:ring-white/30 focus:border-white/30 resize-none font-light leading-relaxed"
                  />
                </div>

                <button
                  onClick={handleCompile}
                  disabled={isCompiling}
                  className="w-full mt-6 py-3.5 bg-white hover:bg-zinc-200 text-black text-[10px] font-mono font-bold uppercase tracking-wider rounded-md transition-all duration-300 cursor-pointer flex justify-center items-center gap-2"
                >
                  {isCompiling ? (
                    <>
                      <div className="w-3.5 h-3.5 border-t border-black border-solid rounded-full animate-spin" />
                      <span>Compiling Spec...</span>
                    </>
                  ) : (
                    <span>Synthesize Beautiful Report</span>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Output Document Card representing visual pristine card */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col gap-4 text-left"
            >
              <div className="w-full bg-stone-900/[0.15] border border-stone-800/60 rounded-xl p-1 relative flex flex-col min-h-[380px] shadow-2xl">
                
                {/* Book report cover page layout */}
                <div className="absolute inset-0 bg-gradient-to-b from-stone-950/20 to-black/60 pointer-events-none rounded-xl" />
                
                <div className="relative flex-1 bg-[#060607]/95 border border-zinc-900/80 p-8 sm:p-10 rounded-lg flex flex-col justify-between">
                  
                  {/* Top report header metadata line */}
                  <div className="flex justify-between items-start border-b border-zinc-900/80 pb-6 text-[9px] font-mono text-zinc-500 tracking-widest uppercase">
                    <div>
                      <span>ISSUER: TETROIX</span>
                      <br />
                      <span>REF: CLR-REP-{selectedTemplateIdx}</span>
                    </div>
                    <div className="text-right">
                      <span>STATUS: Immaculate</span>
                      <br />
                      <span>TYPE: PRINT SPEC</span>
                    </div>
                  </div>

                  {/* Centered structured layout content */}
                  <div className="flex-1 my-8 flex flex-col justify-center max-w-lg mx-auto">
                    <AnimatePresence mode="wait">
                      {isCompiling ? (
                        <motion.div
                          key="compiling"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex flex-col items-center gap-4 py-8"
                        >
                          <div className="w-8 h-8 border-t-2 border-white/60 border-solid rounded-full animate-spin" />
                          <p className="font-mono text-[9px] text-zinc-500 tracking-widest uppercase animate-pulse">
                            [EXECUTE SEQUENCE PARSE...]
                          </p>
                        </motion.div>
                      ) : isCompiled ? (
                        <motion.div
                          key="output"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.6 }}
                          className="space-y-5"
                        >
                          <h4 className="font-serif text-[18px] sm:text-[22px] text-white tracking-wide font-normal leading-snug">
                            {COMPILER_TEMPLATES[selectedTemplateIdx].outputTitle}
                          </h4>
                          <p className="font-sans text-xs sm:text-[13px] text-zinc-400 font-light leading-relaxed tracking-wide italic border-l border-zinc-850 pl-4 py-1">
                            "{COMPILER_TEMPLATES[selectedTemplateIdx].outputCitation}"
                          </p>
                          <p className="font-sans text-xs sm:text-[13px] text-zinc-350 font-light leading-relaxed tracking-wide">
                            {COMPILER_TEMPLATES[selectedTemplateIdx].outputBody}
                          </p>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="idle"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="text-center py-10"
                        >
                          <p className="font-serif text-[15px] text-zinc-500 italic font-light">
                            "Raw elements await compilation."
                          </p>
                          <p className="font-mono text-[9px] text-zinc-600 tracking-widest uppercase mt-3">
                            Click the action button on the left to begin synthesis.
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Bottom report footer code */}
                  <div className="flex justify-between items-center text-[8px] font-mono text-zinc-600 border-t border-zinc-900/80 pt-6">
                    <span className="tracking-wider">TETROIX CLARITY UTILITY V.2.1</span>
                    <span className="tracking-widest">PAGE 01 / 01</span>
                  </div>

                </div>

              </div>
            </motion.div>

          </div>

        </div>
      </section>

      {/* 3.6 Financial Ledger Synthesis Section (CSV/Excel Upload Analyzer) */}
      <FinancialAnalyzer />

      {/* 4. Production Cases / Work Section */}
      <section id="work" className="relative w-full z-20 py-24 sm:py-32 bg-black border-t border-zinc-900/40 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto">
          
          <div className="space-y-4 max-w-2xl text-left mb-16 sm:mb-20">
            <span className="font-sans text-[10px] tracking-[4px] text-zinc-500 uppercase select-none block">
              Document Synthesis Cases
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-white font-light tracking-tight">
              Quiet document design in practice. Real-world digests.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
              Actual layout instances compiling unstructured notes and events into immaculate summaries.
            </p>
          </div>

          <div className="space-y-6">
            {WORK_PROJECTS.map((project, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
                className="glass-panel p-6 sm:p-8 border border-white/[0.08] hover:border-white/20 transition-all duration-300 flex flex-col md:flex-row justify-between gap-6 group text-left"
              >
                <div className="space-y-3 max-w-xl">
                  <div className="flex items-center gap-3">
                    <h4 className="font-sans font-bold uppercase text-lg sm:text-xl text-white">
                      {project.client}
                    </h4>
                    <span className="font-sans text-[9px] text-zinc-500 border border-zinc-800 px-1.5 py-0.5 rounded uppercase">
                      {project.scale}
                    </span>
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                    {project.description}
                  </p>
                </div>

                <div className="flex md:flex-col items-start md:items-end justify-between md:justify-center border-t md:border-t-0 md:border-l border-white/[0.06] pt-4 md:pt-0 md:pl-8 min-w-[160px] text-left md:text-right">
                  <span className="font-sans text-[10px] text-zinc-500 uppercase tracking-widest block mb-1">
                    {project.impactLabel}
                  </span>
                  <span className="font-serif text-3xl text-white font-light select-none">
                    {project.impactValue}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Clean Integrated Contact Section */}
      <section id="contact" className="relative w-full z-20 py-24 sm:py-32 bg-black border-t border-zinc-900/40 px-6 sm:px-12">
        <div className="max-w-4xl mx-auto">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel p-8 sm:p-12 border border-white/[0.12] bg-zinc-950/40 backdrop-blur-xl relative"
          >
            {/* Backing decorative glows */}
            <div className="absolute right-0 top-0 w-64 h-64 rounded-full bg-white/5 blur-[80px] pointer-events-none" />
            <div className="absolute left-10 bottom-0 w-64 h-64 rounded-full bg-slate-500/5 blur-[80px] pointer-events-none" />
            
            <ContactForm />
          </motion.div>

        </div>
      </section>

      {/* Modern, clean final minimal footer bar */}
      <footer className="relative w-full z-25 py-12 px-6 sm:px-12 bg-black border-t border-zinc-900/40 select-none">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="text-left font-serif text-lg tracking-wide text-zinc-400">
            Tetroix
          </div>
          
          <p className="text-[11px] text-zinc-600 font-light text-left md:text-right">
            &copy; {new Date().getFullYear()} Tetroix. Designed as a distraction-free reporting utility. Zurich.
          </p>
        </div>
      </footer>

    </div>
  );
}
