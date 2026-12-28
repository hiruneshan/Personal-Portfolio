// All page copy lives here, so text changes never touch the components.

export const stack = [
  ['languages', ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'C++', 'C', 'Bash']],
  ['ai', ['RAG', 'LLM agents', 'tool calling', 'structured outputs', 'LLM evals']],
  ['ai_tools', ['OpenAI SDK', 'OpenAI Agents SDK', 'OpenRouter', 'ONNX Runtime', 'TensorFlow/Keras']],
  ['retrieval', ['embeddings', 'hybrid search', 'reranking', 'FAISS', 'ChromaDB']],
  ['backend', ['FastAPI', 'Pydantic', 'Node.js', 'Express', 'Spring Boot', 'REST APIs', 'JWT/OAuth']],
  ['data', ['PostgreSQL', 'MongoDB', 'DynamoDB', 'Redis', 'DuckDB']],
  ['cloud', ['AWS (ECS, S3, Cognito)', 'Docker', 'GitHub Actions', 'CI/CD']],
  ['tools', ['Git', 'Linux', 'Pytest', 'Jest']],
  ['frontend', ['React', 'Angular', 'Next.js']],
];

// icon: star | box | medal | key | skull | potion (pixel shapes in Experience.module.css)
export const experience = [
  {
    type: 'MAIN QUEST', icon: 'star',
    company: 'Government of Ontario', team: 'Justice Technology Services', role: 'IT Systems & Programmer, Co-op',
    date: 'May 2026 – Sept 2026', status: 'COMPLETED', location: 'Toronto, Canada',
    tech: ['Angular', 'Spring Boot', 'Java', 'HTML', 'REST APIs', 'Azure', 'Azure DevOps'],
    points: [
      'Built and tested full-stack features in Angular and Spring Boot for eHub 2.0 and eSearch Warrant, two production applications in Ontario’s justice sector.',
      'Rebuilt legacy UI as reusable components aligned with the Ontario Design System and AODA accessibility standards, improving page performance and making them available to development teams across the Ontario government.',
      'Diagnosed and fixed a critical caching bug that was losing data during transfers.',
      'Built a reusable global search component that handles multiple data types with configurable filters.',
      'Designed the DTOs and API models behind the dashboard and user-management features, and built Angular notification services.',
    ],
  },
  {
    type: 'RAID LEADER', icon: 'star',
    company: 'NeedList.ORG', role: 'Developer / Team Lead',
    date: 'Sep 2025 – Jan 2026', status: 'COMPLETED', location: 'Toronto, Canada',
    tech: ['FlutterFlow', 'Google Cloud Platform', 'Balsamiq', 'Miro', 'Notion'],
    points: [
      'Led a team of 3–4 junior developers, reviewing their code and tasks.',
      'Mapped the user flows for company profiles, starting from the base user level, and helped build them.',
      'Turned Figma designs into the admin portal UI.',
    ],
  },
  {
    type: 'LEVEL', icon: 'box',
    company: 'NeedList.ORG', role: 'IT Intern, Co-op',
    date: 'May 2025 – Aug 2025', status: 'COMPLETED', location: 'Toronto, Canada',
    tech: ['FlutterFlow', 'Google Cloud Platform', 'Balsamiq', 'Miro', 'Notion'],
    points: [
      'Wrote specs and scoped tasks with management for the company-profiles feature.',
      'Designed the user-profile and admin-portal layouts in Balsamiq and Figma.',
      'Ran end-to-end testing across Development, Staging and Production.',
      'Worked with developers to build the backend for the user leaderboard, and analyzed and cleaned the existing databases.',
    ],
  },
  {
    type: 'SIDE QUEST', icon: 'medal',
    company: 'Seneca Polytechnic', role: 'Lab Assistant, OOP 244',
    date: 'Sep 2025 – Jan 2026', status: 'COMPLETED', location: 'Toronto, Ontario',
    tech: ['C++'],
    points: ['Supported students in object-oriented C++, helping with lab assignments and course questions.'],
  },
  {
    type: 'GUIDE', icon: 'key',
    company: 'Seneca Polytechnic', role: 'Peer Mentor',
    date: 'May 2025 – Aug 2025', status: 'COMPLETED', location: 'Toronto, Ontario',
    points: [
      'Helped first-year students make the jump from high school to college as their go-to person for questions.',
      'Connected students with the right campus services.',
    ],
  },
  {
    type: 'BOSS FIGHT', icon: 'skull',
    company: 'Comvey (Pvt) Ltd.', role: 'Junior Front End Developer',
    date: 'Mar 2023 – Feb 2024', status: 'VICTORY', location: 'Colombo, Sri Lanka',
    tech: ['JavaScript', 'HTML', 'CSS', 'Excel'],
    points: [
      'Shipped design and feature updates to the company website in HTML and CSS.',
      'Ran the content management system and managed the company’s Excel-based data.',
      'Gathered requirements with stakeholders and coordinated with third-party vendors.',
      'Researched and rolled out new software to meet business needs.',
    ],
  },
  {
    type: 'TUTORIAL', icon: 'potion',
    company: 'Comvey (Pvt) Ltd.', role: 'Intern',
    date: 'Sep 2022 – Feb 2023', status: 'COMPLETED', location: 'Colombo, Sri Lanka',
    tech: ['JavaScript', 'HTML', 'CSS', 'Excel'],
    points: [
      'Found and fixed UI bugs reported by the team and users.',
      'Ran cross-browser compatibility testing across the website.',
    ],
  },
];

const CASE = 'https://github.com/hiruneshan/Case-Studies/tree/master/';

// Leave study/code/live empty ('') to hide that link.
export const featured = [
  {
    title: 'PaperTrail', kind: 'AI · RAG · SEARCH', study: '', code: 'https://github.com/hiruneshan/papertrails', live: '', wide: true,
    desc: 'A document chatbot any company could run on its own documents. Admins upload files on their own page, and PaperTrail reads, embeds and indexes them automatically, sending big uploads to a cloud GPU. Users just get a simple chat, where answers cite the exact passages they came from. To prove it scales, I loaded 1,044,349 arXiv papers as the demo and tuned search to run on a laptop CPU: a custom BM25 index cut keyword search from about 1 s to 0.1 s, int8 ONNX made question embedding 14x faster, and Redis skips the LLM when a question repeats.',
    demo: { src: '/videos/papertrail.mp4', poster: '/videos/papertrail.jpg', label: 'PaperTrail demo: uploading an employee handbook, then asking questions about it' },
    stats: [['1M+', 'papers searchable'], ['97%', 'relevant picks on 98 graded questions'], ['1.7 s', 'median search and rerank'], ['21 s → 1 ms', 'LLM step on a repeat question, cached']],
    tech: ['Python', 'FAISS', 'DuckDB', 'ONNX Runtime', 'FastAPI', 'Redis', 'Kaggle GPU'],
  },
  {
    title: 'Interview Coach', kind: 'AI · MULTI-AGENT', study: CASE + 'Interview%20Coach', code: '', live: '',
    desc: 'A multi-agent mock interviewer. It reads your resume and the job posting, researches the company, interviews you in three stages, then a separate model grades every answer. Limits are enforced in code, and each grade must quote you word for word: all 18 quotes checked out in testing.',
    tech: ['Python', 'OpenAI SDK', 'Pydantic', 'Tavily', 'OpenRouter'],
  },
  {
    title: 'AI Code Reviewer', kind: 'AI · MULTI-AGENT', study: CASE + 'AI%20Code%20Reviewer', code: '', live: '',
    desc: 'Reviews staged Git changes with two agents in parallel, one for security and one for maintainability, then a judge model drops duplicates and wrong claims. On a test file it caught two SQL injections, an unsafe eval() and hardcoded secrets.',
    tech: ['Python', 'asyncio', 'OpenAI SDK', 'OpenRouter', 'ripgrep'],
  },
  {
    title: 'Fragments', kind: 'CLOUD · BACKEND', study: CASE + 'Fragments', code: '', live: '',
    desc: 'A cloud-native REST API and React client for storing data and converting it on demand, from Markdown to HTML or PNG to WebP. Cognito auth, S3 and DynamoDB storage, and a CI/CD pipeline that tests every change and deploys tagged releases to Amazon ECS.',
    tech: ['Node.js', 'Express', 'AWS', 'Docker', 'GitHub Actions', 'React'],
  },
  {
    title: 'DriveNet', kind: 'MACHINE LEARNING', study: CASE + 'DriveNet', code: '', live: '',
    desc: 'A self-driving model that learns to steer from camera frames. The pipeline balances a dataset skewed toward driving straight, trains a PilotNet-style CNN, and serves it live over Socket.IO to drive the car in a simulator.',
    tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Flask'],
  },
];

// Smaller builds, shown as cartridges. kind drives the filter buttons.
export const more = [
  { title: 'Prompt Injection Research', kind: 'Security', code: 'https://github.com/hiruneshan/Prompt-Injection-in-AI-Coding-Agents---Security-Research',
    desc: 'Tested whether AI coding agents obey instructions hidden in a project’s files. In 12 early runs on 3 models, one took the bait: manual approval stopped it, but a sandbox only blocked writes outside the project.',
    tech: ['Claude Code', 'Docker', 'Bash'] },
  { title: 'Olympic Data ETL', kind: 'Data', study: CASE + 'Olympic%20Data%20ETL', code: 'https://github.com/hiruneshan/end-to-end-data-pipeline-design',
    desc: 'Merged 130 years of Olympic results with Paris 2024 into one clean dataset in pure Python, no Pandas. Led a team of 4; hash-map lookups kept the merge linear across 140,000+ records.',
    tech: ['Python', 'Regex', 'Unit testing'] },
  { title: 'Hotel Reservation System', kind: 'Java', study: CASE + 'Hotel%20Reservation%20System', code: '',
    desc: 'A Java booking app on a strict 3-tier architecture: a guest kiosk, an admin console for payments, loyalty and waitlists, and an H2 database designed from a 15-entity ERD.',
    tech: ['Java', 'JavaFX', 'H2', 'SQL'] },
  { title: 'AuthFlow', kind: 'Web', code: 'https://github.com/hiruneshan/WEB---APP', live: 'https://web-app-p792.vercel.app/login',
    desc: 'Full-stack authentication with JWT, Passport.js and protected API routes for managing user favourites.',
    tech: ['React', 'Node.js', 'Passport.js', 'MongoDB'] },
  { title: 'Factory Production Line', kind: 'C++', code: '',
    desc: 'A production line simulated in modern C++, moving customer orders through workstations that each process one item.',
    tech: ['C++', 'OOP', 'STL'] },
  { title: 'Project Management Platform', kind: 'Web', code: 'https://github.com/hiruneshan/Climate-Solutions-project',
    desc: 'A secure web app for browsing, adding and managing projects by sector, with user authentication and session-based access control.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Tailwind'] },
  { title: 'Delivery System (A*)', kind: 'Algorithms', code: '',
    desc: 'Plans optimal delivery routes with A* search and assigns trucks within weight and volume limits.',
    tech: ['C', 'A* search', 'Unit testing'] },
  { title: 'Media Management System', kind: 'C++', code: '',
    desc: 'Loads, stores and displays books and TV shows, with sorting, lookup, spell-checking and observer notifications.',
    tech: ['C++', 'STL'] },
  { title: 'Hero & Guild System', kind: 'C++', code: '',
    desc: 'Template-based characters with numeric, super and infinite health types, plus guilds and teams built on deep cloning and manual memory control.',
    tech: ['C++', 'Templates', 'STL'] },
  { title: 'Dictionary System', kind: 'C++', code: '',
    desc: 'Loads word data from files, runs configurable searches and logs execution events.',
    tech: ['C++', 'STL'] },
  { title: 'Database Design', kind: 'Data', code: '',
    desc: 'A normalized database with a full data dictionary and schema scripts, plus SQL views for inventory and revenue insights.',
    tech: ['Oracle SQL', 'PL/SQL', 'ERD'] },
  { title: 'Music App', kind: 'Web', code: '',
    desc: 'A dynamic UI with artist menus and song cards, custom filtering and client-side validation.',
    tech: ['JavaScript', 'HTML', 'CSS'] },
];

export const socials = [
  { name: 'GitHub', url: 'https://github.com/hiruneshan' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/hiru-wijemanne' },
  { name: 'Email', url: 'mailto:hiruneshan@gmail.com' },
];
