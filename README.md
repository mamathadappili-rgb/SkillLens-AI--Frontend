

# SkillLens AI – Resume Intelligence Platform

**An Intelligent Platform for Resume Analysis, Skill Assessment and Career Preparation**

<p align="center">
  <img src="https://img.shields.io/badge/React-18%2B-61DAFB?style=flat-square&logo=react" />
  <img src="https://img.shields.io/badge/Vite-Build%20Tool-646CFF?style=flat-square&logo=vite" />
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript" />
  <img src="https://img.shields.io/badge/Project-AI%20%26%20ML-blue?style=flat-square" />
</p>

## 1. Introduction

SkillLens AI is a web-based Resume Intelligence Platform developed to support students and job seekers in evaluating their professional profiles and preparing for career opportunities.

The application provides an integrated interface for resume uploading, skill identification, job compatibility analysis, mock interview practice, and career development.

Built using React.js and Vite, the frontend focuses on delivering a structured, responsive, and user-friendly experience.

## 2. Problem Statement

Students and job seekers frequently face challenges in identifying relevant skills from their resumes, understanding job requirements, recognizing skill gaps, and preparing for technical interviews.

Traditional resume evaluation and career preparation processes often require multiple tools and manual effort.

SkillLens AI addresses these challenges by bringing essential resume and career preparation functionalities together within a unified web application.

## 3. Project Objectives

- Develop an interactive platform for resume analysis.
- Provide a structured interface for identifying professional skills.
- Present job compatibility information based on resume content.
- Support interactive mock interview practice.
- Display career insights and learning roadmaps.
- Provide a simple and accessible user experience.
- Generate downloadable resume analysis reports.

## 4. Functional Modules

### 4.1 User Authentication and Dashboard

- Registration and login interface.
- User profile display.
- Logout functionality.
- Dashboard navigation.
- Light and dark theme support.

### 4.2 Resume Analysis

- Resume upload in PDF and DOCX formats.
- Browser-based document text extraction.
- Resume content processing.
- Skill identification interface.
- Presentation of resume analysis results.

### 4.3 Job Matching

- Job-role compatibility information.
- Comparison of resume skills with job requirements.
- Relevant job suggestions.
- Identification of potential skill gaps.

### 4.4 Mock Interview

- Interactive interview question interface.
- Interview practice functionality.
- Speech input support.
- Spoken question playback.
- Interview feedback presentation.

### 4.5 Career Insights and Learning Roadmap

- Skill insights and career suggestions.
- Learning roadmap presentation.
- Professional development recommendations.
- PDF report generation.

## 5. Application Workflow

```text
                    SKILLLENS AI
                         |
                         v
                 User Authentication
                         |
                         v
                     Dashboard
                         |
                         v
                   Resume Upload
                         |
                         v
                Document Processing
                         |
                         v
                  Resume Analysis
                         |
              +----------+----------+
              |          |          |
              v          v          v
          Skill       Job Role    Career
        Extraction   Matching    Insights
              |          |          |
              +----------+----------+
                         |
                         v
                  Mock Interview
                         |
                         v
                 Feedback Display
                         |
                         v
                 Learning Roadmap
                         |
                         v
                  Career Growth
```

## 6. Technology Stack

| Technology | Application |
|---|---|
| React.js | Component-based user interface |
| JavaScript | Frontend application logic |
| HTML5 | Document structure |
| CSS3 | Layout and styling |
| Vite | Development environment and build system |
| React DOM | Rendering React components |
| Lucide React | Icon library |
| PDF.js | PDF document processing |
| Mammoth.js | DOCX document processing |
| Tesseract.js | Optical character recognition |
| jsPDF | PDF report generation |
| Browser Local Storage | Frontend preferences and demo account data |

## 7. Frontend Architecture

The application follows a component-based frontend architecture.

**Presentation Layer**

Responsible for displaying application pages, navigation, forms, dashboards, and user interactions.

**Application Logic Layer**

Handles resume analysis logic, interview questions, feedback functionality, and report generation.

**Document Processing Layer**

Supports extracting content from PDF and DOCX documents and browser-based OCR functionality.

**Browser Storage Layer**

Maintains frontend preferences and demo account information using browser storage.

## 8. Project Directory Structure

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

## 9. File Descriptions

| File | Responsibility |
|---|---|
| `App.jsx` | Main application component and interface management |
| `main.jsx` | React application entry point |
| `styles.css` | Application styling and visual presentation |
| `analyzer.js` | Resume text analysis and skill-related processing |
| `questions.js` | Interview question management |
| `feedback.js` | Interview feedback functionality |
| `report.js` | PDF report generation |
| `Insights.jsx` | Career and skill insights interface |
| `Roadmap.jsx` | Learning roadmap interface |
| `index.html` | Main HTML document |
| `package.json` | Project dependencies and scripts |
| `public/` | Static images, logos and media assets |
| `server.mjs` | Included Node.js service for AI-related requests |

## 10. Installation and Execution

### System Requirements

- Node.js
- npm
- Visual Studio Code
- Modern web browser

### Step 1: Clone the Repository

```bash
git clone https://github.com/mamathadappili-rgb/SkillLens-AI--Frontend.git
```

### Step 2: Open the Project Directory

Navigate to the folder containing the `package.json` file.

```bash
cd SkillLens-AI--Frontend
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Run the Development Server

```bash
npm run dev
```

### Step 5: Access the Application

Open the local development URL displayed in the terminal.

Default URL:

```text
http://localhost:5173
```

## 11. Available Scripts

| Script | Description |
|---|---|
| `npm install` | Installs the required dependencies |
| `npm run dev` | Starts the development server |
| `npm run build` | Generates the production build |
| `npm run preview` | Runs a local production preview |
| `npm run server` | Starts the included Node.js service |

## 12. User Interface Design

The frontend is designed with emphasis on usability, consistency, and accessibility.

- Structured navigation and dashboard layout.
- Consistent visual branding.
- Responsive interface design.
- Light and dark appearance modes.
- Interactive components and user feedback.
- Organized presentation of resume and career information.

## 13. Future Scope

- Enhanced resume analysis and skill identification.
- Expanded job-role matching capabilities.
- Improved interview evaluation.
- More detailed career analytics.
- Personalized learning recommendations.
- Additional document processing capabilities.
- Improved mobile and cross-device compatibility.

## 14. Conclusion

SkillLens AI aims to simplify resume evaluation and career preparation through a centralized and interactive web application.

By combining resume analysis interfaces, job matching, mock interviews, and career insights, the platform provides a structured environment for students and job seekers to understand their professional capabilities and work towards their career goals.

---

**Project Name:** SkillLens AI – Resume Intelligence Platform

**Project Domain:** Artificial Intelligence and Machine Learning

**Frontend Framework:** React.js

**Build Tool:** Vite

**Repository:** [SkillLens AI – Frontend](https://github.com/mamathadappili-rgb/SkillLens-AI--Frontend)

