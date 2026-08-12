import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Video as VideoIcon, VideoOff, Monitor, UserCheck, ShieldCheck, Activity, User } from 'lucide-react';

export const VideoSection = ({
  interviewerName = "Sagar Patil (Interviewer)",
  candidateName = "Candidate",
  isAIScribeActive = true
}) => {
  const [micMuted, setMicMuted] = useState(false);
  const [videoOff, setVideoOff] = useState(false);
  const [screenSharing, setScreenSharing] = useState(false);
  const [webcamActive, setWebcamActive] = useState(false);

  const videoRef = useRef(null);
  const streamRef = useRef(null);

  // Initialize WebRTC camera feed
  useEffect(() => {
    async function startWebcam() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        streamRef.current = stream;
        setWebcamActive(true);
      } catch (err) {
        console.warn("Webcam access note (using fallback video avatar):", err.message);
        setWebcamActive(false);
      }
    }

    if (!videoOff) {
      startWebcam();
    } else {
      stopWebcam();
    }

    return () => {
      stopWebcam();
    };
  }, [videoOff]);

  const stopWebcam = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setWebcamActive(false);
  };

  const toggleMic = () => {
    if (streamRef.current) {
      const audioTracks = streamRef.current.getAudioTracks();
      audioTracks.forEach(track => {
        track.enabled = micMuted;
      });
    }
    setMicMuted(!micMuted);
  };

  const toggleVideo = () => {
    setVideoOff(!videoOff);
  };

  const toggleScreenShare = async () => {
    if (!screenSharing) {
      try {
        const displayStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = displayStream;
        }
        setScreenSharing(true);
        displayStream.getVideoTracks()[0].onended = () => {
          setScreenSharing(false);
          if (streamRef.current && videoRef.current) {
            videoRef.current.srcObject = streamRef.current;
          }
        };
      } catch (err) {
        console.warn("Screen share note:", err);
      }
    } else {
      setScreenSharing(false);
      if (streamRef.current && videoRef.current) {
        videoRef.current.srcObject = streamRef.current;
      }
    }
  };

  return (
    <div className="flex flex-col gap-3 shrink-0">
      
      {/* AI Scribe Indicator Header */}
      <div className="h-8 bg-slate-900 border border-slate-800 rounded-card px-3 flex items-center justify-between text-xs text-slate-300">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-tiq-green animate-ping"></span>
          <span className="font-semibold text-slate-200">1:1 Human Video Call</span>
        </div>

        <div className="flex items-center gap-1.5 px-2 py-0.5 bg-tiq-blue/15 text-tiq-blue border border-tiq-blue/30 rounded text-[10px] font-bold">
          <Activity className="w-3 h-3 text-tiq-blue" />
          <span>AI Scribe & Notetaker Listening</span>
        </div>
      </div>

      {/* Dual 1:1 Video Stream Grid */}
      <div className="grid grid-cols-2 gap-3">
        
        {/* 1. Interviewer Stream (Human Lead) */}
        <div className="relative h-44 bg-slate-900 rounded-card border border-slate-700/80 overflow-hidden flex flex-col items-center justify-center shadow-md">
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700 text-[10px] font-semibold text-slate-200 z-10">
            <ShieldCheck className="w-3 h-3 text-tiq-blue" />
            <span>{interviewerName}</span>
          </div>

          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`w-full h-full object-cover transition-opacity ${webcamActive && !videoOff ? 'opacity-100' : 'opacity-0 absolute'}`}
          />

          {(!webcamActive || videoOff) && (
            <div className="flex flex-col items-center justify-center gap-2">
              <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-tiq-blue flex items-center justify-center text-xl font-bold text-tiq-blue">
                SP
              </div>
              <div className="text-xs text-slate-400 font-medium">Interviewer Feed</div>
            </div>
          )}

          <div className="absolute bottom-2 left-2 text-[10px] text-slate-400 bg-slate-900/60 backdrop-blur px-2 py-0.5 rounded">
            Interviewer (Host)
          </div>
        </div>

        {/* 2. Candidate Stream (Human Candidate) */}
        <div className="relative h-44 bg-slate-900 rounded-card border border-slate-700/80 overflow-hidden flex flex-col items-center justify-center shadow-md">
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700 text-[10px] font-semibold text-slate-200 z-10">
            <UserCheck className="w-3 h-3 text-tiq-green" />
            <span className="truncate max-w-[100px]">{candidateName}</span>
          </div>

          <div className="flex flex-col items-center justify-center gap-2">
            <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-tiq-green flex items-center justify-center text-xl font-bold text-tiq-green">
              {candidateName.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="text-xs text-slate-400 font-medium">Candidate Feed Ready</div>
          </div>

          <div className="absolute bottom-2 left-2 text-[10px] text-slate-400 bg-slate-900/60 backdrop-blur px-2 py-0.5 rounded">
            Candidate &middot; 720p HD
          </div>
        </div>

      </div>

      {/* Media Toolbar Controls */}
      <div className="h-11 bg-slate-900 border border-slate-800 rounded-card px-4 flex items-center justify-between text-slate-300">
        <div className="text-xs font-semibold text-slate-400">
          Audio & Video Controls
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleMic}
            className={`p-2 rounded-full border transition-all ${
              micMuted 
                ? 'bg-tiq-red/20 text-tiq-red border-tiq-red/40' 
                : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
            }`}
            title={micMuted ? "Unmute Microphone" : "Mute Microphone"}
          >
            {micMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <button
            onClick={toggleVideo}
            className={`p-2 rounded-full border transition-all ${
              videoOff 
                ? 'bg-tiq-red/20 text-tiq-red border-tiq-red/40' 
                : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
            }`}
            title={videoOff ? "Turn On Camera" : "Turn Off Camera"}
          >
            {videoOff ? <VideoOff className="w-4 h-4" /> : <VideoIcon className="w-4 h-4" />}
          </button>

          <button
            onClick={toggleScreenShare}
            className={`p-2 rounded-full border transition-all ${
              screenSharing 
                ? 'bg-tiq-blue/20 text-tiq-blue border-tiq-blue/40' 
                : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
            }`}
            title={screenSharing ? "Stop Sharing Screen" : "Share Screen"}
          >
            <Monitor className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
};
