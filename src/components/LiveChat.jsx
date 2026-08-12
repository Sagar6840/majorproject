import React, { useState, useEffect, useRef } from 'react';
import { Send, MessageSquare, Mic, MicOff, Activity, FileText } from 'lucide-react';

export const LiveChat = ({
  chatHistory,
  onSendMessage,
  onSpeechTranscribed,
  interviewerName = "Sagar Patil (Interviewer)",
  candidateName = "Candidate"
}) => {
  const [inputText, setInputText] = useState('');
  const [senderRole, setSenderRole] = useState('Interviewer'); // 'Interviewer' | 'Candidate'
  const [isListening, setIsListening] = useState(false);
  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  // Speech Recognition for live speech transcribe into AI Scribe notes
  useEffect(() => {
    if (typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            transcript = event.results[i][0].transcript;
            if (transcript.trim()) {
              onSpeechTranscribed({
                speaker: senderRole === 'Interviewer' ? interviewerName : candidateName,
                text: transcript.trim()
              });
            }
          }
        }
      };

      recognition.onend = () => {
        if (isListening) {
          try { recognition.start(); } catch (e) {}
        }
      };

      recognitionRef.current = recognition;
    }
  }, [senderRole, interviewerName, candidateName]);

  const toggleVoiceTranscribe = () => {
    if (!recognitionRef.current) {
      alert("Live Speech Recognition API is ready. You can type or use speech transcribe.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.warn(err);
      }
    }
  };

  const handleSend = (e) => {
    e?.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage({
      sender: senderRole === 'Interviewer' ? interviewerName : candidateName,
      text: inputText.trim(),
      role: senderRole
    });
    setInputText('');
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-900 border border-slate-800 rounded-card overflow-hidden shadow-lg min-h-[280px]">
      {/* Header */}
      <div className="h-10 bg-slate-950 border-b border-slate-800 px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
          <MessageSquare className="w-3.5 h-3.5 text-tiq-blue" />
          <span>Live 1:1 Chat & Transcribe</span>
        </div>

        {/* Sender Toggle */}
        <div className="flex items-center gap-1 bg-slate-800 p-0.5 rounded text-[10px]">
          <button
            onClick={() => setSenderRole('Interviewer')}
            className={`px-2 py-0.5 rounded font-semibold transition-colors ${
              senderRole === 'Interviewer' ? 'bg-tiq-blue text-white' : 'text-slate-400'
            }`}
          >
            Interviewer
          </button>
          <button
            onClick={() => setSenderRole('Candidate')}
            className={`px-2 py-0.5 rounded font-semibold transition-colors ${
              senderRole === 'Candidate' ? 'bg-tiq-green text-white' : 'text-slate-400'
            }`}
          >
            Candidate
          </button>
        </div>
      </div>

      {/* Message Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-900/50">
        {chatHistory.map((msg, idx) => {
          const isInterviewer = msg.role === 'Interviewer' || msg.sender?.includes('Sagar');
          return (
            <div
              key={idx}
              className={`flex gap-2.5 ${isInterviewer ? 'items-start' : 'items-start flex-row-reverse'}`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 font-bold border ${
                  isInterviewer
                    ? 'bg-tiq-blue/20 text-tiq-blue border-tiq-blue/30'
                    : 'bg-tiq-green/20 text-tiq-green border-tiq-green/30'
                }`}
              >
                {isInterviewer ? 'SP' : 'CD'}
              </div>

              <div
                className={`max-w-[82%] rounded-xl px-3.5 py-2 text-xs leading-relaxed ${
                  isInterviewer
                    ? 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-none'
                    : 'bg-tiq-blue text-white rounded-tr-none'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-0.5 opacity-75 text-[10px]">
                  <span className="font-bold">{msg.sender}</span>
                  <span>{msg.timestamp}</span>
                </div>
                <p className="whitespace-pre-wrap font-sans">{msg.text || msg.message}</p>
              </div>
            </div>
          );
        })}
        <div ref={chatEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="p-2.5 bg-slate-950 border-t border-slate-800 flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={toggleVoiceTranscribe}
          className={`p-2 rounded-full border transition-all ${
            isListening 
              ? 'bg-tiq-red text-white border-red-500 animate-pulse' 
              : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
          }`}
          title={isListening ? "Speech Transcriber Active" : "Enable Speech Transcribe"}
        >
          {isListening ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
        </button>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={`Type message as ${senderRole}...`}
          className="flex-1 bg-slate-900 border border-slate-700 rounded-md px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-tiq-blue placeholder:text-slate-500"
        />

        <button
          type="submit"
          disabled={!inputText.trim()}
          className="px-3 py-1.5 bg-tiq-blue hover:bg-blue-600 disabled:opacity-40 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors"
        >
          <span>Send</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
