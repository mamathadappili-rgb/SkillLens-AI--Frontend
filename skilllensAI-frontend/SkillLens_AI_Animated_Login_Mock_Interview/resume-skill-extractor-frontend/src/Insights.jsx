import React, { useEffect, useState } from 'react';
import { Check, X, UploadCloud } from 'lucide-react';
import { readText, compareRoles, healthCheck } from './analyzer.js';

// Shared by both pages: upload a resume (or reuse the one already added) and read its text.
export default function Insights({ type, file, onFile }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [picked, setPicked] = useState(0);

  useEffect(() => {
    let current = true;
    setText(''); setError(''); setPicked(0);
    if (file) readText(file).then(t => current && setText(t), e => current && setError(e.message));
    return () => { current = false; };
  }, [file]);

  const roles = type === 'roles' && text ? compareRoles(text) : null;
  const health = type === 'health' && text ? healthCheck(text) : null;
  const role = roles?.[picked];

  return <>
    <div className="panel insight-upload">
      <label className="primary-button"><UploadCloud size={16}/> {file ? 'Change resume' : 'Upload resume'}
        <input type="file" accept=".pdf,.docx" hidden onChange={e => { onFile(e.target.files?.[0]); e.target.value = ''; }}/>
      </label>
      <span>{file ? file.name : 'PDF or DOCX'}{file && !text && !error && ' · Reading…'}</span>
    </div>
    {error && <div className="notice">{error}</div>}

    {roles && <div className="insight-grid">
      <section className="panel">
        <span className="section-kicker">ROLE MATCH (CLICK A ROLE)</span>
        {roles.map((r, i) => <button type="button" key={r.role} className={`role-row ${i === picked ? 'picked' : ''}`} onClick={() => setPicked(i)}>
          <span>{r.role}</span><b>{r.score}%</b><i><em style={{ width: `${r.score}%` }}/></i>
        </button>)}
      </section>
      <section className="panel">
        <span className="section-kicker">{roles[0].score ? `BEST MATCH: ${roles[0].role}` : 'NO MATCHING SKILLS FOUND'}</span>
        <h2>{role.role}</h2>
        <p>Skills you have</p>
        <div className="tag-list">{role.matched.length ? role.matched.map(s => <span className="skill-tag soft" key={s}>{s}</span>) : 'None yet'}</div>
        <p>Skills to learn</p>
        <div className="tag-list">{role.missing.length ? role.missing.map(s => <span className="skill-tag" key={s}>{s}</span>) : 'None'}</div>
      </section>
    </div>}

    {health && <div className="insight-grid">
      <section className="panel score-panel">
        <span className="section-kicker">RESUME HEALTH SCORE</span>
        <div className="score-ring" style={{ '--score': `${health.score}%` }}><div><strong>{health.score}</strong><small>out of 100</small></div></div>
        <p>A simple rule-based check, not a recruiter or ATS score.</p>
      </section>
      <section className="panel">
        <span className="section-kicker">CHECKLIST</span>
        {health.checks.map(c => <div className={`check-row ${c.passed ? 'ok' : 'bad'}`} key={c.label}>
          {c.passed ? <Check size={16}/> : <X size={16}/>}<div><strong>{c.label}</strong>{!c.passed && <p>{c.tip}</p>}</div>
        </div>)}
      </section>
    </div>}
  </>;
}
