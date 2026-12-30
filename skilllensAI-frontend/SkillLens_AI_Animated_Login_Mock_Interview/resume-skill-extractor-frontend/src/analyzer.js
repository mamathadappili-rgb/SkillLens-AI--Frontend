// Runs fully in the browser: reads the resume text and compares it with the target role.

// "Skill name": regex of the ways it is usually written (lowercase).
const TECH = {
  'HTML': 'html5?', 'CSS': 'css3?', 'JavaScript': 'javascript|java script|es6', 'TypeScript': 'typescript',
  'React': 'react(?:\\.?js)?(?! native)', 'Angular': 'angular(?:\\.?js)?', 'Vue.js': 'vue(?:\\.?js)?', 'Next.js': 'next\\.?js',
  'Redux': 'redux', 'Bootstrap': 'bootstrap', 'Tailwind CSS': 'tailwind(?: ?css)?', 'Responsive Design': 'responsive (?:web )?(?:design|ui|layouts?|websites?)',
  'Node.js': 'node(?:\\.js|js| js)', 'Express.js': 'express(?:\\.js|js)', 'REST APIs': 'rest(?:ful)? ?apis?|restful', 'GraphQL': 'graphql',
  'Python': 'python', 'Java': 'java', 'C++': 'c\\+\\+', 'C#': 'c#', 'PHP': 'php', 'Kotlin': 'kotlin', 'Swift': 'swift', 'Dart': 'dart',
  'Django': 'django', 'Flask': 'flask', 'FastAPI': 'fast ?api', 'Spring Boot': 'spring ?boot|spring framework', 'Hibernate': 'hibernate', '.NET': '\\.net|dotnet|asp\\.net',
  'SQL': 'sql', 'MySQL': 'mysql', 'PostgreSQL': 'postgres(?:ql)?', 'MongoDB': 'mongo ?db', 'Data Structures & Algorithms': 'data structures?|algorithms|dsa',
  'OOP': 'oops?|object[- ]oriented', 'Git': 'git|github|gitlab', 'Docker': 'docker', 'Kubernetes': 'kubernetes|k8s', 'CI/CD': 'ci ?/ ?cd|jenkins|github actions',
  'AWS': 'aws|amazon web services', 'Azure': 'azure', 'Google Cloud': 'gcp|google cloud', 'Linux': 'linux', 'Terraform': 'terraform', 'Networking': 'networking|tcp/ip',
  'Excel': '(?:ms |microsoft |advanced )excel|excel(?! (?:in|at)\\b)', 'Power BI': 'power ?bi', 'Tableau': 'tableau', 'Statistics': 'statistics|statistical', 'Data Visualization': 'data visuali[sz]ation',
  'Pandas': 'pandas', 'NumPy': 'numpy', 'Scikit-learn': 'scikit[- ]?learn|sklearn', 'Machine Learning': 'machine learning', 'Deep Learning': 'deep learning',
  'TensorFlow': 'tensorflow', 'PyTorch': 'pytorch', 'NLP': 'nlp|natural language processing', 'Generative AI': 'generative ai|gen ?ai|llms?|large language models?',
  'React Native': 'react native', 'Flutter': 'flutter', 'Android': 'android', 'iOS': 'ios',
  'Testing': 'unit testing|software testing|manual testing|test cases|jest|junit', 'Selenium': 'selenium', 'Figma': 'figma', 'Wireframing': 'wirefram(?:e|es|ing)|prototyping',
  'Cyber Security': 'cyber ?security|network security|information security',
  'Embedded C': 'embedded c|c programming|c language', 'Microcontrollers': 'micro ?controllers?|8051|arm cortex|pic16|stm32', 'Arduino': 'arduino', 'Raspberry Pi': 'raspberry ?pi', 'RTOS': 'rtos|real[- ]time operating systems?',
  'IoT': 'iot|internet of things', 'Sensors': 'sensors?', 'MQTT': 'mqtt', 'Verilog': '(?:system ?)?verilog', 'VHDL': 'vhdl', 'Digital Electronics': 'digital (?:electronics|circuits|logic|design)', 'Analog Electronics': 'analog (?:electronics|circuits|design)',
  'MATLAB': 'matlab|simulink', 'PCB Design': 'pcb(?: design| layout)?|altium|kicad', 'Signal Processing': 'signal processing|dsp', 'Communication Systems': 'communication systems|wireless communications?|antennas?',
  'PLC': 'plcs?|programmable logic controllers?|ladder (?:logic|diagrams?)', 'SCADA': 'scada', 'HMI': 'hmi', 'VFD': 'vfds?|variable frequency drives?', 'Control Systems': 'control systems?', 'Power Systems': 'power systems?',
  'Electrical Machines': 'electrical machines|induction motors?|power transformers?', 'Power Electronics': 'power electronics', 'Switchgear & Protection': 'switch ?gear|protection relays?|power system protection', 'AutoCAD Electrical': 'auto ?cad', 'Electrical Maintenance': 'electrical maintenance|preventive maintenance'
};
const SOFT = {
  'Communication': 'communication', 'Problem Solving': 'problem[- ]solving', 'Teamwork': 'team ?work|team player|collaboration',
  'Leadership': 'leadership', 'Time Management': 'time management', 'Adaptability': 'adaptability|adaptable'
};

// Used when only a role name is typed, or the description names very few skills.
const ROLES = [
  ['Frontend Developer', 'front[- ]?end|ui developer|react developer', ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive Design', 'TypeScript', 'REST APIs', 'Git']],
  ['Full Stack Developer', 'full[- ]?stack|mern', ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'SQL', 'REST APIs', 'Git']],
  ['Backend Developer', 'back[- ]?end', ['Node.js', 'SQL', 'REST APIs', 'MongoDB', 'Data Structures & Algorithms', 'Git', 'Docker']],
  ['Java Developer', 'java developer', ['Java', 'Spring Boot', 'Hibernate', 'SQL', 'REST APIs', 'OOP', 'Git']],
  ['Python Developer', 'python developer', ['Python', 'Django', 'Flask', 'SQL', 'REST APIs', 'OOP', 'Git']],
  ['Data Analyst', 'data analyst|business analyst|business intelligence', ['SQL', 'Excel', 'Python', 'Power BI', 'Tableau', 'Statistics', 'Data Visualization']],
  ['Data Scientist / ML Engineer', 'data scien|machine learning|ml engineer|ai engineer', ['Python', 'SQL', 'Statistics', 'Machine Learning', 'Pandas', 'NumPy', 'Scikit-learn', 'Deep Learning']],
  ['DevOps / Cloud Engineer', 'devops|cloud engineer', ['Linux', 'Git', 'Docker', 'Kubernetes', 'CI/CD', 'AWS', 'Terraform', 'Networking']],
  ['Android Developer', 'android', ['Android', 'Kotlin', 'Java', 'REST APIs', 'SQL', 'Git']],
  ['Mobile App Developer', 'mobile|flutter|ios developer', ['Flutter', 'Dart', 'React Native', 'REST APIs', 'Git']],
  ['QA / Test Engineer', 'tester|qa |quality assurance|test engineer', ['Testing', 'Selenium', 'Java', 'SQL', 'Git']],
  ['UI/UX Designer', 'ui ?/ ?ux|ux designer|ui designer', ['Figma', 'Wireframing', 'Responsive Design', 'HTML', 'CSS']],
  ['Cyber Security Analyst', 'cyber ?security|security analyst', ['Cyber Security', 'Networking', 'Linux', 'Python']],
  ['Embedded Systems Engineer', 'embedded|firmware', ['Embedded C', 'C++', 'Microcontrollers', 'Arduino', 'RTOS', 'Digital Electronics']],
  ['VLSI Design Engineer', 'vlsi|asic|fpga|rtl design', ['Verilog', 'VHDL', 'Digital Electronics', 'Analog Electronics', 'Linux']],
  ['IoT Engineer', 'iot|internet of things', ['IoT', 'Embedded C', 'Arduino', 'Raspberry Pi', 'Sensors', 'MQTT', 'Python']],
  ['Electronics Engineer (ECE)', 'electronics|ece |communication engineer', ['Analog Electronics', 'Digital Electronics', 'PCB Design', 'MATLAB', 'Signal Processing', 'Communication Systems', 'Microcontrollers']],
  ['Automation Engineer', 'automation engineer|industrial automation|plc', ['PLC', 'SCADA', 'HMI', 'VFD', 'Sensors', 'Control Systems']],
  ['Electrical Engineer (EEE)', 'electrical|eee ', ['Electrical Machines', 'Power Systems', 'Power Electronics', 'Switchgear & Protection', 'AutoCAD Electrical', 'MATLAB', 'Electrical Maintenance']]
];

const has = (text, pattern) => new RegExp(`(?<![a-z0-9])(?:${pattern})(?![a-z0-9+#])`).test(text);
const find = (dictionary, text) => Object.keys(dictionary).filter(name => has(text, dictionary[name]));
const normalise = text => text.toLowerCase().replace(/\s+/g, ' ');

export function compare(resumeText, jobDescription) {
  const resume = normalise(resumeText);
  const job = normalise(jobDescription);
  const role = ROLES.find(([, pattern]) => new RegExp(pattern).test(`${job} `));
  const listed = find(TECH, job);
  // A detailed description is used as written; a short one is filled from the role profile.
  const required = listed.length >= 4 || !role ? listed : [...new Set([...listed, ...role[2]])];
  if (!required.length) throw new Error('No known role or skill found. Type a role such as "Frontend Developer", or paste the full job description.');

  const technical = find(TECH, resume);
  const matched = required.filter(skill => technical.includes(skill));
  const missing = required.filter(skill => !technical.includes(skill));
  const score = Math.round((matched.length / required.length) * 100);
  const target = role ? role[0] : 'this role';
  return {
    match_score: score,
    technical_skills: technical,
    matched_skills: matched,
    soft_skills: find(SOFT, resume),
    missing_skills: missing,
    suggestions: missing.length
      ? [...missing.slice(0, 3).map(s => `Learn ${s} and build a small project that shows it.`), 'Add a skill to your resume only after you have actually used it.']
      : ['Your resume mentions every skill checked. Add measurable results to your projects.'],
    summary: `Your resume mentions ${matched.length} of the ${required.length} skills checked for ${target}.`
  };
}

const MIN_TEXT = 30;
const MAX_OCR_PAGES = 5;
const textCache = new WeakMap();

// Scanned or image-only PDFs have no text layer, so read the page pictures with OCR.
async function ocrPdf(pdf) {
  const { createWorker } = await import('tesseract.js');
  const worker = await createWorker('eng');
  try {
    let text = '';
    for (let number = 1; number <= Math.min(pdf.numPages, MAX_OCR_PAGES); number += 1) {
      const page = await pdf.getPage(number);
      const viewport = page.getViewport({ scale: 2 });
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      await page.render({ canvas, canvasContext: canvas.getContext('2d'), viewport }).promise;
      text += (await worker.recognize(canvas)).data.text + '\n';
    }
    return text;
  } finally { await worker.terminate(); }
}

async function readPdf(data) {
  // The legacy build also works in browsers that are not the very latest.
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = (await import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url')).default;
  const pdf = await pdfjs.getDocument({ data }).promise;
  let text = '';
  for (let page = 1; page <= pdf.numPages; page += 1) {
    const content = await (await pdf.getPage(page)).getTextContent();
    text += content.items.map(item => (item.str || '') + (item.hasEOL ? '\n' : '')).join('') + '\n';
  }
  return text.trim().length >= MIN_TEXT ? text : ocrPdf(pdf);
}

async function readResume(file) {
  const data = await file.arrayBuffer();
  if (/\.docx$/i.test(file.name)) {
    const mammoth = (await import('mammoth')).default;
    return (await mammoth.extractRawText({ arrayBuffer: data })).value;
  }
  return readPdf(data);
}

async function extractText(file) {
  let text;
  try { text = await readResume(file); }
  catch (error) {
    console.error('Resume reading failed:', error);
    if (error?.name === 'PasswordException') throw new Error('This PDF is password protected. Remove the password and upload it again.');
    throw new Error(`Could not read this file (${error?.message || 'unknown error'}). Please upload a valid PDF or DOCX.`);
  }
  if (text.trim().length < MIN_TEXT) throw new Error('No readable text found in this resume. Please upload a clearer PDF or a DOCX.');
  return text;
}

// Read each file once, even when several pages ask for its text.
export function readText(file) {
  if (!textCache.has(file)) {
    textCache.set(file, extractText(file).catch(error => { textCache.delete(file); throw error; }));
  }
  return textCache.get(file);
}

export async function analyzeInBrowser(file, jobDescription) {
  return compare(await readText(file), jobDescription);
}

export function compareRoles(text) {
  const skills = find(TECH, normalise(text));
  return ROLES.map(([role, , required]) => {
    const matched = required.filter(s => skills.includes(s));
    return { role, matched, missing: required.filter(s => !skills.includes(s)), score: Math.round((matched.length / required.length) * 100) };
  }).sort((a, b) => b.score - a.score);
}

export function healthCheck(text) {
  const lower = text.toLowerCase();
  const words = text.split(/\s+/).filter(Boolean).length;
  // Marks and CGPA are not counted as measurable results.
  const workLines = lower.split('\n').filter(line => !/cgpa|gpa|marks|ssc|intermediate|b\.? ?tech|degree|school|college/.test(line)).join('\n');
  const checks = [
    ['Email address', 10, /[\w.+-]+@[\w-]+\.\w+/.test(text), 'Add a professional email address.'],
    ['Phone number', 10, (text.match(/\+?\d[\d ()-]{8,}\d/g) || []).some(m => m.replace(/\D/g, '').length >= 10), 'Add your 10-digit mobile number.'],
    ['LinkedIn or GitHub', 10, /linkedin|github/.test(lower), 'Write your LinkedIn or GitHub link as visible text.'],
    ['Education', 10, /education|academic|b\.? ?tech|degree|university|college/.test(lower), 'Add an Education section with your degree and year.'],
    ['Skills section', 10, /skills|technologies/.test(lower), 'Add a clear Skills section.'],
    ['Projects', 15, /projects?\b/.test(lower), 'Add 2 or 3 projects and say what you built.'],
    ['Internship or experience', 10, /intern|experience|employment/.test(lower), 'Add internships, training or work experience if you have any.'],
    ['Numbers in results', 10, /\d+(\.\d+)? ?%|\b\d+\+? (users|records|students|customers|pages|apis|hours)/.test(workLines), 'Show results with real numbers, for example "handled 500 records".'],
    ['Action words', 5, /\b(built|developed|designed|created|implemented|improved|analy[sz]ed|led|managed)\b/.test(lower), 'Start points with words such as Built, Designed or Improved.'],
    ['Suitable length', 10, words >= 150 && words <= 900, `Your resume has ${words} words. Aim for 150 to 900.`]
  ].map(([label, points, passed, tip]) => ({ label, points, passed, tip }));
  return { checks, score: checks.reduce((sum, c) => sum + (c.passed ? c.points : 0), 0) };
}

export function roleName(input) {
  const job = `${normalise(input)} `;
  return ROLES.find(([, pattern]) => new RegExp(pattern).test(job))?.[0];
}
