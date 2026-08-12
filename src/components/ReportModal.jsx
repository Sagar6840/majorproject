import React from 'react';
import { Award, CheckCircle2, AlertTriangle, FileText, Download, X, User, Calendar, Clock, Sparkles } from 'lucide-react';

export const ReportModal = ({ report, onClose }) => {
  if (!report) return null;

  const getVerdictStyle = (rec) => {
    switch (rec) {
      case 'STRONG HIRE':
        return 'bg-tiq-green text-white border-tiq-green';
      case 'HIRE':
        return 'bg-tiq-blue text-white border-tiq-blue';
      case 'WEAK PASS':
        return 'bg-tiq-amber text-white border-tiq-amber';
      case 'REJECT':
        return 'bg-tiq-red text-white border-tiq-red';
      default:
        return 'bg-slate-700 text-white';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-shell w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col border border-slate-200 shadow-2xl animate-in fade-in zoom-in duration-200">
        
        {/* Modal Header */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-tiq-blue/20 text-tiq-blue rounded-lg border border-tiq-blue/30">
              <Award className="w-6 h-6 text-tiq-blue" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-slate-100">AI Candidate Evaluation Report</h2>
                <span className="px-2 py-0.5 bg-tiq-green/20 text-tiq-green border border-tiq-green/30 text-[10px] font-semibold rounded">Verified by TalentIQ</span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">Automated deep technical assessment and scoring breakdown</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50 text-slate-800">
          
          {/* Top Banner Card */}
          <div className="bg-white p-5 rounded-card border border-slate-200 shadow-sm flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center font-bold text-xl text-tiq-blue">
                {report.candidateName.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">{report.candidateName}</h3>
                <div className="text-xs text-slate-500 font-medium flex items-center gap-3 mt-1">
                  <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {report.role}</span>
                  <span>&middot;</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {report.duration}</span>
                </div>
              </div>
            </div>

            {/* Verdict Badge */}
            <div className="flex flex-col items-end">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">Recommendation</div>
              <div className={`px-4 py-1.5 rounded-full text-xs font-bold border shadow-sm ${getVerdictStyle(report.recommendation)}`}>
                {report.recommendation}
              </div>
            </div>
          </div>

          {/* Overall Rating & Scores Grid */}
          <div className="grid grid-cols-5 gap-4">
            {/* Rating Big Stat */}
            <div className="col-span-2 bg-gradient-to-br from-slate-900 to-indigo-950 p-5 rounded-card text-white flex flex-col justify-between shadow-md">
              <div className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-tiq-amber" /> Overall AI Score
              </div>
              <div className="my-3">
                <span className="text-4xl font-extrabold text-white">{report.overallRating}</span>
                <span className="text-lg text-slate-400 font-semibold"> / 10</span>
              </div>
              <div className="text-[11px] text-slate-300">
                Top 12% among evaluated candidates for this position.
              </div>
            </div>

            {/* Score Breakdown Bars */}
            <div className="col-span-3 bg-white p-5 rounded-card border border-slate-200 shadow-sm flex flex-col justify-between gap-3">
              <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">Competency Breakdown</div>
              <ScoreRow label="Code Correctness" score={report.scores.codeCorrectness} color="bg-tiq-green" />
              <ScoreRow label="Complexity Optimization" score={report.scores.complexityOptimization} color="bg-tiq-blue" />
              <ScoreRow label="Problem Solving & Edge Cases" score={report.scores.problemSolving} color="bg-tiq-amber" />
              <ScoreRow label="Communication & Clarity" score={report.scores.communication} color="bg-tiq-purple" />
            </div>
          </div>

          {/* Summary & Strengths */}
          <div className="grid grid-cols-2 gap-4">
            {/* Strengths */}
            <div className="bg-white p-5 rounded-card border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-tiq-green uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-tiq-green" /> Key Strengths
              </div>
              <ul className="space-y-2">
                {report.strengths.map((str, i) => (
                  <li key={i} className="text-xs text-slate-700 flex items-start gap-2 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-tiq-green mt-1.5 shrink-0"></span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Improvement Points */}
            <div className="bg-white p-5 rounded-card border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-tiq-amber uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4 text-tiq-amber" /> Focus Areas
              </div>
              <ul className="space-y-2">
                {report.areasForImprovement.map((area, i) => (
                  <li key={i} className="text-xs text-slate-700 flex items-start gap-2 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-tiq-amber mt-1.5 shrink-0"></span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Executive Summary */}
          <div className="bg-white p-5 rounded-card border border-slate-200 shadow-sm space-y-2">
            <div className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4 text-tiq-blue" /> Executive Summary
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">{report.summary}</p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={() => alert("Report downloaded successfully as PDF!")}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-xs rounded-md shadow-sm transition-colors"
          >
            <Download className="w-4 h-4 text-tiq-blue" />
            <span>Download PDF Report</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 bg-tiq-blue hover:bg-blue-700 text-white font-semibold text-xs rounded-md shadow transition-colors"
          >
            Close Report
          </button>
        </div>

      </div>
    </div>
  );
};

const ScoreRow = ({ label, score, color }) => (
  <div className="flex items-center gap-3 text-xs">
    <span className="w-36 text-slate-600 font-medium truncate shrink-0">{label}</span>
    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
      <div className={`h-full ${color} rounded-full transition-all duration-700`} style={{ width: `${(score / 10) * 100}%` }}></div>
    </div>
    <span className="w-10 text-right font-bold text-slate-900 shrink-0">{score}/10</span>
  </div>
);
