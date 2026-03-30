'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedBackground from '../components/AnimatedBackground';
import { resumeData } from '../lib/data';
import { 
  Terminal, Database, Workflow, Cloud, Server, Cpu, 
  Activity, Download, ArrowRight, CheckCircle2, Network 
} from 'lucide-react';

// --- Reusable Animated Data Pipeline Line ---
const DataPipeline = () => (
  <div className="absolute left-[27px] md:left-[39px] top-10 bottom-0 w-[2px] bg-slate-800/50 rounded-full overflow-hidden">
    <motion.div
      className="w-full h-1/3 bg-gradient-to-b from-transparent via-cyan-400 to-transparent shadow-[0_0_10px_#22d3ee]"
      animate={{ y: ['-100%', '300%'] }}
      transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
    />
  </div>
);

// --- System Dashboard Widget ---
const MetricWidget = ({ label, value, trend }: { label: string, value: string, trend: string }) => (
  <div className="relative p-5 rounded-xl bg-[#0a0f1c]/80 border border-slate-800/60 backdrop-blur-md overflow-hidden group">
    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="flex justify-between items-start mb-2">
      <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">{label}</span>
      <Activity className="w-4 h-4 text-cyan-500/50" />
    </div>
    <div className="text-3xl font-bold text-slate-100 font-mono tracking-tight">{value}</div>
    <div className="text-xs font-mono text-emerald-400 mt-2 flex items-center gap-1">
      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
      {trend}
    </div>
  </div>
);

export default function Portfolio() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(t);
  },[]);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#020617]"
          >
            <div className="font-mono text-cyan-400 text-sm md:text-base flex flex-col items-start gap-2">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{`> initializing_data_environment...`}</motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>{`> connecting_to_gcp_clusters... [OK]`}</motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>{`> loading_engineer_profile: "Aman Gupta"`}</motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>{`> executing_ui_render()...`}</motion.div>
              <div className="mt-4 w-64 h-1 bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1.5, ease: 'linear' }}
                  className="h-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative min-h-screen text-slate-300 font-sans selection:bg-cyan-500/30">
        <AnimatedBackground />

        <div className="max-w-6xl mx-auto px-5 lg:px-12 pt-24 pb-20">
          
          {/* HERO: Terminal / IDE Style */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="grid lg:grid-cols-2 gap-12 items-center min-h-[75vh]"
          >
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-mono backdrop-blur-md">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                SYSTEM_STATUS: ONLINE & SCALING
              </div>
              
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
                <span className="text-slate-100">{resumeData.basics.name}</span> <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  {resumeData.basics.title}
                </span>
              </h1>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <a href="#pipeline" className="px-6 py-3 bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/50 rounded-lg font-mono text-sm transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.15)] hover:shadow-[0_0_25px_rgba(6,182,212,0.3)] backdrop-blur-sm">
                  <Workflow className="w-4 h-4" /> View_DAG_Pipeline()
                </a>
                <a href="/aman-gupta-resume.pdf" download="Aman_Gupta_Resume.pdf" className="px-6 py-3 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 rounded-lg font-mono text-sm text-slate-300 transition-all flex items-center gap-2 backdrop-blur-sm">
                  <Download className="w-4 h-4" /> Export_Records.pdf
                </a>
              </div>
            </div>

            {/* Terminal Window Summary */}
            <div className="w-full bg-[#0d1117] rounded-xl border border-slate-700/60 shadow-2xl overflow-hidden shadow-cyan-900/20">
              <div className="bg-[#161b22] px-4 py-2.5 flex items-center gap-4 border-b border-slate-700/60">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
                  <Terminal className="w-3 h-3" /> main_etl_job.py
                </div>
              </div>
              <div className="p-5 font-mono text-sm leading-relaxed overflow-x-auto">
                <p className="text-pink-400">class <span className="text-amber-300">DataEngineer</span>:</p>
                <p className="text-slate-300 pl-6">def <span className="text-blue-400">__init__</span>(self):</p>
                <p className="text-slate-400 pl-12">self.location = <span className="text-green-300">"{resumeData.basics.location}"</span></p>
                <p className="text-slate-400 pl-12">self.experience = <span className="text-orange-300">3.5</span></p>
                <p className="text-slate-300 pl-6 mt-3">def <span className="text-blue-400">get_summary</span>(self):</p>
                <p className="text-slate-400 pl-12">return <span className="text-green-300">"""<br/>{resumeData.basics.summary}<br/>"""</span></p>
                <p className="text-slate-500 pl-6 mt-3"># executing...</p>
                <p className="text-cyan-400 pl-6 flex items-center gap-2 mt-1"><ArrowRight className="w-3 h-3" /> Profile loaded successfully.</p>
              </div>
            </div>
          </motion.section>

          {/* SYSTEM DASHBOARD (Impact Stats) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 py-12"
          >
             <MetricWidget label="Pipeline Runtime" value="-60%" trend="Optimization Complete" />
             <MetricWidget label="Processing Efficiency" value="+25%" trend="High-Volume Scaled" />
             <MetricWidget label="Manual Ops Effort" value="-50%" trend="Terraform Automated" />
             <MetricWidget label="SLA Adherence" value="99.9%" trend="Production Grade" />
          </motion.div>

          {/* EXPERIENCE (Airflow DAG Style) */}
          <section id="pipeline" className="py-20 relative">
            <div className="flex items-center gap-3 mb-12">
              <Network className="w-8 h-8 text-cyan-400" />
              <h2 className="text-3xl font-bold tracking-tight font-mono text-slate-100">Work_Experience_DAG</h2>
            </div>
            
            <div className="relative">
              {/* Animated Vertical Pipeline */}
              <DataPipeline />

              <div className="space-y-12">
                {resumeData.experience.map((exp, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-10% 0px" }}
                    className="relative pl-16 md:pl-24"
                  >
                    {/* DAG Node Icon */}
                    <div className="absolute left-[13px] md:left-[25px] top-4 w-8 h-8 rounded bg-[#0d1117] border-2 border-cyan-500 flex items-center justify-center shadow-[0_0_10px_rgba(6,182,212,0.3)] z-10">
                      <Database className="w-4 h-4 text-cyan-400" />
                    </div>

                    {/* Task Box */}
                    <div className="p-6 rounded-lg bg-[#0a0f1c]/80 border border-slate-700/60 hover:border-cyan-500/50 transition-colors backdrop-blur-md group">
                      <div className="flex flex-col lg:flex-row justify-between lg:items-center mb-5 gap-3 border-b border-slate-800 pb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-green-500/10 text-green-400 border border-green-500/20 flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" /> SUCCESS
                            </span>
                            <span className="text-xs font-mono text-slate-500">task_id: {exp.company.toLowerCase().replace(' ', '_')}</span>
                          </div>
                          <h3 className="text-xl font-bold text-slate-100">{exp.role}</h3>
                          <div className="text-cyan-400 font-mono text-sm">{exp.company} <span className="text-slate-500">[{exp.location}]</span></div>
                        </div>
                        <div className="text-slate-400 text-xs font-mono bg-slate-900/80 px-3 py-1.5 rounded border border-slate-800">
                          execution_time: {exp.dates}
                        </div>
                      </div>
                      <ul className="space-y-3 font-mono text-[13px] text-slate-300">
                        {exp.bullets.map((b, j) => (
                          <li key={j} className="flex gap-3 group-hover:text-slate-200 transition-colors">
                            <span className="text-cyan-600 mt-0.5">↳</span>
                            <span className="leading-relaxed">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* PROJECTS (Architecture Nodes) */}
          <section className="py-20 border-t border-slate-800/50">
            <div className="flex items-center gap-3 mb-10">
              <Cloud className="w-8 h-8 text-blue-400" />
              <h2 className="text-3xl font-bold tracking-tight font-mono text-slate-100">Deployed_Systems</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {resumeData.projects.map((proj, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  className="p-6 rounded-xl bg-gradient-to-br from-[#0a0f1c] to-[#020617] border border-slate-700/60 hover:border-blue-500/40 relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Server className="w-24 h-24 text-blue-500" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-bold text-slate-100 font-mono">{proj.title}</h3>
                      <span className="text-[10px] font-mono bg-blue-500/10 text-blue-400 px-2 py-1 rounded border border-blue-500/20">{proj.dates}</span>
                    </div>
                    <ul className="space-y-2.5 font-mono text-xs text-slate-400 mb-4">
                      {proj.bullets.map((b, j) => (
                        <li key={j} className="flex gap-2">
                          <div className="w-1 h-1 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                          <span className="leading-relaxed">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* SKILL CLUSTERS */}
          <section className="py-20 border-t border-slate-800/50">
            <div className="flex items-center gap-3 mb-10">
              <Cpu className="w-8 h-8 text-purple-400" />
              <h2 className="text-3xl font-bold tracking-tight font-mono text-slate-100">Tech_Stack_Clusters</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {Object.entries(resumeData.skills).map(([category, skills], i) => (
                <div key={i} className="p-5 rounded-lg bg-[#0a0f1c]/50 border border-slate-800">
                  <h3 className="text-xs font-mono text-purple-400 uppercase mb-4 border-b border-purple-500/20 pb-2">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {(skills as string[]).map((skill: string, j: number) => (
                      <span key={j} className="px-2.5 py-1 bg-[#161b22] border border-slate-700 rounded text-[11px] font-mono text-slate-300 hover:border-purple-500/50 hover:text-purple-300 cursor-default transition-colors">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
          
        </div>
      </main>
    </>
  );
}