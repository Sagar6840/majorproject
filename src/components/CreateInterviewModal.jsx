import React, { useState } from 'react';
import { X, Video, Link as LinkIcon, Check, Sparkles, User, HelpCircle, Layers } from 'lucide-react';

export const CreateInterviewModal = ({ isOpen, onClose, onStartRoom }) => {
  const [candidateName, setCandidateName] = useState('Rohan Mehta');
  const [role, setRole] = useState('Senior Fullstack Engineer');
  const [topic, setTopic] = useState('two-sum');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const generatedLink = `https://talentiq.ai/room/int-${Math.floor(100000 + Math.random() * 900000)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleStart = () => {
    onStartRoom({
      candidateName,
      role,
      topicId: topic
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-shell w-full max-w-lg overflow-hidden border border-slate-200 shadow-2xl animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-tiq-blue/20 text-tiq-blue rounded-md border border-tiq-blue/30">
              <Video className="w-5 h-5 text-tiq-blue" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">Schedule 1:1 Interview Room</h2>
              <p className="text-xs text-slate-400">Configure session parameters & launch room</p>
            </div>
          </div>

          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-white rounded-full hover:bg-slate-800">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 text-xs">
          
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Candidate Name</label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:border-tiq-blue"
                placeholder="e.g. Rohan Mehta"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Target Position / Role</label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:border-tiq-blue"
              placeholder="e.g. Senior Frontend Engineer"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Question / Problem Topic</label>
            <div className="relative">
              <Layers className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:border-tiq-blue cursor-pointer"
              >
                <option value="two-sum">Two Sum & Target Pair (Arrays & Hashing - Easy)</option>
                <option value="valid-parentheses">Valid Parentheses (Stacks & Strings - Easy)</option>
                <option value="lru-cache">Design LRU Cache (System Design - Hard)</option>
              </select>
            </div>
          </div>

          {/* Generated Room Link Box */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-md space-y-1.5">
            <div className="font-semibold text-slate-600 flex items-center justify-between">
              <span>Interview Room Access Link</span>
              <span className="text-[10px] text-tiq-green font-bold">WebRTC Encrypted</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={generatedLink}
                className="flex-1 px-2.5 py-1 bg-white border border-slate-300 rounded text-slate-600 font-mono text-[11px]"
              />
              <button
                onClick={handleCopy}
                className="px-3 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded text-[11px] flex items-center gap-1 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-tiq-green" /> : <LinkIcon className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-slate-300 hover:bg-slate-100 text-slate-700 rounded-md font-semibold"
          >
            Cancel
          </button>

          <button
            onClick={handleStart}
            className="px-5 py-2 bg-tiq-blue hover:bg-blue-700 text-white rounded-md font-semibold flex items-center gap-2 shadow transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            <span>Launch Interview Room</span>
          </button>
        </div>

      </div>
    </div>
  );
};
