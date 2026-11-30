// Portfolio content for Sakshi Atole
// Update these values here when your details change.
export const profile = {
  name: 'Sakshi Atole',
  github: 'https://github.com/atolesakshi10-netizen',
  linkedin: 'https://www.linkedin.com/in/sakshi-atole',
  email: 'atolesakshi10@gmail.com',
  resume: '/Sakshi_Atole_Resume.pdf',
};

export const skills = {
  Programming: ['Java','Python','C','SQL','JavaScript','OOP','DSA'],
  'Web Development': ['HTML','CSS','React.js','Node.js','Express.js','FastAPI'],
  Database: ['MySQL','PostgreSQL','MongoDB'],
  Blockchain: ['Solidity','Ethereum','Hyperledger','Smart Contracts','IPFS','Web3'],
  Cybersecurity: ['Burp Suite','OWASP ZAP','Nmap','Metasploit','Kali Linux','VAPT'],
  'Tools & Technologies': ['Git','GitHub','VS Code','Postman','Metamask','Linux','AWS Fundamentals'],
};

// github / demo: add real URLs only. null = button hidden.
export const projects = [
  { id:'blockproof', icon:'shield', title:'BlockProof', sub:'Blockchain Certificate Verification System',
    desc:'A blockchain-based platform for issuing and verifying certificates with tamper-evident records using blockchain technology, cryptography and IPFS.',
    tech:['Blockchain','Cryptography','IPFS'], github:null, demo:null,
    problem:'Paper and PDF certificates are easy to forge and slow to verify manually.',
    objectives:['Issue certificates as tamper-evident records','Let anyone verify a certificate independently','Store certificate files in decentralized storage'],
    arch:'Issuer → certificate hash recorded on blockchain → file stored on IPFS → verifier recomputes hash and compares.',
    impl:'Certificate data is hashed cryptographically; the hash is anchored on-chain and the document is stored on IPFS, so any change to the document breaks verification.' },
  { id:'carbonflow', icon:'leaf', title:'CarbonFlow', sub:'Blockchain-Based Carbon Credit Management System',
    desc:'A platform for transparent carbon credit issuance, ownership tracking and retirement using Hyperledger Besu, smart contracts and React.',
    tech:['Hyperledger Besu','Smart Contracts','React'], github:null, demo:null,
    problem:'Carbon credit markets suffer from limited transparency and risks such as double counting.',
    objectives:['Transparent credit issuance','Clear ownership tracking','Permanent record of credit retirement'],
    arch:'React front end → smart contracts on a Hyperledger Besu network managing the credit lifecycle (issue, transfer, retire).',
    impl:'Smart contracts encode the credit lifecycle so every issuance, transfer and retirement is recorded on the ledger and visible through the React interface.' },
  { id:'rental', icon:'home', title:'Rental Management System', sub:'Python · FastAPI backend',
    desc:'A FastAPI-based rental management backend with JWT authentication and role-based access control, using REST APIs and PostgreSQL.',
    tech:['Python','FastAPI','PostgreSQL','JWT','REST APIs','Git'], github:null, demo:null,
    problem:'Managing properties, tenants, agreements and payments manually is error-prone and hard to track.',
    objectives:['Design RESTful APIs for properties, tenants, rental agreements and payments','Secure access with JWT authentication and role-based access control','Store data reliably in PostgreSQL'],
    arch:'Client → FastAPI REST endpoints (JWT + role-based access) → modular service layer → PostgreSQL.',
    impl:'FastAPI backend with CRUD operations, a modular architecture following clean coding practices, PostgreSQL for relational data and Git for version control.' },
  { id:'ipfsvault', icon:'lock', title:'IPFS Vault', sub:'Decentralized File Storage',
    desc:'A decentralized file storage platform using React, Node.js, MongoDB and IPFS.',
    tech:['React','Node.js','Express.js','MongoDB','IPFS'], github:null, demo:null,
    problem:'Centralized storage creates a single point of failure and control.',
    objectives:['Store files on decentralized storage','Keep a searchable record of uploaded files','Provide a simple web interface'],
    arch:'React UI → Node.js API → IPFS for file content; MongoDB stores metadata such as content identifiers.',
    impl:'Secure file upload, retrieval and sharing through REST APIs; files live on IPFS while MongoDB manages metadata. Version control with Git/GitHub.' },
  { id:'defacement', icon:'scan', title:'Website Defacement Response System', sub:'Integrity monitoring',
    desc:'A website integrity monitoring and response system using Python, SHA-256 hashing and blockchain concepts.',
    tech:['Python','SHA-256','Blockchain concepts'], github:null, demo:null,
    problem:'Website defacement can go unnoticed until visitors report it.',
    objectives:['Detect unauthorized content changes','Keep trustworthy integrity records','Support a response workflow'],
    arch:'Baseline SHA-256 hashes of site content → periodic re-hash → mismatch signals possible defacement → response action.',
    impl:'Python computes SHA-256 hashes of monitored content and compares them with trusted baselines, applying blockchain concepts to keep records tamper-evident.' },
  { id:'pdfprotector', icon:'file', title:'PDF Protector', sub:'Python security utility',
    desc:'A Python-based utility for encrypting and password-protecting PDF documents.',
    tech:['Python','PyPDF2','CLI'], github:null, demo:null,
    problem:'Sensitive PDF files often get shared without any protection.',
    objectives:['Encrypt PDFs with a password','Handle errors gracefully','Support command-line automation'],
    arch:'CLI arguments (input, output, password) → PdfReader → PdfWriter.encrypt() → protected PDF.',
    impl:'Built with PyPDF2 using PdfReader, PdfWriter and encrypt(), with error handling for missing files, invalid formats and execution errors, plus batch processing via the command line. (Verified in the InLighnX experience letter.)' },
  { id:'spendwise', icon:'wallet', title:'SpendWise', sub:'Core Java Expense Tracker',
    desc:'Personal Expense Tracker developed using Core Java with file handling, OOP, Collections, Serialization and Multithreading.',
    tech:['Core Java','OOP','Collections','Serialization','Multithreading'], github:'https://github.com/atolesakshi10-netizen/SpendWise-Core-Java', demo:null,
    problem:'Tracking personal expenses by hand makes it hard to see where money goes.',
    objectives:['Record and manage expenses','Persist data using file handling and serialization','Apply OOP, Collections and multithreading'],
    arch:'Console-based Java application: OOP model classes → Collections for in-memory data → serialization to files for persistence.',
    impl:'Core Java project demonstrating file handling, object serialization, collections and multithreading.' },
];

export const internships = [
  { role:'Blockchain Technology Intern', org:'SkillInfyTech IT Solutions Pvt. Ltd.', when:'April 2026 – May 2026',
    tech:['Ethereum','Solidity','Smart Contracts','DApps','IPFS'],
    points:['Developed decentralized applications using Solidity, Ethereum and IPFS','Designed and deployed smart contracts with a focus on security and scalability','Collaborated using Git and GitHub in an agile environment'], cert:'skillinfytech' },
  { role:'Cyber Security Intern', org:'Future Interns', when:'May 2026 – June 2026',
    tech:['Cyber Security'], points:['1-month internship program in Cyber Security'], cert:'future-interns' },
  { role:'Offensive Cyber Security Intern', org:'InLighnX Global Pvt. Ltd.', when:'June 2025 – August 2025',
    tech:['Python','PyPDF2','Offensive Security'],
    points:['Built a Python PDF Protector tool using PyPDF2 to encrypt and password-protect PDFs','Added error handling and command-line execution with batch processing'], cert:'inlighnx' },
  { role:'Cyber Security Intern', org:'Corizo (IIT Bombay – Mood Indigo)', when:'June 2025 – July 2025',
    tech:['Burp Suite','OWASP ZAP','Nmap','Kali Linux','Web Application Security Testing'],
    points:['Performed web application security testing using industry-standard tools','Identified common web vulnerabilities and documented technical findings','Recommended secure coding practices based on security assessments'], cert:'corizo-internship' },
];

const t = s => `/certs/thumbs/${s}.jpg`;
export const certs = [
  { title:'AWS Academy Graduate – Cloud Foundations', org:'AWS Academy', date:'May 2025', slug:'aws-academy', ext:'pdf' },
  { title:'AWS Cloud Practitioner Essentials', org:'AWS Training & Certification', date:'Jan 2026', slug:'aws-practitioner', ext:'pdf' },
  { title:'AWS Technical Essentials', org:'AWS Training & Certification', date:'Jan 2026', slug:'aws-technical', ext:'pdf' },
  { title:'Web3 and Blockchain in Global Commerce', org:'INSEAD · Coursera', date:'Jan 2026', slug:'web3', ext:'pdf' },
  { title:'Deloitte Cyber Job Simulation', org:'Deloitte · Forage', date:'Dec 2025', slug:'deloitte-cyber', ext:'pdf' },
  { title:'Cybersecurity Analyst Job Simulation', org:'Tata · Forage', date:'Dec 2025', slug:'tata-cyber', ext:'pdf' },
  { title:'Deloitte Data Analytics Job Simulation', org:'Deloitte · Forage', date:'Dec 2025', slug:'deloitte-data', ext:'pdf' },
  { title:'Hyperledger Fabric Basic to Advance Course', org:'100xCoders', date:'Nov 2026', slug:'hyperledger-fabric', ext:'pdf' },
].map(c => ({...c, thumb:t(c.slug), file:`/certs/${c.slug}.${c.ext}`}));

export const achievements = [
  'Member of the Design Team, Mirage Club, MIT ADT University.',
  'Completed the 4-course “Web3 and Blockchain in Global Commerce” specialization (INSEAD, via Coursera).',
  'Completed three virtual job simulations: Deloitte Cyber, Deloitte Data Analytics and Tata Cybersecurity Analyst (via Forage).',
  'Completed four internships across blockchain and cybersecurity.',
  'Earned the AWS Academy Graduate – Cloud Foundations badge (20 course hours) and two AWS Training completion certificates.',
];
