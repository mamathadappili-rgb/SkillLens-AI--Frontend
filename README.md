# SkillLens AI – Resume Intelligence Platform

An AI-assisted resume analysis and career guidance platform that helps candidates evaluate their resumes, identify skill gaps, match their qualifications with job descriptions, and prepare for interviews.

## 📌 Project Overview

SkillLens AI is designed to simplify resume analysis and improve job readiness. Users can upload their resumes, compare their skills with job requirements, view matching results, and receive recommendations to improve their career opportunities.

The platform also provides career assistance, resume health checking, learning roadmaps, job-role comparisons, and mock interview practice.

## 🎯 Problem Statement

Traditional resume screening involves manually reviewing resumes and comparing candidate qualifications with job requirements. This process can be time-consuming and makes it difficult for candidates to understand their skill gaps.

SkillLens AI aims to simplify this process through automated resume text extraction, skill identification, job matching, and career guidance.

## 💡 Objectives

- Automate resume text extraction and analysis.
- Identify technical and soft skills.
- Compare candidate skills with job descriptions.
- Calculate resume-job matching scores.
- Identify missing skills and skill gaps.
- Provide resume improvement recommendations.
- Support career guidance and learning roadmaps.
- Provide mock interview practice.
- Offer a user-friendly and responsive interface.

## ✨ Key Features

### 1. User Authentication
- Registration and login interface.
- User profile management.
- Logout functionality.
- Session persistence in the browser.

### 2. Resume Analysis
- Upload PDF and DOCX resumes.
- Extract resume text.
- Identify technical and soft skills.
- Analyze resume information.

### 3. Job Matching
- Compare resume skills with job requirements.
- Calculate a matching percentage.
- Display matched skills.
- Identify missing skills.
- Provide improvement suggestions.

### 4. Resume Health Check
- Check important resume sections.
- Identify missing contact information.
- Review education, skills and project details.
- Provide resume quality suggestions.

### 5. Role Comparison
- Compare candidate skills with different job roles.
- Identify skills required for specific career paths.
- Highlight skill gaps.

### 6. Learning Roadmap
- Identify skills that need improvement.
- Suggest learning activities.
- Provide a structured learning plan.

### 7. AI Career Assistant
- Answer career-related questions.
- Provide resume and job preparation guidance.
- Support local LLM integration through Ollama.

### 8. AI Mock Interview
- Practice interview questions.
- Answer questions using text or supported speech input.
- Listen to questions using browser text-to-speech.
- Receive basic answer feedback and improvement suggestions.

### 9. User Interface
- Responsive design.
- Light and dark themes.
- Navigation dashboard.
- Profile and settings pages.

## 🔄 Project Workflow

1. User opens the SkillLens AI application.
2. User registers or logs in.
3. User enters the dashboard.
4. User uploads a resume in PDF or DOCX format.
5. The application extracts resume text.
6. User enters a target job description.
7. The system identifies relevant skills.
8. Resume skills are compared with job requirements.
9. The system calculates a job matching score.
10. Matched and missing skills are displayed.
11. Recommendations are generated.
12. User can explore career guidance and mock interview features.

## 🏗️ System Architecture

```text
                  USER
                    |
                    v
             REACT FRONTEND
                    |
          +---------+----------+
          |                    |
          v                    v
    RESUME UPLOAD         USER DASHBOARD
          |
          v
     TEXT EXTRACTION
          |
          v
      SKILL EXTRACTION
          |
          v
    JOB DESCRIPTION
       COMPARISON
          |
          v
      MATCHING SCORE
          |
          v
   ANALYSIS AND REPORT
          |
          v
    CAREER GUIDANCE
```

### Backend and AI Architecture

```text
              REACT FRONTEND
                     |
                     v
                  REST API
                     |
              +------+------+
              |             |
              v             v
          FLASK API      NODE SERVER
              |             |
              v             v
        PYTHON SERVICES   OLLAMA
              |
       +------+------+
       |             |
       v             v
  RESUME PARSER  SKILL EXTRACTOR
       |             |
       +------+------+
              |
              v
         JOB MATCHER
              |
              v
        SQLITE DATABASE
```

**Note:** The Flask backend and Node.js/Ollama server are separate implementations. The current frontend analysis request uses JSON, whereas the supplied Flask resume endpoint expects multipart file uploads. An API adapter or frontend request update is required to connect these implementations directly.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic |
| React.js | Frontend development |
| Vite | Development server and build tool |
| Node.js | Local AI integration server |
| Python | Backend programming |
| Flask | REST API development |
| SQLite | Database |
| PDF.js | PDF text extraction |
| Mammoth.js | DOCX text extraction |
| Tesseract.js | Browser-based OCR |
| Regular Expressions | Skill identification |
| Ollama | Local language model integration |
| Llama 3.2 | Local LLM model |
| jsPDF | PDF report generation |
| Git | Version control |
| GitHub | Code hosting |

## 📁 Frontend Folder Structure

```text
SkillLens-AI--Frontend/
│
├── .gitignore
├── .vscode/
├── package-lock.json
│
└── skilllensAI-frontend/
    │
    └── SkillLens_AI_Animated_Login_Mock_Interview/
        │
        └── resume-skill-extractor-frontend/
            │
            ├── public/
            │   ├── skilllens-mark.png
            │   ├── skilllens-logo.png
            │   ├── skilllens-assistant-mark.png
            │   └── login-bg-ribbons.mp4
            │
            ├── src/
            │   ├── App.jsx
            │   ├── main.jsx
            │   ├── styles.css
            │   ├── analyzer.js
            │   ├── questions.js
            │   ├── feedback.js
            │   ├── report.js
            │   ├── Insights.jsx
            │   └── Roadmap.jsx
            │
            ├── .env.example
            ├── index.html
            ├── package.json
            ├── package-lock.json
            ├── README.md
            └── server.mjs
```

### Important Frontend Files

| File | Description |
|---|---|
| App.jsx | Main React application and interface |
| main.jsx | React application entry point |
| styles.css | Application styling |
| analyzer.js | Resume analysis and skill comparison |
| questions.js | Mock interview questions |
| feedback.js | Interview answer feedback |
| report.js | PDF report generation |
| Insights.jsx | Resume insights and role comparison |
| Roadmap.jsx | Learning roadmap |
| server.mjs | Node.js server for local Ollama integration |
| index.html | Main HTML document |
| package.json | Project dependencies and scripts |
| .env.example | Example environment configuration |

## 📁 Flask Backend Folder Structure

```text
skilllens-ai-flask-backend/
│
├── app.py
├── config.py
├── requirements.txt
├── README.md
│
├── database/
│   ├── __init__.py
│   ├── db.py
│   └── skilllens.db
│
├── routes/
│   ├── __init__.py
│   ├── auth_routes.py
│   ├── resume_routes.py
│   ├── job_routes.py
│   └── ai_routes.py
│
├── services/
│   ├── __init__.py
│   ├── resume_parser.py
│   ├── skill_extractor.py
│   ├── job_matcher.py
│   └── ollama_service.py
│
└── uploads/
```

### Important Backend Files

| File | Description |
|---|---|
| app.py | Initializes Flask and registers routes |
| config.py | Backend configuration |
| db.py | Database operations |
| auth_routes.py | Registration and login APIs |
| resume_routes.py | Resume analysis API |
| job_routes.py | Job skill extraction API |
| ai_routes.py | AI assistant API |
| resume_parser.py | Extracts resume text |
| skill_extractor.py | Identifies skills |
| job_matcher.py | Calculates job matching results |
| ollama_service.py | Communicates with Ollama |
| requirements.txt | Python dependencies |

## 📥 Input and Output

### Input

- Candidate resume in PDF or DOCX format.
- Job description.
- User account information.
- Interview answers.
- Career-related questions.

### Output

- Extracted resume text.
- Technical and soft skills.
- Resume-job matching percentage.
- Matched skills.
- Missing skills.
- Resume improvement suggestions.
- Learning recommendations.
- Interview feedback.
- Downloadable analysis report.

## 🧮 Job Matching Calculation

The project uses a skill-based matching calculation.

**Formula:**

```text
Match Score =
(Number of Matched Required Skills /
 Total Number of Required Skills) × 100
```

**Example:**

Required skills: Python, SQL, React, Docker, Machine Learning.

Matched skills: Python, SQL, React.

```text
Match Score = (3 / 5) × 100

Match Score = 60%
```

The matching percentage represents skill overlap, not a guaranteed probability of getting a job.

## ⚙️ Installation and Setup

### Prerequisites

- Python 3.10 or later.
- Node.js and npm.
- Visual Studio Code.
- Git.
- Ollama (optional, for local LLM functionality).

### Step 1: Clone the Frontend Repository

```bash
git clone https://github.com/mamathadappili-rgb/SkillLens-AI--Frontend.git
```

### Step 2: Navigate to the Frontend Folder

```powershell
cd SkillLens-AI--Frontend/skilllensAI-frontend/SkillLens_AI_Animated_Login_Mock_Interview/resume-skill-extractor-frontend
```

### Step 3: Install Frontend Dependencies

```bash
npm install
```

### Step 4: Start the Frontend

```bash
npm run dev
```

Open the localhost URL displayed in the terminal. The default Vite address is:

```text
http://localhost:5173
```

## 🤖 Optional Ollama Setup

### Step 1: Install Ollama

Download Ollama:

https://ollama.com/

### Step 2: Download the Model

```bash
ollama pull llama3.2
```

### Step 3: Start the Node.js Server

Open a separate terminal in the frontend directory:

```bash
npm run server
```

The server uses port 5000 and connects to the local Ollama service.

### Step 4: Run the Frontend

```bash
npm run dev
```

Keep the required servers running while testing AI features.

## 🐍 Flask Backend Setup

The Flask backend is supplied separately from this frontend GitHub repository.

### Step 1: Navigate to the Backend Directory

```powershell
cd skilllens-ai-flask-backend
```

### Step 2: Create a Virtual Environment

```powershell
python -m venv venv
```

### Step 3: Activate the Environment

```powershell
.\venv\Scripts\Activate.ps1
```

If PowerShell blocks activation:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\venv\Scripts\Activate.ps1
```

### Step 4: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 5: Start the Backend

```bash
python app.py
```

### Step 6: Test the Backend

```text
http://127.0.0.1:5000/
```

Health check:

```text
http://127.0.0.1:5000/api/health
```

**Integration note:** Do not start the Flask server and Node.js server on port 5000 simultaneously. Configure separate ports and align the frontend API payload with the selected backend before using them together.

## 🔗 Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend status |
| GET | `/api/health` | API health check |
| POST | `/api/auth/register` | User registration |
| POST | `/api/auth/login` | User login |
| POST | `/api/resume/analyze` | Resume analysis |
| POST | `/api/jobs/skills` | Job skill extraction |
| POST | `/api/assistant/ask` | AI assistant |

### Resume Analysis Request

The supplied Flask resume endpoint accepts multipart form data:

```text
resume: Uploaded PDF or DOCX file
job_description: Target job description
```

### AI Assistant Request

```json
{
  "question": "How can I improve my resume?",
  "resume_analysis": {}
}
```

## 🔐 Security Notes

- The frontend demonstration authentication stores credentials in browser localStorage and is not suitable for production.
- The Flask backend hashes passwords.
- The Flask login implementation does not currently issue JWT tokens or persistent authenticated sessions.
- Uploaded resumes are processed and deleted after processing.
- Production deployment should include secure authentication, access control, upload validation, rate limiting, and protected configuration secrets.

## 🚀 Future Enhancements

- Advanced NLP-based resume understanding.
- Semantic resume-job similarity using embeddings.
- Fully integrated RAG-based career assistant.
- Multi-agent resume analysis.
- Advanced interview evaluation.
- Multiple resume ranking.
- Secure authentication and authorization.
- Cloud deployment.
- Improved resume recommendation engine.
- Support for additional resume formats and languages.

## 🎓 Applications

- Student career preparation.
- Resume improvement.
- Job seekers.
- Placement training.
- Recruitment assistance.
- Technical interview preparation.

## 🏁 Conclusion

SkillLens AI combines web development, resume processing, skill extraction, job matching, and AI-assisted career guidance into one platform.

It helps candidates understand their qualifications, identify skill gaps, improve their resumes, and prepare for employment opportunities.

## 👩‍💻 Project Information

**Project Name:** SkillLens AI – Resume Intelligence Platform

**Project Type:** AI and Machine Learning Based Web Application

**Frontend:** React.js and Vite

**Backend:** Python Flask

**Database:** SQLite

**AI Integration:** Ollama and Llama 3.2

**Version Control:** Git and GitHub

---

⭐ If you find this project useful, consider giving the repository a star!
