# Server+ SK0-005 Exam Lab
Developer: **byte**. An independent offline Windows x64 practice application for the CompTIA Server+ SK0-005 certification. No exam dumps, affiliation or endorsement.

### Question bank
508 original practice items across four official domains: 1. Server Hardware Installation and Management (18%, 102 practice items), 2. Server Administration (30%, 145), 3. Security and Disaster Recovery (24%, 119), 4. Troubleshooting (28%, 142). The bank includes pairs of recognition and description questions for each of 242 underlying concepts, plus 24 separate troubleshooting and deployment scenarios. This is a study bank, NOT 508 independent real-world cases, and complete subobjective coverage has not been independently audited. No simulated interactive PBQs yet.

### Functionality
90-question mock / 90-minute timer with domain-proportional sampling (16 / 27 / 22 / 25), 10- and 25-question sessions, 50-question extended session, study mode with explanations, all-item marathon, domain training, server troubleshooting, local history, missed-question retry, flags, question overview and graded results. Scores are raw percentages, not CompTIA's 100-900 scaled score or evidence of exam readiness. Official exam: up to 90 questions, 90 minutes, includes PBQs, passing scaled score 750.

### Build
Install Node.js, run `npm install`, `npm run check`, `npm start`. `npm run build:win` packages a portable x64 Windows application. GitHub Actions uploads `ServerPlus-Windows-Portable` only when compilation passes. Download from the successful workflow run on the Actions tab.

Source objectives: https://comptiacdn.azureedge.net/webcontent/docs/default-source/exam-objectives/comptia-server-sk0-005-exam-objectives-%282-0%29.pdf
