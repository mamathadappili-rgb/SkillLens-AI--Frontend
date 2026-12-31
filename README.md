

# SkillLens AI – Resume Intelligence Platform

**AI-Powered Resume Analysis, Skill Extraction, Job Matching and Interview Preparation**

## 1. Project Overview

SkillLens AI is a React-based frontend application designed to help students and job seekers understand their skills, analyze their resumes, explore suitable job opportunities, and prepare for interviews.

The platform provides an interactive user interface where users can upload their resumes, view extracted skills, check job compatibility, practice interview questions, and track their career development.

## 2. Problem Statement

Many students and job seekers face difficulties identifying the skills mentioned in their resumes, understanding their suitability for job roles, and preparing for technical interviews.

Traditional resume evaluation and job searching can be time-consuming. SkillLens AI aims to provide a simple and user-friendly platform that brings resume analysis, skill insights, job matching, and interview preparation together.

## 3. Project Objectives

- Provide a professional and user-friendly resume analysis interface.
- Allow users to register, log in, and log out.
- Enable users to upload PDF and DOCX resumes.
- Display extracted technical and professional skills.
- Help users explore job-role compatibility.
- Provide an interactive mock interview experience.
- Generate resume analysis reports.
- Support light and dark themes.
- Provide career improvement insights and learning roadmaps.

## 4. Frontend Features

### User Authentication Interface
- Registration page.
- Login page.
- Logout functionality.
- User profile display.
- Dashboard access after login.

### Resume Upload and Analysis Interface
- Upload PDF and DOCX files.
- Extract resume text in the browser.
- Display resume analysis results.
- Identify skills from resume content.
- Show skill-related insights.

### Job Matching Interface
- Display job matching information.
- Compare resume skills with job requirements.
- Show relevant job-role suggestions.

### AI Mock Interview Interface
- Display interview questions.
- Support interview practice.
- Provide speech input functionality.
- Support spoken question playback.
- Display interview feedback.

### Career Insights and Roadmap
- Display skill insights.
- Show career development suggestions.
- Present learning roadmaps.
- Help users identify skills to improve.

### User Interface and Experience
- Responsive React interface.
- Light and dark mode.
- Professional navigation.
- Interactive dashboard.
- SkillLens AI branding.

## 5. Frontend Workflow

```text
          Start Application
                 |
                 v
          Welcome / Login
                 |
                 v
          User Registration
                 |
                 v
             Login
                 |
                 v
            Dashboard
                 |
                 v
          Upload Resume
                 |
                 v
        Extract Resume Text
                 |
                 v
          Resume Analysis
                 |
          +------+------+
          |             |
          v             v
      Skill Insights  Job Matching
          |             |
          +------+------+
                 |
                 v
         Mock Interview
                 |
                 v
        Feedback and Roadmap
                 |
                 v
           User Logout
```

## 6. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Building the user interface |
| JavaScript | Application functionality |
| HTML5 | Webpage structure |
| CSS3 | Styling and responsive design |
| Vite | Frontend development and build tool |
| React DOM | Rendering React components |
| Lucide React | Icons |
| PDF.js | Reading PDF documents |
| Mammoth.js | Reading DOCX documents |
| Tesseract.js | Browser-based OCR for scanned documents |
| jsPDF | Generating PDF reports |
| Browser Local Storage | Storing frontend preferences and demo account data |

## 7. Frontend Folder Structure

```text
resume-skill-extractor-frontend/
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

## 8. Description of Important Frontend Files

| File | Description |
|---|---|
| App.jsx | Main application component and user interface |
| main.jsx | React application entry point |
| styles.css | Application styling and layout |
| analyzer.js | Resume text analysis and skill-related logic |
| questions.js | Interview question data |
| feedback.js | Interview feedback functionality |
| report.js | PDF report generation |
| Insights.jsx | Displays skill and career insights |
| Roadmap.jsx | Displays career development roadmap |
| index.html | Main HTML document |
| package.json | Project dependencies and scripts |
| server.mjs | Included Node.js service for frontend AI-related requests |
| public/ | Stores logos, images and other static assets |

## 9. Installation and Setup

### Step 1: Install Node.js

Download and install Node.js from:

https://nodejs.org/

Verify installation:

```bash
node -v
npm -v
```

### Step 2: Open the Project

Open the frontend project folder in Visual Studio Code.

### Step 3: Install Dependencies

Open the VS Code terminal and execute:

```bash
npm install
```

### Step 4: Start the Frontend Application

```bash
npm run dev
```

### Step 5: Open in Browser

Open the local development URL displayed in the terminal. By default:

```text
http://localhost:5173
```

## 10. Available NPM Commands

| Command | Purpose |
|---|---|
| `npm install` | Installs project dependencies |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates the production build |
| `npm run preview` | Previews the production build |
| `npm run server` | Starts the included Node.js service |

## 11. Frontend Highlights

- Modern React-based interface.
- Interactive resume upload experience.
- Browser-based resume text extraction.
- Resume skill analysis interface.
- Job matching interface.
- Mock interview practice.
- Interview feedback and career roadmap.
- PDF report generation.
- Light and dark theme support.
- Responsive and user-friendly design.

## 12. Future Enhancements

- Improve resume analysis accuracy.
- Add more job-role categories.
- Provide advanced skill recommendations.
- Improve interview evaluation.
- Add more career development resources.
- Enhance accessibility and mobile responsiveness.
- Improve user profile and dashboard features.

## 13. Conclusion

SkillLens AI provides a user-friendly frontend platform that brings resume analysis, skill insights, job matching, and interview preparation into one application.

The project focuses on simplifying the resume evaluation and career preparation experience through an interactive and professional web interface.

---

**Project Name:** SkillLens AI – Resume Intelligence Platform

**Project Type:** AI & ML Based Web Application

**Frontend Framework:** React.js

**Build Tool:** Vite

