export async function downloadReport(result, job, name) {
  const { jsPDF } = await import('jspdf');
  const pdf = new jsPDF();
  let y = 20;
  const add = (text, size = 11, bold = false) => {
    pdf.setFont('helvetica', bold ? 'bold' : 'normal').setFontSize(size);
    for (const line of pdf.splitTextToSize(String(text), 180)) {
      if (y > 280) { pdf.addPage(); y = 20; }
      pdf.text(line, 15, y);
      y += size * 0.55;
    }
  };
  const section = (title, items) => { y += 5; add(title, 13, true); (items?.length ? items : ['None']).forEach(item => add(`- ${item}`)); };
  add('SkillLens AI - Resume Report', 18, true);
  add(`Name: ${name}`);
  add(`Date: ${new Date().toLocaleDateString('en-IN')}`);
  add(`Target: ${job}`);
  y += 5;
  add(`Job match score: ${result.match_score}%`, 14, true);
  add(result.summary || '');
  section('Technical skills', result.technical_skills);
  section('Soft skills', result.soft_skills);
  section('Skills to develop', result.missing_skills);
  section('Suggestions', result.suggestions);
  pdf.save('SkillLens_Report.pdf');
}
