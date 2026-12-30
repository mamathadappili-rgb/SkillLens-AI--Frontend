import React from 'react';

const IDEAS = {
  'HTML': 'Build a personal portfolio page.', 'CSS': 'Style the portfolio for phone and laptop.', 'JavaScript': 'Build a to-do app.', 'TypeScript': 'Convert your to-do app to TypeScript.', 'React': 'Build a weather app with components.', 'Responsive Design': 'Make an old page work on a phone.', 'REST APIs': 'Build an API to add, list and delete notes.', 'Git': 'Push a project to GitHub with clear commits.',
  'Python': 'Write a marks report generator.', 'SQL': 'Design a library database and write joins.', 'Excel': 'Make a sales sheet with pivot tables.', 'Power BI': 'Build a one-page sales dashboard.', 'Docker': 'Run one of your apps in a container.', 'AWS': 'Host a static website on a free tier.',
  'Embedded C': 'Blink LEDs and read a switch.', 'Microcontrollers': 'Build a digital thermometer.', 'Arduino': 'Make an obstacle detector.', 'Verilog': 'Design and simulate a 4-bit counter.', 'PLC': 'Write ladder logic for a traffic light in a simulator.', 'SCADA': 'Create a tank level screen in a trial tool.', 'MATLAB': 'Plot and filter a noisy signal.', 'PCB Design': 'Design a small power supply board.', 'AutoCAD Electrical': 'Draw a motor starter diagram.'
};

export default function Roadmap({ result, onAnalyze }) {
  const skills = result?.missing_skills || [];
  if (!skills.length) return <div className="panel empty-state">
    <h2>{result ? 'No missing skills found' : 'Analyze your resume first'}</h2>
    <p>{result ? 'Your resume mentions every skill checked for this role.' : 'Your weekly plan is made from the skills missing for your target role.'}</p>
    <button type="button" className="primary-button" onClick={onAnalyze}>Go to Resume Analyzer</button>
  </div>;
  return <div className="insight-grid">
    {skills.map((skill, i) => <section className="panel" key={skill}>
      <span className="section-kicker">WEEK {i + 1}</span>
      <h2>{skill}</h2>
      <p><b>Days 1–3:</b> Learn the basics of {skill} and write short notes.</p>
      <p><b>Days 4–6:</b> {IDEAS[skill] || `Build a small practice task that uses ${skill}.`}</p>
      <p><b>Day 7:</b> Revise and explain it aloud as in an interview.</p>
    </section>)}
  </div>;
}
