import React, { useState, useEffect } from 'react';
import { 
  Video, Play, CheckCircle2, Clock, Code, Sparkles, 
  ChevronLeft, Award, FileText, Activity, BookOpen, Layers, Terminal
} from 'lucide-react';
import { CodeEditor } from './CodeEditor';
import { VideoSection } from './VideoSection';
import { LiveChat } from './LiveChat';
import { 
  QUESTION_BANK, 
  executeCodeBackend, 
  processAIScribeEvent,
  generateCandidateReport 
} from '../services/interviewEngine';

export const InterviewRoom = ({
  candidateName = "Kai Anderson",
  interviewerName = "Sagar Patil (Interviewer)",
  selectedQuestionId = "two-sum",
  onLeaveRoom,
  onShowReport
}) => {
  const question = QUESTION_BANK.find(q => q.id === selectedQuestionId) || QUESTION_BANK[0];

  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState(question.starterCode[language] || question.starterCode.javascript);
  
  // Left panel active tab: 'problem' | 'scribe-notes'
  const [leftTab, setLeftTab] = useState('problem');
  
  // Code execution state
  const [isRunning, setIsRunning] = useState(false);
  const [evaluation, setEvaluation] = useState(null);
  const [activeConsoleTab, setActiveConsoleTab] = useState('output');

  // Live AI Scribe Log & Notes
  const [scribeNotes, setScribeNotes] = useState([
    `[AI Scribe] Session started for Candidate: ${candidateName} & Host: ${interviewerName}.`,
    `[AI Scribe] Question assigned: "${question.title}" (${question.category}).`
  ]);

  // Chat History
  const [chatHistory, setChatHistory] = useState([
    {
      sender: interviewerName,
      role: 'Interviewer',
      message: `Welcome ${candidateName}! Whenever you're ready, take a look at the problem on the left and feel free to start writing your logic.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  // Timer
  const [secondsElapsed, setSecondsElapsed] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsElapsed(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Code Execution Handler
  const handleRunCode = () => {
    setIsRunning(true);
    
    setTimeout(() => {
      const evalResult = executeCodeBackend(code, language, question);
      setEvaluation(evalResult);
      setIsRunning(false);
      setActiveConsoleTab('output');

      // AI Silent Scribe logs code execution note
      const scribeRes = processAIScribeEvent({
        eventType: 'CODE_EXECUTED',
        content: evalResult
      });

      if (scribeRes?.noteBullet) {
        setScribeNotes(prev => [...prev, scribeRes.noteBullet]);
      }
    }, 500);
  };

  // Submit & Generate Interviewer Assessment Report
  const handleSubmitSolution = () => {
    const evalResult = executeCodeBackend(code, language, question);
    setEvaluation(evalResult);
    
    const report = generateCandidateReport({
      candidateName,
      interviewerName,
      question,
      codeExecution: evalResult,
      scribeNotes,
      elapsedTime: formatTime(secondsElapsed)
    });

    onShowReport(report);
  };

  // Chat Sender
  const handleSendMessage = (msgObj) => {
    const newMsg = {
      sender: msgObj.sender,
      role: msgObj.role,
      message: msgObj.text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatHistory(prev => [...prev, newMsg]);

    const scribeRes = processAIScribeEvent({
      eventType: 'CHAT_MESSAGE',
      content: { sender: msgObj.sender, text: msgObj.text }
    });

    if (scribeRes?.noteBullet) {
      setScribeNotes(prev => [...prev, scribeRes.noteBullet]);
    }
  };

  // Live Speech Transcribe received from Mic
  const handleSpeechTranscribed = ({ speaker, text }) => {
    const scribeRes = processAIScribeEvent({
      eventType: 'SPEECH_TRANSCRIPT',
      content: { speaker, text }
    });

    if (scribeRes?.noteBullet) {
      setScribeNotes(prev => [...prev, scribeRes.noteBullet]);
    }
  };

  return (
    <div className="h-screen w-screen bg-slate-950 flex flex-col font-sans text-slate-100 overflow-hidden select-none">
      
      {/* 1. TOP ROOM NAVIGATION BAR */}
      <div className="h-14 bg-slate-900 border-b border-slate-800 px-5 flex items-center justify-between shrink-0 shadow-md">
        
        <div className="flex items-center gap-4">
          <button
            onClick={onLeaveRoom}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-md text-xs font-semibold border border-slate-700 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Dashboard</span>
          </button>

          <div className="h-5 w-px bg-slate-800"></div>

          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-tiq-red animate-pulse"></div>
            <div>
              <div className="text-xs font-bold text-slate-100 flex items-center gap-2">
                <span>1:1 Interview Room</span>
                <span className="px-2 py-0.5 bg-tiq-green/20 text-tiq-green border border-tiq-green/30 rounded text-[10px] font-bold">1:1 LIVE CALL</span>
              </div>
              <div className="text-[11px] text-slate-400">
                Interviewer: <strong className="text-slate-200">{interviewerName}</strong> &middot; Candidate: <strong className="text-slate-200">{candidateName}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Live Timer */}
        <div className="flex items-center gap-2 px-3 py-1 bg-slate-950 border border-slate-800 rounded-full text-xs font-mono text-tiq-green font-bold shadow-inner">
          <Clock className="w-3.5 h-3.5" />
          <span>{formatTime(secondsElapsed)}</span>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleSubmitSolution}
            className="flex items-center gap-2 px-4 py-1.5 bg-tiq-blue hover:bg-blue-600 text-white rounded-md text-xs font-bold shadow transition-all active:scale-95"
          >
            <Award className="w-4 h-4" />
            <span>Finish Interview & Generate Report</span>
          </button>
        </div>

      </div>

      {/* 2. THREE-COLUMN WORKSPACE */}
      <div className="flex-1 p-3 gap-3 grid grid-cols-12 overflow-hidden bg-slate-950">
        
        {/* LEFT COLUMN: Problem Description & AI Scribe Notes Log (Cols 3) */}
        <div className="col-span-3 bg-slate-900 border border-slate-800 rounded-card flex flex-col overflow-hidden shadow-lg">
          
          <div className="h-10 bg-slate-950 border-b border-slate-800 flex items-center px-2 shrink-0">
            <button
              onClick={() => setLeftTab('problem')}
              className={`flex-1 py-1.5 text-xs font-semibold text-center rounded transition-colors ${
                leftTab === 'problem' ? 'bg-slate-800 text-slate-100 border border-slate-700' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Problem
            </button>
            <button
              onClick={() => setLeftTab('scribe-notes')}
              className={`flex-1 py-1.5 text-xs font-semibold text-center rounded transition-colors flex items-center justify-center gap-1 ${
                leftTab === 'scribe-notes' ? 'bg-slate-800 text-slate-100 border border-slate-700' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Activity className="w-3 h-3 text-tiq-green" />
              <span>AI Scribe Log ({scribeNotes.length})</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs text-slate-300">
            {leftTab === 'problem' && (
              <>
                <div className="space-y-2 border-b border-slate-800 pb-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 bg-tiq-blue/20 text-tiq-blue border border-tiq-blue/30 rounded text-[10px] font-bold">
                      {question.difficulty}
                    </span>
                    <span className="text-slate-400 text-[11px] font-mono">{question.category}</span>
                  </div>
                  <h2 className="text-sm font-bold text-slate-100">{question.title}</h2>
                </div>

                <div className="space-y-2">
                  <div className="font-semibold text-slate-200">Problem Statement</div>
                  <p className="leading-relaxed whitespace-pre-wrap text-slate-300 font-sans">
                    {question.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="font-semibold text-slate-200">Sample Test Cases</div>
                  {question.examples.map((ex, i) => (
                    <div key={i} className="p-3 bg-slate-950 border border-slate-800 rounded font-mono text-[11px] space-y-1">
                      <div><strong className="text-tiq-blue">Input:</strong> {ex.input}</div>
                      <div><strong className="text-tiq-green">Output:</strong> {ex.output}</div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {leftTab === 'scribe-notes' && (
              <div className="space-y-3">
                <div className="font-bold text-slate-200 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-tiq-green">
                    <Activity className="w-4 h-4" /> AI Notetaker & Transcribe Log
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">Listening Live</span>
                </div>
                
                <p className="text-[11px] text-slate-400 leading-relaxed italic border-b border-slate-800 pb-2">
                  The AI Notetaker silently records spoken audio transcripts, code executions, and chat notes during this 1:1 interview.
                </p>

                <div className="space-y-2 font-mono text-[11px]">
                  {scribeNotes.map((note, idx) => (
                    <div key={idx} className="p-2.5 bg-slate-950 border border-slate-800/80 rounded leading-relaxed text-slate-300">
                      {note}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* MIDDLE COLUMN: Code Editor & Test Drawer (Cols 5) */}
        <div className="col-span-5 flex flex-col gap-3 overflow-hidden">
          <CodeEditor
            code={code}
            setCode={setCode}
            language={language}
            setLanguage={setLanguage}
            onRunCode={handleRunCode}
            onSubmitCode={handleSubmitSolution}
            isRunning={isRunning}
            question={question}
          />

          <div className="h-44 bg-slate-900 border border-slate-800 rounded-card flex flex-col overflow-hidden shadow-lg shrink-0">
            <div className="h-9 bg-slate-950 border-b border-slate-800 px-3 flex items-center justify-between text-xs shrink-0">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveConsoleTab('output')}
                  className={`px-3 py-1 font-semibold rounded text-xs transition-colors ${
                    activeConsoleTab === 'output' ? 'bg-slate-800 text-slate-100' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5 inline mr-1 text-tiq-blue" />
                  Console Output
                </button>
                <button
                  onClick={() => setActiveConsoleTab('testcases')}
                  className={`px-3 py-1 font-semibold rounded text-xs transition-colors ${
                    activeConsoleTab === 'testcases' ? 'bg-slate-800 text-slate-100' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Test Results ({question.testCases.length})
                </button>
              </div>

              {evaluation && (
                <div className="text-[11px] font-mono text-slate-400">
                  Time: <span className="text-tiq-green font-bold">{evaluation.executionTime}ms</span>
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-3 font-mono text-xs text-slate-300 bg-slate-950">
              {activeConsoleTab === 'output' && (
                <pre className="whitespace-pre-wrap font-mono leading-relaxed">
                  {evaluation ? evaluation.output : '> Click "Run Code" to execute tests.'}
                </pre>
              )}

              {activeConsoleTab === 'testcases' && (
                <div className="space-y-2">
                  {evaluation?.testResults?.length ? (
                    evaluation.testResults.map((tr) => (
                      <div
                        key={tr.id}
                        className={`p-2 rounded border flex items-center justify-between text-[11px] ${
                          tr.passed ? 'bg-tiq-green/10 border-tiq-green/30 text-slate-200' : 'bg-tiq-red/10 border-tiq-red/30 text-slate-200'
                        }`}
                      >
                        <div>Test #{tr.id}: <span className="text-slate-400">{tr.input}</span></div>
                        <div className="text-tiq-green font-bold">{tr.expected}</div>
                      </div>
                    ))
                  ) : (
                    <div className="text-slate-500 italic text-center py-4">Run solution to view test status.</div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Dual Video Call & Live Chat (Cols 4) */}
        <div className="col-span-4 flex flex-col gap-3 overflow-hidden">
          <VideoSection
            interviewerName={interviewerName}
            candidateName={candidateName}
            isAIScribeActive={true}
          />

          <LiveChat
            chatHistory={chatHistory}
            onSendMessage={handleSendMessage}
            onSpeechTranscribed={handleSpeechTranscribed}
            interviewerName={interviewerName}
            candidateName={candidateName}
          />
        </div>

      </div>
    </div>
  );
};
