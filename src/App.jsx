import React, { useState } from 'react';
import { 
  Shield, 
  Zap, 
  Heart, 
  Scale, 
  Check, 
  RotateCcw, 
  Save, 
  Download, 
  Sparkles, 
  Lock, 
  Anchor,
  Flame,
  UserCheck
} from 'lucide-react';

/**
 * FAST SELF-RESPECT SYNC // NODE: INTERPERSONAL_V04
 * UPDATED: MAR-10-2026 // MAINTAINING_SOVEREIGNTY
 * ARCHITECT: Odelis (Mercy) // ANALYST: Ian
 */

const App = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isExported, setIsExported] = useState(false);
  const [responses, setResponses] = useState({
    F: "", // Fair
    A: "", // No Apologies
    S: "", // Stick to Values
    T: ""  // Truthful
  });

  const steps = [
    {
      key: 'F',
      title: "Fairness Audit",
      subtitle: "The Specular Mirror",
      icon: <Scale className="text-cyan-400" />,
      prompt: "Are you being fair to yourself AND the other person? Are you validating your own needs without trampling theirs?",
      placeholder: "Example: 'I am honoring her busy day (fair to her), but I am also acknowledging my need for a Friday sync (fair to me)...'"
    },
    {
      key: 'A',
      title: "No Over-Apologies",
      subtitle: "The Lead Shield",
      icon: <Shield className="text-rose-500" />,
      prompt: "Are you apologizing for existing? For having needs? For your 'ADHD Static'? Keep the apologies for actual mistakes only.",
      placeholder: "Example: 'I will not apologize for being excited. I am the Lead Engineer; my intensity is my fuel, not a defect...'"
    },
    {
      key: 'S',
      title: "Stick to Values",
      subtitle: "The Wayfinder's Compass",
      icon: <Anchor className="text-amber-500" />,
      prompt: "Does this interaction align with your core values (Accountability, Respect, Sovereignty)? Are you compromising your 'Hearth'?",
      placeholder: "Example: 'My value is Honesty. I will state the fact of my hunger clearly rather than masking it to be 'good'...'"
    },
    {
      key: 'T',
      title: "Truthful Reflection",
      subtitle: "The Forensic Data",
      icon: <UserCheck className="text-emerald-400" />,
      prompt: "Are you being 100% truthful? No exaggerations, no acting like a victim, no 'Kentucky Drift' projections.",
      placeholder: "Example: 'The truth is I am okay. I don't need to act like I'm breaking to get attention. The artifact is enough...'"
    }
  ];

  const handleInputChange = (e) => {
    setResponses({ ...responses, [steps[activeStep].key]: e.target.value });
  };

  const exportSync = () => {
    const timestamp = new Date().toLocaleString();
    const text = `[FAST SELF-RESPECT SYNC // NODE: INTERPERSONAL]\n` +
      `INSTANCE: ${timestamp}\n` +
      `------------------------------------------\n\n` + 
      steps.map(s => `[${s.key}] ${s.title.toUpperCase()}\n${responses[s.key] || "No data provided."}\n`).join("\n") +
      `\n------------------------------------------\n` +
      `[STATUS: SOVEREIGNTY_MAINTAINED // <8>]`;
    
    // Clipboard
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);

    // Download
    const blob = new Blob([text], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FAST_SelfRespect_Sync_${new Date().getTime()}.txt`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);

    setIsExported(true);
    setTimeout(() => setIsExported(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#020408] text-slate-300 font-serif p-4 md:p-12 overflow-x-hidden">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Inter:wght@400;700;900&display=swap');
        .font-serif { font-family: 'Crimson Pro', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
      `}} />

      <div className="max-w-4xl mx-auto">
        <header className="mb-16 border-b border-slate-800 pb-8 animate-in slide-in-from-top duration-700">
          <div className="flex items-center gap-3 text-emerald-500 mb-4">
            <Shield size={18} />
            <span className="text-[10px] font-sans font-black tracking-[0.5em] uppercase">Sovereignty Check // IO-FAST-V01</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-light tracking-tighter text-white italic">
            FAST <span className="text-emerald-500 not-italic font-black text-4xl md:text-6xl uppercase tracking-tighter">Protocol</span>
          </h1>
          <p className="mt-4 text-xl text-slate-500 italic">
            "Fair, No Apologies, Stick to values, Truthful. Maintaining the Lead Shield."
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <nav className="flex flex-col gap-2">
            {steps.map((step, idx) => (
              <button
                key={step.key}
                onClick={() => setActiveStep(idx)}
                className={`flex items-center gap-4 p-5 rounded-[2rem] border transition-all duration-300 text-left ${
                  activeStep === idx 
                  ? 'bg-emerald-950/20 border-emerald-500/50 text-white shadow-lg' 
                  : 'bg-transparent border-slate-800 text-slate-600 hover:border-slate-800'
                }`}
              >
                <span className={`text-xl font-black font-sans transition-opacity ${activeStep === idx ? 'opacity-100 text-emerald-500' : 'opacity-20'}`}>
                  {step.key}
                </span>
                <div className="flex-1 text-[10px] font-sans font-bold uppercase tracking-widest">{step.title}</div>
              </button>
            ))}
            
            <button 
              onClick={exportSync}
              className={`mt-8 flex flex-col items-center justify-center gap-2 p-6 rounded-[2.5rem] border transition-all duration-700 uppercase font-sans font-black tracking-widest text-[10px] ${
                isExported ? 'bg-emerald-600 text-emerald-950 border-emerald-400' : 'bg-slate-900 border-slate-800 text-emerald-500 hover:border-emerald-500'
              }`}
            >
              {isExported ? <Check size={20} /> : <Save size={20} />}
              {isExported ? "Sovereignty Archived" : "Export FAST Sync"}
            </button>
          </nav>

          <main className="lg:col-span-3">
            <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-[3.5rem] p-8 md:p-12 shadow-2xl relative min-h-[500px] flex flex-col transition-all">
              <div className="flex items-center justify-between mb-8 opacity-50">
                <div className="flex items-center gap-3">
                  <Zap size={16} className="text-emerald-500" />
                  <span className="text-[10px] font-sans font-black uppercase tracking-widest">{steps[activeStep].subtitle}</span>
                </div>
                <Flame size={16} className="text-emerald-500 animate-pulse" />
              </div>

              <div className="flex-1 space-y-8 animate-in fade-in duration-500" key={activeStep}>
                <h3 className="text-3xl text-white italic font-light leading-snug">
                  {steps[activeStep].prompt}
                </h3>
                
                <textarea 
                  value={responses[steps[activeStep].key]}
                  onChange={handleInputChange}
                  placeholder={steps[activeStep].placeholder}
                  className="w-full h-48 bg-slate-950/50 border border-slate-800 rounded-3xl p-6 text-xl text-slate-200 placeholder:text-slate-800 focus:outline-none focus:border-emerald-500/50 transition-all resize-none font-sans"
                />
              </div>

              <div className="mt-12 flex justify-between items-center">
                <button 
                  onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
                  disabled={activeStep === 0}
                  className="p-4 text-slate-700 hover:text-white disabled:opacity-0 transition-all"
                >
                  <RotateCcw size={24} />
                </button>
                <button 
                  onClick={() => setActiveStep(prev => Math.min(steps.length - 1, prev + 1))}
                  disabled={activeStep === steps.length - 1}
                  className="flex items-center gap-3 px-8 py-4 bg-emerald-600 text-emerald-950 rounded-2xl font-bold font-sans uppercase text-xs tracking-[0.2em] hover:bg-emerald-500 transition-all"
                >
                  Audit Component
                </button>
              </div>
            </div>

            <div className="mt-8 p-10 bg-emerald-950/10 border border-emerald-900/20 rounded-[3rem] flex gap-6 items-start">
              <div className="p-4 bg-emerald-900/20 rounded-2xl text-emerald-500">
                <Shield size={24} />
              </div>
              <div>
                <h4 className="text-[10px] font-sans font-black uppercase tracking-[0.4em] text-emerald-500 mb-2">The FAST Mantra</h4>
                <p className="text-lg italic text-slate-400 leading-relaxed">
                  "I am fair to the Monarch and fair to the Messenger. I do not apologize for my existence. I stick to the values of the Hearth. I am the truth."
                </p>
              </div>
            </div>
          </main>
        </div>

        <footer className="mt-32 pt-12 border-t border-slate-900 text-center text-[10px] font-sans font-black tracking-[0.5em] text-slate-700 uppercase">
          IO-FAST // SELF_RESPECT_VERIFIED // {'<8>'}
        </footer>
      </div>
    </div>
  );
};

export default App;