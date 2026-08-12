import React, { useState } from 'react';
import { Zap, LayoutDashboard, Calendar, Users, Bot, FileText, HelpCircle, BarChart2, Building, Settings, Search, Bell, Video, ClipboardList } from 'lucide-react';
import { InterviewRoom } from './components/InterviewRoom';
import { ReportModal } from './components/ReportModal';
import { CreateInterviewModal } from './components/CreateInterviewModal';
import { ResumeAnalyserPage } from './components/ResumeAnalyserPage';

const Sidebar = ({ currentView, setCurrentView }) => {
  return (
    <div className="w-[220px] border-r border-0.5 border-tiq-border bg-white flex flex-col h-full shrink-0">
      {/* Logo */}
      <div className="p-6 border-b border-0.5 border-tiq-border cursor-pointer" onClick={() => setCurrentView('dashboard')}>
        <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
          <Zap className="w-5 h-5 text-tiq-blue fill-tiq-blue" />
          <span>TalentIQ</span>
        </div>
        <div className="text-label text-slate-500 mt-1">Interview platform</div>
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6 text-body">
        <div>
          <div className="text-label font-bold text-slate-400 mb-2 uppercase tracking-wider">Main</div>
          <div className="flex flex-col gap-1">
            <NavItem 
              icon={<LayoutDashboard className="w-4 h-4" />} 
              label="Dashboard" 
              active={currentView === 'dashboard'} 
              onClick={() => setCurrentView('dashboard')}
            />
            <NavItem 
              icon={<Video className="w-4 h-4" />} 
              label="Interview sessions" 
              badge="2" 
              active={currentView === 'interview-room'}
              onClick={() => setCurrentView('interview-room')}
            />
            <NavItem icon={<Calendar className="w-4 h-4" />} label="Schedule" />
            <NavItem icon={<Users className="w-4 h-4" />} label="Candidates" />
          </div>
        </div>

        <div>
          <div className="text-label font-bold text-slate-400 mb-2 uppercase tracking-wider">Tools</div>
          <div className="flex flex-col gap-1">
            <NavItem 
              icon={<Bot className="w-4 h-4" />} 
              label="Practice with AI" 
              badge="New" 
              badgeColor="bg-tiq-blue text-white" 
              onClick={() => setCurrentView('interview-room')}
            />
            <NavItem 
              icon={<FileText className="w-4 h-4" />} 
              label="Resume analyser" 
              active={currentView === 'resume-analyser'}
              onClick={() => setCurrentView('resume-analyser')}
            />
            <NavItem icon={<HelpCircle className="w-4 h-4" />} label="Top questions" />
            <NavItem icon={<BarChart2 className="w-4 h-4" />} label="Analytics" />
          </div>
        </div>

        <div>
          <div className="text-label font-bold text-slate-400 mb-2 uppercase tracking-wider">Company</div>
          <div className="flex flex-col gap-1">
            <NavItem icon={<Building className="w-4 h-4" />} label="Companies" />
            <NavItem icon={<Settings className="w-4 h-4" />} label="Settings" />
          </div>
        </div>
      </div>

      {/* User */}
      <div className="p-4 border-t border-0.5 border-tiq-border flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-body font-medium text-tiq-blue border border-0.5 border-tiq-border">
          SP
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-body font-medium text-slate-900 truncate">Sagar Patil</div>
          <div className="text-label text-slate-500 truncate">Admin</div>
        </div>
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active, badge, badgeColor = "bg-slate-100 text-slate-600", onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center justify-between px-3 py-2 rounded transition-colors ${active ? 'bg-tiq-blue/10 text-tiq-blue font-medium' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
  >
    <div className="flex items-center gap-3">
      {icon}
      <span>{label}</span>
    </div>
    {badge && (
      <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${badgeColor}`}>
        {badge}
      </span>
    )}
  </button>
);

const TopNav = ({ onCreateInterview }) => (
  <div className="h-16 border-b border-0.5 border-tiq-border bg-white flex items-center justify-between px-6 shrink-0">
    <h1 className="text-lg font-semibold text-slate-900">Dashboard</h1>
    
    <div className="flex items-center gap-4">
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input 
          type="text" 
          placeholder="Search candidates..." 
          className="pl-9 pr-4 py-1.5 bg-white border border-0.5 border-tiq-border rounded-md text-body focus:outline-none focus:border-tiq-blue w-64 transition-colors"
        />
      </div>
      
      <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-md border border-0.5 border-transparent hover:border-tiq-border transition-colors">
        <Bell className="w-4 h-4" />
        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-tiq-red rounded-full"></span>
      </button>
      
      <button 
        onClick={onCreateInterview}
        className="bg-tiq-blue text-white text-body font-medium px-4 py-1.5 rounded-md hover:bg-blue-700 transition-colors"
      >
        Create interview
      </button>
    </div>
  </div>
);

const StatCard = ({ title, value, subValue, subColor, dot }) => (
  <div className="bg-white p-5 rounded-card border border-0.5 border-tiq-border flex flex-col justify-between">
    <div className="text-body font-medium text-slate-500 mb-2">{title}</div>
    <div className="flex items-end justify-between">
      <div className="text-stat font-bold text-slate-900 leading-none">{value}</div>
      <div className={`text-label font-medium flex items-center gap-1.5 ${subColor}`}>
        {dot && <span className="w-1.5 h-1.5 rounded-full bg-tiq-green block"></span>}
        {subValue}
      </div>
    </div>
  </div>
);

const FeatureCard = ({ icon, title, description, iconBg, onClick }) => (
  <div 
    onClick={onClick}
    className="bg-white p-5 rounded-card border border-0.5 border-tiq-border flex items-start gap-4 hover:border-tiq-blue/50 transition-colors cursor-pointer group"
  >
    <div className={`p-2.5 rounded-md ${iconBg} group-hover:scale-105 transition-transform shrink-0`}>
      {icon}
    </div>
    <div>
      <div className="text-body font-semibold text-slate-900 mb-1">{title}</div>
      <div className="text-label text-slate-500 leading-relaxed">{description}</div>
    </div>
  </div>
);

const SessionRow = ({ initials, name, topic, time, score, color, onClick }) => {
  const getBadgeColor = (c) => {
    if (c === 'green') return 'bg-tiq-green/10 text-tiq-green border-tiq-green/20';
    if (c === 'amber') return 'bg-tiq-amber/10 text-tiq-amber border-tiq-amber/20';
    if (c === 'red') return 'bg-tiq-red/10 text-tiq-red border-tiq-red/20';
    return '';
  };
  
  return (
    <div onClick={onClick} className="flex items-center justify-between group cursor-pointer p-2 -mx-2 rounded hover:bg-slate-50 transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-slate-50 border border-0.5 border-tiq-border flex items-center justify-center text-label font-medium text-slate-600 shrink-0">
          {initials}
        </div>
        <div>
          <div className="text-body font-medium text-slate-900 group-hover:text-tiq-blue transition-colors">{name}</div>
          <div className="text-label text-slate-500">{topic} &middot; {time}</div>
        </div>
      </div>
      <div className={`px-2 py-0.5 rounded border border-0.5 text-label font-bold ${getBadgeColor(color)}`}>
        {score}/10
      </div>
    </div>
  );
};

const ProgressBar = ({ label, percent, color }) => (
  <div className="flex items-center gap-3 text-body">
    <div className="w-24 text-slate-600 font-medium truncate shrink-0">{label}</div>
    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
      <div className={`h-full ${color} rounded-full transition-all duration-1000`} style={{ width: `${percent}%` }}></div>
    </div>
    <div className="w-8 text-right text-slate-500 text-label font-medium shrink-0">{percent}%</div>
  </div>
);

export function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [roomConfig, setRoomConfig] = useState({
    candidateName: 'Sagar Patil',
    questionId: 'two-sum'
  });
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [reportData, setReportData] = useState(null);

  const handleLaunchRoom = ({ candidateName, questionId }) => {
    setRoomConfig({
      candidateName: candidateName || 'Sagar Patil',
      questionId: questionId || 'two-sum'
    });
    setCurrentView('interview-room');
  };

  const handleStartCreatedRoom = ({ candidateName, topicId }) => {
    handleLaunchRoom({
      candidateName: candidateName || 'Rohan Mehta',
      questionId: topicId || 'two-sum'
    });
  };

  if (currentView === 'interview-room') {
    return (
      <>
        <InterviewRoom
          candidateName={roomConfig.candidateName}
          selectedQuestionId={roomConfig.questionId}
          onLeaveRoom={() => setCurrentView('dashboard')}
          onShowReport={(report) => setReportData(report)}
        />
        {reportData && (
          <ReportModal
            report={reportData}
            onClose={() => setReportData(null)}
          />
        )}
      </>
    );
  }

  return (
    <div className="h-screen w-screen p-4 bg-[#F8FAFC] flex items-center justify-center font-sans overflow-hidden">
      <div className="w-full max-w-6xl h-full flex rounded-shell overflow-hidden bg-slate-50 border border-slate-800">
        <Sidebar 
          currentView={currentView} 
          setCurrentView={setCurrentView} 
        />
        
        <div className="flex-1 flex flex-col min-w-0">
          <TopNav onCreateInterview={() => setShowCreateModal(true)} />
          
          {currentView === 'resume-analyser' ? (
            <ResumeAnalyserPage onBackToDashboard={() => setCurrentView('dashboard')} />
          ) : (
            <div className="flex-1 overflow-auto p-6 space-y-6">
              
              {/* 1. STATS ROW */}
              <div className="grid grid-cols-4 gap-4">
                <StatCard title="Total interviews" value="142" subValue="+12 this week" subColor="text-tiq-green" />
                <StatCard title="Passed to HR" value="38" subValue="Score > 5/10" subColor="text-slate-500" />
                <StatCard title="Avg. rating" value="6.4" subValue="−0.3 vs last week" subColor="text-tiq-red" />
                <StatCard title="Live now" value="3" subValue="sessions active" subColor="text-tiq-green" dot />
              </div>

              {/* 2. FEATURE CARDS */}
              <div className="grid grid-cols-3 gap-4">
                <FeatureCard 
                  icon={<Video className="w-5 h-5 text-tiq-blue" />} 
                  iconBg="bg-tiq-blue/10"
                  title="1:1 Interview room" 
                  description="Video + code editor + live chat" 
                  onClick={() => handleLaunchRoom({ candidateName: 'Kai Anderson', questionId: 'two-sum' })}
                />
                <FeatureCard 
                  icon={<Bot className="w-5 h-5 text-tiq-green" />} 
                  iconBg="bg-tiq-green/10"
                  title="Practice with AI" 
                  description="Mock interview, get scored" 
                  onClick={() => handleLaunchRoom({ candidateName: 'Candidate (AI Practice)', questionId: 'valid-parentheses' })}
                />
                <FeatureCard 
                  icon={<FileText className="w-5 h-5 text-tiq-amber" />} 
                  iconBg="bg-tiq-amber/10"
                  title="Resume analyser" 
                  description="AI scores & gaps report" 
                  onClick={() => setCurrentView('resume-analyser')}
                />
                <FeatureCard 
                  icon={<ClipboardList className="w-5 h-5 text-tiq-purple" />} 
                  iconBg="bg-tiq-purple/10"
                  title="AI report generator" 
                  description="Auto report + rating/10" 
                />
                <FeatureCard 
                  icon={<HelpCircle className="w-5 h-5 text-[#FF7F50]" />} 
                  iconBg="bg-[#FF7F50]/10"
                  title="Question bank" 
                  description="DSA, system design, HR" 
                />
                <FeatureCard 
                  icon={<BarChart2 className="w-5 h-5 text-tiq-green" />} 
                  iconBg="bg-tiq-green/10"
                  title="Analytics" 
                  description="Trends, heatmaps, pass rate" 
                />
              </div>

              {/* 3. BOTTOM ROW */}
              <div className="grid grid-cols-2 gap-4">
                {/* LEFT - Recent sessions */}
                <div className="bg-white rounded-card border border-0.5 border-tiq-border p-5">
                  <div className="text-body font-semibold text-slate-900 mb-4">Recent sessions</div>
                  <div className="flex flex-col gap-3">
                    <SessionRow 
                      initials="KA" 
                      name="Kai Anderson" 
                      topic="Arrays" 
                      time="28 min ago" 
                      score="8.2" 
                      color="green" 
                      onClick={() => handleLaunchRoom({ candidateName: 'Kai Anderson', questionId: 'two-sum' })}
                    />
                    <SessionRow 
                      initials="RS" 
                      name="Riya Sharma" 
                      topic="Trees" 
                      time="1 hr ago" 
                      score="5.8" 
                      color="amber" 
                      onClick={() => handleLaunchRoom({ candidateName: 'Riya Sharma', questionId: 'valid-parentheses' })}
                    />
                    <SessionRow 
                      initials="MP" 
                      name="Mohit Pandey" 
                      topic="DP" 
                      time="3 hr ago" 
                      score="3.1" 
                      color="red" 
                      onClick={() => handleLaunchRoom({ candidateName: 'Mohit Pandey', questionId: 'lru-cache' })}
                    />
                    <SessionRow 
                      initials="AL" 
                      name="Aisha Lal" 
                      topic="Graphs" 
                      time="Today" 
                      score="7.6" 
                      color="green" 
                      onClick={() => handleLaunchRoom({ candidateName: 'Aisha Lal', questionId: 'two-sum' })}
                    />
                  </div>
                </div>

                {/* RIGHT - Skill coverage */}
                <div className="bg-white rounded-card border border-0.5 border-tiq-border p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-body font-semibold text-slate-900">Skill coverage</div>
                    <div className="flex gap-1.5 flex-wrap">
                      <span className="px-2 py-1 bg-white border border-0.5 border-tiq-border text-slate-600 rounded-full text-[10px] font-medium cursor-pointer hover:bg-slate-50 transition-colors">Arrays</span>
                      <span className="px-2 py-1 bg-white border border-0.5 border-tiq-border text-slate-600 rounded-full text-[10px] font-medium cursor-pointer hover:bg-slate-50 transition-colors">Trees</span>
                      <span className="px-2 py-1 bg-white border border-0.5 border-tiq-border text-slate-600 rounded-full text-[10px] font-medium cursor-pointer hover:bg-slate-50 transition-colors">DP</span>
                      <span className="px-2 py-1 bg-white border border-0.5 border-tiq-border text-slate-600 rounded-full text-[10px] font-medium cursor-pointer hover:bg-slate-50 transition-colors">Graphs</span>
                      <span className="px-2 py-1 bg-white border border-0.5 border-tiq-border text-slate-600 rounded-full text-[10px] font-medium cursor-pointer hover:bg-slate-50 transition-colors">System design</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 mt-4">
                    <ProgressBar label="Arrays" percent={82} color="bg-tiq-blue" />
                    <ProgressBar label="Trees" percent={67} color="bg-tiq-green" />
                    <ProgressBar label="Graphs" percent={45} color="bg-tiq-amber" />
                    <ProgressBar label="DP" percent={31} color="bg-tiq-red" />
                    <ProgressBar label="Sys design" percent={58} color="bg-tiq-purple" />
                  </div>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>

      {/* Create Interview Modal */}
      <CreateInterviewModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onStartRoom={handleStartCreatedRoom}
      />

      {/* Candidate Evaluation Report Modal */}
      {reportData && (
        <ReportModal
          report={reportData}
          onClose={() => setReportData(null)}
        />
      )}
    </div>
  );
}

export default App;
