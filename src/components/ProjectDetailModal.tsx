import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Play, 
  Volume2, 
  Mic, 
  CheckCircle2, 
  Heart, 
  Calendar, 
  MapPin, 
  Send, 
  ExternalLink, 
  Sparkles, 
  TrendingUp,
  Monitor,
  Eye,
  Cpu,
  Terminal,
  Activity,
  Shield,
  ShieldCheck,
  ShieldAlert,
  Lock,
  Zap,
  Bot,
  Radio,
  Wifi,
  GraduationCap,
  BookOpen,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Code,
  Users,
  UserCheck,
  Award,
  Bell,
  PlusCircle,
  RefreshCw,
  FileText,
  Check,
  AlertCircle,
  School,
  Clock,
  LineChart,
  Sprout,
  Github,
  TrendingDown,
  DollarSign,
  Droplets,
  Sun,
  Wind,
  AlertTriangle,
  Globe2,
  Layers,
  Gamepad2,
  Trophy,
  Target,
  ClipboardList,
  Database
} from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenAzi: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose, onOpenAzi }) => {
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState(true);
  const [growScale, setGrowScale] = useState(100);
  const [shadowAction, setShadowAction] = useState<string>('morning');
  const [shadowLog, setShadowLog] = useState<string>(
    "🌅 Morning Briefing: Good morning Ayan! Systems optimal. 3 priority tasks pending in project 'Shadow AI'. Temperature: 26°C. Current memory context loaded from previous session."
  );

  // AI Trade Helper Interactive State
  const [tradeTicker, setTradeTicker] = useState<'BTC/USD' | 'ETH/USD' | 'SPY' | 'NVDA'>('BTC/USD');
  const [tradeTimeframe, setTradeTimeframe] = useState<'1H' | '4H' | '1D' | '1W'>('1D');
  const [showRsi, setShowRsi] = useState(true);
  const [showMacd, setShowMacd] = useState(true);
  const [showEma, setShowEma] = useState(true);
  const [tradeAnalysisToast, setTradeAnalysisToast] = useState<string | null>(null);

  // AgriOne Interactive State
  const [agriTab, setAgriTab] = useState<'disease' | 'weatherSoil' | 'multilingual' | 'roadmap'>('disease');
  const [selectedCropSample, setSelectedCropSample] = useState<'tomato' | 'wheat' | 'maize' | 'healthy'>('tomato');
  const [agriLang, setAgriLang] = useState<'en' | 'hi' | 'pa' | 'te'>('en');
  const [isScanningCrop, setIsScanningCrop] = useState(false);
  const [agriToast, setAgriToast] = useState<string | null>(null);

  // CyberShield Interactive Simulator State
  const [cyberAction, setCyberAction] = useState<string>('scan');
  const [cyberThreatLevel, setCyberThreatLevel] = useState<'SECURE' | 'SCANNING' | 'DEFENDING' | 'CONTAINED'>('SECURE');
  const [cyberLog, setCyberLog] = useState<string>(
    "🛡️ [CyberShield Core Engine]: All firewalls active. 0 vulnerabilities detected. Vanilla JS intrusion detection monitoring ports 80, 443, 8080."
  );

  // HackVerse Academy Interactive State
  const [hackverseInput, setHackverseInput] = useState('');
  const [hackverseLogs, setHackverseLogs] = useState<Array<{ cmd: string; output: string }>>([
    {
      cmd: 'help',
      output: '💡 Supported simulated commands: help, scan, analyze, report, clear\n(Client-side simulation prototype only — no real penetration testing engine).'
    },
    {
      cmd: 'scan',
      output: 'Initializing simulated security scan...\n[████████████████] 100%\nScan simulation complete: 0 vulnerabilities found.'
    }
  ]);
  const [hackverseToast, setHackverseToast] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const runHackverseCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    let output = '';
    if (cmd === 'help') {
      output = '💡 Available simulated commands:\n• help    — Displays this command summary\n• scan    — Runs a simulated client-side port & vulnerability scan\n• analyze — Evaluates frontend security headers (HSTS, CSP, XSS)\n• report  — Generates a simulated cybersecurity audit scorecard\n• clear   — Resets terminal session history';
    } else if (cmd === 'scan') {
      output = 'Initializing simulated security scan...\n[████████████████] 100%\nScan simulation complete.\nHost: localhost (Simulated Lab)\nOpen Ports: 80 (HTTP), 443 (HTTPS)\nStatus: Optimal (0 Real Vulnerabilities)';
    } else if (cmd === 'analyze') {
      output = 'Analyzing simulated HTTP headers & frontend configurations...\n[+] Content-Security-Policy: default-src \'self\'\n[+] Strict-Transport-Security: max-age=31536000\n[+] X-Content-Type-Options: nosniff\nResult: 100% Client-Side Simulation Passed.';
    } else if (cmd === 'report') {
      output = '===========================================\n🛡️ HACKVERSE ACADEMY SIMULATED AUDIT REPORT\n===========================================\nAudit ID: #HVA-2026-088\nTarget: Frontend Security Prototype\nDefense Score: 98/100 (A+ Grade)\nNote: Static client-side demonstration prototype.\n===========================================';
    } else if (cmd === 'clear') {
      setHackverseLogs([]);
      setHackverseInput('');
      return;
    } else {
      output = `Command not recognized: "${rawCmd}". Type "help" for a list of supported simulated commands.`;
    }

    setHackverseLogs((prev) => [...prev, { cmd: rawCmd, output }]);
    setHackverseInput('');
  };

  const handleEnrollCourse = (courseName: string) => {
    setHackverseToast(`🎉 Enrollment simulation completed for "${courseName}"! (Frontend Demo)`);
    setTimeout(() => {
      setHackverseToast(null);
    }, 3500);
  };

  // EduTrack Interactive State
  const [eduRole, setEduRole] = useState<'student' | 'teacher'>('student');
  const [eduTab, setEduTab] = useState<'overview' | 'attendance' | 'results' | 'timetable' | 'notices' | 'teacherPanel'>('overview');
  const [eduToast, setEduToast] = useState<string | null>(null);

  // In-Memory Attendance State
  const [eduAttendance, setEduAttendance] = useState([
    { id: 1, day: 'Monday', date: 'Aug 10', subject: 'Data Structures & Algorithms', time: '09:00 AM - 10:30 AM', present: true },
    { id: 2, day: 'Tuesday', date: 'Aug 11', subject: 'Web Technologies & Frameworks', time: '11:00 AM - 12:30 PM', present: true },
    { id: 3, day: 'Wednesday', date: 'Aug 12', subject: 'Cyber Security & Network Defense', time: '01:30 PM - 03:00 PM', present: true },
    { id: 4, day: 'Thursday', date: 'Aug 13', subject: 'Discrete Mathematics & Logic', time: '10:00 AM - 11:30 AM', present: false },
    { id: 5, day: 'Friday', date: 'Aug 14', subject: 'Cloud Computing & DevOps Lab', time: '02:00 PM - 04:00 PM', present: true },
  ]);

  // In-Memory Results State
  const [eduResults, setEduResults] = useState([
    { code: 'CS301', subject: 'Data Structures & Algorithms', internal: 28, maxInt: 30, external: 64, maxExt: 70, credits: 4 },
    { code: 'CS302', subject: 'Web Technologies & UI/UX', internal: 29, maxInt: 30, external: 67, maxExt: 70, credits: 4 },
    { code: 'CS303', subject: 'Cyber Security & Forensics', internal: 27, maxInt: 30, external: 62, maxExt: 70, credits: 3 },
    { code: 'CS304', subject: 'Discrete Mathematics', internal: 26, maxInt: 30, external: 58, maxExt: 70, credits: 4 },
    { code: 'CS305', subject: 'Cloud Computing Lab', internal: 30, maxInt: 30, external: 68, maxExt: 70, credits: 2 },
  ]);

  // In-Memory Notices State
  const [eduNotices, setEduNotices] = useState([
    { id: '1', title: 'Mid-Semester Examination Schedule Announced', date: 'August 18, 2026', tag: 'Academic', author: 'Dean Office', priority: 'High' },
    { id: '2', title: 'Annual Cyber Security & AI Hackathon Registrations Open', date: 'August 22, 2026', tag: 'Events', author: 'CS Society', priority: 'Featured' },
    { id: '3', title: 'Library Book Returns & Digital Catalog Upgrade', date: 'August 25, 2026', tag: 'General', author: 'Central Library', priority: 'Notice' },
  ]);

  // Teacher Panel Form Inputs
  const [newStudentName, setNewStudentName] = useState('');
  const [newNoticeTitle, setNewNoticeTitle] = useState('');
  const [newNoticeTag, setNewNoticeTag] = useState('Academic');

  const triggerEduToast = (msg: string) => {
    setEduToast(msg);
    setTimeout(() => setEduToast(null), 3200);
  };

  const toggleAttendance = (id: number) => {
    setEduAttendance(prev => prev.map(item => item.id === id ? { ...item, present: !item.present } : item));
    triggerEduToast('Attendance status updated in UI session state.');
  };

  const calculateAttendancePercentage = () => {
    const presentCount = eduAttendance.filter(a => a.present).length;
    return Math.round((presentCount / eduAttendance.length) * 100);
  };

  const calculateOverallGPA = () => {
    let totalWeightedScore = 0;
    let totalCredits = 0;
    eduResults.forEach(r => {
      const percentage = ((r.internal + r.external) / (r.maxInt + r.maxExt)) * 100;
      const gpaPoints = (percentage / 100) * 4.0;
      totalWeightedScore += gpaPoints * r.credits;
      totalCredits += r.credits;
    });
    return (totalWeightedScore / totalCredits).toFixed(2);
  };

  const handleAddNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoticeTitle.trim()) return;
    const newNotice = {
      id: Date.now().toString(),
      title: newNoticeTitle.trim(),
      date: 'Just Now',
      tag: newNoticeTag,
      author: 'Prof. Sharma (Instructor)',
      priority: 'New'
    };
    setEduNotices(prev => [newNotice, ...prev]);
    setNewNoticeTitle('');
    triggerEduToast('📢 Notice published to campus board (In-Memory State)!');
  };

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    triggerEduToast(`✅ Student "${newStudentName.trim()}" enrolled into CS-301 (Frontend UI State)!`);
    setNewStudentName('');
  };

  if (!project) return null;

  const triggerCyberSimulation = (action: string) => {
    setCyberAction(action);
    if (action === 'scan') {
      setCyberThreatLevel('SCANNING');
      setCyberLog("🔍 [Port & Vulnerability Scan]: Scanning 1,024 TCP ports... Checking TLS 1.3 certificates, XSS sanitizers, and Content Security Policy headers. Result: 100% Secure.");
      setTimeout(() => setCyberThreatLevel('SECURE'), 1200);
    } else if (action === 'firewall') {
      setCyberThreatLevel('DEFENDING');
      setCyberLog("⚡ [Interactive Firewall]: Dynamic JS rate-limiting activated. 42 inbound brute-force packets dropped from spoofed IPs. Zero packet leakage.");
      setTimeout(() => setCyberThreatLevel('SECURE'), 1400);
    } else if (action === 'packet') {
      setCyberThreatLevel('SCANNING');
      setCyberLog("📡 [Packet Stream Inspector]: Analyzing live WebSocket & HTTP payload frames. Payload checksum: SHA-256 verified. End-to-end encryption intact.");
      setTimeout(() => setCyberThreatLevel('SECURE'), 1000);
    } else if (action === 'crypto') {
      setCyberThreatLevel('SECURE');
      setCyberLog("🔐 [Cryptographic Handshake]: Negotiating AES-GCM-256 cipher suite. Ephemeral Diffie-Hellman keys exchanged with 0 external dependencies.");
    } else if (action === 'neutralize') {
      setCyberThreatLevel('CONTAINED');
      setCyberLog("🚨 [Threat Containment]: Simulated phishing payload isolated into client sandbox. Memory buffer sanitized. System integrity verified 100%.");
      setTimeout(() => setCyberThreatLevel('SECURE'), 1500);
    }
  };

  const triggerShadowSimulation = (action: string) => {
    setShadowAction(action);
    if (action === 'morning') {
      setShadowLog("🌅 [Morning Briefing]: Initializing cross-session memory... Time: 08:45 AM. 3 priority tasks identified. CPU: 18%, RAM: 5.8GB. Ready for voice commands.");
    } else if (action === 'vision') {
      setShadowLog("👁️ [Visual Awareness]: Screen capture processed via Gemini Live Vision. Detected IDE workspace, terminal logs, and active browser tab. Ready to debug or explain code.");
    } else if (action === 'control') {
      setShadowLog("🖥️ [Computer Control]: Executing automated workflow: launched VS Code workspace, focused active window, synced system volume to 65%, and configured dual-monitor layout.");
    } else if (action === 'memory') {
      setShadowLog("🧠 [Persistent Memory]: Recalled session #142 context. User preferences: Dark theme, Python/PyQt6 stack, active Git repository 'ayannagari53-create/shadow-ai'.");
    } else if (action === 'hardware') {
      setShadowLog("📊 [Hardware Telemetry]: CPU @ 2.8GHz (22%), RAM 6.4/16GB (40%), GPU @ 48°C (Nominal), Fan RPM 1420. OS: Linux/macOS/Windows APIs synchronized.");
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-4xl bg-[#12141a] border border-[#D4FF00]/40 rounded-3xl shadow-[0_0_60px_rgba(212,255,0,0.2)] overflow-hidden my-8"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 bg-[#181b22] border-b border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <span className="shrink-0 px-2.5 sm:px-3 py-1 rounded-md bg-[#D4FF00]/20 text-[#D4FF00] text-[10px] sm:text-xs font-mono font-bold uppercase">
                {project.demoType === 'athletix' ? 'MULTI-SPORT' : project.category}
              </span>
              <h3 className="font-heading font-black text-white text-sm sm:text-lg tracking-tight truncate">
                {project.title}
              </h3>
            </div>

            <button
              onClick={onClose}
              className="shrink-0 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
              aria-label="Close Project Detail Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content */}
          <div className="p-6 sm:p-8 space-y-8 max-h-[75vh] overflow-y-auto">
            
            {/* Main Image Frame */}
            <div className="rounded-2xl overflow-hidden border border-white/20 relative aspect-video bg-black shadow-xl">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
            </div>

            {/* Overview & Highlights (skipped for ATHLETIX which renders its dedicated 9-section ecosystem layout below) */}
            {project.demoType !== 'athletix' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-[#D4FF00] uppercase font-bold tracking-widest">
                    PROJECT OVERVIEW
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed font-sans">
                    {project.overview}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.techStack.map((tech, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-lg bg-white/10 text-xs font-mono text-white border border-white/10 font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-[#D4FF00] uppercase font-bold tracking-widest">
                    KEY FEATURES
                  </h4>
                  <div className="space-y-2">
                    {project.highlights.map((h, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-200 bg-white/5 p-2.5 rounded-xl border border-white/10">
                        <CheckCircle2 className="w-4 h-4 text-[#D4FF00] shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Deep Architectural & Engineering Details */}
            {project.problemStatement && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                    <span>Problem Statement</span>
                  </div>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Proposed Solution</span>
                  </div>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {project.proposedSolution}
                  </p>
                </div>

                {project.roleAndContributions && (
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
                      <Code className="w-3.5 h-3.5 text-cyan-400" />
                      <span>My Role & Contributions</span>
                    </div>
                    <p className="text-xs text-slate-300 font-sans leading-relaxed">
                      {project.roleAndContributions}
                    </p>
                  </div>
                )}

                {project.challengesAndImplementation && (
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#D4FF00] uppercase tracking-wider">
                      <Cpu className="w-3.5 h-3.5 text-[#D4FF00]" />
                      <span>Challenges & Implementation</span>
                    </div>
                    <p className="text-xs text-slate-300 font-sans leading-relaxed">
                      {project.challengesAndImplementation}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Interactive Demo Simulator Section */}
            {project.demoType === 'ai-trade-helper' ? (
              <div className="p-6 rounded-2xl bg-[#0b1015] border border-cyan-500/40 space-y-5 shadow-[0_0_35px_rgba(6,182,212,0.15)] relative overflow-hidden">
                {/* Simulator Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5 text-sm font-bold font-heading text-white">
                    <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                      <LineChart className="w-4 h-4" />
                    </div>
                    <span>AI TRADE HELPER — Market Decision Support & Indicator Engine</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                    </span>
                    <span className="text-[11px] font-mono font-bold text-cyan-400">
                      DECISION SUPPORT ENGINE: ACTIVE
                    </span>
                  </div>
                </div>

                {/* Ticker & Timeframe Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                  {/* Tickers */}
                  <div className="flex items-center gap-1.5 bg-black/50 p-1 rounded-xl border border-white/10">
                    {[
                      { ticker: 'BTC/USD', price: '$69,875.40', change: '+3.12%', isUp: true },
                      { ticker: 'ETH/USD', price: '$3,542.80', change: '+2.45%', isUp: true },
                      { ticker: 'SPY', price: '$558.12', change: '+0.65%', isUp: true },
                      { ticker: 'NVDA', price: '$128.45', change: '+4.10%', isUp: true },
                    ].map((item) => (
                      <button
                        key={item.ticker}
                        type="button"
                        onClick={() => setTradeTicker(item.ticker as any)}
                        className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-2 ${
                          tradeTicker === item.ticker
                            ? 'bg-cyan-500 text-black shadow-md'
                            : 'text-slate-300 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <span>{item.ticker}</span>
                        <span className={`text-[10px] ${tradeTicker === item.ticker ? 'text-black' : 'text-emerald-400'}`}>
                          {item.change}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Timeframes & Indicators */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 bg-black/50 p-1 rounded-xl border border-white/10 text-[11px]">
                      {(['1H', '4H', '1D', '1W'] as const).map((tf) => (
                        <button
                          key={tf}
                          type="button"
                          onClick={() => setTradeTimeframe(tf)}
                          className={`px-2.5 py-1 rounded-md font-bold transition-colors ${
                            tradeTimeframe === tf ? 'bg-white/20 text-white' : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          {tf}
                        </button>
                      ))}
                    </div>

                    {/* Indicator Toggles */}
                    <button
                      type="button"
                      onClick={() => setShowRsi(!showRsi)}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-colors ${
                        showRsi ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' : 'bg-black/40 text-slate-500 border-white/10'
                      }`}
                    >
                      RSI (14)
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowMacd(!showMacd)}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-colors ${
                        showMacd ? 'bg-purple-500/20 text-purple-300 border-purple-500/40' : 'bg-black/40 text-slate-500 border-white/10'
                      }`}
                    >
                      MACD
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowEma(!showEma)}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-colors ${
                        showEma ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-black/40 text-slate-500 border-white/10'
                      }`}
                    >
                      20 EMA / 50 SMA
                    </button>
                  </div>
                </div>

                {/* Interactive Chart Canvas Simulation */}
                <div className="p-4 rounded-xl bg-black/80 border border-cyan-500/20 space-y-3 font-mono">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-white/10 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-bold">{tradeTicker}</span>
                      <span className="text-slate-500">• {tradeTimeframe} Candles</span>
                      <span className="text-emerald-400 font-bold">● High: $70,450.00</span>
                      <span className="text-rose-400 font-bold">● Low: $68,120.00</span>
                    </div>
                    <span className="text-xs text-cyan-400 font-bold">Volume: $2.45B 24H</span>
                  </div>

                  {/* SVG Candlestick Simulation Canvas */}
                  <div className="relative w-full h-52 bg-[#080b0f] rounded-lg p-2 overflow-hidden border border-white/5">
                    {/* Grid Lines */}
                    <div className="absolute inset-0 grid grid-rows-4 grid-cols-6 pointer-events-none opacity-10">
                      {Array.from({ length: 24 }).map((_, i) => (
                        <div key={i} className="border-r border-b border-cyan-300" />
                      ))}
                    </div>

                    <svg className="w-full h-full" viewBox="0 0 600 180" preserveAspectRatio="none">
                      {/* 50 SMA Line */}
                      {showEma && (
                        <>
                          <path
                            d="M 20 140 Q 150 130, 300 115 T 580 85"
                            fill="none"
                            stroke="#3b82f6"
                            strokeWidth="1.5"
                            strokeDasharray="4 2"
                            opacity="0.8"
                          />
                          {/* 20 EMA Line */}
                          <path
                            d="M 20 120 Q 150 110, 300 90 T 580 65"
                            fill="none"
                            stroke="#D4FF00"
                            strokeWidth="2"
                            opacity="0.9"
                          />
                        </>
                      )}

                      {/* Candlesticks (Simulated Series) */}
                      {[
                        { x: 30, o: 130, c: 115, h: 105, l: 140, up: true },
                        { x: 65, o: 115, c: 122, h: 110, l: 128, up: false },
                        { x: 100, o: 122, c: 108, h: 102, l: 125, up: true },
                        { x: 135, o: 108, c: 98, h: 90, l: 115, up: true },
                        { x: 170, o: 98, c: 104, h: 95, l: 110, up: false },
                        { x: 205, o: 104, c: 88, h: 82, l: 108, up: true },
                        { x: 240, o: 88, c: 92, h: 84, l: 96, up: false },
                        { x: 275, o: 92, c: 78, h: 72, l: 98, up: true },
                        { x: 310, o: 78, c: 84, h: 75, l: 90, up: false },
                        { x: 345, o: 84, c: 68, h: 62, l: 88, up: true },
                        { x: 380, o: 68, c: 60, h: 54, l: 74, up: true },
                        { x: 415, o: 60, c: 65, h: 56, l: 72, up: false },
                        { x: 450, o: 65, c: 50, h: 44, l: 70, up: true },
                        { x: 485, o: 50, c: 56, h: 46, l: 62, up: false },
                        { x: 520, o: 56, c: 42, h: 36, l: 60, up: true },
                        { x: 555, o: 42, c: 38, h: 32, l: 48, up: true },
                      ].map((candle, idx) => {
                        const isGreen = candle.up;
                        const color = isGreen ? '#10b981' : '#f43f5e';
                        const top = Math.min(candle.o, candle.c);
                        const height = Math.max(Math.abs(candle.c - candle.o), 4);
                        return (
                          <g key={idx}>
                            {/* Wick */}
                            <line
                              x1={candle.x + 8}
                              y1={candle.h}
                              x2={candle.x + 8}
                              y2={candle.l}
                              stroke={color}
                              strokeWidth="1.5"
                            />
                            {/* Body */}
                            <rect
                              x={candle.x}
                              y={top}
                              width={16}
                              height={height}
                              fill={color}
                              rx={1.5}
                              opacity="0.9"
                            />
                            {/* Volume bar at bottom */}
                            <rect
                              x={candle.x + 2}
                              y={170 - (180 - candle.l) * 0.25}
                              width={12}
                              height={(180 - candle.l) * 0.25}
                              fill={color}
                              opacity="0.35"
                            />
                          </g>
                        );
                      })}
                    </svg>

                    {/* Chart Legend Overlay */}
                    <div className="absolute top-2 right-2 flex items-center gap-3 bg-black/75 px-3 py-1 rounded-md border border-white/10 text-[10px]">
                      {showEma && (
                        <>
                          <span className="flex items-center gap-1 text-[#D4FF00]">
                            <span className="w-2.5 h-0.5 bg-[#D4FF00]" /> 20 EMA
                          </span>
                          <span className="flex items-center gap-1 text-blue-400">
                            <span className="w-2.5 h-0.5 bg-blue-400" /> 50 SMA
                          </span>
                        </>
                      )}
                      <span className="text-emerald-400 font-bold">Trend: Bullish</span>
                    </div>
                  </div>

                  {/* Sub-Panels: RSI & MACD */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {showRsi && (
                      <div className="p-2.5 rounded-lg bg-black/60 border border-white/5 space-y-1">
                        <div className="flex justify-between text-[10px]">
                          <span className="text-slate-400">RSI (14 Period):</span>
                          <span className="text-cyan-400 font-bold">68.5 (Approaching Resistance Zone 70.0)</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div className="h-full bg-cyan-400" style={{ width: '68.5%' }} />
                        </div>
                      </div>
                    )}
                    {showMacd && (
                      <div className="p-2.5 rounded-lg bg-black/60 border border-white/5 space-y-1">
                        <div className="flex justify-between text-[10px]">
                          <span className="text-slate-400">MACD Histogram (12, 26, 9):</span>
                          <span className="text-emerald-400 font-bold">+124.50 (Expanding Momentum)</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div className="h-full bg-emerald-400" style={{ width: '75%' }} />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* AI Market Decision Support Summary */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/40 via-black to-emerald-950/30 border border-cyan-500/30 space-y-3 font-mono text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-cyan-400" />
                      <span className="font-bold text-white uppercase">AI Structured Decision Support Brief</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold">
                      CONFIDENCE: 91.4% (Multi-Indicator Alignment)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
                    <div className="p-2.5 rounded-lg bg-black/60 border border-white/5 space-y-1">
                      <span className="text-slate-400 block text-[10px]">Synthesis Signal</span>
                      <span className="text-emerald-400 font-bold text-xs flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5" /> Bullish Accumulation
                      </span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-black/60 border border-white/5 space-y-1">
                      <span className="text-slate-400 block text-[10px]">Key Support & Resistance</span>
                      <span className="text-white font-bold text-[11px]">
                        Supp: $68,200 | Res: $71,500
                      </span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-black/60 border border-white/5 space-y-1">
                      <span className="text-slate-400 block text-[10px]">Volatility & Risk Meter</span>
                      <span className="text-amber-400 font-bold text-xs">
                        Moderate (ATR $1,420)
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-300 font-sans leading-relaxed pt-1">
                    <strong>Analytical Takeaway:</strong> Sustained price action above the 20-period EMA combined with positive MACD divergence indicates institutional accumulation. RSI is nearing 68.5, signaling potential short-term consolidation before testing the $71,500 resistance band.
                  </p>

                  <div className="p-2 rounded-lg bg-black/60 border border-amber-500/30 flex items-center gap-2 text-[10px] text-amber-300 font-mono">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span><strong>Risk Notice:</strong> Decision-support analytics are intended for educational and structured informational use only. No automated trade execution or guaranteed profit claims are made.</span>
                  </div>
                </div>
              </div>
            ) : project.demoType === 'agrione' ? (
              <div className="p-6 rounded-2xl bg-[#09140e] border border-emerald-500/40 space-y-5 shadow-[0_0_35px_rgba(16,185,129,0.15)] relative overflow-hidden">
                {/* Simulator Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5 text-sm font-bold font-heading text-white">
                    <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                      <Sprout className="w-4 h-4" />
                    </div>
                    <span>AGRIONE — Intelligent Digital Agriculture Platform</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
                      HYBRID AGRI-AI ENGINE: VERIFIED
                    </span>
                  </div>
                </div>

                {/* Sub-Navigation Tabs */}
                <div className="flex flex-wrap items-center gap-1.5 border-b border-white/10 pb-2 text-xs font-mono">
                  {[
                    { key: 'disease', label: '1. Crop Disease Scanner', icon: Eye },
                    { key: 'weatherSoil', label: '2. Soil & Weather Telemetry', icon: Droplets },
                    { key: 'multilingual', label: '3. Multilingual Advisory', icon: Globe2 },
                    { key: 'roadmap', label: '4. Working vs Planned', icon: Layers },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const isActive = agriTab === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setAgriTab(tab.key as any)}
                        className={`px-3 py-1.5 rounded-lg border font-bold flex items-center gap-1.5 transition-all ${
                          isActive
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                            : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Core Philosophy Banner */}
                <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-xs font-mono text-emerald-300 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span><strong>Core Philosophy:</strong> AI interprets → Rule engine validates and calculates → User receives actionable decision support.</span>
                  </div>
                  <span className="text-[10px] text-slate-400 hidden sm:inline font-bold">NO UNVALIDATED AI DIAGNOSIS</span>
                </div>

                {/* TAB 1: CROP DISEASE SCANNER */}
                {agriTab === 'disease' && (
                  <div className="space-y-4 font-mono text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-300 font-bold uppercase tracking-wider">
                        Select a Crop Sample to Simulate Image Analysis:
                      </span>
                      <span className="text-[10px] text-slate-500">COMPUTER VISION + RULE CHECK</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { id: 'tomato', name: 'Tomato Leaf', blight: 'Early Blight (Alternaria solani)', emoji: '🍅' },
                        { id: 'wheat', name: 'Wheat Crop', blight: 'Stripe Rust (Puccinia striiformis)', emoji: '🌾' },
                        { id: 'maize', name: 'Maize Plant', blight: 'Northern Leaf Blight', emoji: '🌽' },
                        { id: 'healthy', name: 'Healthy Wheat', blight: 'No Pathogen Detected', emoji: '🌿' },
                      ].map((sample) => (
                        <button
                          key={sample.id}
                          type="button"
                          onClick={() => {
                            setSelectedCropSample(sample.id as any);
                            setIsScanningCrop(true);
                            setTimeout(() => setIsScanningCrop(false), 500);
                          }}
                          className={`p-3 rounded-xl border text-left transition-all space-y-1 ${
                            selectedCropSample === sample.id
                              ? 'bg-emerald-500/20 border-emerald-400 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                              : 'bg-black/50 border-white/10 text-slate-400 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          <div className="text-xl">{sample.emoji}</div>
                          <div className="font-bold text-white text-xs">{sample.name}</div>
                          <div className="text-[10px] text-slate-400 truncate">{sample.blight}</div>
                        </button>
                      ))}
                    </div>

                    {/* Diagnostic Analysis Result Card */}
                    <div className="p-4 rounded-xl bg-black/80 border border-emerald-500/30 space-y-3">
                      <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-white/10 pb-2">
                        <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                          <Eye className="w-3.5 h-3.5" />
                          <span>AGRIONE CROP SCANNER // DIAGNOSTIC REPORT</span>
                        </span>
                        <span className="text-emerald-400">
                          {isScanningCrop ? 'ANALYZING TISSUE...' : 'STATUS: DIAGNOSIS CONFIRMED'}
                        </span>
                      </div>

                      {isScanningCrop ? (
                        <div className="py-6 text-center space-y-2">
                          <RefreshCw className="w-6 h-6 text-emerald-400 animate-spin mx-auto" />
                          <p className="text-slate-400 text-xs">Simulating neural feature extraction & agronomic rule check...</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
                            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
                              <span className="text-slate-400 block text-[10px]">Detected Condition</span>
                              <span className="text-white font-bold text-xs">
                                {selectedCropSample === 'tomato'
                                  ? 'Alternaria solani (Early Blight)'
                                  : selectedCropSample === 'wheat'
                                  ? 'Puccinia striiformis (Stripe Rust)'
                                  : selectedCropSample === 'maize'
                                  ? 'Exserohilum turcicum (Blight)'
                                  : 'Optimal Plant Health (Healthy)'}
                              </span>
                            </div>

                            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
                              <span className="text-slate-400 block text-[10px]">AI Vision Confidence</span>
                              <span className="text-emerald-400 font-bold text-xs">
                                {selectedCropSample === 'healthy' ? '98.5% Healthy Control' : '94.2% Neural Match'}
                              </span>
                            </div>

                            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
                              <span className="text-slate-400 block text-[10px]">Rule Engine Validation</span>
                              <span className="text-cyan-400 font-bold text-xs flex items-center gap-1">
                                <Check className="w-3.5 h-3.5" /> Agronomy Verified
                              </span>
                            </div>
                          </div>

                          <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/20 space-y-1.5 font-sans">
                            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider block">
                              Validated Advisory & Action Plan:
                            </span>
                            <p className="text-xs text-slate-300 leading-relaxed">
                              {selectedCropSample === 'tomato'
                                ? '• Immediate Action: Spray bio-fungicide (Neem extract 3ml/L or Copper oxychloride at 2.5g/L). Prune infected lower foliage to inhibit upward spore splash. Avoid late afternoon overhead sprinkler irrigation.'
                                : selectedCropSample === 'wheat'
                                ? '• Immediate Action: Apply Propiconazole 25% EC @ 1ml/L during morning hours. Ensure adequate potassium fertilization to fortify cellular cell walls against yellow rust sporulation.'
                                : selectedCropSample === 'maize'
                                ? '• Immediate Action: Rotate crop with non-grass species next cycle. Apply Mancozeb 75% WP @ 2g/L water if infection exceeds 5% leaf canopy threshold.'
                                : '• Recommendation: Crop displays vigorous chlorophyll index (NDVI 0.82). Continue scheduled drip irrigation and maintain balanced nitrogen top-dressing.'}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* TAB 2: SOIL & WEATHER TELEMETRY */}
                {agriTab === 'weatherSoil' && (
                  <div className="space-y-4 font-mono text-xs">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                        <div className="flex items-center justify-between text-slate-400 text-[10px]">
                          <span>Soil Moisture</span>
                          <Droplets className="w-3.5 h-3.5 text-cyan-400" />
                        </div>
                        <span className="text-xl font-bold text-cyan-400 block">34.2%</span>
                        <span className="text-[10px] text-emerald-400">Target Range: 30-40%</span>
                      </div>

                      <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                        <div className="flex items-center justify-between text-slate-400 text-[10px]">
                          <span>Soil pH Level</span>
                          <Activity className="w-3.5 h-3.5 text-emerald-400" />
                        </div>
                        <span className="text-xl font-bold text-emerald-400 block">6.7 pH</span>
                        <span className="text-[10px] text-slate-400">Neutral (Ideal for Wheat)</span>
                      </div>

                      <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                        <div className="flex items-center justify-between text-slate-400 text-[10px]">
                          <span>Ambient Weather</span>
                          <Sun className="w-3.5 h-3.5 text-amber-400" />
                        </div>
                        <span className="text-xl font-bold text-white block">26°C</span>
                        <span className="text-[10px] text-slate-400">Humidity: 68% • Wind: 12 km/h</span>
                      </div>

                      <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                        <div className="flex items-center justify-between text-slate-400 text-[10px]">
                          <span>Rain Forecast</span>
                          <Wind className="w-3.5 h-3.5 text-blue-400" />
                        </div>
                        <span className="text-xl font-bold text-blue-400 block">38 mm</span>
                        <span className="text-[10px] text-amber-400">Expected in 36 Hours</span>
                      </div>
                    </div>

                    {/* Smart Irrigation Advisory */}
                    <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/40 to-blue-950/40 border border-emerald-500/30 space-y-2">
                      <div className="flex items-center gap-2 text-emerald-400 font-bold">
                        <Droplets className="w-4 h-4 text-cyan-400" />
                        <span>Smart Irrigation Rule Engine Output</span>
                      </div>
                      <p className="text-xs text-slate-200 font-sans leading-relaxed">
                        <strong>Automated Advisory:</strong> Soil moisture is currently adequate (34.2%). With 38mm precipitation forecast over the next 36 hours, scheduled tube-well irrigation should be <strong>postponed for 48 hours</strong>. This prevents waterlogging, reduces energy expenditure, and prevents fertilizer nutrient leaching.
                      </p>
                    </div>
                  </div>
                )}

                {/* TAB 3: MULTILINGUAL ADVISORY */}
                {agriTab === 'multilingual' && (
                  <div className="space-y-4 font-mono text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-300 font-bold uppercase tracking-wider">
                        Select Farmer Regional Language:
                      </span>
                      <span className="text-[10px] text-emerald-400">LOCALIZED AGRONOMIC INTELLIGENCE</span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {[
                        { code: 'en', label: 'English' },
                        { code: 'hi', label: 'हिंदी (Hindi)' },
                        { code: 'pa', label: 'ਪੰਜਾਬੀ (Punjabi)' },
                        { code: 'te', label: 'తెలుగు (Telugu)' },
                      ].map((lang) => (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => setAgriLang(lang.code as any)}
                          className={`px-4 py-2 rounded-xl font-bold transition-all border ${
                            agriLang === lang.code
                              ? 'bg-emerald-500 text-black border-emerald-400 shadow-md'
                              : 'bg-black/50 text-slate-300 border-white/10 hover:bg-white/10'
                          }`}
                        >
                          {lang.label}
                        </button>
                      ))}
                    </div>

                    <div className="p-4 rounded-xl bg-black/80 border border-emerald-500/30 space-y-2 font-sans">
                      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest border-b border-white/10 pb-1">
                        Localized Advisory Preview ({agriLang.toUpperCase()})
                      </div>
                      <p className="text-sm text-white font-medium leading-relaxed">
                        {agriLang === 'hi'
                          ? '🌾 कृषि सलाह: टमाटर की फसल में प्रारंभिक झुलसा (Early Blight) के लक्षण देखे गए हैं। नीम के तेल (3 मिली/लीटर) या कॉपर ऑक्सीक्लोराइड का छिड़काव सुबह के समय करें। आगामी 36 घंटों में बारिश की संभावना है, इसलिए सिंचाई स्थगित करें।'
                          : agriLang === 'pa'
                          ? '🌾 ਖੇਤੀਬਾੜੀ ਸਲਾਹ: ਕਣਕ ਦੀ ਫਸਲ ਵਿੱਚ ਪੀਲੀ ਕੁੰਗੀ (Stripe Rust) ਦੀ ਸੰਭਾਵਨਾ ਹੈ। ਪ੍ਰੋਪੀਕੋਨਾਜ਼ੋਲ (1 ਮਿਲੀ/ਲਿਟਰ) ਦਾ ਛਿੜਕਾਅ ਸਵੇਰੇ ਕਰੋ। ਅਗਲੇ ਦੋ ਦਿਨਾਂ ਵਿੱਚ ਮੀਂਹ ਪੈਣ ਦੀ ਸੰਭਾਵਨਾ ਕਰਕੇ ਪਾਣੀ ਲਗਾਉਣਾ ਮੁਲਤਵੀ ਕਰੋ।'
                          : agriLang === 'te'
                          ? '🌾 వ్యవసాయ సలహా: టమోటా పంటలో ముందస్తు మాడు తెగులు గుర్తించబడింది. రాగి ఆక్సీక్లోరైడ్ ద్రావణాన్ని ఉదయం వేళల్లో పిచికారీ చేయండి. రాబోయే 36 గంటల్లో వర్షం కురిసే అవకాశం ఉన్నందున నీటి పారుదల వాయిదా వేయండి.'
                          : '🌾 Agricultural Advisory: Early blight symptoms detected in tomato crop. Apply copper oxychloride (2.5g/L) during morning hours. Postpone irrigation as 38mm rainfall is expected within 36 hours.'}
                      </p>
                    </div>
                  </div>
                )}

                {/* TAB 4: WORKING VS PLANNED FEATURES */}
                {agriTab === 'roadmap' && (
                  <div className="space-y-4 font-mono text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Implemented Features */}
                      <div className="p-4 rounded-xl bg-black/60 border border-emerald-500/30 space-y-3">
                        <div className="flex items-center gap-2 text-emerald-400 font-bold">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span>WORKING & IMPLEMENTED FEATURES</span>
                        </div>
                        <ul className="space-y-2 text-[11px] text-slate-300">
                          <li className="flex items-center gap-2">
                            <span className="text-emerald-400">✓</span> AI-assisted crop disease leaf vision diagnosis
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="text-emerald-400">✓</span> Agronomic deterministic rule validation check
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="text-emerald-400">✓</span> Real-time soil moisture & pH metric interpretation
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="text-emerald-400">✓</span> Smart precipitation & irrigation recommendations
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="text-emerald-400">✓</span> Multilingual text/audio advisory synthesis
                          </li>
                        </ul>
                      </div>

                      {/* Planned Features */}
                      <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-3">
                        <div className="flex items-center gap-2 text-amber-400 font-bold">
                          <Clock className="w-4 h-4 text-amber-400" />
                          <span>PLANNED ON ROADMAP (NOT SIMULATED)</span>
                        </div>
                        <ul className="space-y-2 text-[11px] text-slate-400">
                          <li className="flex items-center gap-2">
                            <span className="text-amber-400">⏳</span> Drone multispectral NDVI aerial map uploads
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="text-amber-400">⏳</span> Live APMC Mandi wholesale price live webhooks
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="text-amber-400">⏳</span> Automated LoRaWAN solar pump relay controllers
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="text-amber-400">⏳</span> Farmer-to-farmer equipment rental marketplace
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : project.demoType === 'shadow' ? (
              <div className="p-6 rounded-2xl bg-[#181b22] border border-cyan-500/40 space-y-4 shadow-[0_0_25px_rgba(34,211,238,0.15)]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-white/10">
                  <div className="flex items-center gap-2 text-sm font-bold font-heading text-white">
                    <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                      <Bot className="w-4 h-4" />
                    </div>
                    <span>SHADOW AI — Cross-Platform Desktop & Gemini Live Simulator</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href="https://shadow-ai-landing-page.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-mono px-3 py-1 rounded-lg bg-cyan-500 text-black font-bold hover:bg-cyan-400 transition-colors flex items-center gap-1.5 shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Site</span>
                    </a>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold">
                      WINDOWS • MACOS • LINUX
                    </span>
                    <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> LIVE
                    </span>
                  </div>
                </div>

                {/* Cyber Action Triggers */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {[
                    { id: 'morning', label: 'Morning Briefing', icon: Zap },
                    { id: 'vision', label: 'Screen Vision', icon: Eye },
                    { id: 'control', label: 'Computer Control', icon: Monitor },
                    { id: 'memory', label: 'Recall Memory', icon: Bot },
                    { id: 'hardware', label: 'Hardware Telemetry', icon: Activity },
                  ].map((act) => {
                    const IconComp = act.icon;
                    const isActive = shadowAction === act.id;
                    return (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => triggerShadowSimulation(act.id)}
                        className={`p-2.5 rounded-xl text-left font-mono text-xs transition-all border flex flex-col gap-1.5 ${
                          isActive
                            ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-[0_0_15px_rgba(34,211,238,0.3)]'
                            : 'bg-black/40 border-white/10 text-slate-300 hover:bg-white/5 hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <IconComp className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                          <span className={`text-[9px] font-bold ${isActive ? 'text-cyan-400' : 'text-slate-500'}`}>TEST</span>
                        </div>
                        <span className="font-bold text-[11px] truncate">{act.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Real-Time Live HUD Terminal Console */}
                <div className="p-4 rounded-xl bg-black/80 font-mono text-xs border border-cyan-500/30 space-y-2">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 border-b border-white/10 pb-1.5">
                    <span className="flex items-center gap-1.5 text-cyan-400">
                      <Terminal className="w-3.5 h-3.5" />
                      <span>SHADOW CORE AGENT // GEMINI LIVE API STREAM</span>
                    </span>
                    <span className="text-emerald-400">LATENCY: 140ms</span>
                  </div>
                  <p className="text-cyan-200 leading-relaxed min-h-[3rem] font-sans text-xs">
                    {shadowLog}
                  </p>
                  
                  {/* Simulated Multimodal Waveform */}
                  <div className="pt-2 flex items-center justify-between border-t border-white/5 text-[10px] text-slate-400">
                    <span>AUDIO/VISION TELEMETRY:</span>
                    <div className="flex items-center gap-1 h-3 w-40">
                      {[30, 80, 45, 95, 60, 100, 40, 70, 85, 30, 90, 50].map((val, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-cyan-400 rounded-full animate-pulse"
                          style={{ height: `${val}%`, animationDelay: `${i * 0.08}s` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : project.demoType === 'azi' ? (
              <div className="p-6 rounded-2xl bg-[#181b22] border border-[#D4FF00]/40 space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-2 text-sm font-bold font-heading text-white">
                    <Sparkles className="w-4 h-4 text-[#D4FF00]" />
                    <span>AZI (Advanced Zenith Intelligence) — AI & Voice Playground</span>
                  </div>
                  <button
                    onClick={onOpenAzi}
                    className="px-4 py-2 rounded-xl bg-[#D4FF00] text-[#0b0c10] font-bold text-xs font-mono flex items-center gap-2 shadow-[0_0_15px_#D4FF00]"
                  >
                    <Mic className="w-4 h-4" />
                    <span>Launch Full AZI Chat</span>
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-black/60 font-mono text-xs text-[#D4FF00] space-y-2 border border-white/10">
                  <div className="text-muted text-[10px] uppercase">// Simulated Voice Audio Waveform</div>
                  <div className="flex items-center gap-1 h-8">
                    {[40, 70, 30, 90, 100, 60, 80, 20, 50, 85, 40, 95, 30, 75, 50].map((h, idx) => (
                      <div
                        key={idx}
                        className="flex-1 bg-[#D4FF00] rounded-full animate-pulse"
                        style={{ height: `${h}%`, animationDelay: `${idx * 0.1}s` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : project.demoType === 'growgen' ? (
              <div className="p-6 rounded-2xl bg-[#181b22] border border-[#D4FF00]/40 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold font-heading text-white">
                    <TrendingUp className="w-4 h-4 text-[#D4FF00]" />
                    <span>GrowGen Platform — Interactive Growth Metrics Simulator</span>
                  </div>
                  <span className="text-xs font-mono text-[#D4FF00]">STATUS: SIMULATOR ACTIVE</span>
                </div>

                <div className="space-y-4 font-mono text-xs">
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Simulated Traffic Scale:</span>
                    <span className="text-[#D4FF00] font-bold text-sm">{growScale}%</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="200"
                    value={growScale}
                    onChange={(e) => setGrowScale(Number(e.target.value))}
                    className="w-full accent-[#D4FF00] bg-black/50"
                  />
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    <div className="p-3 rounded-xl bg-black border border-white/10 text-center">
                      <span className="block text-slate-400 text-[10px] uppercase">Monthly Visits</span>
                      <span className="text-lg font-black text-[#D4FF00]">{(growScale * 125).toLocaleString()}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-black border border-white/10 text-center">
                      <span className="block text-slate-400 text-[10px] uppercase">Conversion</span>
                      <span className="text-lg font-black text-emerald-400">{(growScale * 0.08).toFixed(1)}%</span>
                    </div>
                    <div className="p-3 rounded-xl bg-black border border-white/10 text-center">
                      <span className="block text-slate-400 text-[10px] uppercase">Engagement</span>
                      <span className="text-lg font-black text-cyan-400">{(growScale * 1.4).toFixed(0)}s</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : project.demoType === 'cybershield' ? (
              <div className="p-6 rounded-2xl bg-[#0e1117] border border-cyan-500/40 space-y-5 shadow-[0_0_30px_rgba(6,182,212,0.15)]">
                {/* Simulator Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5 text-sm font-bold font-heading text-white">
                    <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                      <Shield className="w-4 h-4" />
                    </div>
                    <span>CYBERSHIELD — Interactive Cyber Defense Console</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                    </span>
                    <span className="text-[11px] font-mono font-bold text-cyan-400">
                      STATUS: {cyberThreatLevel}
                    </span>
                  </div>
                </div>

                {/* Cyber Action Triggers */}
                <div className="space-y-2">
                  <span className="text-[11px] font-mono text-muted uppercase font-bold tracking-wider block">
                    Interactive Security Modules (Built with Vanilla JS & CSS)
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    <button
                      onClick={() => triggerCyberSimulation('scan')}
                      className={`p-2.5 rounded-xl border text-[11px] font-mono font-bold flex flex-col items-center gap-1.5 transition-all ${
                        cyberAction === 'scan'
                          ? 'bg-cyan-500 text-black border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                          : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:border-cyan-500/40'
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>Port Audit</span>
                    </button>

                    <button
                      onClick={() => triggerCyberSimulation('firewall')}
                      className={`p-2.5 rounded-xl border text-[11px] font-mono font-bold flex flex-col items-center gap-1.5 transition-all ${
                        cyberAction === 'firewall'
                          ? 'bg-cyan-500 text-black border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                          : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:border-cyan-500/40'
                      }`}
                    >
                      <Zap className="w-4 h-4" />
                      <span>JS Firewall</span>
                    </button>

                    <button
                      onClick={() => triggerCyberSimulation('packet')}
                      className={`p-2.5 rounded-xl border text-[11px] font-mono font-bold flex flex-col items-center gap-1.5 transition-all ${
                        cyberAction === 'packet'
                          ? 'bg-cyan-500 text-black border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                          : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:border-cyan-500/40'
                      }`}
                    >
                      <Radio className="w-4 h-4" />
                      <span>Inspect Packet</span>
                    </button>

                    <button
                      onClick={() => triggerCyberSimulation('crypto')}
                      className={`p-2.5 rounded-xl border text-[11px] font-mono font-bold flex flex-col items-center gap-1.5 transition-all ${
                        cyberAction === 'crypto'
                          ? 'bg-cyan-500 text-black border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                          : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:border-cyan-500/40'
                      }`}
                    >
                      <Lock className="w-4 h-4" />
                      <span>Crypto Lock</span>
                    </button>

                    <button
                      onClick={() => triggerCyberSimulation('neutralize')}
                      className={`p-2.5 rounded-xl border text-[11px] font-mono font-bold flex flex-col items-center gap-1.5 transition-all col-span-2 sm:col-span-1 ${
                        cyberAction === 'neutralize'
                          ? 'bg-emerald-400 text-black border-emerald-300 shadow-[0_0_15px_rgba(52,211,153,0.4)]'
                          : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:border-emerald-500/40'
                      }`}
                    >
                      <ShieldAlert className="w-4 h-4 text-emerald-400 group-hover:text-black" />
                      <span>Mitigate</span>
                    </button>
                  </div>
                </div>

                {/* Cyber HUD Terminal */}
                <div className="p-4 rounded-xl bg-black/80 border border-cyan-500/30 space-y-3 font-mono">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 border-b border-white/10 pb-2">
                    <div className="flex items-center gap-1.5 text-cyan-400">
                      <Terminal className="w-3.5 h-3.5" />
                      <span className="font-bold">CYBERSHIELD://DEFENSE.ENGINE</span>
                    </div>
                    <span className="text-emerald-400">ENCRYPTION: AES-256-GCM</span>
                  </div>

                  <p className="text-xs text-cyan-300 leading-relaxed font-mono">
                    {cyberLog}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-white/10 text-[10px]">
                    <div className="p-2 rounded bg-white/5 border border-white/5">
                      <span className="text-slate-400 block">Firewall Status</span>
                      <span className="text-emerald-400 font-bold">100% ARMORED</span>
                    </div>
                    <div className="p-2 rounded bg-white/5 border border-white/5">
                      <span className="text-slate-400 block">Inbound Filter</span>
                      <span className="text-cyan-400 font-bold">0 LEAKS</span>
                    </div>
                    <div className="p-2 rounded bg-white/5 border border-white/5">
                      <span className="text-slate-400 block">Stack Footprint</span>
                      <span className="text-[#D4FF00] font-bold">0 LIBS</span>
                    </div>
                    <div className="p-2 rounded bg-white/5 border border-white/5">
                      <span className="text-slate-400 block">Rendering Mode</span>
                      <span className="text-white font-bold">VANILLA JS / CSS</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : project.demoType === 'hackverse' ? (
              <div className="p-6 rounded-2xl bg-[#0b100d] border border-emerald-500/40 space-y-6 shadow-[0_0_35px_rgba(16,185,129,0.15)] relative overflow-hidden">
                {/* Toast Notification */}
                <AnimatePresence>
                  {hackverseToast && (
                    <motion.div
                      initial={{ opacity: 0, y: -20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.95 }}
                      className="absolute top-4 right-4 z-20 px-4 py-2.5 rounded-xl bg-emerald-500 text-black font-mono font-bold text-xs shadow-2xl flex items-center gap-2 border border-emerald-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-black" />
                      <span>{hackverseToast}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5 text-sm font-bold font-heading text-white">
                    <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <span>HACKVERSE ACADEMY — Interactive Lab & Course Simulator</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-[11px] font-mono font-bold text-emerald-400">
                      LAB ENGINE: ONLINE (CLIENT-SIDE)
                    </span>
                  </div>
                </div>

                {/* Simulated Terminal Lab */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-muted uppercase font-bold tracking-wider flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Live Lab Terminal Simulator</span>
                    </span>
                    <div className="flex items-center gap-1.5">
                      {['help', 'scan', 'analyze', 'report', 'clear'].map((cmd) => (
                        <button
                          key={cmd}
                          type="button"
                          onClick={() => runHackverseCommand(cmd)}
                          className="px-2 py-0.5 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold transition-colors"
                        >
                          {cmd}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Terminal Window */}
                  <div className="p-4 rounded-xl bg-black/90 border border-emerald-500/30 font-mono text-xs space-y-3 max-h-56 overflow-y-auto custom-scrollbar">
                    <div className="text-[10px] text-slate-500 border-b border-white/5 pb-1 flex items-center justify-between">
                      <span>root@hackverse-academy-lab:~# (Vanilla JS Terminal Simulator)</span>
                      <span className="text-emerald-500 font-bold">MODE: SIMULATION</span>
                    </div>

                    <div className="space-y-2.5">
                      {hackverseLogs.map((log, i) => (
                        <div key={i} className="space-y-1">
                          <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                            <span className="text-slate-500">root@hackverse:~$</span>
                            <span>{log.cmd}</span>
                          </div>
                          <pre className="text-slate-300 text-[11px] whitespace-pre-wrap font-mono leading-relaxed pl-4 border-l border-emerald-500/20">
                            {log.output}
                          </pre>
                        </div>
                      ))}
                    </div>

                    {/* Command Input */}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        runHackverseCommand(hackverseInput);
                      }}
                      className="flex items-center gap-2 pt-2 border-t border-white/10"
                    >
                      <span className="text-emerald-400 font-bold">root@hackverse:~$</span>
                      <input
                        type="text"
                        value={hackverseInput}
                        onChange={(e) => setHackverseInput(e.target.value)}
                        placeholder="Type 'scan', 'analyze', 'report', or 'help'..."
                        className="flex-1 bg-transparent text-white font-mono text-xs focus:outline-none placeholder-slate-600"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1 rounded bg-emerald-500 text-black font-bold text-[10px] font-mono hover:bg-emerald-400 transition-colors"
                      >
                        RUN
                      </button>
                    </form>
                  </div>

                  <p className="text-[10px] font-mono text-slate-500">
                    ⚠️ <span className="text-slate-400 font-bold">Prototype Notice:</span> This is an interactive frontend simulation crafted with Vanilla JS. No actual network probing or real vulnerability scanning is performed.
                  </p>
                </div>

                {/* Interactive Course Curriculum Cards */}
                <div className="space-y-3 pt-2 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-muted uppercase font-bold tracking-wider flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Interactive Course Curriculum (Simulated Enrollment)</span>
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">PURE VANILLA JS UI</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      {
                        title: 'Ethical Hacking 101',
                        level: 'Beginner',
                        lessons: '6 Modules',
                        desc: 'Core principles of ethical hacking, security reconnaissance, and cyber awareness fundamentals.',
                        badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                      },
                      {
                        title: 'Web Security & OWASP',
                        level: 'Intermediate',
                        lessons: '8 Modules',
                        desc: 'Simulated walkthrough of XSS sanitization, CSP rules, CSRF tokens, and secure frontend headers.',
                        badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
                      },
                      {
                        title: 'Network Defense & Packets',
                        level: 'Advanced',
                        lessons: '10 Modules',
                        desc: 'Simulated packet inspection, firewall rule creation, and cryptographic handshake mechanics.',
                        badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30'
                      }
                    ].map((course, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-black/60 border border-white/10 hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-3 group"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded border ${course.badgeColor}`}>
                              {course.level}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">{course.lessons}</span>
                          </div>
                          <h5 className="text-xs font-bold font-heading text-white group-hover:text-emerald-400 transition-colors">
                            {course.title}
                          </h5>
                          <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                            {course.desc}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleEnrollCourse(course.title)}
                          className="w-full py-2 px-3 rounded-lg bg-white/5 hover:bg-emerald-500 hover:text-black text-emerald-400 border border-emerald-500/30 text-[11px] font-mono font-bold transition-all flex items-center justify-center gap-1.5"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Simulate Enrollment</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive FAQ Accordion */}
                <div className="space-y-3 pt-2 border-t border-white/10">
                  <span className="text-[11px] font-mono text-muted uppercase font-bold tracking-wider flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Interactive FAQ Accordion Prototype</span>
                  </span>

                  <div className="space-y-2">
                    {[
                      {
                        q: 'What is the purpose of HackVerse Academy?',
                        a: 'HackVerse Academy is a static frontend UI prototype designed by Ayan Nagari to explore how a modern, engaging cybersecurity learning platform can look and interact using only fundamental web standards.'
                      },
                      {
                        q: 'Are any frameworks or backends used in this project?',
                        a: 'No external frontend frameworks (no React, Vue, Angular) and no backend databases are used. It is built entirely with semantic HTML5, modern CSS3 animations, and Vanilla JavaScript.'
                      },
                      {
                        q: 'How does the Matrix digital rain background work?',
                        a: 'It utilizes an HTML5 Canvas running an optimized requestAnimationFrame animation loop to render cascading green katakana and hexadecimal glyphs dynamically.'
                      }
                    ].map((faq, fIdx) => (
                      <div
                        key={fIdx}
                        className="rounded-xl bg-black/40 border border-white/10 overflow-hidden transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(openFaqIndex === fIdx ? null : fIdx)}
                          className="w-full p-3 text-left flex items-center justify-between text-xs font-mono text-white hover:text-emerald-400 transition-colors"
                        >
                          <span className="font-bold flex items-center gap-2">
                            <span className="text-emerald-400">0{fIdx + 1}.</span>
                            {faq.q}
                          </span>
                          {openFaqIndex === fIdx ? (
                            <ChevronUp className="w-4 h-4 text-emerald-400 shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                        </button>

                        {openFaqIndex === fIdx && (
                          <div className="px-3 pb-3 text-[11px] font-sans text-slate-300 border-t border-white/5 pt-2 leading-relaxed">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : project.demoType === 'edutrack' ? (
              <div className="p-6 rounded-2xl bg-[#0d131f] border border-blue-500/40 space-y-5 shadow-[0_0_35px_rgba(59,130,246,0.15)] relative overflow-hidden">
                {/* Toast Notification */}
                <AnimatePresence>
                  {eduToast && (
                    <motion.div
                      initial={{ opacity: 0, y: -20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.95 }}
                      className="absolute top-4 right-4 z-20 px-4 py-2.5 rounded-xl bg-blue-500 text-white font-mono font-bold text-xs shadow-2xl flex items-center gap-2 border border-blue-400"
                    >
                      <CheckCircle2 className="w-4 h-4 text-white" />
                      <span>{eduToast}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Simulator Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5 text-sm font-bold font-heading text-white">
                    <div className="p-1.5 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400">
                      <School className="w-4 h-4" />
                    </div>
                    <span>EDUTRACK — Academic Portal & Management System (Frontend Demo)</span>
                  </div>

                  {/* Role Toggle Switch */}
                  <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/60 border border-white/10">
                    <button
                      type="button"
                      onClick={() => {
                        setEduRole('student');
                        if (eduTab === 'teacherPanel') setEduTab('overview');
                        triggerEduToast('Switched to Student Portal (Ayan Nagari • BCA)');
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                        eduRole === 'student'
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Users className="w-3.5 h-3.5" />
                      <span>Student View</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEduRole('teacher');
                        triggerEduToast('Switched to Teacher Panel (Prof. Sharma • Faculty)');
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                        eduRole === 'teacher'
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>Teacher View</span>
                    </button>
                  </div>
                </div>

                {/* Sub-Navigation Tabs */}
                <div className="flex flex-wrap items-center gap-1.5 border-b border-white/10 pb-2 text-xs font-mono">
                  {[
                    { key: 'overview', label: 'Dashboard', icon: Monitor },
                    { key: 'attendance', label: `Attendance (${calculateAttendancePercentage()}%)`, icon: Calendar },
                    { key: 'results', label: `Results (GPA ${calculateOverallGPA()})`, icon: Award },
                    { key: 'timetable', label: 'Timetable', icon: Clock },
                    { key: 'notices', label: `Notices (${eduNotices.length})`, icon: Bell },
                    ...(eduRole === 'teacher' ? [{ key: 'teacherPanel', label: 'Teacher Panel ⚙️', icon: PlusCircle }] : [])
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const isActive = eduTab === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setEduTab(tab.key as any)}
                        className={`px-3 py-1.5 rounded-lg border font-bold flex items-center gap-1.5 transition-all ${
                          isActive
                            ? 'bg-blue-500/20 text-blue-300 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.2)]'
                            : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* TAB 1: OVERVIEW */}
                {eduTab === 'overview' && (
                  <div className="space-y-4">
                    {/* User Profile Bar */}
                    <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-white shadow-md">
                          {eduRole === 'student' ? 'AN' : 'PS'}
                        </div>
                        <div>
                          <div className="font-bold text-white">
                            {eduRole === 'student' ? 'Ayan Nagari (Student ID: #BCA-2026-110)' : 'Prof. Sharma (CS Faculty Lead)'}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {eduRole === 'student' ? 'Bachelor of Computer Applications • Semester III' : 'Department of Computer Science & Engineering'}
                          </div>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/30 text-[10px] font-bold">
                        ACTIVE SESSION (IN-MEMORY)
                      </span>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                        <span className="text-[10px] font-mono text-slate-400 block">Overall Attendance</span>
                        <div className="flex items-baseline gap-1.5">
                          <span className={`text-xl font-mono font-bold ${calculateAttendancePercentage() >= 75 ? 'text-emerald-400' : 'text-amber-400'}`}>
                            {calculateAttendancePercentage()}%
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">Target: 75%</span>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                        <span className="text-[10px] font-mono text-slate-400 block">Cumulative GPA</span>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-xl font-mono font-bold text-blue-400">{calculateOverallGPA()}</span>
                          <span className="text-[10px] text-slate-500 font-mono">/ 4.00 Max</span>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                        <span className="text-[10px] font-mono text-slate-400 block">Enrolled Courses</span>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-xl font-mono font-bold text-purple-400">5 Modules</span>
                          <span className="text-[10px] text-slate-500 font-mono">17 Credits</span>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                        <span className="text-[10px] font-mono text-slate-400 block">Next Scheduled Class</span>
                        <span className="text-xs font-mono font-bold text-white block truncate">09:00 AM • DS Lab</span>
                        <span className="text-[10px] text-slate-400 font-mono block">Room #304 (Main Block)</span>
                      </div>
                    </div>

                    {/* Quick Action Alerts */}
                    <div className="p-3 rounded-xl bg-blue-950/40 border border-blue-500/30 flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2 text-blue-300">
                        <AlertCircle className="w-4 h-4 text-blue-400 shrink-0" />
                        <span><strong>Campus Alert:</strong> Mid-Semester practical schedules released. Attendance eligibility threshold is strictly 75%.</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEduTab('attendance')}
                        className="px-3 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white font-mono text-[11px] font-bold shrink-0 transition-colors"
                      >
                        Check Attendance
                      </button>
                    </div>
                  </div>
                )}

                {/* TAB 2: ATTENDANCE */}
                {eduTab === 'attendance' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h5 className="text-xs font-bold font-mono text-white">Interactive Weekly Attendance Log</h5>
                        <p className="text-[11px] text-slate-400">Click any row's status button to toggle Present / Absent and update the percentage in real-time.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => triggerEduToast('💾 Attendance session saved to in-memory state!')}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold transition-colors flex items-center gap-1.5"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Save Session</span>
                      </button>
                    </div>

                    {/* Attendance Progress Bar */}
                    <div className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-2">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-slate-400">Calculated Attendance Rate:</span>
                        <span className={`font-bold ${calculateAttendancePercentage() >= 75 ? 'text-emerald-400' : 'text-amber-400'}`}>
                          {calculateAttendancePercentage()}% ({eduAttendance.filter(a => a.present).length} of {eduAttendance.length} lectures attended)
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-500 ${calculateAttendancePercentage() >= 75 ? 'bg-emerald-400' : 'bg-amber-400'}`}
                          style={{ width: `${calculateAttendancePercentage()}%` }}
                        />
                      </div>
                    </div>

                    {/* Attendance Table */}
                    <div className="rounded-xl border border-white/10 overflow-hidden bg-black/40 font-mono text-xs">
                      <table className="w-full text-left">
                        <thead className="bg-white/5 border-b border-white/10 text-[11px] text-slate-400">
                          <tr>
                            <th className="p-2.5">Day & Date</th>
                            <th className="p-2.5">Course / Subject</th>
                            <th className="p-2.5 hidden sm:table-cell">Time Slot</th>
                            <th className="p-2.5 text-right">Interactive Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {eduAttendance.map((row) => (
                            <tr key={row.id} className="hover:bg-white/5 transition-colors">
                              <td className="p-2.5 font-bold text-white">
                                <div>{row.day}</div>
                                <div className="text-[10px] text-slate-500">{row.date}</div>
                              </td>
                              <td className="p-2.5 text-slate-300">{row.subject}</td>
                              <td className="p-2.5 text-slate-400 hidden sm:table-cell">{row.time}</td>
                              <td className="p-2.5 text-right">
                                <button
                                  type="button"
                                  onClick={() => toggleAttendance(row.id)}
                                  className={`px-3 py-1 rounded-md text-[11px] font-bold border transition-all ${
                                    row.present
                                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
                                      : 'bg-rose-500/10 text-rose-400 border-rose-500/30 hover:bg-rose-500/20'
                                  }`}
                                >
                                  {row.present ? '✓ PRESENT' : '✗ ABSENT'}
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* TAB 3: RESULTS */}
                {eduTab === 'results' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="text-xs font-bold font-mono text-white">Semester Academic Performance Scorecard</h5>
                        <p className="text-[11px] text-slate-400">Automatic grade calculation, credit-weighted GPA, and pass status.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => triggerEduToast(`Recalculated GPA: ${calculateOverallGPA()} (100% Pass Rate)`)}
                        className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-blue-300 border border-blue-500/30 font-mono text-xs font-bold transition-colors flex items-center gap-1.5"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Recalculate GPA</span>
                      </button>
                    </div>

                    <div className="rounded-xl border border-white/10 overflow-hidden bg-black/40 font-mono text-xs">
                      <table className="w-full text-left">
                        <thead className="bg-white/5 border-b border-white/10 text-[11px] text-slate-400">
                          <tr>
                            <th className="p-2.5">Code</th>
                            <th className="p-2.5">Course Name</th>
                            <th className="p-2.5 text-center">Internal (30)</th>
                            <th className="p-2.5 text-center">External (70)</th>
                            <th className="p-2.5 text-center">Total (100)</th>
                            <th className="p-2.5 text-right">Grade / Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {eduResults.map((r, i) => {
                            const total = r.internal + r.external;
                            const grade = total >= 90 ? 'O' : total >= 80 ? 'A+' : total >= 70 ? 'A' : 'B+';
                            return (
                              <tr key={i} className="hover:bg-white/5 transition-colors">
                                <td className="p-2.5 text-blue-400 font-bold">{r.code}</td>
                                <td className="p-2.5 text-white">{r.subject}</td>
                                <td className="p-2.5 text-center text-slate-300">{r.internal}</td>
                                <td className="p-2.5 text-center text-slate-300">{r.external}</td>
                                <td className="p-2.5 text-center font-bold text-emerald-400">{total}</td>
                                <td className="p-2.5 text-right">
                                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold mr-1.5">
                                    {grade}
                                  </span>
                                  <span className="text-[10px] text-emerald-400 font-bold">PASS</span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* TAB 4: TIMETABLE */}
                {eduTab === 'timetable' && (
                  <div className="space-y-3">
                    <h5 className="text-xs font-bold font-mono text-white">Semester Weekly Lecture Grid</h5>
                    <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 font-mono text-xs">
                      {[
                        { day: 'Monday', time: '09:00 - 10:30', room: 'Lab 03', course: 'Data Structures', prof: 'Prof. Sharma' },
                        { day: 'Tuesday', time: '11:00 - 12:30', room: 'Hall 201', course: 'Web Tech UI/UX', prof: 'Dr. Mehta' },
                        { day: 'Wednesday', time: '01:30 - 03:00', room: 'Cyber Lab', course: 'Network Security', prof: 'Prof. Rao' },
                        { day: 'Thursday', time: '10:00 - 11:30', room: 'Hall 104', course: 'Discrete Math', prof: 'Dr. Patel' },
                        { day: 'Friday', time: '02:00 - 04:00', room: 'Cloud Hub', course: 'DevOps & Cloud', prof: 'Prof. Sharma' },
                      ].map((t, idx) => (
                        <div key={idx} className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-2 flex flex-col justify-between">
                          <div className="space-y-1">
                            <div className="text-[11px] font-bold text-blue-400 uppercase">{t.day}</div>
                            <div className="text-[10px] text-slate-400">{t.time}</div>
                            <div className="text-xs font-bold text-white pt-1">{t.course}</div>
                          </div>
                          <div className="pt-2 border-t border-white/5 text-[10px] text-slate-400 flex justify-between">
                            <span>{t.room}</span>
                            <span className="text-slate-300">{t.prof}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 5: NOTICES */}
                {eduTab === 'notices' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h5 className="text-xs font-bold font-mono text-white">Campus Notice Board & Announcements</h5>
                      <span className="text-[10px] font-mono text-slate-400">{eduNotices.length} Published Notices</span>
                    </div>

                    <div className="space-y-2">
                      {eduNotices.map((n) => (
                        <div key={n.id} className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/30 text-[10px] font-bold">
                                {n.tag}
                              </span>
                              <span className="text-white font-bold">{n.title}</span>
                            </div>
                            <div className="text-[10px] text-slate-400">
                              Issued by {n.author} • {n.date}
                            </div>
                          </div>
                          <span className="px-2 py-0.5 rounded bg-white/5 text-slate-300 text-[10px] border border-white/10">
                            {n.priority}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 6: TEACHER PANEL */}
                {eduTab === 'teacherPanel' && (
                  <div className="space-y-4">
                    <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/30 text-xs font-mono text-blue-300">
                      👨‍🏫 <strong>Teacher Management Console:</strong> Submit frontend demonstration forms to enroll students, register exam marks, or publish campus notices directly into session state.
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Form 1: Add Notice */}
                      <form onSubmit={handleAddNotice} className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-3 font-mono text-xs">
                        <div className="font-bold text-white flex items-center gap-1.5">
                          <Bell className="w-3.5 h-3.5 text-blue-400" />
                          <span>Publish Campus Notice (UI State)</span>
                        </div>
                        <input
                          type="text"
                          value={newNoticeTitle}
                          onChange={(e) => setNewNoticeTitle(e.target.value)}
                          placeholder="Notice title (e.g. Lab assignment deadline)..."
                          className="w-full px-3 py-2 rounded-lg bg-black border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-blue-400"
                        />
                        <div className="flex gap-2">
                          <select
                            value={newNoticeTag}
                            onChange={(e) => setNewNoticeTag(e.target.value)}
                            className="flex-1 px-3 py-2 rounded-lg bg-black border border-white/10 text-white text-xs focus:outline-none focus:border-blue-400"
                          >
                            <option value="Academic">Academic</option>
                            <option value="Events">Events</option>
                            <option value="General">General</option>
                          </select>
                          <button
                            type="submit"
                            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors"
                          >
                            Publish
                          </button>
                        </div>
                      </form>

                      {/* Form 2: Quick Student Enrollment */}
                      <form onSubmit={handleAddStudent} className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-3 font-mono text-xs">
                        <div className="font-bold text-white flex items-center gap-1.5">
                          <UserCheck className="w-3.5 h-3.5 text-blue-400" />
                          <span>Enroll Student in Course (UI State)</span>
                        </div>
                        <input
                          type="text"
                          value={newStudentName}
                          onChange={(e) => setNewStudentName(e.target.value)}
                          placeholder="Student full name..."
                          className="w-full px-3 py-2 rounded-lg bg-black border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-blue-400"
                        />
                        <button
                          type="submit"
                          className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors"
                        >
                          Add Student to Roster
                        </button>
                      </form>
                    </div>
                  </div>
                )}
              </div>
            ) : project.demoType === 'wedding' ? (
              <div className="p-6 rounded-2xl bg-[#181b22] border border-emerald-500/40 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold font-heading text-white">
                    <Heart className="w-4 h-4 text-emerald-400" />
                    <span>Wedding Platform — Interactive RSVP Simulator</span>
                  </div>
                  <span className="text-xs font-mono text-emerald-400">STATUS: LIVE DEMO</span>
                </div>

                {rsvpSubmitted ? (
                  <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono">
                    🎉 RSVP Recorded! Thank you, {guestName}. You're confirmed for the grand wedding celebration!
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (guestName.trim()) setRsvpSubmitted(true);
                    }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                  >
                    <input
                      type="text"
                      placeholder="Your Full Name..."
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="px-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 font-mono"
                    />
                    <select
                      value={attending ? 'yes' : 'no'}
                      onChange={(e) => setAttending(e.target.value === 'yes')}
                      className="px-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-xs text-white focus:outline-none focus:border-emerald-400 font-mono"
                    >
                      <option value="yes">Joyfully Attending 🎉</option>
                      <option value="no">Regretfully Decline 💌</option>
                    </select>
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-emerald-500 text-black font-bold font-mono text-xs hover:bg-emerald-400 transition-colors"
                    >
                      Submit RSVP Test
                    </button>
                  </form>
                )}
              </div>
            ) : project.demoType === 'fruit-elemental-shift' ? (
              <div className="p-6 rounded-2xl bg-[#181b22] border border-[#D4FF00]/40 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold font-heading text-white">
                    <Gamepad2 className="w-4 h-4 text-[#D4FF00]" />
                    <span>Fruit Elemental Shift — Verified Documentation Status</span>
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    SOURCE NOT LINKED IN PORTFOLIO
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                  <div className="p-4 rounded-xl bg-black/50 border border-emerald-500/30 space-y-2">
                    <div className="font-mono font-bold text-emerald-400 uppercase text-[11px]">
                      Verified Details
                    </div>
                    <ul className="space-y-1.5 text-slate-300 list-disc list-inside">
                      <li>Interactive fruit-based game by Ayan Nagari.</li>
                      <li>Fruits appear and fly through the game environment.</li>
                      <li>Players interact with flying fruits through the game&apos;s mechanics.</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-black/50 border border-amber-500/30 space-y-2">
                    <div className="font-mono font-bold text-amber-300 uppercase text-[11px]">
                      Missing / Unverified in Workspace
                    </div>
                    <ul className="space-y-1.5 text-slate-300 list-disc list-inside">
                      <li>Game source code, language, framework, and engine details.</li>
                      <li>Exact elemental abilities, scoring rules, and level structure.</li>
                      <li>Actual gameplay screenshots, recordings, and live/repo links.</li>
                    </ul>
                  </div>
                </div>
              </div>
            ) : project.demoType === 'athletix' ? (
              <div className="space-y-6">
                {/* 1. Project Overview */}
                <div className="p-5 sm:p-6 rounded-2xl bg-[#181b22] border border-[#D4FF00]/40 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-[#D4FF00]/15 border border-[#D4FF00]/30 text-[#D4FF00]">
                        <Trophy className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-[#D4FF00] uppercase tracking-widest block">
                          1. PROJECT OVERVIEW
                        </span>
                        <h4 className="text-base sm:text-lg font-black font-heading text-white">
                          ATHLETIX — One Platform. Every Sport. Every Athlete.
                        </h4>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-md bg-white/5 text-slate-300 border border-white/15 uppercase">
                      In Active Development • RBAC Ecosystem
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                    ATHLETIX is a full-stack, multi-sport digital platform designed to connect students, athletes, and sports organizers through a unified sports management ecosystem. Each user receives a dedicated dashboard, navigation system, and permission-scoped features based on their assigned account role.
                  </p>

                  <div className="space-y-2">
                    <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                      Supported Sports Ecosystem
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        'Cricket',
                        'Football',
                        'Basketball',
                        'Volleyball',
                        'Badminton',
                        'Tennis',
                        'Kabaddi',
                        'Athletics',
                        'Hockey',
                        '& More',
                      ].map((sport) => (
                        <span
                          key={sport}
                          className="px-2.5 py-1 rounded-lg bg-black/50 border border-white/10 text-[11px] font-mono text-slate-200"
                        >
                          {sport}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 2. Project Objectives */}
                <div className="p-5 sm:p-6 rounded-2xl bg-[#181b22] border border-white/10 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#D4FF00] uppercase tracking-widest">
                    <Target className="w-4 h-4 text-[#D4FF00]" />
                    <span>2. PROJECT OBJECTIVES</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-sans">
                    {[
                      {
                        title: 'Unified Multi-Sport Hub',
                        desc: 'Replace fragmented event pages with one centralized platform covering event discovery, teams, tournaments, and live scoreboards across multiple sports.',
                      },
                      {
                        title: 'Strict Role Separation',
                        desc: 'Deliver tailored experiences for Student, Athlete, Organizer, and Admin accounts with protected routes and Supabase Row Level Security.',
                      },
                      {
                        title: 'Structured Sports Analytics',
                        desc: 'Track match histories, player comparisons, head-to-head statistics, team trends, and historical records using clean data visualization.',
                      },
                    ].map((obj) => (
                      <div key={obj.title} className="p-3.5 rounded-xl bg-black/45 border border-white/10 space-y-1.5">
                        <div className="font-mono font-bold text-white text-xs">{obj.title}</div>
                        <p className="text-slate-300 leading-relaxed">{obj.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Role-Based Architecture */}
                <div className="p-5 sm:p-6 rounded-2xl bg-[#181b22] border border-white/10 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#D4FF00] uppercase tracking-widest">
                      <ShieldCheck className="w-4 h-4 text-[#D4FF00]" />
                      <span>3. ROLE-BASED ARCHITECTURE (RBAC)</span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded">
                      Protected Routes & Supabase RLS
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                    {[
                      'Four separate account types: Student, Athlete, Organizer, and Admin',
                      'Dedicated dashboards for every role',
                      'Role-specific navigation and functionality',
                      'Protected routes and permission-based access',
                      'Backend authorization and Supabase Row Level Security',
                    ].map((item) => (
                      <div
                        key={item}
                        className="p-3 rounded-xl bg-black/45 border border-white/10 flex items-start gap-2 text-xs text-slate-200 font-sans"
                      >
                        <Lock className="w-3.5 h-3.5 text-[#D4FF00] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4, 5, 6, 7. Four Role Dashboards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* 4. Student Features */}
                  <div className="p-5 rounded-2xl bg-[#181b22] border border-cyan-500/30 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
                        <GraduationCap className="w-4 h-4" />
                        <span>4. STUDENT FEATURES</span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                        Student Dashboard
                      </span>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200 font-sans">
                      {[
                        'Sports event discovery',
                        'Event registration',
                        'Registration tracking',
                        'Team exploration',
                        'Tournament discovery',
                        'Live scoreboard',
                        'Athlete community',
                      ].map((feat) => (
                        <li key={feat} className="flex items-center gap-2 bg-black/40 p-2 rounded-lg border border-white/5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 5. Athlete Features */}
                  <div className="p-5 rounded-2xl bg-[#181b22] border border-[#D4FF00]/30 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#D4FF00] uppercase tracking-wider">
                        <Award className="w-4 h-4" />
                        <span>5. ATHLETE FEATURES</span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#D4FF00]/10 text-[#D4FF00] border border-[#D4FF00]/20">
                        Athlete Dashboard
                      </span>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200 font-sans">
                      {[
                        'Personalized athlete profile',
                        'Performance statistics',
                        'Match history',
                        'Sports achievements',
                        'Team information',
                        'Player comparisons',
                        'Head-to-head statistics',
                        'Historical sports records',
                      ].map((feat) => (
                        <li key={feat} className="flex items-center gap-2 bg-black/40 p-2 rounded-lg border border-white/5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D4FF00] shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 6. Organizer Features */}
                  <div className="p-5 rounded-2xl bg-[#181b22] border border-emerald-500/30 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                        <ClipboardList className="w-4 h-4" />
                        <span>6. ORGANIZER FEATURES</span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                        Organizer Dashboard
                      </span>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200 font-sans">
                      {[
                        'Sports event creation & management',
                        'Tournament management',
                        'Player and team registrations',
                        'Registration approvals',
                        'Match scheduling',
                        'Fixture management',
                        'Live score management',
                        'Tournament standings',
                        'Event analytics',
                      ].map((feat) => (
                        <li key={feat} className="flex items-center gap-2 bg-black/40 p-2 rounded-lg border border-white/5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 7. Admin Features */}
                  <div className="p-5 rounded-2xl bg-[#181b22] border border-purple-500/30 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-purple-400 uppercase tracking-wider">
                        <Users className="w-4 h-4" />
                        <span>7. ADMIN FEATURES</span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">
                        Admin Dashboard
                      </span>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200 font-sans">
                      {[
                        'User management',
                        'Student, athlete & organizer accounts',
                        'Event monitoring',
                        'Tournament monitoring',
                        'Community moderation',
                        'Platform analytics',
                        'System activity logs',
                      ].map((feat) => (
                        <li key={feat} className="flex items-center gap-2 bg-black/40 p-2 rounded-lg border border-white/5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 8. Additional Platform Features */}
                <div className="p-5 sm:p-6 rounded-2xl bg-[#181b22] border border-white/10 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#D4FF00] uppercase tracking-widest">
                    <Layers className="w-4 h-4 text-[#D4FF00]" />
                    <span>8. ADDITIONAL PLATFORM FEATURES</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 text-xs font-sans">
                    {[
                      'Multi-sport support',
                      'Sports Event Discovery',
                      'Team Management',
                      'Tournament Management',
                      'Athlete Community',
                      'Live Scoreboard',
                      'Historical Sports Analytics',
                      'Player Comparison',
                      'Team Trends',
                      'Head-to-Head Records',
                      'Light Mode and Dark Mode',
                      'Fully Responsive Design',
                    ].map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 p-2.5 rounded-xl bg-black/45 border border-white/10 text-slate-200"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D4FF00] shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 9. Technology Stack */}
                <div className="p-5 sm:p-6 rounded-2xl bg-[#181b22] border border-white/10 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#D4FF00] uppercase tracking-widest">
                    <Database className="w-4 h-4 text-[#D4FF00]" />
                    <span>9. TECHNOLOGY STACK</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                    <div className="p-3.5 rounded-xl bg-black/45 border border-white/10 space-y-2">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Frontend & UI</span>
                      <div className="flex flex-wrap gap-1.5">
                        {['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS'].map((t) => (
                          <span key={t} className="px-2.5 py-1 rounded-md bg-white/10 text-white border border-white/10">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-black/45 border border-white/10 space-y-2">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Backend & Security (Supabase)</span>
                      <div className="flex flex-wrap gap-1.5">
                        {['Supabase Authentication', 'Supabase PostgreSQL', 'Supabase Storage'].map((t) => (
                          <span key={t} className="px-2.5 py-1 rounded-md bg-white/10 text-white border border-white/10">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-black/45 border border-white/10 space-y-2">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Motion & Data Visualization</span>
                      <div className="flex flex-wrap gap-1.5">
                        {['Framer Motion', 'Recharts'].map((t) => (
                          <span key={t} className="px-2.5 py-1 rounded-md bg-white/10 text-white border border-white/10">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

          </div>

          {/* Footer Bar */}
          <div className="p-5 bg-[#181b22] border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono text-slate-200 hover:text-white font-bold px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                >
                  <Github className="w-4 h-4 text-white" />
                  <span>GitHub Repository</span>
                </a>
              )}

              {project.liveUrl && project.liveUrl !== '#' && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-cyan-300 font-bold px-3.5 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 hover:border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              )}

              {(project.id === 'shadow-ai' || project.demoType === 'shadow') && (
                <a
                  href="https://shadow-ai-landing-page.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors font-bold px-3.5 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 hover:border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Visit Shadow AI Landing Page (vercel.app)</span>
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase font-heading transition-colors"
            >
              Close Preview
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
