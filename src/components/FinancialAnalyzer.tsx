/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import * as XLSX from "xlsx";
import { motion, AnimatePresence } from "motion/react";
import { Upload, FileText, CheckCircle, AlertTriangle, RefreshCw, BarChart2, DollarSign, ArrowRight, Table, Sparkles, Download } from "lucide-react";

interface NormalizedTransaction {
  date: string;
  category: string;
  amount: number;
  description: string;
}

interface FinancialReport {
  executiveSummary: string;
  totalRevenue: number;
  totalExpenses: number;
  netProfitLoss: number;
  categoryBreakdown: {
    category: string;
    amount: number;
  }[];
  topInsights: string[];
  anomalies: string[];
}

const SAMPLE_TRANSACTIONS: NormalizedTransaction[] = [
  { date: "2026-05-01", category: "Revenue", amount: 125000, description: "Series A Investment Dividend Inflow" },
  { date: "2026-05-03", category: "Infrastructure", amount: -4200, description: "AWS Compute Cluster Usage Invoice #889" },
  { date: "2026-05-05", category: "Payroll", amount: -48000, description: "Monthly Core Engineering Team Salaries" },
  { date: "2026-05-10", category: "Research", amount: -15000, description: "Hardware Accelerator Server Leasing Co-lo" },
  { date: "2026-05-12", category: "Revenue", amount: 18500, description: "Enterprise Analytics Software API License Renewals" },
  { date: "2026-05-15", category: "Marketing", amount: -8500, description: "Minimalist Brand Architecture Design Consultancy" },
  { date: "2026-05-18", category: "Revenue", amount: 24000, description: "Private Institutional Report Synthesis Retainer" },
  { date: "2026-05-20", category: "Legal", amount: -12000, description: "Global SEC Conformity Filing Fees & Legal Council" },
  { date: "2026-05-25", category: "Licensing", amount: -4500, description: "Workspace Interface Typography Asset Purchase" },
  { date: "2026-05-26", category: "Infrastructure", amount: -4200, description: "Double Charge Alert - AWS Compute Cluster Duplicate ID #889" }
];

export const FinancialAnalyzer: React.FC = () => {
  const [transactions, setTransactions] = useState<NormalizedTransaction[]>(SAMPLE_TRANSACTIONS);
  const [fileName, setFileName] = useState<string>("sandbox_tetroix_ledger_may2026.csv");
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  
  const [isCompiling, setIsCompiling] = useState<boolean>(false);
  const [report, setReport] = useState<FinancialReport | null>(null);
  const [apiError, setApiError] = useState<string>("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Parse files of CSV or Excel XLS/XLSX
  const handleFile = async (file: File) => {
    setError("");
    setApiError("");
    setReport(null);
    setFileName(file.name);

    try {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = e.target?.result;
          if (!data) throw new Error("Could not read file data");

          const workbook = XLSX.read(data, { type: "array" });
          const firstSheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[firstSheetName];
          const rawData = XLSX.utils.sheet_to_json<any>(worksheet);

          if (!rawData || rawData.length === 0) {
            throw new Error("The selected file is empty or contains no readable sheets.");
          }

          // Let's analyze and normalize columns
          const normalized: NormalizedTransaction[] = rawData.map((row) => {
            let dateVal = "";
            let catVal = "Uncategorized";
            let amtVal = 0;
            let descVal = "No description provided";

            Object.keys(row).forEach((key) => {
              const lowerKey = key.toLowerCase().trim();
              if (lowerKey.includes("date") || lowerKey.includes("time") || lowerKey === "dt") {
                dateVal = String(row[key]);
              } else if (lowerKey.includes("category") || lowerKey.includes("group") || lowerKey === "cat") {
                catVal = String(row[key]);
              } else if (lowerKey.includes("amount") || lowerKey.includes("value") || lowerKey.includes("sum") || lowerKey === "amt") {
                const parsedVal = parseFloat(String(row[key]).replace(/[^0-9.-]/g, ""));
                if (!isNaN(parsedVal)) {
                  amtVal = parsedVal;
                }
              } else if (lowerKey.includes("description") || lowerKey.includes("memo") || lowerKey.includes("detail") || lowerKey === "desc") {
                descVal = String(row[key]);
              }
            });

            return {
              date: dateVal || new Date().toISOString().split("T")[0],
              category: catVal,
              amount: amtVal,
              description: descVal
            };
          });

          setTransactions(normalized);
        } catch (err: any) {
          console.error(err);
          setError(`File parsing failure: ${err.message || "Ensure the spreadsheet matches standard columns (date, category, amount, description)."}`);
        }
      };

      reader.readAsArrayBuffer(file);
    } catch (err: any) {
      console.error(err);
      setError("Failed to open or parse standard spreadsheet payload.");
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const loadSampleData = () => {
    setTransactions(SAMPLE_TRANSACTIONS);
    setFileName("sandbox_tetroix_ledger_may2026.csv");
    setError("");
    setApiError("");
    setReport(null);
  };

  const clearState = () => {
    setTransactions([]);
    setFileName("");
    setError("");
    setApiError("");
    setReport(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const requestSynthesis = async () => {
    if (transactions.length === 0) return;
    setIsCompiling(true);
    setApiError("");
    setReport(null);

    try {
      const response = await fetch("/api/analyze-financial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: transactions })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Network response returned an error.");
      }

      const reportData: FinancialReport = await response.json();
      setReport(reportData);
    } catch (err: any) {
      console.error("Analysis endpoint failed: ", err);
      setApiError(err.message || "Server compilation encountered errors processing the prompt.");
    } finally {
      setIsCompiling(false);
    }
  };

  const downloadCSVTemplate = () => {
    const csvContent = "date,category,amount,description\n" +
      SAMPLE_TRANSACTIONS.map(t => `"${t.date}","${t.category}",${t.amount},"${t.description.replace(/"/g, '""')}"`).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "tetroix_financial_template.csv");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="analyzer" className="relative w-full z-20 py-24 sm:py-32 bg-[#030303]/90 border-t border-zinc-900/60 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="space-y-4 max-w-2xl text-left mb-16 sm:mb-20">
          <span className="font-sans text-[10px] tracking-[4px] text-zinc-500 uppercase select-none block">
            FINANCIAL INTELLIGENCE • ANTHROPIC CLAUDE SONNET
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-white font-light tracking-tight">
            Financial Ledger Synthesis
          </h2>
          <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
            Sift through multi-column cash flows instantly using Anthropic Claude Sonnet. Upload a spreadsheet, CSV or Excel file, check cash category distributions client-side, and render the returned financial intelligence report inline.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* File Upload & Data Table Column */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Drag & Drop Area */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border border-dashed p-10 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300 relative overflow-hidden group text-center min-h-[220px] ${
                isDragging
                  ? "border-white bg-white/[0.06]"
                  : "border-white/[0.12] bg-zinc-950/45 hover:border-white/30 hover:bg-white/[0.02]"
              }`}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".csv, .xls, .xlsx"
                className="hidden"
              />

              <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,rgba(255,255,255,0.01)_0%,rgba(0,0,0,0)_80%) pointer-events-none" />

              <div className="p-4 bg-white/5 rounded-full border border-white/5 mb-4 group-hover:scale-105 transition-transform duration-300">
                <Upload className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
              </div>

              {fileName ? (
                <div className="space-y-2">
                  <p className="text-zinc-200 font-sans text-xs font-medium tracking-wide">
                    File selected: <span className="text-white italic">{fileName}</span>
                  </p>
                  <p className="text-zinc-500 font-mono text-[10px]">
                    {transactions.length} rows detected & normalized
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-zinc-300 font-sans text-xs tracking-wide">
                    Drag & drop CSV/Excel here, or <span className="text-white underline">browse file</span>
                  </p>
                  <p className="text-zinc-650 font-mono text-[9px] uppercase tracking-wider">
                    Accepts headers: date, category, amount, description
                  </p>
                </div>
              )}
            </div>

            {/* Quick Action bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-2 border-b border-zinc-900/60 font-mono text-[10px] text-zinc-500">
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={loadSampleData}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>PRELOAD SAMPLE DATA</span>
                </button>
                <button
                  type="button"
                  onClick={downloadCSVTemplate}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>TEMPLATE CSV</span>
                </button>
              </div>
              {transactions.length > 0 && (
                <button
                  type="button"
                  onClick={clearState}
                  className="hover:text-white text-zinc-400 transition-colors cursor-pointer"
                >
                  [CLEAR ALL]
                </button>
              )}
            </div>

            {/* Error or Warnings informing about loaded issues */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-950/20 border border-red-500/15 p-4 rounded-xl text-left flex gap-3 text-red-200/90 font-sans text-xs"
              >
                <AlertTriangle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <p>{error}</p>
              </motion.div>
            )}

            {/* Table preview scroll panel */}
            <AnimatePresence>
              {transactions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden border border-zinc-900/80 rounded-xl bg-zinc-950/50 backdrop-blur-sm"
                >
                  <div className="p-4 border-b border-zinc-900 flex justify-between items-center bg-black/40">
                    <span className="font-sans text-[10px] tracking-widest uppercase text-zinc-400 flex items-center gap-1.5">
                      <Table className="w-3.5 h-3.5" /> Normalized Registry Preview
                    </span>
                    <span className="font-mono text-[9px] text-zinc-500">Showing first {Math.min(6, transactions.length)} of {transactions.length} items</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-zinc-900 text-zinc-500 font-mono text-[9px] uppercase tracking-wider bg-black/20">
                          <th className="py-3 px-4">Date</th>
                          <th className="py-3 px-4">Category</th>
                          <th className="py-3 px-4">Description</th>
                          <th className="py-3 px-4 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-900/40 text-zinc-300 font-sans text-xs font-light">
                        {transactions.slice(0, 6).map((item, idx) => (
                          <tr key={idx} className="hover:bg-white/[0.01] transition-colors">
                            <td className="py-3 px-4 text-zinc-400 font-mono text-[11px]">{item.date}</td>
                            <td className="py-3 px-4 text-zinc-100 font-medium">
                              <span className="inline-block px-1.5 py-0.5 bg-white/5 border border-white/5 rounded text-[10px] tracking-wide">
                                {item.category}
                              </span>
                            </td>
                            <td className="py-3 px-4 truncate max-w-[160px] text-zinc-400">{item.description}</td>
                            <td className={`py-3 px-4 text-right font-mono text-[11px] font-medium ${item.amount < 0 ? "text-red-400/80" : "text-emerald-400/80"}`}>
                              {item.amount < 0 ? "-" : "+"}${Math.abs(item.amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {transactions.length > 0 && (
                    <div className="p-5 bg-black/40 border-t border-zinc-900 text-center">
                      <button
                        onClick={requestSynthesis}
                        disabled={isCompiling}
                        className="py-3 px-8 bg-white hover:bg-zinc-200 text-black rounded-full font-mono text-[11px] font-bold tracking-wider uppercase inline-flex items-center gap-2 transition-all duration-300 cursor-pointer disabled:opacity-50"
                      >
                        {isCompiling ? (
                          <>
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            <span>Compiling financial logs...</span>
                          </>
                        ) : (
                          <>
                            <span>Synthesize Financial Report</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* AI Structured Report Synthesis Column */}
          <div className="lg:col-span-6 relative">
            <div className="w-full bg-[#050506] border border-zinc-900 rounded-2xl relative flex flex-col min-h-[480px] shadow-2xl overflow-hidden text-left p-1">
              
              {/* Backing structural vignette lines */}
              <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-stone-950/40 to-transparent pointer-events-none" />

              <div className="relative flex-1 bg-black/95 p-8 sm:p-10 rounded-xl flex flex-col justify-between">
                
                {/* Visual Header */}
                <div className="flex justify-between items-start border-b border-zinc-900 pb-6 text-[9px] font-mono text-zinc-500 tracking-widest uppercase">
                  <div>
                    <span>COMPILER: {report?.engine || "CLAUDE SONNET"}</span>
                    <br />
                    <span>LEDGER ID: TLG-{Math.floor(200000 + Math.random() * 800000)}</span>
                  </div>
                  <div className="text-right">
                    <span>DIGEST TYPE: EXECUTIVE</span>
                    <br />
                    <span>STATUS: {report ? "SYNTHESIZED" : isCompiling ? "WORKING..." : "STANDBY"}</span>
                  </div>
                </div>

                {/* Main Dynamic Context Block */}
                <div className="flex-1 my-6 flex flex-col justify-center">
                  <AnimatePresence mode="wait">
                    {isCompiling ? (
                      <motion.div
                        key="compiling"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center gap-4 py-16 text-center"
                      >
                        <div className="w-8 h-8 border-t-2 border-white/60 border-solid rounded-full animate-spin mb-2" />
                        <p className="font-mono text-[9px] text-zinc-500 tracking-widest uppercase animate-pulse">
                          [ENGAGING LLM SCHEMA ENGINE...]
                        </p>
                        <p className="font-sans text-[11px] text-zinc-400 font-light max-w-xs mt-1">
                          Consolidation underway. Sifting transaction categories, balancing logs, and spotting balance anomalies.
                        </p>
                      </motion.div>
                    ) : apiError ? (
                      <motion.div
                        key="api-error"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="py-10 text-center space-y-4"
                      >
                        <AlertTriangle className="w-7 h-7 text-red-400/85 mx-auto" />
                        <h4 className="font-serif text-lg text-white font-light">Analysis Failure</h4>
                        <p className="font-sans text-xs text-zinc-400 leading-relaxed max-w-md mx-auto">
                          {apiError}
                        </p>
                        <button
                          onClick={requestSynthesis}
                          className="px-4 py-2 bg-white/10 hover:bg-white/15 border border-white/10 rounded-full font-mono text-[10px] tracking-wide text-white transition-all pointer-events-auto"
                        >
                          Retry Synthesis
                        </button>
                      </motion.div>
                    ) : report ? (
                      <motion.div
                        key="report-body"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="space-y-8"
                      >
                        {/* Executive Summary Paragraph */}
                        <div className="space-y-2">
                          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
                            I. EXECUTIVE BRIEF
                          </span>
                          <p className="font-serif text-[17px] text-stone-100 font-light italic leading-relaxed tracking-wide">
                            "{report.executiveSummary}"
                          </p>
                        </div>

                        {/* Solid Balanced Metrics Row */}
                        <div className="grid grid-cols-3 gap-4 border-y border-zinc-900/80 py-6 my-2 bg-zinc-950/20">
                          <div>
                            <span className="font-sans text-[9px] text-zinc-500 block uppercase tracking-wider mb-2">
                              REVENUE FLOWS
                            </span>
                            <span className="font-serif text-lg sm:text-2xl text-emerald-400/90 tracking-tight leading-none">
                              +${report.totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 0 })}
                            </span>
                          </div>
                          <div className="border-l border-zinc-900/60 pl-4">
                            <span className="font-sans text-[9px] text-zinc-500 block uppercase tracking-wider mb-2">
                              EXPENSE FLOWS
                            </span>
                            <span className="font-serif text-lg sm:text-2xl text-red-400/90 tracking-tight leading-none">
                              -${report.totalExpenses.toLocaleString(undefined, { minimumFractionDigits: 0 })}
                            </span>
                          </div>
                          <div className="border-l border-zinc-900/60 pl-4">
                            <span className="font-sans text-[9px] text-zinc-500 block uppercase tracking-wider mb-2">
                              NET POSITION
                            </span>
                            <span className={`font-serif text-lg sm:text-2xl tracking-tight leading-none ${report.netProfitLoss >= 0 ? "text-emerald-400/90" : "text-red-400/90"}`}>
                              {report.netProfitLoss >= 0 ? "+" : "-"}${Math.abs(report.netProfitLoss).toLocaleString(undefined, { minimumFractionDigits: 0 })}
                            </span>
                          </div>
                        </div>

                        {/* Category Breakdown & Insights nested flex elements */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 h-64 overflow-y-auto pr-1">
                          <div className="space-y-4">
                            <span className="font-sans text-[9px] text-zinc-500 uppercase tracking-wider block">
                              II. SEGMENT DISTRIBUTION
                            </span>
                            <div className="space-y-3">
                              {report.categoryBreakdown.map((item, id) => {
                                // Calculate simple ratio for bar size
                                const maxAbs = Math.max(...report.categoryBreakdown.map(x => Math.abs(x.amount)), 1);
                                const pct = (Math.abs(item.amount) / maxAbs) * 100;
                                return (
                                  <div key={id} className="space-y-1 font-mono">
                                    <div className="flex justify-between items-center text-[10px] text-zinc-400">
                                      <span className="truncate">{item.category}</span>
                                      <span className={item.amount >= 0 ? "text-emerald-500" : "text-zinc-500"}>
                                        {item.amount >= 0 ? "+" : "-"}${Math.abs(item.amount).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                                      </span>
                                    </div>
                                    <div className="w-full h-[3px] bg-zinc-900/60 rounded-full overflow-hidden">
                                      <div
                                        className={`h-full ${item.amount >= 0 ? "bg-emerald-500/60" : "bg-zinc-500/30"}`}
                                        style={{ width: `${pct}%` }}
                                      />
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          <div className="space-y-4">
                            <span className="font-sans text-[9px] text-zinc-500 uppercase tracking-wider block">
                              III. KEY STRATEGIES
                            </span>
                            <ul className="space-y-3 font-sans text-xs text-zinc-400 tracking-wide font-light">
                              {report.topInsights.map((ins, id) => (
                                <li key={id} className="relative pl-4 leading-relaxed">
                                  <span className="absolute left-0 top-1.5 w-1.5 h-1.5 bg-white/30 rounded-full" />
                                  {ins}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Section Anomalies / Red Flags */}
                        {report.anomalies && report.anomalies.length > 0 && (
                          <div className="p-4 bg-amber-950/10 border border-amber-500/10 rounded-xl space-y-2 mt-4 text-left">
                            <span className="font-mono text-[9px] text-amber-500/90 tracking-widest uppercase flex items-center gap-1.5">
                              <AlertTriangle className="w-3.5 h-3.5" /> IV. OUTLIERS & RISK CONCERNS
                            </span>
                            <ul className="space-y-1.5 font-sans text-xs text-amber-200/70 font-light leading-relaxed">
                              {report.anomalies.map((anom, id) => (
                                <li key={id} className="list-disc pl-1 ml-4">{anom}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                      >
                        <p className="font-serif text-[15px] text-zinc-500 italic font-light">
                          "Prismatic synthesis await spreadsheet injection."
                        </p>
                        <p className="font-mono text-[9px] text-zinc-650 tracking-widest uppercase mt-4">
                          Upload file or select preload sample, then request analysis sequence.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Micro Footer Indicator */}
                <div className="flex justify-between items-center text-[8px] font-mono text-zinc-600 border-t border-zinc-900 pt-6">
                  <span className="tracking-wider">TETROIX CLARITY METRIC PIPELINE V.11.2</span>
                  <span className="tracking-widest">ENCRYPTED STREAM</span>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
