import React, { useState } from 'react';
import { Play, CheckCircle2, RotateCcw, Code, Sparkles, Terminal, Cpu } from 'lucide-react';

const LANGUAGES = [
  { id: 'javascript', name: 'JavaScript (Node.js)' },
  { id: 'python', name: 'Python 3' },
  { id: 'cpp', name: 'C++ 17' },
  { id: 'java', name: 'Java 17' }
];

export const CodeEditor = ({
  code,
  setCode,
  language,
  setLanguage,
  onRunCode,
  onSubmitCode,
  isRunning,
  question
}) => {
  const [activeTab, setActiveTab] = useState('console'); // 'console' | 'testcases'

  const lines = (code || '').split('\n');

  const handleReset = () => {
    if (question?.starterCode?.[language]) {
      setCode(question.starterCode[language]);
    }
  };

  const handleFormat = () => {
    // Simple mock formatting
    try {
      const formatted = code
        .split('\n')
        .map(line => line.trimEnd())
        .join('\n');
      setCode(formatted);
    } catch (e) {
      console.warn("Format error:", e);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#0F172A] text-slate-100 rounded-card overflow-hidden border border-slate-700 shadow-xl">
      {/* Editor Header / Toolbar */}
      <div className="h-12 bg-[#1E293B] border-b border-slate-700/80 px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-2.5 py-1 bg-slate-800 rounded border border-slate-700 text-xs text-slate-300 font-medium">
            <Code className="w-3.5 h-3.5 text-tiq-blue" />
            <select
              value={language}
              onChange={(e) => {
                const lang = e.target.value;
                setLanguage(lang);
                if (question?.starterCode?.[lang]) {
                  setCode(question.starterCode[lang]);
                }
              }}
              className="bg-transparent focus:outline-none text-slate-200 cursor-pointer font-sans"
            >
              {LANGUAGES.map(l => (
                <option key={l.id} value={l.id} className="bg-slate-800 text-slate-200">
                  {l.name}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleReset}
            title="Reset to initial template"
            className="flex items-center gap-1.5 px-2.5 py-1 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded transition-colors text-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <button
            onClick={handleFormat}
            title="Format Code"
            className="flex items-center gap-1.5 px-2.5 py-1 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded transition-colors text-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-tiq-amber" />
            <span>Format</span>
          </button>
        </div>

        {/* Execution Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onRunCode}
            disabled={isRunning}
            className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 rounded-md text-xs font-semibold transition-all active:scale-95 disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 text-tiq-green fill-tiq-green" />
            <span>{isRunning ? 'Running...' : 'Run Code'}</span>
          </button>

          <button
            onClick={onSubmitCode}
            disabled={isRunning}
            className="flex items-center gap-2 px-3 py-1.5 bg-tiq-blue hover:bg-blue-600 text-white rounded-md text-xs font-semibold shadow-md transition-all active:scale-95 disabled:opacity-50"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Submit Solution</span>
          </button>
        </div>
      </div>

      {/* Editor Workspace */}
      <div className="flex-1 relative font-mono text-sm overflow-hidden flex bg-[#0F172A]">
        {/* Line Numbers */}
        <div className="w-11 py-3 bg-[#0F172A] border-r border-slate-800 text-right pr-3 select-none text-slate-600 text-xs leading-6">
          {lines.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>

        {/* Text Area Code Editor */}
        <div className="flex-1 relative overflow-auto p-3">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck="false"
            className="w-full h-full bg-transparent text-slate-100 font-mono text-sm leading-6 resize-none focus:outline-none border-none whitespace-pre tab-4"
            style={{
              fontFamily: "'Fira Code', 'Courier New', Courier, monospace",
              tabSize: 2
            }}
          />
        </div>
      </div>

      {/* Footer Info & Quick Status */}
      <div className="h-7 bg-[#1E293B] border-t border-slate-800 px-4 flex items-center justify-between text-[11px] text-slate-400 font-mono shrink-0">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 text-tiq-green">
            <Cpu className="w-3 h-3" /> Auto-save Active
          </span>
          <span>UTF-8</span>
          <span>Spaces: 2</span>
        </div>
        <div>
          Lines: {lines.length} | Chars: {code.length}
        </div>
      </div>
    </div>
  );
};
