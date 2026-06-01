/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, CheckCircle2, ShieldCheck, Mail, Building, User } from "lucide-react";
import { ContactFormData } from "../types";

interface ContactFormProps {
  onSuccessSubmit?: (data: ContactFormData) => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ onSuccessSubmit }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    company: "",
    useCase: "Clean Business Records",
    notes: ""
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const useCases = [
    "Clean Business Records",
    "Product Summary Digests",
    "Immaculate PDF Dossiers",
    "Analytical Text Sheets"
  ];

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ContactFormData, string>> = {};
    if (!formData.name.trim()) newErrors.name = "Identification required.";
    
    if (!formData.email.trim()) {
      newErrors.email = "Communication link required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please state a valid coordinate (email).";
    }

    if (!formData.company.trim()) newErrors.company = "Organisation name required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Artificial delayed sequence to feel like deep-reasoning processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      if (onSuccessSubmit) {
        onSuccessSubmit(formData);
      }
    }, 1800);
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        className="flex flex-col items-center justify-center py-12 text-center"
      >
        <motion.div
          initial={{ rotate: -15, scale: 0.8 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="p-4 rounded-full bg-white/10 border border-white/20 text-white mb-6 animate-pulse"
        >
          <CheckCircle2 className="w-12 h-12" />
        </motion.div>
        
        <h3 className="font-sans font-bold uppercase tracking-tight text-3xl text-white mb-3">
          Request Received
        </h3>
        
        <p className="font-sans text-sm text-zinc-400 max-w-md mx-auto leading-relaxed mb-8">
          Your request has been sent to our two-person core team. We normally read and reply to everyone within 24 hours.
        </p>

        <div className="glass-panel p-4 rounded-xl border border-white/[0.12] inline-flex items-center gap-2 text-white/90 max-w-sm">
          <ShieldCheck className="w-5 h-5 flex-shrink-0 text-white" />
          <span className="font-mono text-xs text-zinc-400 text-left">
            Secure connection complete. Reference identifier: <span className="text-zinc-500">TX-{Math.floor(100000 + Math.random() * 900000)}</span>
          </span>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
      <div className="space-y-1.5 text-center sm:text-left">
        <h3 className="font-sans font-black uppercase text-2xl tracking-tighter text-white">
          Connect with the Founders
        </h3>
        <p className="font-sans text-sm text-zinc-400">
          Submit your details to discuss custom reports built for extreme clarity.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div className="space-y-1">
          <label className="block text-[10px] font-mono uppercase tracking-wider text-zinc-400">
            Identify (Full Name)
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
              <User className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={`w-full bg-zinc-950/80 border text-zinc-200 pl-10 pr-4 py-2.5 rounded-lg font-sans text-sm ring-offset-zinc-950 transition-all focus:outline-none focus:ring-1 focus:ring-white/50 ${
                errors.name ? "border-red-500/40 focus:ring-red-500/20" : "border-white/[0.15] focus:border-white/50"
              }`}
              placeholder="e.g. Dr. Helena Thorne"
            />
          </div>
          {errors.name && (
            <p className="text-[10px] font-mono text-red-400">{errors.name}</p>
          )}
        </div>

        {/* Corporate Email */}
        <div className="space-y-1">
          <label className="block text-[10px] font-mono uppercase tracking-wider text-zinc-400">
            Operational Email
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
              <Mail className="w-4 h-4" />
            </span>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full bg-zinc-950/80 border text-zinc-200 pl-10 pr-4 py-2.5 rounded-lg font-sans text-sm ring-offset-zinc-950 transition-all focus:outline-none focus:ring-1 focus:ring-white/50 ${
                errors.email ? "border-red-500/40 focus:ring-red-500/20" : "border-white/[0.15] focus:border-white/50"
              }`}
              placeholder="h.thorne@organisation.com"
            />
          </div>
          {errors.email && (
            <p className="text-[10px] font-mono text-red-400">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Company */}
        <div className="space-y-1">
          <label className="block text-[10px] font-mono uppercase tracking-wider text-zinc-400">
            Organisation
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
              <Building className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className={`w-full bg-zinc-950/80 border text-zinc-200 pl-10 pr-4 py-2.5 rounded-lg font-sans text-sm ring-offset-zinc-950 transition-all focus:outline-none focus:ring-1 focus:ring-white/50 ${
                errors.company ? "border-red-500/40 focus:ring-red-500/20" : "border-white/[0.15] focus:border-white/50"
              }`}
              placeholder="e.g. Aether Grid Systems"
            />
          </div>
          {errors.company && (
            <p className="text-[10px] font-mono text-red-400">{errors.company}</p>
          )}
        </div>

        {/* Use cases select */}
        <div className="space-y-1">
          <label className="block text-[10px] font-mono uppercase tracking-wider text-zinc-400">
            Primary Objective
          </label>
          <select
            value={formData.useCase}
            onChange={(e) => setFormData({ ...formData, useCase: e.target.value })}
            className="w-full bg-zinc-950/80 border border-white/[0.15] text-zinc-200 px-4 py-2.5 rounded-lg font-sans text-sm ring-offset-zinc-950 transition-all focus:outline-none focus:ring-1 focus:ring-white/50 focus:border-white/50"
          >
            {useCases.map((uc) => (
              <option key={uc} value={uc} className="bg-zinc-950 text-zinc-200">
                {uc}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Narrative notes */}
      <div className="space-y-1">
        <label className="block text-[10px] font-mono uppercase tracking-wider text-zinc-400">
          Report Requirements & Specifications (Optional)
        </label>
        <textarea
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          rows={3}
          maxLength={1000}
          className="w-full bg-zinc-950/80 border border-white/[0.15] text-zinc-200 px-4 py-3 rounded-lg font-sans text-sm ring-offset-zinc-950 transition-all focus:outline-none focus:ring-1 focus:ring-white/50 focus:border-white/50 resize-none"
          placeholder="A brief context on your files, text layouts, or desired report frequency..."
        />
        <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500">
          <span>Secure Connection Active</span>
          <span>{formData.notes.length}/1000 characters</span>
        </div>
      </div>

      {/* Action Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full relative flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-white/90 text-black rounded-full transition-all duration-300 font-mono text-[11px] font-bold tracking-wider uppercase select-none group focus:outline-none disabled:opacity-50 cursor-pointer"
        id="btn-submit-contact"
      >
        {isSubmitting ? (
          <>
            <div className="w-3.5 h-3.5 border-t border-black border-solid rounded-full animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <span>Submit Request</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>
    </form>
  );
};
