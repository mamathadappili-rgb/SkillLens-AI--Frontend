import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight, Bell, BrainCircuit, BriefcaseBusiness, Check, BarChart3, HeartPulse,
  ChevronDown, CircleHelp, CloudUpload, FileCheck2, FileText, Gauge,
  LayoutDashboard, Lightbulb, Menu, Search, Settings,
  ShieldCheck, Sparkles, Sun, Moon, Target, UploadCloud, X, Zap, UserRound, LogOut, Save, Mic, Video, ClipboardCheck
, Activity, MessageSquareText
} from 'lucide-react';
import { readText, analyzeInBrowser } from './analyzer.js';
import Insights from './Insights.jsx';
import Roadmap from './Roadmap.jsx';
import { reviewAnswer } from './feedback.js';
import { questionsFor } from './questions.js';
import { downloadReport } from './report.js';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const navItems = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Resume Analyzer', icon: FileText },
  { label: 'Job Matching', icon: Target },
  { label: 'AI Assistant', icon: MessageSquareText },
  { label: 'AI Mock Interview', icon: Mic },
  { label: 'Roadmap', icon: Target },
  { label: 'Role Compare', icon: BarChart3 },
  { label: 'Health Check', icon: HeartPulse },
  { label: 'Profile', icon: UserRound },
  { label: 'Settings', icon: Settings }
];

// Simple rule-based replies, used only when the AI server cannot be reached.
function offlineAnswer(question, result) {
  const q = question.toLowerCase();
  if (/summary/.test(q)) return 'Write 2-3 lines: your role or degree, your strongest skills, and one project with a measurable result. Tailor it to the job you are applying for.';
  if (!result) return 'Analyze your resume first, then ask me about your skills or what to learn next.';
  const note = '';
  const list = items => (items || []).join(', ') || 'none found';
  if (/learn|missing|gap|improve/.test(q)) return `${note}Skills to develop: ${list(result.missing_skills)}.\n${(result.suggestions || []).join('\n')}`;
  if (/strong|skill/.test(q)) return `${note}Technical skills: ${list(result.technical_skills)}.\nSoft skills: ${list(result.soft_skills)}.`;
  return 'Offline mode can only answer about skills, skill gaps and the resume summary. Start the AI server for other questions.';
}

function App() {
  const [active, setActive] = useState('Overview');
  const [account, setAccount] = useState(null); // Always show registration first when the app is opened.
  const [authMode, setAuthMode] = useState('login');
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authMessage, setAuthMessage] = useState('');
  const [profileName, setProfileName] = useState('');
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState('');
  const [interviewRole, setInterviewRole] = useState('Data Analyst');
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [interviewIndex, setInterviewIndex] = useState(0);
  const [interviewAnswer, setInterviewAnswer] = useState('');
  const [interviewAnswers, setInterviewAnswers] = useState([]);
  const [interviewFinished, setInterviewFinished] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState('');
  const recognitionRef = useRef(null);

  const interviewQuestions = questionsFor(interviewRole);
  const [mobileNav, setMobileNav] = useState(false);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('skilllens-theme') || 'dark'; }
    catch { return 'dark'; }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('skilllens-theme', theme); } catch {}
  }, [theme]);

  function toggleTheme() {
    setTheme(current => current === 'light' ? 'dark' : 'light');
  }
  const fileInput = useRef(null);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [asking, setAsking] = useState(false);

  const fileSize = useMemo(() => file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : '', [file]);

  function chooseFile(selected) {
    if (!selected) return;
    const valid = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const extensionOkay = /\.(pdf|docx)$/i.test(selected.name);
    if (!valid.includes(selected.type) && !extensionOkay) {
      setNotice('Please upload a PDF or DOCX file.');
      return;
    }
    setFile(selected);
    setResult(null);
    setNotice('Resume added. Add a job description and select Analyze resume.');
  }

  async function analyzeResume(event) {
    event.preventDefault();
    if (!file) { setNotice('Please upload your resume first.'); return; }
    if (!jobDescription.trim()) { setNotice('Please enter the target job description.'); return; }
    setLoading(true); setNotice(''); setResult(null);
    try {
      const response = await fetch(`${API_BASE}/api/resume/analyze`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resume_text: await readText(file), job_description: jobDescription })
      });
      if (!response.ok) throw new Error(`Server returned ${response.status}`);
      const data = await response.json();
      setResult(data);
      setNotice('Analysis completed by the LLM (Ollama).');
    } catch {
      // No backend: read the resume and compare it here in the browser.
      try {
        setResult(await analyzeInBrowser(file, jobDescription));
        setNotice('Analysis completed in your browser by matching resume keywords with the target role.');
      } catch (error) {
        setNotice(error.message);
      }
    } finally { setLoading(false); }
  }

  async function askAssistant(event) {
    event.preventDefault();
    if (!question.trim() || asking) return;
    setAnswer('');
    setAsking(true);
    try {
      const response = await fetch(`${API_BASE}/api/assistant/ask`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, resume_analysis: result })
      });
      const data = await response.json();
      if (!response.ok || !data.answer) throw new Error(data.error || `Server returned ${response.status}`);
      setAnswer(data.answer);
    } catch (error) {
      setAnswer(`Offline answer (AI server not available: ${error.message})\n\n${offlineAnswer(question, result)}`);
    } finally { setAsking(false); }
  }

  function submitAuth(event) {
    event.preventDefault();
    const email = authEmail.trim().toLowerCase();
    if (!email || authPassword.length < 6) { setAuthMessage('Enter a valid email and a password with at least 6 characters.'); return; }
    let users = [];
    try { users = JSON.parse(localStorage.getItem('skilllens-users') || '[]'); } catch {}
    if (authMode === 'register') {
      if (!authName.trim()) { setAuthMessage('Please enter your name.'); return; }
      if (users.some(user => user.email === email)) { setAuthMessage('An account with this email already exists. Please sign in.'); return; }
      users.push({ name: authName.trim(), email, password: authPassword });
      localStorage.setItem('skilllens-users', JSON.stringify(users));
      const next = { name: authName.trim(), email };
      localStorage.setItem('skilllens-account', JSON.stringify(next)); setAccount(next); setProfileName(next.name); setAuthMessage('');
    } else {
      const user = users.find(item => item.email === email && item.password === authPassword);
      if (!user) { setAuthMessage('Email or password is incorrect. If you are new, create an account first.'); return; }
      const next = { name: user.name, email: user.email };
      localStorage.setItem('skilllens-account', JSON.stringify(next)); setAccount(next); setProfileName(next.name); setAuthMessage('');
    }
  }
  function logout() { localStorage.removeItem('skilllens-account'); setAccount(null); setAuthMode('login'); setAuthPassword(''); setActive('Overview'); }
  function saveProfile(event) { event.preventDefault(); const next = { ...account, name: profileName.trim() || account.name }; localStorage.setItem('skilllens-account', JSON.stringify(next)); setAccount(next); setNotice('Profile updated successfully.'); }

  function speakInterviewQuestion() {
    if (!('speechSynthesis' in window)) {
      setVoiceMessage('Your browser does not support text-to-speech. Please use the text question.');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(interviewQuestions[interviewIndex]);
    utterance.lang = 'en-IN';
    utterance.rate = 0.95;
    utterance.onstart = () => setVoiceMessage('Playing interview question…');
    utterance.onend = () => setVoiceMessage('Question audio completed.');
    utterance.onerror = () => setVoiceMessage('Could not play the question. Please try again.');
    window.speechSynthesis.speak(utterance);
  }

  function stopVoiceInput() {
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch {}
    }
    setIsListening(false);
  }

  function startVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceMessage('Voice typing is not supported in this browser. Please use Google Chrome or type your answer.');
      return;
    }
    if (isListening) {
      stopVoiceInput();
      return;
    }
    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang = 'en-IN';
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onstart = () => {
      setIsListening(true);
      setVoiceMessage('Listening… Speak clearly into your microphone.');
    };
    recognition.onresult = (event) => {
      let finalText = '';
      let interimText = '';
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalText += transcript + ' ';
        else interimText += transcript;
      }
      if (finalText) setInterviewAnswer(current => `${current}${current && !current.endsWith(' ') ? ' ' : ''}${finalText}`.trimStart());
      if (interimText) setVoiceMessage(`Hearing: ${interimText}`);
      else if (finalText) setVoiceMessage('Your spoken words were added to the answer.');
    };
    recognition.onerror = (event) => {
      setIsListening(false);
      const message = event.error === 'not-allowed'
        ? 'Microphone permission was blocked. Allow microphone access in your browser settings.'
        : event.error === 'no-speech'
          ? 'No speech detected. Press the microphone button and try again.'
          : `Voice input error: ${event.error}. You can type your answer instead.`;
      setVoiceMessage(message);
    };
    recognition.onend = () => {
      setIsListening(false);
      recognitionRef.current = null;
    };
    try {
      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceMessage('Could not start the microphone. Please try again.');
    }
  }

  useEffect(() => () => {
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch {}
    }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }, []);

  const score = result?.match_score ?? 0;
  const skills = result?.technical_skills || [];
  const matchedSkills = result ? (result.matched_skills || result.technical_skills || []) : [];
  const missingSkills = result?.missing_skills || [];

  if (!account) return <div className="auth-shell auth-split-shell">
    <video className="auth-video" src="/login-bg-ribbons.mp4?v=2" autoPlay muted loop playsInline aria-hidden="true"/><div className="auth-ambient" aria-hidden="true"><i></i><i></i><i></i><i></i><span className="ambient-node node-one">AI</span><span className="ambient-node node-two">01</span><span className="ambient-node node-three">✦</span></div><div className="auth-layout">
      <section className="auth-intro">
        <div className="auth-hero-brand">
          <img src="/skilllens-mark.png" alt="SkillLens AI logo" />
          <div className="auth-hero-wordmark">SkillLens <span>AI</span></div>
        </div>
        <div className="auth-pill"><Sparkles size={13}/> AI-POWERED RESUME INTELLIGENCE</div>
        <h1>Build Your Career<br/>with <span>SkillLens AI</span></h1>
        <p className="auth-hero-copy">Get personalized guidance, understand your skills, and discover<br className="desktop-break"/> better career opportunities with the power of AI.</p>
        <div className="auth-career-callout">
          <Zap size={22}/><div><strong>Your Dream Career</strong><small>Just a Step Away...</small></div><ArrowRight size={21}/>
        </div>
      </section>

      <section className="auth-card auth-form-card">
        <div className="auth-tabs" role="tablist" aria-label="Account access">
          <button type="button" className={authMode === 'login' ? 'active' : ''} onClick={() => {setAuthMode('login');setAuthMessage('');}}> <UserRound size={15}/> Login</button>
          <button type="button" className={authMode === 'register' ? 'active' : ''} onClick={() => {setAuthMode('register');setAuthMessage('');}}> <UserRound size={15}/> Register</button>
        </div>
        <div className="auth-form-heading">
          <h2>{authMode === 'login' ? 'Welcome Back!' : 'Create Account'}</h2>
          <p>{authMode === 'login' ? 'Sign in to continue to SkillLens AI' : 'Create your account to get started with SkillLens AI'}</p>
        </div>
        <form onSubmit={submitAuth} className="auth-form">
          {authMode === 'register' && <label>Full name<input value={authName} onChange={e => setAuthName(e.target.value)} placeholder="Enter your full name" required/></label>}
          <label>Email address<input type="email" value={authEmail} onChange={e => setAuthEmail(e.target.value)} placeholder="Enter your email address" required/></label>
          <label>Password<input type="password" value={authPassword} onChange={e => setAuthPassword(e.target.value)} placeholder="Enter your password" minLength="6" required/></label>
          {authMessage && <div className="auth-message">{authMessage}</div>}
          <button className="primary-button auth-submit" type="submit">{authMode === 'login' ? 'Sign In' : 'Create Account'} <ArrowRight size={16}/></button>
        </form>
        <p className="auth-switch">{authMode === 'login' ? "Don't have an account?" : 'Already have an account?'} <button type="button" onClick={() => {setAuthMode(authMode === 'login' ? 'register' : 'login');setAuthMessage('');}}>{authMode === 'login' ? 'Create Account' : 'Sign In'} <ArrowRight size={13}/></button></p>
        <small className="auth-local-note">Demo authentication stores account details in this browser only. Do not use a real or reused password.</small>
      </section>
    </div>
  </div>;

  return <div className="app-shell">
    <video className="auth-video" src="/login-bg-ribbons.mp4?v=2" autoPlay muted loop playsInline aria-hidden="true"/>
    <div className="app-particles" aria-hidden="true">{Array.from({ length: 36 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, animationDelay: `-${i % 9}s` }}/>)}</div>
    <main className="main-area">
      <header className="site-header">
        <button className="brand brand-horizontal" onClick={() => setActive('Overview')} aria-label="SkillLens AI home">
          <span className="brand-mark logo-image-wrap"><img src="/skilllens-mark.png" alt="SkillLens AI"/></span>
          <span className="brand-name">SkillLens <em>AI</em><small>RESUME INTELLIGENCE</small></span>
        </button>
        <nav className={`horizontal-nav ${mobileNav ? 'nav-open' : ''}`} aria-label="Main navigation">
          {navItems.map(item => <button key={item.label} className={`horizontal-nav-item ${active === item.label ? 'selected' : ''}`} onClick={() => {setActive(item.label); setMobileNav(false);}}>{item.label === 'Overview' ? 'Home' : item.label}</button>)}
        </nav>
        <div className="header-right">
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={17}/> : <Sun size={17}/>}
            <span>{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
          </button>
          <span className="status"><i></i> AI workspace</span>
          <button type="button" className="account-chip account-chip-button" onClick={() => setActive('Profile')} aria-label="Open user profile"><span className="account-avatar">{(account.name || account.email).slice(0,1).toUpperCase()}</span><span>{account.name || account.email}</span></button><button className="logout-button" onClick={logout} title="Log out"><LogOut size={15}/> <span>Logout</span></button>
          <button className="mobile-menu" aria-label="Open navigation" onClick={() => setMobileNav(v => !v)}>{mobileNav ? <X size={21}/> : <Menu size={21}/>}</button>
        </div>
      </header>
      <div className="content-wrap">
        {active === 'Overview' && <>
          <section className="welcome-row"><div><div className="eyebrow"><Sparkles size={14}/> YOUR CAREER, IN FOCUS</div><h1>Turn your resume into<br/><span>your next opportunity.</span></h1><p className="lead">Understand your skills, discover your strengths, and find out how well your profile aligns with your dream role.</p><button className="primary-button" onClick={() => setActive('Resume Analyzer')}>Analyze my resume <ArrowRight size={17}/></button></div><div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="hero-core hero-logo-core"><img src="/skilllens-mark.png" alt="SkillLens AI logo"/></div><div className="float-card float-top"><Target size={15}/> Context-aware insights</div><div className="float-card float-bottom"><FileCheck2 size={15}/> Skill intelligence</div></div></section>
          <section className="stats-grid"><Stat icon={FileCheck2} label="Resumes analyzed" value={result ? '01' : '00'} note="In this session"/><Stat icon={Target} label="Latest job match" value={result ? `${score}%` : '—'} note={result ? 'Based on current analysis' : 'Analyze to get your score'}/><Stat icon={Zap} label="Skills identified" value={result ? String(skills.length + (result.soft_skills?.length || 0)).padStart(2,'0') : '—'} note="Technical & soft skills"/></section>
          <section className="overview-grid"><div className="panel quick-panel"><div className="panel-heading"><div><span className="section-kicker">GET STARTED</span><h2>Start with your resume</h2></div><span className="step-count">01 / 03</span></div><p className="panel-desc">A few simple steps to turn your resume into actionable career insights.</p><div className="steps"><Step number="01" title="Upload your resume" desc="Add your PDF or DOCX resume." active/><Step number="02" title="Add a target role" desc="Paste a job description to compare against."/><Step number="03" title="Explore AI insights" desc="Review skills, gaps, and recommendations."/></div><button className="text-button" onClick={() => setActive('Resume Analyzer')}>Get started <ArrowRight size={16}/></button></div><div className="panel feature-panel"><div className="feature-icon"><BrainCircuit size={23}/></div><span className="section-kicker">POWERED BY LANGUAGE MODELS</span><h2>More than keyword matching.</h2><p>Context-aware analysis helps connect the experience in your resume with the requirements behind a job description.</p><div className="feature-list"><div><Check size={15}/> Understand skills in context</div><div><Check size={15}/> Identify missing competencies</div><div><Check size={15}/> Get practical improvement ideas</div></div><div className="feature-glow"></div></div></section><section className="panel advanced-capabilities"><div className="panel-heading"><div><span className="section-kicker">EXPLORE THE WORKSPACE</span><h2>Resume tools</h2></div><Sparkles size={20}/></div><div className="capability-grid">{[{name:'Role Compare',desc:'Find your best-fit role'},{name:'Health Check',desc:'Improve your resume'},{name:'AI Mock Interview',desc:'Practice interview questions'}].map(item=><button type="button" className="capability-item module-shortcut" key={item.name} onClick={()=>setActive(item.name)}><span><ArrowRight size={15}/></span><p><strong>{item.name}</strong><br/>{item.desc}</p></button>)}</div></section>
        </>}

        {active === 'Resume Analyzer' && <>
          <PageTitle eyebrow="RESUME INTELLIGENCE" title="Resume Analyzer" desc="Upload your resume and compare your profile with the role you want."/>
          <form className="analyzer-grid" onSubmit={analyzeResume}>
            <div className="panel upload-panel"><div className="panel-heading"><div><span className="section-kicker">STEP 01</span><h2>Upload your resume</h2></div><span className="file-type">PDF / DOCX</span></div><div className={`dropzone ${file ? 'has-file' : ''}`} onDragOver={e => e.preventDefault()} onDrop={e => {e.preventDefault(); chooseFile(e.dataTransfer.files?.[0]);}} onClick={() => fileInput.current?.click()} role="button" tabIndex={0} onKeyDown={e => e.key === 'Enter' && fileInput.current?.click()}><input ref={fileInput} type="file" accept=".pdf,.docx" hidden onChange={e => chooseFile(e.target.files?.[0])}/>{file ? <><div className="upload-symbol success"><FileCheck2 size={27}/></div><strong>{file.name}</strong><span>{fileSize} · Ready to analyze</span><button type="button" className="remove-file" onClick={e => {e.stopPropagation();setFile(null);setResult(null);}}>Remove file</button></> : <><div className="upload-symbol"><UploadCloud size={29}/></div><strong>Drop your resume here</strong><span>or <b>browse files</b> from your computer</span><small>Maximum file size: 10 MB</small></>}</div><div className="privacy-note"><ShieldCheck size={16}/><span>Your resume should be handled securely. Configure secure file storage and deletion in your backend.</span></div></div>
            <div className="panel job-panel"><div className="panel-heading"><div><span className="section-kicker">STEP 02</span><h2>Target job description</h2></div><BriefcaseBusiness size={20} className="heading-icon"/></div><label htmlFor="job-description">Type a role name or paste the job description</label><textarea id="job-description" value={jobDescription} onChange={e => {setJobDescription(e.target.value);setResult(null);setNotice('');}} placeholder="Example: Frontend Developer&#10;&#10;Example: We are looking for a Python developer with experience in machine learning, SQL, REST APIs and cloud platforms."/><div className="textarea-footer"><span>{jobDescription.length} characters</span><span>More detail gives better context</span></div><button className="primary-button analyze-button" type="submit" disabled={loading}>{loading ? <><span className="spinner"/> Analyzing...</> : <>Analyze resume <Sparkles size={16}/></>}</button></div>
          </form>
          {notice && <div className="notice"><Lightbulb size={16}/>{notice}</div>}
          {result && <section className="results-section"><div className="results-heading"><div><span className="section-kicker">ANALYSIS REPORT</span><h2>Your resume insights</h2></div><button type="button" className="primary-button" onClick={() => downloadReport(result, jobDescription, account.name || account.email)}>Download report (PDF)</button></div><div className="results-grid"><div className="panel score-panel"><span className="section-kicker">JOB MATCH SCORE</span><div className="score-ring" style={{'--score': `${score}%`}}><div><strong>{score}%</strong><small>Match</small></div></div><p>{result.summary}</p></div><div className="panel skills-panel"><span className="section-kicker">EXTRACTED TECHNICAL SKILLS</span><div className="tag-list">{(result.technical_skills || []).map(s => <span className="skill-tag" key={s}>{s}</span>)}</div><span className="section-kicker soft-heading">SOFT SKILLS</span><div className="tag-list">{(result.soft_skills || []).map(s => <span className="skill-tag soft" key={s}>{s}</span>)}</div></div><div className="panel gaps-panel"><span className="section-kicker">SKILLS TO DEVELOP</span>{(result.missing_skills || []).map(s => <div className="gap-row" key={s}><span className="gap-dot"/>{s}</div>)}<div className="suggestions">{(result.suggestions || []).map((s,i) => <p key={i}><Check size={14}/>{s}</p>)}</div></div></div></section>}
        </>}

        {active === 'Job Matching' && <><PageTitle eyebrow="CAREER ALIGNMENT" title="Job Matching" desc="Compare your extracted skills with target job requirements and identify the next skills to develop."/>{result ? <><div className="stats-grid"><Stat icon={Target} label="Job match score" value={`${score}%`} note="Based on latest resume analysis"/><Stat icon={Check} label="Matched skills" value={String(matchedSkills.length).padStart(2,'0')} note="Skills found in your profile"/><Stat icon={Lightbulb} label="Skills to develop" value={String(missingSkills.length).padStart(2,'0')} note="Potential areas to improve"/></div><div className="results-grid"><section className="panel skills-panel"><span className="section-kicker">MATCHED SKILLS</span><h2>Skills aligned with the role</h2><div className="tag-list">{matchedSkills.map(skill=><span className="skill-tag" key={skill}>{skill}</span>)}</div></section><section className="panel gaps-panel"><span className="section-kicker">MISSING / RECOMMENDED SKILLS</span><h2>Build your skill profile</h2>{missingSkills.length ? missingSkills.map(skill=><div className="gap-row" key={skill}><span className="gap-dot"/>{skill}</div>) : <p>No missing skills were returned by the latest analysis.</p>}</section><section className="panel score-panel"><span className="section-kicker">CAREER ALIGNMENT SUMMARY</span><div className="score-ring" style={{'--score': `${score}%`}}><div><strong>{score}%</strong><small>Match</small></div></div><p>{result.summary}</p></section></div><div className="panel advanced-capabilities"><h2>Recommended next steps</h2>{(result.suggestions || []).map((item,i)=><div className="capability-item" key={i}><span>{String(i+1).padStart(2,'0')}</span><p>{item}</p></div>)}</div></> : <div className="panel empty-state"><div className="empty-icon"><Target size={30}/></div><h2>Your next role starts with a match.</h2><p>Analyze your resume with a target job description to see your match score, aligned skills, and skill gaps here.</p><button className="primary-button" onClick={() => setActive('Resume Analyzer')}>Go to Resume Analyzer <ArrowRight size={16}/></button></div>}</>}
        {active === 'Role Compare' && <><PageTitle eyebrow="ROLE FIT" title="Multi-Role Compare" desc="See which role your resume skills match best."/><Insights type="roles" file={file} onFile={chooseFile}/></>}
        {active === 'Health Check' && <><PageTitle eyebrow="RESUME QUALITY" title="Resume Health Check" desc="Find what is missing from your resume."/><Insights type="health" file={file} onFile={chooseFile}/></>}
        {active === 'Profile' && <><PageTitle eyebrow="ACCOUNT" title="User Profile" desc="View and update the details associated with your SkillLens AI account."/><form className="panel account-panel" onSubmit={saveProfile}><div className="profile-summary"><div className="profile-large-avatar">{(account.name || account.email).slice(0,1).toUpperCase()}</div><div><h2>{account.name}</h2><p>{account.email}</p></div></div><label htmlFor="profile-name">User name<input id="profile-name" value={profileName} onChange={e => setProfileName(e.target.value)} placeholder="Enter your name" required/></label><label htmlFor="profile-email">Email address<input id="profile-email" type="email" value={account.email} readOnly/></label><div className="profile-actions"><button className="primary-button" type="submit"><Save size={15}/> Save profile</button><button className="logout-button" type="button" onClick={logout}><LogOut size={15}/> Log out</button></div></form></>}
        {active === 'Settings' && <><PageTitle eyebrow="PREFERENCES" title="Settings" desc="Manage your workspace preferences."/><div className="panel settings-panel"><div className="setting-row"><div><strong>Appearance</strong><p>Switch between light and dark workspace themes.</p></div><button className="logout-button" type="button" onClick={toggleTheme}>{theme === 'light' ? 'Enable dark mode' : 'Enable light mode'}</button></div><div className="setting-row"><div><strong>Account</strong><p>Signed in as {account.email}</p></div><button className="logout-button setting-logout" type="button" onClick={logout}><LogOut size={15}/> Log out</button></div><p className="settings-note">This demo stores account information in this browser only. Do not use a real or reused password.</p></div></>}

        {active === 'AI Mock Interview' && <>
          <PageTitle eyebrow="PRACTICE WITH CONFIDENCE" title="AI Mock Interview" desc="Prepare for real interviews with role-based questions and a simple self-review workspace."/>
          <div className="interview-layout">
            <div className="panel interview-main">
              {!interviewStarted ? <>
                <div className="interview-visual"><div className="interview-orbit orbit-a"></div><div className="interview-orbit orbit-b"></div><div className="interview-mic"><Mic size={34}/></div></div>
                <span className="section-kicker">YOUR PRACTICE SESSION</span>
                <h2>Ready to sharpen your interview skills?</h2>
                <p className="panel-desc">Choose your target role and answer five practice questions. You can review your responses at the end.</p>
                <label className="interview-label" htmlFor="interview-role">Target role</label>
                <input id="interview-role" className="interview-role-input" value={interviewRole} onChange={e => setInterviewRole(e.target.value)} placeholder="e.g. Data Analyst"/>
                <button className="primary-button interview-start" disabled={!interviewRole.trim()} onClick={() => {setInterviewStarted(true);setInterviewIndex(0);setInterviewAnswers([]);setInterviewFinished(false);setInterviewAnswer('');setVoiceMessage('');}}>Start mock interview <ArrowRight size={16}/></button>
              </> : interviewFinished ? <>
                <div className="interview-complete"><div><ClipboardCheck size={34}/></div><span className="section-kicker">SESSION COMPLETED</span><h2>Great work completing your practice!</h2><p>You answered {interviewAnswers.length} questions for the {interviewRole} role. Review your responses and identify areas to improve.</p></div>
                <div className="interview-review">{interviewQuestions.map((q,i)=><div className="review-item" key={i}><strong>Q{i+1}. {q}</strong><p>{interviewAnswers[i] || 'No answer provided.'}</p>{(() => { const f = reviewAnswer(interviewRole, i, interviewAnswers[i] || ''); return <div className="answer-feedback"><b>Feedback · {f.words} words{f.covered ? ` · ${f.covered}` : ''}</b>{f.tips.map(t => <p key={t}>{t}</p>)}</div>; })()}</div>)}</div>
                <button className="primary-button interview-start" onClick={() => {stopVoiceInput();if ('speechSynthesis' in window) window.speechSynthesis.cancel();setInterviewStarted(false);setInterviewFinished(false);setInterviewAnswers([]);setInterviewAnswer('');setVoiceMessage('');}}>Start another session <ArrowRight size={16}/></button>
              </> : <>
                <div className="interview-progress"><span>QUESTION {interviewIndex+1} OF {interviewQuestions.length}</span><span>{Math.round((interviewIndex/interviewQuestions.length)*100)}% complete</span></div>
                <div className="progress-track"><span style={{width:`${(interviewIndex/interviewQuestions.length)*100}%`}}/></div>
                <span className="section-kicker">INTERVIEW QUESTION</span>
                <div className="interview-question-row">
                  <h2 className="interview-question">{interviewQuestions[interviewIndex]}</h2>
                  <button className="voice-icon-button" type="button" onClick={speakInterviewQuestion} title="Listen to question" aria-label="Listen to question"><Video size={17}/> Listen</button>
                </div>
                <label className="interview-label" htmlFor="interview-answer">Your answer</label>
                <textarea id="interview-answer" className="interview-answer" value={interviewAnswer} onChange={e=>setInterviewAnswer(e.target.value)} placeholder="Type your answer or use the microphone to speak..."/>
                <div className="voice-answer-row">
                  <button className={`voice-input-button ${isListening ? 'voice-listening' : ''}`} type="button" onClick={startVoiceInput}>
                    <Mic size={17}/> {isListening ? 'Stop listening' : 'Answer with voice'}
                  </button>
                  <span className="voice-hint">{isListening ? 'Microphone is active' : 'Speak in English; your words appear above.'}</span>
                </div>
                {voiceMessage && <p className="voice-feedback" role="status">{voiceMessage}</p>}
                <div className="interview-controls"><button className="logout-button" onClick={()=>{stopVoiceInput();if ('speechSynthesis' in window) window.speechSynthesis.cancel();setInterviewStarted(false);setInterviewAnswer('');setVoiceMessage('');}}>End session</button><button className="primary-button" onClick={()=>{stopVoiceInput();if ('speechSynthesis' in window) window.speechSynthesis.cancel();const next=[...interviewAnswers,interviewAnswer.trim()];setInterviewAnswers(next);if(interviewIndex===interviewQuestions.length-1){setInterviewFinished(true);}else{setInterviewIndex(interviewIndex+1);setInterviewAnswer('');setVoiceMessage('');}}}>{interviewIndex===interviewQuestions.length-1?'Finish interview':'Next question'} <ArrowRight size={16}/></button></div>
              </>}
            </div>
            <aside className="panel interview-tips"><div className="feature-icon"><Video size={22}/></div><h3>Interview tips</h3><ul><li>Keep your answers clear and structured.</li><li>Use examples from your projects or coursework.</li><li>Explain the steps you took and the result.</li><li>Be honest about what you know and what you are learning.</li></ul><div className="context-status"><span className="connected"></span>Practice mode · No recording</div></aside>
          </div>
        </>}

        {active === 'AI Assistant' && <><PageTitle eyebrow="CONTEXT-AWARE ASSISTANCE" title="Your AI career assistant" desc="Ask questions about your resume, extracted skills, or a target job role."/><div className="assistant-layout"><div className="panel assistant-panel"><div className="assistant-welcome"><div className="assistant-icon"><img src="/skilllens-assistant-mark.png" alt="SkillLens AI logo"/></div><div><h2>How can I help you today?</h2><p>Ask a question to get guidance grounded in your resume analysis.</p></div></div><div className="suggested-questions"><button onClick={() => setQuestion('What are my strongest technical skills?')}>What are my strongest skills? <ArrowRight size={14}/></button><button onClick={() => setQuestion('Which skills should I learn for this role?')}>What skills should I learn next? <ArrowRight size={14}/></button><button onClick={() => setQuestion('How can I improve my resume summary?')}>Improve my resume summary <ArrowRight size={14}/></button></div>{answer && <div className="assistant-answer"><span className="section-kicker">ASSISTANT RESPONSE</span><p style={{whiteSpace: 'pre-wrap'}}>{answer}</p></div>}<form className="chat-input" onSubmit={askAssistant}><input value={question} onChange={e => setQuestion(e.target.value)} placeholder="Ask something about your career..."/><button type="submit" aria-label="Send question" disabled={asking}><ArrowRight size={18}/></button></form>{asking && <div className="assistant-disclaimer" role="status">Thinking...</div>}<div className="assistant-disclaimer">AI-generated guidance can be inaccurate. Review suggestions before making career decisions.</div></div><div className="panel context-card"><div className="feature-icon"><Activity size={21}/></div><h3>Conversation context</h3><p>The assistant can use your latest resume analysis to give more relevant answers.</p><div className="context-status"><span className={result ? 'connected' : ''}></span>{result ? 'Resume analysis available' : 'No resume analysis yet'}</div><button className="text-button" onClick={() => setActive('Resume Analyzer')}>Analyze a resume <ArrowRight size={15}/></button></div></div></>}
        {active === 'Roadmap' && <><PageTitle eyebrow="LEARNING PLAN" title="Learning Roadmap" desc="A week-by-week plan for the skills your resume is missing."/><Roadmap result={result} onAnalyze={() => setActive('Resume Analyzer')}/></>}
        <footer className="footer"><span>© 2026 SkillLens AI · Resume Intelligence Platform</span><span>Built for smarter career decisions <Sparkles size={13}/></span></footer>
      </div>
    </main>
  </div>;
}


function Stat({icon: Icon, label, value, note}) { return <div className="stat-card"><div className="stat-top"><span>{label}</span><Icon size={18}/></div><strong>{value}</strong><small>{note}</small></div>; }
function Step({number,title,desc,active}) { return <div className={`step ${active ? 'step-active' : ''}`}><div className="step-number">{active ? <Check size={15}/> : number}</div><div><strong>{title}</strong><p>{desc}</p></div></div>; }
function PageTitle({eyebrow,title,desc}) { return <section className="page-title"><span className="eyebrow"><Sparkles size={14}/>{eyebrow}</span><h1>{title}</h1><p>{desc}</p></section>; }

export default App;
