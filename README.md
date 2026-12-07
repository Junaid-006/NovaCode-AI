# NovaCode AI — AI-Powered Code Reviewer

**Make every line better.**

NovaCode AI is an AI-powered code review platform that helps developers identify bugs, understand code quality issues, improve programming practices, and write cleaner code.

Built with Next.js, TypeScript, and Google's Gemini API, NovaCode AI provides beginner-friendly code analysis through a modern developer workspace.

## Live Demo

**[Launch NovaCode AI](https://novacode-ai-deployment.vercel.app/)**

**GitHub Repository:** [Junaid-006/NovaCode-AI](https://github.com/Junaid-006/NovaCode-AI)

---

## Application Screenshots

### Main Dashboard
![NovaCode AI Dashboard](screenshots/dashboard.png)

### AI Code Review
![NovaCode AI Code Review](screenshots/code-review.png)

### Review History
![NovaCode AI Review History](screenshots/review-history.png)

### Application Settings
![NovaCode AI Settings](screenshots/settings.png)


## Features

### AI-Powered Code Review
- Analyze code using Google's Gemini API.
- Support for Python, JavaScript, Java, and C++.
- Generate an overall code quality score out of 100.
- Identify potential bugs, logical errors, and coding issues.

### Detailed Issue Analysis
- Categorize issues by severity: High, Medium, and Low.
- Display issue descriptions and relevant line numbers.
- Provide practical suggestions for resolving identified problems.

### Code Improvement
- Generate improved versions of submitted code.
- Copy improved code directly from the review interface.
- Understand recommendations through beginner-friendly explanations.

### Complexity Analysis
- Estimate time complexity.
- Estimate space complexity.
- Explain the reasoning behind complexity assessments.

### Review History
- Automatically save previous reviews.
- Revisit earlier code submissions and their results.
- Delete individual entries or clear review history.
- Store review history locally in the browser.

### PDF Report Export
- Generate downloadable PDF reports.
- Include review scores, identified issues, strengths, and complexity analysis.

### User Settings
- Select a preferred default programming language.
- Manage saved review history.
- View application information and storage details.

### Input Validation and Error Handling
- Validate empty code submissions.
- Enforce a maximum input length of 20,000 characters.
- Validate supported programming languages on the frontend and backend.
- Handle invalid requests and API errors.
- Keep the Gemini API key on the server side.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js 16, React, TypeScript |
| Styling | Tailwind CSS, Custom CSS |
| AI Integration | Google Gemini API |
| Code Editor | CodeMirror |
| Icons | Lucide React |
| PDF Generation | jsPDF |
| Storage | Browser LocalStorage |
| Backend | Next.js API Routes |
| Deployment | Vercel |
| Version Control | Git and GitHub |

---

## Application Architecture

NovaCode AI follows a modular Next.js architecture.

1. **Frontend:** Provides the code editor, language selection, review interface, history, and settings.
2. **API Layer:** Receives code submissions through the Next.js API route and performs server-side validation.
3. **AI Processing:** Sends validated code to Google's Gemini API for analysis.
4. **Review Processing:** Returns structured review results containing scores, issues, strengths, improved code, and complexity estimates.
5. **Storage:** Saves review history and user preferences in browser LocalStorage.
6. **Report Generation:** Uses jsPDF to generate downloadable review reports.

---

## Project Structure

```text
NovaCode-AI/
│
├── app/
│   ├── api/
│   │   └── review/
│   │       └── route.ts
│   ├── globals.css
│   ├── layout.ts