RepoReady AI

RepoReady AI is a beginner-friendly tool that helps developers check whether their GitHub repositories are prepared for open-source contributions.

Problem

Beginners often struggle to understand what makes a GitHub repository ready for other developers to explore and contribute to. Important documentation files may be missing, making projects difficult to understand and contribute to.

Solution

RepoReady AI analyzes a public GitHub repository and checks for three important files:

- README – Explains the project, installation and usage.
- LICENSE – Defines how others can use and distribute the project.
- CONTRIBUTING – Explains how developers can contribute.

It calculates a repository readiness score out of 100 and provides suggestions for missing files.

Features

- Analyze public GitHub repositories using their URL.
- Display repository information, stars, forks, issues and programming language.
- Check for README, LICENSE and CONTRIBUTING files.
- Calculate an automatic readiness score.
- Provide improvement suggestions for missing files.
- Display results in a responsive dark-themed dashboard.

Technology Stack

- React
- JavaScript
- Vite
- CSS
- GitHub REST API

How to Run

Prerequisites

- Node.js and npm installed.
- Internet connection.

Installation

1. Clone the repository:
   
   git clone https://github.com/abhishekms2922-stack/sosc-challenge-2.git

2. Open the project directory:
   
   cd sosc-challenge-2

3. Install dependencies:
   
   npm install

4. Start the development server:
   
   npm run dev

5. Open the local URL displayed in your terminal.

Usage

1. Enter a public GitHub repository URL.
2. Click Analyze Repository.
3. View repository statistics and documentation checks.
4. Check the readiness score.
5. Follow the improvement suggestions to make the repository more contribution-friendly.

Limitations

- Currently supports public GitHub repositories.
- Uses the GitHub REST API and its unauthenticated rate limits.
- Checks for the presence of documentation files, not their quality or completeness.
- The readiness score is based only on the three documentation checks.

Project

Built as part of the SOSC Recruitment Round 2 Technical Challenge 2 – Build with Open Source AI.

The development process used the locally run Qwen2.5-Coder 7B Instruct open-source model through Ollama and OpenCode.