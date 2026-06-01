/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { X, Globe, BarChart2, Shield, Settings, Server, Users2, Landmark } from "lucide-react";
import { NavigationTab } from "../types";
import { CAPABILITIES, WORK_PROJECTS, ABOUT_STORY } from "../data";
import { ContactForm } from "./ContactForm";

interface OverlayViewProps {
  activeTab: NavigationTab;
  onClose: () => void;
}

export const OverlayView: React.FC<OverlayViewProps> = ({ activeTab, onClose }) => {
  if (!activeTab) return null;

  const handleBgClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, backdropFilter: "blur(0px)" },
    visible: {
      opacity: 1,
      backdropFilter: "blur(24px)",
      transition: { duration: 0.5, staggerChildren: 0.1 }
    },
    exit: {
      opacity: 0,
      backdropFilter: "blur(0px)",
      transition: { duration: 0.4 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 18 }
    },
    exit: {
      opacity: 0,
      y: 20,
      scale: 0.98,
      transition: { duration: 0.2 }
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <div className="space-y-10">
            {/* Story & Philosophy Header */}
            <div className="space-y-4 max-w-2xl text-center sm:text-left">
              <span className="font-mono text-[10px] tracking-[4px] text-white/50 uppercase">
                Systems Philosophy
              </span>
              <h2 className="font-sans text-3xl sm:text-4xl text-white font-black tracking-tight leading-tight uppercase">
                Beyond the hype cycle. Custom-bonded physical intelligence.
              </h2>
              <p className="font-sans text-sm sm:text-base text-zinc-300 leading-relaxed font-light">
                {ABOUT_STORY.foundingText}
              </p>
            </div>

            {/* Core Values / Pillar Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
              {ABOUT_STORY.values.map((v, idx) => (
                <div 
                  key={idx} 
                  className="glass-panel p-6 rounded-xl border border-white/[0.12] transition-all hover:bg-white/[0.12] flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-white/40">0{idx + 1}</span>
                      {idx === 0 && <Shield className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />}
                      {idx === 1 && <Settings className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />}
                      {idx === 2 && <Server className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />}
                    </div>
                    <h4 className="font-sans font-bold uppercase tracking-tight text-lg text-white">
                      {v.title}
                    </h4>
                    <p className="font-sans text-xs text-zinc-400 leading-relaxed font-light">
                      {v.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Swiss Quality and Location Callout */}
            <div className="glass-panel p-5 rounded-xl border border-white/[0.12] flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <Landmark className="w-5 h-5 text-white flex-shrink-0" />
                <div className="text-left">
                  <h5 className="font-sans text-xs text-zinc-300 font-medium">Headquartered in Zurich, Switzerland</h5>
                  <p className="font-mono text-[9px] text-zinc-500">BOUNDLESS SCALING FROM EUROPEAN INGRESS POINT</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-400">
                <Globe className="w-3.5 h-3.5 text-zinc-500" />
                <span>UTC+1 timezone coords</span>
              </div>
            </div>
          </div>
        );

      case "capabilities":
        return (
          <div className="space-y-10">
            {/* Header */}
            <div className="space-y-3 max-w-2xl text-center sm:text-left">
              <span className="font-mono text-[10px] tracking-[4px] text-white/50 uppercase">
                Technical Capabilities
              </span>
              <h2 className="font-sans text-3xl font-black uppercase text-white tracking-tight">
                Specialized clusters built for heavy-weight inference pipelines.
              </h2>
              <p className="font-sans text-sm text-zinc-400">
                We custom-compile model pipelines for dedicated bare-metal infrastructure clusters.
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CAPABILITIES.map((cap, idx) => (
                <div 
                  key={idx} 
                  className="glass-panel p-6 rounded-xl border border-white/[0.12] hover:bg-white/[0.12] transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-sans font-bold uppercase text-lg text-white">
                        {cap.title}
                      </h4>
                      <span className="text-[10px] font-mono text-zinc-400 bg-white/[0.04] border border-white/[0.10] px-2 py-0.5 rounded-md">
                        ACTIVE V.{idx + 1}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-zinc-400 leading-relaxed font-light">
                      {cap.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-3 border-t border-white/[0.08] flex justify-between items-center text-[10px] font-mono text-white/70">
                    <span>COMPILE RUNTIME SPEC:</span>
                    <span className="text-zinc-550 font-light">{cap.technicalSpec}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "work":
        return (
          <div className="space-y-10">
            {/* Header */}
            <div className="space-y-3 max-w-2xl text-center sm:text-left">
              <span className="font-mono text-[10px] tracking-[4px] text-white/50 uppercase">
                Production Cases
              </span>
              <h2 className="font-sans text-3xl font-black uppercase text-white tracking-tight">
                Solving the latency frontier. Real-world validation.
              </h2>
              <p className="font-sans text-sm text-zinc-400">
                No sandbox plays. Actual deployment workloads executing global inference protocols daily.
              </p>
            </div>

            {/* Case list */}
            <div className="space-y-5">
              {WORK_PROJECTS.map((project, idx) => (
                <div 
                  key={idx} 
                  className="glass-panel p-6 rounded-xl border border-white/[0.12] hover:bg-white/[0.12] transition-all flex flex-col md:flex-row justify-between gap-6 group"
                >
                  <div className="space-y-2 max-w-xl text-left">
                    <div className="flex items-center gap-2">
                      <h4 className="font-sans font-bold uppercase text-xl text-white group-hover:text-white transition-colors">
                        {project.client}
                      </h4>
                      <span className="font-mono text-[9px] text-zinc-400 border border-zinc-800 px-1.5 py-0.5 rounded uppercase">
                        {project.scale}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-zinc-400 leading-relaxed font-light">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex md:flex-col items-start md:items-end justify-between md:justify-center border-t md:border-t-0 md:border-l border-white/[0.08] pt-4 md:pt-0 md:pl-6 min-w-[140px] text-left md:text-right">
                    <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider block">
                      {project.impactLabel}
                    </span>
                    <span className="font-sans font-extrabold text-2xl text-white md:mt-1 select-none">
                      {project.impactValue}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "contact":
        return <ContactForm />;

      default:
        return null;
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
      onClick={handleBgClick}
      className="fixed inset-0 w-full h-full bg-black/60 flex items-center justify-center p-4 sm:p-6 z-55 overflow-y-auto cursor-pointer"
    >
      <motion.div
        variants={cardVariants}
        className="glass-panel w-full max-w-3xl rounded-[24px] p-6 sm:p-10 relative pointer-events-auto cursor-default shadow-2xl overflow-hidden my-auto border border-white/25"
      >
        {/* Ambient backing gradient behind details to retain high-end mood */}
        <div className="absolute right-0 top-0 w-64 h-64 rounded-full bg-white/5 blur-[80px] pointer-events-none" />
        <div className="absolute left-10 bottom-0 w-64 h-64 rounded-full bg-slate-500/5 blur-[80px] pointer-events-none" />

        {/* Global Exit Target */}
        <button
          onClick={onClose}
          className="absolute right-4 sm:right-6 top-4 sm:top-6 p-2 rounded-full border border-white/[0.15] hover:border-white/40 text-white/70 hover:text-white transition-all cursor-pointer bg-white/10 glow-hover focus:outline-none"
          title="Exit overlay"
          id="close-overlay-btn"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Content body */}
        <div className="relative z-10 max-h-[80vh] overflow-y-auto pr-1">
          {renderContent()}
        </div>
      </motion.div>
    </motion.div>
  );
};
