import React, { useState, useEffect } from 'react';

/**
 * Job Notification Tracker
 * Built with KodNest Premium Build System
 * 
 * Routes:
 * / - Landing page
 * /dashboard - Job listings with filters
 * /saved - Saved jobs
 * /digest - Daily digest generator
 * /settings - User preferences
 * /proof - Final proof & submission
 */

// ============================================================================
// DESIGN TOKENS (KodNest Premium)
// ============================================================================

const tokens = {
  colors: {
    background: '#F7F6F3',
    text: '#111111',
    accent: '#8B0000',
    success: '#4A5F4A',
    warning: '#B8860B',
    border: '#D4D2CC',
    secondaryText: '#666666',
  },
  spacing: {
    xs: '8px',
    sm: '16px',
    md: '24px',
    lg: '40px',
    xl: '64px',
  },
  fonts: {
    serif: 'Crimson Pro, Georgia, serif',
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  transitions: {
    standard: '180ms ease-in-out',
  },
};

// ============================================================================
// REALISTIC INDIAN TECH JOB DATASET (60 JOBS)
// ============================================================================

const jobsDataset = [
  {
    id: 'job_001',
    title: 'SDE Intern',
    company: 'Amazon',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Java', 'Data Structures', 'Algorithms'],
    source: 'LinkedIn',
    postedDaysAgo: 1,
    salaryRange: '₹25k–₹40k/month Internship',
    applyUrl: 'https://amazon.jobs/en/jobs/intern-sde',
    description: 'Join Amazon as an SDE Intern. Work on real-world problems with our engineering teams. Learn from the best engineers and contribute to scalable systems. Strong foundation in data structures and algorithms required.'
  },
  {
    id: 'job_002',
    title: 'Graduate Engineer Trainee',
    company: 'Infosys',
    location: 'Pune',
    mode: 'Onsite',
    experience: 'Fresher',
    skills: ['Java', 'Python', 'SQL'],
    source: 'Naukri',
    postedDaysAgo: 2,
    salaryRange: '3.5–4.5 LPA',
    applyUrl: 'https://infosys.com/careers/get',
    description: 'Infosys is hiring Graduate Engineer Trainees for our technology division. Comprehensive training program covering full-stack development. Great opportunity for fresh graduates to start their career.'
  },
  {
    id: 'job_003',
    title: 'Junior Backend Developer',
    company: 'Razorpay',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: '0-1',
    skills: ['Node.js', 'MongoDB', 'REST APIs'],
    source: 'LinkedIn',
    postedDaysAgo: 0,
    salaryRange: '6–10 LPA',
    applyUrl: 'https://razorpay.com/jobs/backend-developer',
    description: 'Build scalable payment infrastructure at Razorpay. Work with Node.js and MongoDB to create robust APIs. Collaborate with product teams to deliver features that impact millions of users.'
  },
  {
    id: 'job_004',
    title: 'Frontend Intern',
    company: 'Swiggy',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['React', 'JavaScript', 'CSS'],
    source: 'Indeed',
    postedDaysAgo: 3,
    salaryRange: '₹20k–₹35k/month Internship',
    applyUrl: 'https://swiggy.com/careers/frontend-intern',
    description: 'Create delightful user experiences for millions of Swiggy users. Work on React-based web applications. Learn modern frontend development practices from experienced engineers.'
  },
  {
    id: 'job_005',
    title: 'QA Intern',
    company: 'Flipkart',
    location: 'Bengaluru',
    mode: 'Onsite',
    experience: 'Fresher',
    skills: ['Manual Testing', 'Selenium', 'Java'],
    source: 'Naukri',
    postedDaysAgo: 4,
    salaryRange: '₹18k–₹30k/month Internship',
    applyUrl: 'https://flipkart.com/careers/qa-intern',
    description: 'Ensure quality of Flipkart platform through comprehensive testing. Learn automation testing with Selenium. Work closely with development teams to identify and fix bugs.'
  },
  {
    id: 'job_006',
    title: 'Data Analyst Intern',
    company: 'PhonePe',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: 'Fresher',
    skills: ['SQL', 'Python', 'Excel'],
    source: 'LinkedIn',
    postedDaysAgo: 1,
    salaryRange: '₹22k–₹38k/month Internship',
    applyUrl: 'https://phonepe.com/careers/data-analyst',
    description: 'Analyze transaction data to derive business insights. Work with large datasets using SQL and Python. Create reports and dashboards for stakeholders.'
  },
  {
    id: 'job_007',
    title: 'Java Developer',
    company: 'TCS',
    location: 'Hyderabad',
    mode: 'Onsite',
    experience: '0-1',
    skills: ['Java', 'Spring Boot', 'MySQL'],
    source: 'Naukri',
    postedDaysAgo: 5,
    salaryRange: '3–5 LPA',
    applyUrl: 'https://tcs.com/careers/java-developer',
    description: 'Develop enterprise applications using Java and Spring Boot. Work on banking and financial projects. Good understanding of object-oriented programming required.'
  },
  {
    id: 'job_008',
    title: 'Python Developer',
    company: 'Wipro',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Python', 'Django', 'PostgreSQL'],
    source: 'Indeed',
    postedDaysAgo: 2,
    salaryRange: '3.5–5.5 LPA',
    applyUrl: 'https://wipro.com/careers/python-dev',
    description: 'Build web applications using Python and Django framework. Work on client projects across various domains. Fresh graduates with strong Python skills encouraged to apply.'
  },
  {
    id: 'job_009',
    title: 'React Developer',
    company: 'CRED',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: '1-3',
    skills: ['React', 'TypeScript', 'Redux'],
    source: 'LinkedIn',
    postedDaysAgo: 0,
    salaryRange: '10–18 LPA',
    applyUrl: 'https://cred.club/careers/react-developer',
    description: 'Build premium fintech experiences with React and TypeScript. Work on CRED app features used by millions. Strong component design and state management skills required.'
  },
  {
    id: 'job_010',
    title: 'Full Stack Developer',
    company: 'Zoho',
    location: 'Chennai',
    mode: 'Onsite',
    experience: '1-3',
    skills: ['Java', 'React', 'MySQL'],
    source: 'Naukri',
    postedDaysAgo: 3,
    salaryRange: '6–12 LPA',
    applyUrl: 'https://zoho.com/careers/fullstack',
    description: 'Develop Zoho suite applications using Java and React. Work on SaaS products used globally. Opportunity to work on multiple product lines.'
  },
  {
    id: 'job_011',
    title: 'DevOps Intern',
    company: 'Paytm',
    location: 'Noida',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Linux', 'Docker', 'AWS'],
    source: 'Indeed',
    postedDaysAgo: 6,
    salaryRange: '₹20k–₹35k/month Internship',
    applyUrl: 'https://paytm.com/careers/devops-intern',
    description: 'Learn DevOps practices at scale. Work with Docker, Kubernetes, and AWS. Assist in deployment automation and infrastructure management.'
  },
  {
    id: 'job_012',
    title: 'Mobile Developer Intern',
    company: 'Juspay',
    location: 'Bengaluru',
    mode: 'Onsite',
    experience: 'Fresher',
    skills: ['React Native', 'JavaScript', 'Mobile Development'],
    source: 'LinkedIn',
    postedDaysAgo: 1,
    salaryRange: '₹25k–₹40k/month Internship',
    applyUrl: 'https://juspay.in/careers/mobile-intern',
    description: 'Build payment SDK and mobile applications. Work with React Native to create cross-platform apps. Learn payment integration and security best practices.'
  },
  {
    id: 'job_013',
    title: 'Software Engineer',
    company: 'Accenture',
    location: 'Bengaluru',
    mode: 'Onsite',
    experience: '0-1',
    skills: ['Java', 'Spring', 'Microservices'],
    source: 'Naukri',
    postedDaysAgo: 4,
    salaryRange: '4–6 LPA',
    applyUrl: 'https://accenture.com/careers/swe',
    description: 'Join Accenture Technology division. Work on enterprise applications for global clients. Training provided in modern frameworks and cloud technologies.'
  },
  {
    id: 'job_014',
    title: 'Backend Engineer',
    company: 'Freshworks',
    location: 'Chennai',
    mode: 'Remote',
    experience: '1-3',
    skills: ['Ruby on Rails', 'PostgreSQL', 'Redis'],
    source: 'LinkedIn',
    postedDaysAgo: 2,
    salaryRange: '8–14 LPA',
    applyUrl: 'https://freshworks.com/careers/backend',
    description: 'Build scalable SaaS products used by thousands of companies. Work with Ruby on Rails and modern backend technologies. Contribute to Freshdesk and Freshservice platforms.'
  },
  {
    id: 'job_015',
    title: 'Machine Learning Intern',
    company: 'IBM',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Python', 'TensorFlow', 'Machine Learning'],
    source: 'Indeed',
    postedDaysAgo: 7,
    salaryRange: '₹28k–₹45k/month Internship',
    applyUrl: 'https://ibm.com/careers/ml-intern',
    description: 'Work on AI and ML projects at IBM Research. Apply machine learning algorithms to real-world problems. Collaborate with PhD researchers and engineers.'
  },
  {
    id: 'job_016',
    title: 'Cloud Engineer',
    company: 'Oracle',
    location: 'Hyderabad',
    mode: 'Onsite',
    experience: '1-3',
    skills: ['AWS', 'Azure', 'Kubernetes'],
    source: 'Naukri',
    postedDaysAgo: 3,
    salaryRange: '7–12 LPA',
    applyUrl: 'https://oracle.com/careers/cloud-engineer',
    description: 'Manage Oracle Cloud infrastructure and services. Work with containerization and orchestration tools. Help customers migrate to cloud platforms.'
  },
  {
    id: 'job_017',
    title: 'UI/UX Designer Intern',
    company: 'Dunzo',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Figma', 'UI Design', 'User Research'],
    source: 'LinkedIn',
    postedDaysAgo: 5,
    salaryRange: '₹18k–₹32k/month Internship',
    applyUrl: 'https://dunzo.com/careers/ui-ux-intern',
    description: 'Design user interfaces for Dunzo app. Conduct user research and create prototypes. Work closely with product and engineering teams.'
  },
  {
    id: 'job_018',
    title: 'Android Developer',
    company: 'Ola',
    location: 'Bengaluru',
    mode: 'Onsite',
    experience: '1-3',
    skills: ['Kotlin', 'Android SDK', 'MVVM'],
    source: 'Naukri',
    postedDaysAgo: 1,
    salaryRange: '8–15 LPA',
    applyUrl: 'https://ola.com/careers/android-dev',
    description: 'Build features for Ola consumer and driver apps. Work with Kotlin and modern Android architecture. Impact millions of users across India.'
  },
  {
    id: 'job_019',
    title: 'Data Engineer',
    company: 'Capgemini',
    location: 'Pune',
    mode: 'Onsite',
    experience: '0-1',
    skills: ['Python', 'Spark', 'Hadoop'],
    source: 'Indeed',
    postedDaysAgo: 8,
    salaryRange: '4–7 LPA',
    applyUrl: 'https://capgemini.com/careers/data-engineer',
    description: 'Build data pipelines and ETL processes. Work with big data technologies like Spark and Hadoop. Process large-scale datasets for analytics.'
  },
  {
    id: 'job_020',
    title: 'iOS Developer',
    company: 'Zomato',
    location: 'Gurugram',
    mode: 'Remote',
    experience: '1-3',
    skills: ['Swift', 'iOS SDK', 'UIKit'],
    source: 'LinkedIn',
    postedDaysAgo: 2,
    salaryRange: '9–16 LPA',
    applyUrl: 'https://zomato.com/careers/ios-developer',
    description: 'Develop Zomato iOS app features. Work with Swift and modern iOS frameworks. Create delightful food ordering experiences for millions of users.'
  },
  {
    id: 'job_021',
    title: 'Graduate Trainee Engineer',
    company: 'Cognizant',
    location: 'Chennai',
    mode: 'Onsite',
    experience: 'Fresher',
    skills: ['Java', 'SQL', 'Web Technologies'],
    source: 'Naukri',
    postedDaysAgo: 6,
    salaryRange: '3.5–4.5 LPA',
    applyUrl: 'https://cognizant.com/careers/gte',
    description: 'Join Cognizant GenC program. Comprehensive training in enterprise technologies. Work on projects for Fortune 500 clients across various industries.'
  },
  {
    id: 'job_022',
    title: 'Security Analyst Intern',
    company: 'SAP',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Cybersecurity', 'Network Security', 'Linux'],
    source: 'Indeed',
    postedDaysAgo: 4,
    salaryRange: '₹22k–₹38k/month Internship',
    applyUrl: 'https://sap.com/careers/security-intern',
    description: 'Learn cybersecurity practices at SAP. Monitor security systems and analyze threats. Work with security tools and incident response teams.'
  },
  {
    id: 'job_023',
    title: 'Full Stack Developer',
    company: 'Meesho',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: '1-3',
    skills: ['React', 'Node.js', 'MongoDB'],
    source: 'LinkedIn',
    postedDaysAgo: 0,
    salaryRange: '10–18 LPA',
    applyUrl: 'https://meesho.com/careers/fullstack',
    description: 'Build e-commerce platform features for Meesho. Work across frontend and backend. Help democratize internet commerce for millions of sellers.'
  },
  {
    id: 'job_024',
    title: 'Technical Support Engineer',
    company: 'Dell',
    location: 'Bengaluru',
    mode: 'Onsite',
    experience: '0-1',
    skills: ['Linux', 'Networking', 'Troubleshooting'],
    source: 'Naukri',
    postedDaysAgo: 9,
    salaryRange: '3.5–6 LPA',
    applyUrl: 'https://dell.com/careers/support-engineer',
    description: 'Provide technical support for Dell enterprise products. Troubleshoot hardware and software issues. Work with global customers and internal teams.'
  },
  {
    id: 'job_025',
    title: 'Product Analyst Intern',
    company: 'Urban Company',
    location: 'Gurugram',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['SQL', 'Excel', 'Analytics'],
    source: 'LinkedIn',
    postedDaysAgo: 3,
    salaryRange: '₹20k–₹35k/month Internship',
    applyUrl: 'https://urbancompany.com/careers/analyst',
    description: 'Analyze product metrics and user behavior. Create dashboards and reports for product teams. Work on data-driven decision making for platform features.'
  },
  {
    id: 'job_026',
    title: 'Blockchain Developer',
    company: 'Polygon',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: '1-3',
    skills: ['Solidity', 'Web3', 'Ethereum'],
    source: 'Indeed',
    postedDaysAgo: 1,
    salaryRange: '12–20 LPA',
    applyUrl: 'https://polygon.technology/careers/blockchain',
    description: 'Build decentralized applications on Polygon network. Work with smart contracts and Web3 technologies. Contribute to scaling Ethereum ecosystem.'
  },
  {
    id: 'job_027',
    title: 'SDE 1',
    company: 'Microsoft',
    location: 'Hyderabad',
    mode: 'Hybrid',
    experience: '0-1',
    skills: ['C++', 'Data Structures', 'Algorithms'],
    source: 'LinkedIn',
    postedDaysAgo: 2,
    salaryRange: '12–18 LPA',
    applyUrl: 'https://microsoft.com/careers/sde1',
    description: 'Join Microsoft as Software Development Engineer. Work on Azure, Office, or Windows products. Solve challenging problems at global scale.'
  },
  {
    id: 'job_028',
    title: 'QA Automation Engineer',
    company: 'Adobe',
    location: 'Noida',
    mode: 'Onsite',
    experience: '1-3',
    skills: ['Selenium', 'Java', 'API Testing'],
    source: 'Naukri',
    postedDaysAgo: 5,
    salaryRange: '7–13 LPA',
    applyUrl: 'https://adobe.com/careers/qa-automation',
    description: 'Automate testing for Adobe Creative Cloud products. Design test frameworks and CI/CD pipelines. Ensure quality of software used by millions worldwide.'
  },
  {
    id: 'job_029',
    title: 'Business Analyst Intern',
    company: 'Deloitte',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Excel', 'SQL', 'Business Analysis'],
    source: 'Indeed',
    postedDaysAgo: 7,
    salaryRange: '₹25k–₹40k/month Internship',
    applyUrl: 'https://deloitte.com/careers/ba-intern',
    description: 'Analyze business processes and requirements. Work with clients on digital transformation projects. Learn consulting and analysis frameworks.'
  },
  {
    id: 'job_030',
    title: 'Site Reliability Engineer',
    company: 'Google',
    location: 'Bengaluru',
    mode: 'Onsite',
    experience: '1-3',
    skills: ['Linux', 'Python', 'Kubernetes'],
    source: 'LinkedIn',
    postedDaysAgo: 1,
    salaryRange: '18–28 LPA',
    applyUrl: 'https://google.com/careers/sre',
    description: 'Ensure reliability and performance of Google services. Automate operations and build monitoring systems. Work on infrastructure serving billions of users.'
  },
  {
    id: 'job_031',
    title: 'Content Writer Intern',
    company: 'Byju\'s',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: 'Fresher',
    skills: ['Content Writing', 'Research', 'Education'],
    source: 'Naukri',
    postedDaysAgo: 4,
    salaryRange: '₹15k–₹25k/month Internship',
    applyUrl: 'https://byjus.com/careers/content-writer',
    description: 'Create educational content for Byju\'s learning platform. Research and write engaging lessons. Work with subject matter experts and designers.'
  },
  {
    id: 'job_032',
    title: 'Network Engineer',
    company: 'Cisco',
    location: 'Bengaluru',
    mode: 'Onsite',
    experience: '0-1',
    skills: ['Networking', 'CCNA', 'Routing'],
    source: 'Indeed',
    postedDaysAgo: 8,
    salaryRange: '4–7 LPA',
    applyUrl: 'https://cisco.com/careers/network-engineer',
    description: 'Configure and maintain network infrastructure. Work with routers, switches, and firewalls. Support enterprise networking solutions for customers.'
  },
  {
    id: 'job_033',
    title: 'Game Developer Intern',
    company: 'Dream11',
    location: 'Mumbai',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Unity', 'C#', 'Game Development'],
    source: 'LinkedIn',
    postedDaysAgo: 6,
    salaryRange: '₹20k–₹35k/month Internship',
    applyUrl: 'https://dream11.com/careers/game-dev',
    description: 'Develop gaming features for Dream11 fantasy sports platform. Work with Unity and C#. Create engaging user experiences for millions of players.'
  },
  {
    id: 'job_034',
    title: 'Solutions Architect',
    company: 'Salesforce',
    location: 'Hyderabad',
    mode: 'Hybrid',
    experience: '1-3',
    skills: ['Salesforce', 'Cloud Architecture', 'Integration'],
    source: 'Naukri',
    postedDaysAgo: 3,
    salaryRange: '9–16 LPA',
    applyUrl: 'https://salesforce.com/careers/solutions-architect',
    description: 'Design Salesforce solutions for enterprise clients. Work on CRM implementations and integrations. Help customers achieve digital transformation goals.'
  },
  {
    id: 'job_035',
    title: 'Research Intern',
    company: 'IIT Madras Research Park',
    location: 'Chennai',
    mode: 'Onsite',
    experience: 'Fresher',
    skills: ['Python', 'Machine Learning', 'Research'],
    source: 'Indeed',
    postedDaysAgo: 5,
    salaryRange: '₹15k–₹28k/month Internship',
    applyUrl: 'https://iitmrp.res.in/careers/research-intern',
    description: 'Work on cutting-edge AI research projects. Collaborate with IIT faculty and PhD students. Publish papers and contribute to open-source projects.'
  },
  {
    id: 'job_036',
    title: 'Technical Writer',
    company: 'Atlassian',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: '0-1',
    skills: ['Technical Writing', 'Documentation', 'APIs'],
    source: 'LinkedIn',
    postedDaysAgo: 2,
    salaryRange: '6–10 LPA',
    applyUrl: 'https://atlassian.com/careers/tech-writer',
    description: 'Create documentation for Jira and Confluence. Write API guides and developer tutorials. Work with engineering teams to document features.'
  },
  {
    id: 'job_037',
    title: 'Embedded Systems Engineer',
    company: 'Bosch',
    location: 'Bengaluru',
    mode: 'Onsite',
    experience: '1-3',
    skills: ['C', 'Embedded C', 'Microcontrollers'],
    source: 'Naukri',
    postedDaysAgo: 7,
    salaryRange: '5–9 LPA',
    applyUrl: 'https://bosch.com/careers/embedded-engineer',
    description: 'Develop embedded software for automotive systems. Work with microcontrollers and real-time operating systems. Contribute to IoT and Industry 4.0 projects.'
  },
  {
    id: 'job_038',
    title: 'Performance Engineer Intern',
    company: 'PayPal',
    location: 'Chennai',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Java', 'Performance Testing', 'JMeter'],
    source: 'Indeed',
    postedDaysAgo: 4,
    salaryRange: '₹28k–₹42k/month Internship',
    applyUrl: 'https://paypal.com/careers/perf-intern',
    description: 'Test and optimize application performance. Use tools like JMeter and LoadRunner. Analyze system bottlenecks and suggest improvements.'
  },
  {
    id: 'job_039',
    title: 'DevOps Engineer',
    company: 'Thoughtworks',
    location: 'Pune',
    mode: 'Remote',
    experience: '1-3',
    skills: ['Jenkins', 'Docker', 'Terraform'],
    source: 'LinkedIn',
    postedDaysAgo: 1,
    salaryRange: '8–15 LPA',
    applyUrl: 'https://thoughtworks.com/careers/devops',
    description: 'Build CI/CD pipelines and infrastructure automation. Work with containerization and cloud platforms. Help clients adopt DevOps practices.'
  },
  {
    id: 'job_040',
    title: 'Digital Marketing Intern',
    company: 'Unacademy',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['SEO', 'Social Media', 'Analytics'],
    source: 'Naukri',
    postedDaysAgo: 9,
    salaryRange: '₹12k–₹22k/month Internship',
    applyUrl: 'https://unacademy.com/careers/marketing-intern',
    description: 'Run digital marketing campaigns for Unacademy. Analyze campaign performance and optimize strategies. Work on SEO and social media marketing.'
  },
  {
    id: 'job_041',
    title: 'Cybersecurity Engineer',
    company: 'Walmart Labs',
    location: 'Bengaluru',
    mode: 'Onsite',
    experience: '1-3',
    skills: ['Security', 'Penetration Testing', 'OWASP'],
    source: 'Indeed',
    postedDaysAgo: 3,
    salaryRange: '9–17 LPA',
    applyUrl: 'https://walmartlabs.com/careers/security',
    description: 'Secure Walmart e-commerce platform and infrastructure. Conduct security assessments and penetration testing. Implement security best practices across systems.'
  },
  {
    id: 'job_042',
    title: 'AI/ML Engineer',
    company: 'Nvidia',
    location: 'Pune',
    mode: 'Hybrid',
    experience: '1-3',
    skills: ['PyTorch', 'Computer Vision', 'CUDA'],
    source: 'LinkedIn',
    postedDaysAgo: 2,
    salaryRange: '12–22 LPA',
    applyUrl: 'https://nvidia.com/careers/ai-engineer',
    description: 'Work on GPU-accelerated AI applications. Develop computer vision and deep learning solutions. Optimize models for performance on Nvidia hardware.'
  },
  {
    id: 'job_043',
    title: 'Customer Success Intern',
    company: 'Postman',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: 'Fresher',
    skills: ['Communication', 'APIs', 'Customer Support'],
    source: 'Naukri',
    postedDaysAgo: 6,
    salaryRange: '₹18k–₹30k/month Internship',
    applyUrl: 'https://postman.com/careers/cs-intern',
    description: 'Help Postman users succeed with API development. Provide technical support and create educational content. Work with product team on feature feedback.'
  },
  {
    id: 'job_044',
    title: 'Automation Engineer',
    company: 'Siemens',
    location: 'Bengaluru',
    mode: 'Onsite',
    experience: '0-1',
    skills: ['PLC', 'SCADA', 'Automation'],
    source: 'Indeed',
    postedDaysAgo: 8,
    salaryRange: '4–7 LPA',
    applyUrl: 'https://siemens.com/careers/automation',
    description: 'Program and configure industrial automation systems. Work with PLCs and SCADA systems. Support manufacturing and process automation projects.'
  },
  {
    id: 'job_045',
    title: 'Product Manager Intern',
    company: 'ShareChat',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Product Management', 'Analytics', 'User Research'],
    source: 'LinkedIn',
    postedDaysAgo: 4,
    salaryRange: '₹30k–₹50k/month Internship',
    applyUrl: 'https://sharechat.com/careers/pm-intern',
    description: 'Work on social media product features. Conduct user research and define requirements. Collaborate with engineering and design teams on product delivery.'
  },
  {
    id: 'job_046',
    title: 'Flutter Developer',
    company: 'Licious',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: '1-3',
    skills: ['Flutter', 'Dart', 'Mobile Development'],
    source: 'Naukri',
    postedDaysAgo: 1,
    salaryRange: '7–13 LPA',
    applyUrl: 'https://licious.com/careers/flutter-dev',
    description: 'Build cross-platform mobile app for Licious. Work with Flutter and Dart. Create seamless shopping experiences for fresh meat delivery.'
  },
  {
    id: 'job_047',
    title: 'Systems Engineer',
    company: 'Intel',
    location: 'Bengaluru',
    mode: 'Onsite',
    experience: '0-1',
    skills: ['C++', 'Linux', 'Computer Architecture'],
    source: 'Indeed',
    postedDaysAgo: 5,
    salaryRange: '6–10 LPA',
    applyUrl: 'https://intel.com/careers/systems-engineer',
    description: 'Work on processor validation and system software. Test and debug hardware-software integration. Contribute to Intel chip development process.'
  },
  {
    id: 'job_048',
    title: 'Video Editor Intern',
    company: 'MX Player',
    location: 'Mumbai',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Video Editing', 'Adobe Premiere', 'After Effects'],
    source: 'LinkedIn',
    postedDaysAgo: 7,
    salaryRange: '₹15k–₹25k/month Internship',
    applyUrl: 'https://mxplayer.in/careers/video-editor',
    description: 'Edit video content for MX Player platform. Work on web series promos and marketing videos. Collaborate with content and marketing teams.'
  },
  {
    id: 'job_049',
    title: 'Application Security Engineer',
    company: 'Airtel',
    location: 'Gurugram',
    mode: 'Onsite',
    experience: '1-3',
    skills: ['AppSec', 'OWASP', 'Security Testing'],
    source: 'Naukri',
    postedDaysAgo: 3,
    salaryRange: '7–14 LPA',
    applyUrl: 'https://airtel.com/careers/appsec',
    description: 'Secure Airtel digital applications and services. Conduct code reviews and vulnerability assessments. Implement security controls for mobile and web apps.'
  },
  {
    id: 'job_050',
    title: 'AR/VR Developer Intern',
    company: 'Meta',
    location: 'Hyderabad',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Unity', 'C#', 'AR/VR'],
    source: 'Indeed',
    postedDaysAgo: 2,
    salaryRange: '₹35k–₹55k/month Internship',
    applyUrl: 'https://meta.com/careers/arvr-intern',
    description: 'Develop immersive AR/VR experiences. Work on Meta Quest and Portal projects. Learn spatial computing and 3D development.'
  },
  {
    id: 'job_051',
    title: 'Data Scientist',
    company: 'Uber',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: '1-3',
    skills: ['Python', 'Statistics', 'Machine Learning'],
    source: 'LinkedIn',
    postedDaysAgo: 1,
    salaryRange: '12–20 LPA',
    applyUrl: 'https://uber.com/careers/data-scientist',
    description: 'Build models for pricing, matching, and fraud detection. Work with massive datasets to optimize Uber operations. Apply ML to real-world transportation problems.'
  },
  {
    id: 'job_052',
    title: 'Integration Engineer',
    company: 'ServiceNow',
    location: 'Hyderabad',
    mode: 'Onsite',
    experience: '0-1',
    skills: ['REST APIs', 'JavaScript', 'Integration'],
    source: 'Naukri',
    postedDaysAgo: 6,
    salaryRange: '5–9 LPA',
    applyUrl: 'https://servicenow.com/careers/integration',
    description: 'Build integrations between ServiceNow and third-party systems. Work with REST APIs and middleware. Help customers connect their enterprise applications.'
  },
  {
    id: 'job_053',
    title: 'Graphic Designer Intern',
    company: 'Myntra',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Photoshop', 'Illustrator', 'Design'],
    source: 'Indeed',
    postedDaysAgo: 4,
    salaryRange: '₹15k–₨28k/month Internship',
    applyUrl: 'https://myntra.com/careers/designer-intern',
    description: 'Create visual designs for Myntra fashion platform. Design banners, creatives, and marketing materials. Work with product and marketing teams.'
  },
  {
    id: 'job_054',
    title: 'Reliability Engineer',
    company: 'Nutanix',
    location: 'Bengaluru',
    mode: 'Onsite',
    experience: '1-3',
    skills: ['Python', 'Monitoring', 'SRE'],
    source: 'LinkedIn',
    postedDaysAgo: 5,
    salaryRange: '8–15 LPA',
    applyUrl: 'https://nutanix.com/careers/sre',
    description: 'Ensure reliability of hyperconverged infrastructure products. Build monitoring and alerting systems. Automate operational tasks and incident response.'
  },
  {
    id: 'job_055',
    title: 'HR Analyst Intern',
    company: 'EY',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['Excel', 'HR Analytics', 'Data Analysis'],
    source: 'Naukri',
    postedDaysAgo: 8,
    salaryRange: '₹18k–₹30k/month Internship',
    applyUrl: 'https://ey.com/careers/hr-analyst',
    description: 'Analyze HR data and workforce metrics. Create reports on employee engagement and retention. Support talent acquisition and management initiatives.'
  },
  {
    id: 'job_056',
    title: 'Firmware Engineer',
    company: 'Qualcomm',
    location: 'Hyderabad',
    mode: 'Onsite',
    experience: '1-3',
    skills: ['C', 'Embedded Systems', 'RTOS'],
    source: 'Indeed',
    postedDaysAgo: 3,
    salaryRange: '7–13 LPA',
    applyUrl: 'https://qualcomm.com/careers/firmware',
    description: 'Develop firmware for mobile and IoT chipsets. Work with real-time operating systems. Optimize performance for Qualcomm processors.'
  },
  {
    id: 'job_057',
    title: 'Solutions Engineer Intern',
    company: 'Stripe',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: 'Fresher',
    skills: ['APIs', 'JavaScript', 'Technical Communication'],
    source: 'LinkedIn',
    postedDaysAgo: 2,
    salaryRange: '₹40k–₹60k/month Internship',
    applyUrl: 'https://stripe.com/careers/solutions-intern',
    description: 'Help merchants integrate Stripe payment APIs. Provide technical guidance and best practices. Work with sales team on technical requirements.'
  },
  {
    id: 'job_058',
    title: 'Release Engineer',
    company: 'Red Hat',
    location: 'Pune',
    mode: 'Hybrid',
    experience: '0-1',
    skills: ['Linux', 'CI/CD', 'Git'],
    source: 'Naukri',
    postedDaysAgo: 7,
    salaryRange: '5–8 LPA',
    applyUrl: 'https://redhat.com/careers/release-engineer',
    description: 'Manage software releases for Red Hat Enterprise Linux. Build and maintain CI/CD pipelines. Work with open-source communities on release processes.'
  },
  {
    id: 'job_059',
    title: 'Growth Analyst Intern',
    company: 'Groww',
    location: 'Bengaluru',
    mode: 'Hybrid',
    experience: 'Fresher',
    skills: ['SQL', 'Analytics', 'Growth Marketing'],
    source: 'Indeed',
    postedDaysAgo: 5,
    salaryRange: '₹20k–₹35k/month Internship',
    applyUrl: 'https://groww.in/careers/growth-analyst',
    description: 'Analyze user acquisition and retention metrics. Run experiments to improve conversion funnels. Work on growth initiatives for investment platform.'
  },
  {
    id: 'job_060',
    title: 'Platform Engineer',
    company: 'Slack',
    location: 'Bengaluru',
    mode: 'Remote',
    experience: '1-3',
    skills: ['Java', 'Distributed Systems', 'Kafka'],
    source: 'LinkedIn',
    postedDaysAgo: 1,
    salaryRange: '14–24 LPA',
    applyUrl: 'https://slack.com/careers/platform-engineer',
    description: 'Build infrastructure powering Slack messaging platform. Work with distributed systems at scale. Ensure reliability and performance for millions of users.'
  }
];

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

const calculateMatchScore = (job, preferences) => {
  if (!preferences.roleKeywords && !preferences.location && !preferences.mode && !preferences.experience) {
    return 50; // Default score if no preferences
  }
  
  let score = 0;
  let factors = 0;
  
  // Role keywords matching
  if (preferences.roleKeywords) {
    const keywords = preferences.roleKeywords.toLowerCase().split(',').map(k => k.trim());
    const titleMatch = keywords.some(keyword => 
      job.title.toLowerCase().includes(keyword) || 
      job.skills.some(skill => skill.toLowerCase().includes(keyword))
    );
    if (titleMatch) score += 40;
    factors++;
  }
  
  // Location matching
  if (preferences.location && preferences.location !== 'Any') {
    if (job.location === preferences.location) score += 25;
    factors++;
  }
  
  // Mode matching
  if (preferences.mode && preferences.mode !== 'Any') {
    if (job.mode === preferences.mode) score += 20;
    factors++;
  }
  
  // Experience matching
  if (preferences.experience && preferences.experience !== 'Any') {
    if (job.experience === preferences.experience) score += 15;
    factors++;
  }
  
  return Math.min(100, Math.round(score));
};

const formatPostedDate = (daysAgo) => {
  if (daysAgo === 0) return 'Today';
  if (daysAgo === 1) return '1 day ago';
  return `${daysAgo} days ago`;
};

const getStatusBadgeColor = (status) => {
  switch(status) {
    case 'Applied': return '#4A90E2';
    case 'Rejected': return '#D32F2F';
    case 'Selected': return tokens.colors.success;
    default: return tokens.colors.border;
  }
};

// ============================================================================
// GLOBAL STYLES
// ============================================================================

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;600&display=swap');
    
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: ${tokens.fonts.sans};
      font-size: 16px;
      line-height: 1.6;
      color: ${tokens.colors.text};
      background-color: ${tokens.colors.background};
      -webkit-font-smoothing: antialiased;
    }
    
    h1, h2, h3 {
      font-family: ${tokens.fonts.serif};
      font-weight: 600;
    }
    
    button {
      font-family: ${tokens.fonts.sans};
      cursor: pointer;
      border: none;
    }
    
    input, select, textarea {
      font-family: ${tokens.fonts.sans};
      font-size: 16px;
    }
  `}</style>
);

// ============================================================================
// UI COMPONENTS
// ============================================================================

const Button = ({ children, variant = 'primary', onClick, disabled = false, fullWidth = false, small = false }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const baseStyles = {
    padding: small ? `${tokens.spacing.xs} ${tokens.spacing.sm}` : `${tokens.spacing.sm} ${tokens.spacing.md}`,
    fontSize: small ? '14px' : '16px',
    fontWeight: 500,
    borderRadius: '4px',
    transition: tokens.transitions.standard,
    width: fullWidth ? '100%' : 'auto',
    opacity: disabled ? 0.5 : 1,
    cursor: disabled ? 'not-allowed' : 'pointer',
  };
  
  const variants = {
    primary: {
      backgroundColor: tokens.colors.accent,
      color: '#FFFFFF',
      border: 'none',
    },
    secondary: {
      backgroundColor: 'transparent',
      color: tokens.colors.text,
      border: `1px solid ${tokens.colors.border}`,
    },
  };
  
  const hoverStyles = variant === 'primary' 
    ? { backgroundColor: '#6D0000' }
    : { borderColor: tokens.colors.text };
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        ...baseStyles,
        ...variants[variant],
        ...(isHovered && !disabled ? hoverStyles : {}),
      }}
    >
      {children}
    </button>
  );
};

const Input = ({ type = 'text', placeholder, value, onChange, fullWidth = false }) => {
  const [isFocused, setIsFocused] = useState(false);
  
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      style={{
        width: fullWidth ? '100%' : 'auto',
        padding: `${tokens.spacing.sm} ${tokens.spacing.sm}`,
        border: `1px solid ${isFocused ? tokens.colors.text : tokens.colors.border}`,
        borderRadius: '4px',
        backgroundColor: tokens.colors.background,
        color: tokens.colors.text,
        transition: tokens.transitions.standard,
        outline: 'none',
      }}
    />
  );
};

const Select = ({ value, onChange, options, fullWidth = false }) => {
  return (
    <select
      value={value}
      onChange={onChange}
      style={{
        width: fullWidth ? '100%' : 'auto',
        padding: `${tokens.spacing.sm} ${tokens.spacing.sm}`,
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: '4px',
        backgroundColor: tokens.colors.background,
        color: tokens.colors.text,
        cursor: 'pointer',
        outline: 'none',
      }}
    >
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  );
};

const Badge = ({ children, color }) => (
  <span style={{
    backgroundColor: color || tokens.colors.border,
    color: color ? '#FFFFFF' : tokens.colors.text,
    padding: `4px ${tokens.spacing.xs}`,
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: 500,
    display: 'inline-block',
  }}>
    {children}
  </span>
);

const Card = ({ children, padding = 'md' }) => (
  <div style={{
    border: `1px solid ${tokens.colors.border}`,
    borderRadius: '4px',
    padding: tokens.spacing[padding],
    backgroundColor: tokens.colors.background,
  }}>
    {children}
  </div>
);

const Toast = ({ message, show, onClose }) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);
  
  if (!show) return null;
  
  return (
    <div style={{
      position: 'fixed',
      bottom: tokens.spacing.md,
      right: tokens.spacing.md,
      backgroundColor: tokens.colors.text,
      color: '#FFFFFF',
      padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
      borderRadius: '4px',
      fontSize: '14px',
      zIndex: 1000,
    }}>
      {message}
    </div>
  );
};

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 999,
      padding: tokens.spacing.md,
    }} onClick={onClose}>
      <div style={{
        backgroundColor: tokens.colors.background,
        borderRadius: '4px',
        maxWidth: '600px',
        width: '100%',
        maxHeight: '80vh',
        overflow: 'auto',
        padding: tokens.spacing.lg,
      }} onClick={(e) => e.stopPropagation()}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: tokens.spacing.md,
        }}>
          <h2 style={{ fontFamily: tokens.fonts.serif, fontSize: '28px' }}>{title}</h2>
          <button onClick={onClose} style={{
            background: 'none',
            border: 'none',
            fontSize: '24px',
            cursor: 'pointer',
            color: tokens.colors.secondaryText,
          }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
};

// ============================================================================
// NAVIGATION
// ============================================================================

const Navigation = ({ currentRoute, onNavigate, isMobile }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  
  const routes = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/saved', label: 'Saved' },
    { path: '/digest', label: 'Digest' },
    { path: '/settings', label: 'Settings' },
    { path: '/proof', label: 'Proof' },
  ];
  
  const NavLink = ({ route }) => {
    const isActive = currentRoute === route.path;
    return (
      <button
        onClick={() => {
          onNavigate(route.path);
          setMenuOpen(false);
        }}
        style={{
          background: 'none',
          border: 'none',
          padding: `${tokens.spacing.sm} 0`,
          fontSize: '16px',
          fontWeight: isActive ? 600 : 400,
          color: tokens.colors.text,
          borderBottom: isActive ? `2px solid ${tokens.colors.accent}` : '2px solid transparent',
          transition: tokens.transitions.standard,
          cursor: 'pointer',
        }}
      >
        {route.label}
      </button>
    );
  };
  
  return (
    <nav style={{
      borderBottom: `1px solid ${tokens.colors.border}`,
      padding: `${tokens.spacing.md} ${tokens.spacing.lg}`,
      backgroundColor: tokens.colors.background,
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <button
          onClick={() => onNavigate('/')}
          style={{
            background: 'none',
            border: 'none',
            fontFamily: tokens.fonts.serif,
            fontSize: '20px',
            fontWeight: 600,
            color: tokens.colors.text,
            cursor: 'pointer',
          }}
        >
          Job Notification Tracker
        </button>
        
        {isMobile ? (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
            }}
          >
            ☰
          </button>
        ) : (
          <div style={{
            display: 'flex',
            gap: tokens.spacing.lg,
          }}>
            {routes.map(route => <NavLink key={route.path} route={route} />)}
          </div>
        )}
      </div>
      
      {isMobile && menuOpen && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: tokens.spacing.xs,
          marginTop: tokens.spacing.md,
        }}>
          {routes.map(route => <NavLink key={route.path} route={route} />)}
        </div>
      )}
    </nav>
  );
};

// ============================================================================
// PAGES
// ============================================================================

// Landing Page
const LandingPage = ({ onNavigate }) => (
  <div style={{
    maxWidth: '800px',
    margin: '0 auto',
    padding: tokens.spacing.xl,
    textAlign: 'center',
  }}>
    <h1 style={{
      fontFamily: tokens.fonts.serif,
      fontSize: '64px',
      marginBottom: tokens.spacing.md,
      lineHeight: 1.2,
    }}>
      Stop Missing The Right Jobs.
    </h1>
    <p style={{
      fontSize: '20px',
      color: tokens.colors.secondaryText,
      marginBottom: tokens.spacing.lg,
      lineHeight: 1.8,
    }}>
      Precision-matched job discovery delivered daily at 9AM.
    </p>
    <Button onClick={() => onNavigate('/settings')}>
      Start Tracking
    </Button>
  </div>
);

// Settings Page
const SettingsPage = () => {
  const [preferences, setPreferences] = useState(() => {
    const saved = localStorage.getItem('jobTrackerPreferences');
    return saved ? JSON.parse(saved) : {
      roleKeywords: '',
      location: 'Any',
      mode: 'Any',
      experience: 'Any',
    };
  });
  
  const [saved, setSaved] = useState(false);
  
  const handleSave = () => {
    localStorage.setItem('jobTrackerPreferences', JSON.stringify(preferences));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };
  
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: tokens.spacing.lg }}>
      <h1 style={{
        fontFamily: tokens.fonts.serif,
        fontSize: '48px',
        marginBottom: tokens.spacing.sm,
      }}>
        Settings
      </h1>
      <p style={{
        fontSize: '18px',
        color: tokens.colors.secondaryText,
        marginBottom: tokens.spacing.lg,
      }}>
        Configure your job matching preferences
      </p>
      
      <Card padding="lg">
        <div style={{ display: 'flex', flexDirection: 'column', gap: tokens.spacing.md }}>
          <div>
            <label style={{ display: 'block', marginBottom: tokens.spacing.xs, fontWeight: 500 }}>
              Role Keywords (comma-separated)
            </label>
            <Input
              placeholder="e.g., React, Frontend, Developer"
              value={preferences.roleKeywords}
              onChange={(e) => setPreferences({...preferences, roleKeywords: e.target.value})}
              fullWidth
            />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: tokens.spacing.xs, fontWeight: 500 }}>
              Preferred Location
            </label>
            <Select
              value={preferences.location}
              onChange={(e) => setPreferences({...preferences, location: e.target.value})}
              options={[
                { value: 'Any', label: 'Any Location' },
                { value: 'Bengaluru', label: 'Bengaluru' },
                { value: 'Pune', label: 'Pune' },
                { value: 'Hyderabad', label: 'Hyderabad' },
                { value: 'Chennai', label: 'Chennai' },
                { value: 'Mumbai', label: 'Mumbai' },
                { value: 'Gurugram', label: 'Gurugram' },
                { value: 'Noida', label: 'Noida' },
              ]}
              fullWidth
            />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: tokens.spacing.xs, fontWeight: 500 }}>
              Work Mode
            </label>
            <Select
              value={preferences.mode}
              onChange={(e) => setPreferences({...preferences, mode: e.target.value})}
              options={[
                { value: 'Any', label: 'Any Mode' },
                { value: 'Remote', label: 'Remote' },
                { value: 'Hybrid', label: 'Hybrid' },
                { value: 'Onsite', label: 'Onsite' },
              ]}
              fullWidth
            />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: tokens.spacing.xs, fontWeight: 500 }}>
              Experience Level
            </label>
            <Select
              value={preferences.experience}
              onChange={(e) => setPreferences({...preferences, experience: e.target.value})}
              options={[
                { value: 'Any', label: 'Any Experience' },
                { value: 'Fresher', label: 'Fresher' },
                { value: '0-1', label: '0-1 Years' },
                { value: '1-3', label: '1-3 Years' },
                { value: '3-5', label: '3-5 Years' },
              ]}
              fullWidth
            />
          </div>
          
          <Button onClick={handleSave} fullWidth>
            Save Preferences
          </Button>
          
          {saved && (
            <p style={{ color: tokens.colors.success, textAlign: 'center' }}>
              Preferences saved successfully!
            </p>
          )}
        </div>
      </Card>
    </div>
  );
};

// Dashboard Page
const DashboardPage = () => {
  const [jobs, setJobs] = useState(jobsDataset);
  const [savedJobs, setSavedJobs] = useState(() => {
    const saved = localStorage.getItem('jobTrackerSaved');
    return saved ? JSON.parse(saved) : [];
  });
  const [jobStatuses, setJobStatuses] = useState(() => {
    const saved = localStorage.getItem('jobTrackerStatus');
    return saved ? JSON.parse(saved) : {};
  });
  const [preferences] = useState(() => {
    const saved = localStorage.getItem('jobTrackerPreferences');
    return saved ? JSON.parse(saved) : {};
  });
  const [filters, setFilters] = useState({
    search: '',
    location: 'All',
    mode: 'All',
    experience: 'All',
    source: 'All',
    status: 'All',
    sort: 'Latest',
    showMatchesOnly: false,
  });
  const [selectedJob, setSelectedJob] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '' });
  
  const showToast = (message) => {
    setToast({ show: true, message });
  };
  
  const handleSave = (jobId) => {
    const newSaved = savedJobs.includes(jobId)
      ? savedJobs.filter(id => id !== jobId)
      : [...savedJobs, jobId];
    setSavedJobs(newSaved);
    localStorage.setItem('jobTrackerSaved', JSON.stringify(newSaved));
    showToast(savedJobs.includes(jobId) ? 'Job unsaved' : 'Job saved');
  };
  
  const handleStatusChange = (jobId, status) => {
    const newStatuses = { ...jobStatuses, [jobId]: status };
    setJobStatuses(newStatuses);
    localStorage.setItem('jobTrackerStatus', JSON.stringify(newStatuses));
    showToast(`Status updated: ${status}`);
  };
  
  const filteredJobs = jobs
    .map(job => ({
      ...job,
      matchScore: calculateMatchScore(job, preferences),
      status: jobStatuses[job.id] || 'Not Applied',
    }))
    .filter(job => {
      // Search filter
      if (filters.search && !job.title.toLowerCase().includes(filters.search.toLowerCase()) &&
          !job.company.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }
      
      // Location filter
      if (filters.location !== 'All' && job.location !== filters.location) return false;
      
      // Mode filter
      if (filters.mode !== 'All' && job.mode !== filters.mode) return false;
      
      // Experience filter
      if (filters.experience !== 'All' && job.experience !== filters.experience) return false;
      
      // Source filter
      if (filters.source !== 'All' && job.source !== filters.source) return false;
      
      // Status filter
      if (filters.status !== 'All' && job.status !== filters.status) return false;
      
      // Show matches only
      if (filters.showMatchesOnly && job.matchScore < 50) return false;
      
      return true;
    })
    .sort((a, b) => {
      switch(filters.sort) {
        case 'Latest':
          return a.postedDaysAgo - b.postedDaysAgo;
        case 'Match Score':
          return b.matchScore - a.matchScore;
        default:
          return 0;
      }
    });
  
  const JobCard = ({ job }) => (
    <Card padding="md">
      <div style={{ marginBottom: tokens.spacing.sm }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: tokens.spacing.xs }}>
          <h3 style={{ fontFamily: tokens.fonts.serif, fontSize: '20px', marginBottom: '4px' }}>
            {job.title}
          </h3>
          <Badge color={job.matchScore >= 70 ? tokens.colors.success : job.matchScore >= 50 ? tokens.colors.warning : tokens.colors.border}>
            {job.matchScore}% Match
          </Badge>
        </div>
        <p style={{ fontSize: '16px', fontWeight: 500, marginBottom: '4px' }}>{job.company}</p>
        <p style={{ fontSize: '14px', color: tokens.colors.secondaryText }}>
          {job.location} • {job.mode} • {job.experience}
        </p>
      </div>
      
      <div style={{ display: 'flex', gap: tokens.spacing.xs, marginBottom: tokens.spacing.sm, flexWrap: 'wrap' }}>
        <Badge>{job.source}</Badge>
        <Badge>{job.salaryRange}</Badge>
        <Badge>{formatPostedDate(job.postedDaysAgo)}</Badge>
        <Badge color={getStatusBadgeColor(job.status)}>{job.status}</Badge>
      </div>
      
      <div style={{ marginBottom: tokens.spacing.sm }}>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: 500 }}>
          Status:
        </label>
        <Select
          value={job.status}
          onChange={(e) => handleStatusChange(job.id, e.target.value)}
          options={[
            { value: 'Not Applied', label: 'Not Applied' },
            { value: 'Applied', label: 'Applied' },
            { value: 'Rejected', label: 'Rejected' },
            { value: 'Selected', label: 'Selected' },
          ]}
        />
      </div>
      
      <div style={{ display: 'flex', gap: tokens.spacing.xs, flexWrap: 'wrap' }}>
        <Button small variant="secondary" onClick={() => setSelectedJob(job)}>
          View Details
        </Button>
        <Button small variant="secondary" onClick={() => handleSave(job.id)}>
          {savedJobs.includes(job.id) ? 'Unsave' : 'Save'}
        </Button>
        <Button small variant="primary" onClick={() => window.open(job.applyUrl, '_blank')}>
          Apply
        </Button>
      </div>
    </Card>
  );
  
  return (
    <div style={{ padding: tokens.spacing.lg }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <h1 style={{
          fontFamily: tokens.fonts.serif,
          fontSize: '48px',
          marginBottom: tokens.spacing.sm,
        }}>
          Dashboard
        </h1>
        <p style={{
          fontSize: '18px',
          color: tokens.colors.secondaryText,
          marginBottom: tokens.spacing.lg,
        }}>
          {filteredJobs.length} jobs available
        </p>
        
        {/* Filters */}
        <Card padding="md" style={{ marginBottom: tokens.spacing.md }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: tokens.spacing.sm }}>
            <Input
              placeholder="Search title or company..."
              value={filters.search}
              onChange={(e) => setFilters({...filters, search: e.target.value})}
              fullWidth
            />
            <Select
              value={filters.location}
              onChange={(e) => setFilters({...filters, location: e.target.value})}
              options={[
                { value: 'All', label: 'All Locations' },
                { value: 'Bengaluru', label: 'Bengaluru' },
                { value: 'Pune', label: 'Pune' },
                { value: 'Hyderabad', label: 'Hyderabad' },
                { value: 'Chennai', label: 'Chennai' },
              ]}
              fullWidth
            />
            <Select
              value={filters.mode}
              onChange={(e) => setFilters({...filters, mode: e.target.value})}
              options={[
                { value: 'All', label: 'All Modes' },
                { value: 'Remote', label: 'Remote' },
                { value: 'Hybrid', label: 'Hybrid' },
                { value: 'Onsite', label: 'Onsite' },
              ]}
              fullWidth
            />
            <Select
              value={filters.experience}
              onChange={(e) => setFilters({...filters, experience: e.target.value})}
              options={[
                { value: 'All', label: 'All Experience' },
                { value: 'Fresher', label: 'Fresher' },
                { value: '0-1', label: '0-1 Years' },
                { value: '1-3', label: '1-3 Years' },
              ]}
              fullWidth
            />
            <Select
              value={filters.source}
              onChange={(e) => setFilters({...filters, source: e.target.value})}
              options={[
                { value: 'All', label: 'All Sources' },
                { value: 'LinkedIn', label: 'LinkedIn' },
                { value: 'Naukri', label: 'Naukri' },
                { value: 'Indeed', label: 'Indeed' },
              ]}
              fullWidth
            />
            <Select
              value={filters.status}
              onChange={(e) => setFilters({...filters, status: e.target.value})}
              options={[
                { value: 'All', label: 'All Statuses' },
                { value: 'Not Applied', label: 'Not Applied' },
                { value: 'Applied', label: 'Applied' },
                { value: 'Rejected', label: 'Rejected' },
                { value: 'Selected', label: 'Selected' },
              ]}
              fullWidth
            />
            <Select
              value={filters.sort}
              onChange={(e) => setFilters({...filters, sort: e.target.value})}
              options={[
                { value: 'Latest', label: 'Sort: Latest' },
                { value: 'Match Score', label: 'Sort: Match Score' },
              ]}
              fullWidth
            />
            <label style={{ display: 'flex', alignItems: 'center', gap: tokens.spacing.xs, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={filters.showMatchesOnly}
                onChange={(e) => setFilters({...filters, showMatchesOnly: e.target.checked})}
                style={{ width: '20px', height: '20px', cursor: 'pointer', accentColor: tokens.colors.accent }}
              />
              <span>Show matches only (≥50%)</span>
            </label>
          </div>
        </Card>
        
        {/* Job List */}
        <div style={{ display: 'grid', gap: tokens.spacing.md }}>
          {filteredJobs.length > 0 ? (
            filteredJobs.map(job => <JobCard key={job.id} job={job} />)
          ) : (
            <Card padding="lg">
              <div style={{ textAlign: 'center', padding: tokens.spacing.lg }}>
                <h2 style={{ fontFamily: tokens.fonts.serif, fontSize: '28px', marginBottom: tokens.spacing.sm }}>
                  No jobs found
                </h2>
                <p style={{ color: tokens.colors.secondaryText }}>
                  Try adjusting your filters or preferences.
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
      
      {/* Job Details Modal */}
      <Modal
        isOpen={selectedJob !== null}
        onClose={() => setSelectedJob(null)}
        title={selectedJob?.title || ''}
      >
        {selectedJob && (
          <div>
            <p style={{ fontSize: '18px', fontWeight: 500, marginBottom: tokens.spacing.xs }}>
              {selectedJob.company}
            </p>
            <p style={{ fontSize: '14px', color: tokens.colors.secondaryText, marginBottom: tokens.spacing.md }}>
              {selectedJob.location} • {selectedJob.mode} • {selectedJob.experience}
            </p>
            
            <div style={{ marginBottom: tokens.spacing.md }}>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: tokens.spacing.xs }}>
                Skills Required
              </h3>
              <div style={{ display: 'flex', gap: tokens.spacing.xs, flexWrap: 'wrap' }}>
                {selectedJob.skills.map(skill => <Badge key={skill}>{skill}</Badge>)}
              </div>
            </div>
            
            <div style={{ marginBottom: tokens.spacing.md }}>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: tokens.spacing.xs }}>
                Description
              </h3>
              <p style={{ fontSize: '16px', lineHeight: 1.8, color: tokens.colors.secondaryText }}>
                {selectedJob.description}
              </p>
            </div>
            
            <div style={{ marginBottom: tokens.spacing.md }}>
              <p><strong>Salary:</strong> {selectedJob.salaryRange}</p>
              <p><strong>Posted:</strong> {formatPostedDate(selectedJob.postedDaysAgo)}</p>
              <p><strong>Source:</strong> {selectedJob.source}</p>
            </div>
            
            <Button fullWidth onClick={() => window.open(selectedJob.applyUrl, '_blank')}>
              Apply Now
            </Button>
          </div>
        )}
      </Modal>
      
      <Toast message={toast.message} show={toast.show} onClose={() => setToast({ show: false, message: '' })} />
    </div>
  );
};

// Saved Page
const SavedPage = () => {
  const [savedJobs] = useState(() => {
    const saved = localStorage.getItem('jobTrackerSaved');
    return saved ? JSON.parse(saved) : [];
  });
  const [jobStatuses, setJobStatuses] = useState(() => {
    const saved = localStorage.getItem('jobTrackerStatus');
    return saved ? JSON.parse(saved) : {};
  });
  const [selectedJob, setSelectedJob] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '' });
  
  const showToast = (message) => {
    setToast({ show: true, message });
  };
  
  const handleStatusChange = (jobId, status) => {
    const newStatuses = { ...jobStatuses, [jobId]: status };
    setJobStatuses(newStatuses);
    localStorage.setItem('jobTrackerStatus', JSON.stringify(newStatuses));
    showToast(`Status updated: ${status}`);
  };
  
  const jobs = jobsDataset.filter(job => savedJobs.includes(job.id)).map(job => ({
    ...job,
    status: jobStatuses[job.id] || 'Not Applied',
  }));
  
  const JobCard = ({ job }) => (
    <Card padding="md">
      <div style={{ marginBottom: tokens.spacing.sm }}>
        <h3 style={{ fontFamily: tokens.fonts.serif, fontSize: '20px', marginBottom: '4px' }}>
          {job.title}
        </h3>
        <p style={{ fontSize: '16px', fontWeight: 500, marginBottom: '4px' }}>{job.company}</p>
        <p style={{ fontSize: '14px', color: tokens.colors.secondaryText }}>
          {job.location} • {job.mode} • {job.experience}
        </p>
      </div>
      
      <div style={{ display: 'flex', gap: tokens.spacing.xs, marginBottom: tokens.spacing.sm, flexWrap: 'wrap' }}>
        <Badge>{job.source}</Badge>
        <Badge>{job.salaryRange}</Badge>
        <Badge color={getStatusBadgeColor(job.status)}>{job.status}</Badge>
      </div>
      
      <div style={{ marginBottom: tokens.spacing.sm }}>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: 500 }}>
          Status:
        </label>
        <Select
          value={job.status}
          onChange={(e) => handleStatusChange(job.id, e.target.value)}
          options={[
            { value: 'Not Applied', label: 'Not Applied' },
            { value: 'Applied', label: 'Applied' },
            { value: 'Rejected', label: 'Rejected' },
            { value: 'Selected', label: 'Selected' },
          ]}
        />
      </div>
      
      <div style={{ display: 'flex', gap: tokens.spacing.xs, flexWrap: 'wrap' }}>
        <Button small variant="secondary" onClick={() => setSelectedJob(job)}>
          View Details
        </Button>
        <Button small variant="primary" onClick={() => window.open(job.applyUrl, '_blank')}>
          Apply
        </Button>
      </div>
    </Card>
  );
  
  return (
    <div style={{ padding: tokens.spacing.lg }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <h1 style={{
          fontFamily: tokens.fonts.serif,
          fontSize: '48px',
          marginBottom: tokens.spacing.sm,
        }}>
          Saved Jobs
        </h1>
        <p style={{
          fontSize: '18px',
          color: tokens.colors.secondaryText,
          marginBottom: tokens.spacing.lg,
        }}>
          {jobs.length} saved jobs
        </p>
        
        {jobs.length > 0 ? (
          <div style={{ display: 'grid', gap: tokens.spacing.md }}>
            {jobs.map(job => <JobCard key={job.id} job={job} />)}
          </div>
        ) : (
          <Card padding="lg">
            <div style={{ textAlign: 'center', padding: tokens.spacing.xl }}>
              <h2 style={{ fontFamily: tokens.fonts.serif, fontSize: '28px', marginBottom: tokens.spacing.sm }}>
                No saved jobs yet
              </h2>
              <p style={{ color: tokens.colors.secondaryText, marginBottom: tokens.spacing.md }}>
                Start saving jobs from the dashboard to build your collection.
              </p>
            </div>
          </Card>
        )}
      </div>
      
      {/* Job Details Modal */}
      <Modal
        isOpen={selectedJob !== null}
        onClose={() => setSelectedJob(null)}
        title={selectedJob?.title || ''}
      >
        {selectedJob && (
          <div>
            <p style={{ fontSize: '18px', fontWeight: 500, marginBottom: tokens.spacing.xs }}>
              {selectedJob.company}
            </p>
            <p style={{ fontSize: '14px', color: tokens.colors.secondaryText, marginBottom: tokens.spacing.md }}>
              {selectedJob.location} • {selectedJob.mode} • {selectedJob.experience}
            </p>
            
            <div style={{ marginBottom: tokens.spacing.md }}>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: tokens.spacing.xs }}>
                Skills Required
              </h3>
              <div style={{ display: 'flex', gap: tokens.spacing.xs, flexWrap: 'wrap' }}>
                {selectedJob.skills.map(skill => <Badge key={skill}>{skill}</Badge>)}
              </div>
            </div>
            
            <div style={{ marginBottom: tokens.spacing.md }}>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: tokens.spacing.xs }}>
                Description
              </h3>
              <p style={{ fontSize: '16px', lineHeight: 1.8, color: tokens.colors.secondaryText }}>
                {selectedJob.description}
              </p>
            </div>
            
            <Button fullWidth onClick={() => window.open(selectedJob.applyUrl, '_blank')}>
              Apply Now
            </Button>
          </div>
        )}
      </Modal>
      
      <Toast message={toast.message} show={toast.show} onClose={() => setToast({ show: false, message: '' })} />
    </div>
  );
};

// Digest Page
const DigestPage = () => {
  const [preferences] = useState(() => {
    const saved = localStorage.getItem('jobTrackerPreferences');
    return saved ? JSON.parse(saved) : {};
  });
  const [digest, setDigest] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '' });
  const [jobStatuses] = useState(() => {
    const saved = localStorage.getItem('jobTrackerStatus');
    return saved ? JSON.parse(saved) : {};
  });
  
  const showToast = (message) => {
    setToast({ show: true, message });
  };
  
  const today = new Date().toISOString().split('T')[0];
  
  useEffect(() => {
    const savedDigest = localStorage.getItem(`jobTrackerDigest_${today}`);
    if (savedDigest) {
      setDigest(JSON.parse(savedDigest));
    }
  }, [today]);
  
  const generateDigest = () => {
    if (!preferences.roleKeywords && !preferences.location && !preferences.mode && !preferences.experience) {
      showToast('Please set preferences first');
      return;
    }
    
    const scoredJobs = jobsDataset
      .map(job => ({
        ...job,
        matchScore: calculateMatchScore(job, preferences),
      }))
      .sort((a, b) => {
        if (b.matchScore !== a.matchScore) {
          return b.matchScore - a.matchScore;
        }
        return a.postedDaysAgo - b.postedDaysAgo;
      })
      .slice(0, 10);
    
    if (scoredJobs.every(job => job.matchScore === 0)) {
      showToast('No matching roles found. Adjust your preferences.');
      return;
    }
    
    const digestData = {
      date: today,
      jobs: scoredJobs,
    };
    
    setDigest(digestData);
    localStorage.setItem(`jobTrackerDigest_${today}`, JSON.stringify(digestData));
    showToast('Digest generated successfully');
  };
  
  const copyToClipboard = () => {
    if (!digest) return;
    
    const text = `Top 10 Jobs For You — 9AM Digest
${new Date(digest.date).toLocaleDateString('en-IN', { dateStyle: 'long' })}

${digest.jobs.map((job, i) => `
${i + 1}. ${job.title} at ${job.company}
   Location: ${job.location} (${job.mode})
   Experience: ${job.experience}
   Match Score: ${job.matchScore}%
   Salary: ${job.salaryRange}
   Apply: ${job.applyUrl}
`).join('\n')}

This digest was generated based on your preferences.`;
    
    navigator.clipboard.writeText(text);
    showToast('Digest copied to clipboard');
  };
  
  const createEmailDraft = () => {
    if (!digest) return;
    
    const subject = 'My 9AM Job Digest';
    const body = `Top 10 Jobs For You — 9AM Digest
${new Date(digest.date).toLocaleDateString('en-IN', { dateStyle: 'long' })}

${digest.jobs.map((job, i) => `
${i + 1}. ${job.title} at ${job.company}
   Location: ${job.location} (${job.mode})
   Experience: ${job.experience}
   Match Score: ${job.matchScore}%
   Salary: ${job.salaryRange}
   Apply: ${job.applyUrl}
`).join('\n')}

This digest was generated based on your preferences.`;
    
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  
  const recentStatusUpdates = Object.entries(jobStatuses)
    .filter(([_, status]) => status !== 'Not Applied')
    .map(([id, status]) => ({
      job: jobsDataset.find(j => j.id === id),
      status,
    }))
    .slice(0, 5);
  
  return (
    <div style={{ padding: tokens.spacing.lg }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{
          fontFamily: tokens.fonts.serif,
          fontSize: '48px',
          marginBottom: tokens.spacing.sm,
        }}>
          Daily Digest
        </h1>
        <p style={{
          fontSize: '18px',
          color: tokens.colors.secondaryText,
          marginBottom: tokens.spacing.lg,
        }}>
          Your personalized job recommendations
        </p>
        
        {!digest ? (
          <Card padding="lg">
            <div style={{ textAlign: 'center', padding: tokens.spacing.lg }}>
              <h2 style={{ fontFamily: tokens.fonts.serif, fontSize: '28px', marginBottom: tokens.spacing.sm }}>
                No digest for today
              </h2>
              <p style={{ color: tokens.colors.secondaryText, marginBottom: tokens.spacing.md }}>
                Generate your personalized digest to see top matching jobs.
              </p>
              <p style={{ fontSize: '12px', color: tokens.colors.secondaryText, marginBottom: tokens.spacing.md }}>
                Demo Mode: Daily 9AM trigger simulated manually.
              </p>
              <Button onClick={generateDigest}>
                Generate Today's 9AM Digest (Simulated)
              </Button>
            </div>
          </Card>
        ) : (
          <>
            <Card padding="lg" style={{ marginBottom: tokens.spacing.md }}>
              <div style={{ backgroundColor: '#FFFFFF', padding: tokens.spacing.lg, borderRadius: '4px' }}>
                <h2 style={{
                  fontFamily: tokens.fonts.serif,
                  fontSize: '32px',
                  marginBottom: tokens.spacing.xs,
                  textAlign: 'center',
                }}>
                  Top 10 Jobs For You — 9AM Digest
                </h2>
                <p style={{ textAlign: 'center', color: tokens.colors.secondaryText, marginBottom: tokens.spacing.lg }}>
                  {new Date(digest.date).toLocaleDateString('en-IN', { dateStyle: 'long' })}
                </p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: tokens.spacing.md }}>
                  {digest.jobs.map((job, index) => (
                    <div key={job.id} style={{
                      padding: tokens.spacing.md,
                      border: `1px solid ${tokens.colors.border}`,
                      borderRadius: '4px',
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: tokens.spacing.xs }}>
                        <div>
                          <h3 style={{ fontFamily: tokens.fonts.serif, fontSize: '18px', marginBottom: '4px' }}>
                            {index + 1}. {job.title}
                          </h3>
                          <p style={{ fontSize: '14px', fontWeight: 500 }}>{job.company}</p>
                        </div>
                        <Badge color={job.matchScore >= 70 ? tokens.colors.success : job.matchScore >= 50 ? tokens.colors.warning : tokens.colors.border}>
                          {job.matchScore}% Match
                        </Badge>
                      </div>
                      <p style={{ fontSize: '14px', color: tokens.colors.secondaryText, marginBottom: tokens.spacing.xs }}>
                        {job.location} • {job.mode} • {job.experience}
                      </p>
                      <p style={{ fontSize: '14px', marginBottom: tokens.spacing.xs }}>
                        <strong>Salary:</strong> {job.salaryRange}
                      </p>
                      <Button small onClick={() => window.open(job.applyUrl, '_blank')}>
                        Apply
                      </Button>
                    </div>
                  ))}
                </div>
                
                <p style={{ textAlign: 'center', color: tokens.colors.secondaryText, marginTop: tokens.spacing.lg, fontSize: '14px' }}>
                  This digest was generated based on your preferences.
                </p>
              </div>
            </Card>
            
            <div style={{ display: 'flex', gap: tokens.spacing.sm, marginBottom: tokens.spacing.md }}>
              <Button variant="primary" onClick={copyToClipboard} fullWidth>
                Copy Digest to Clipboard
              </Button>
              <Button variant="secondary" onClick={createEmailDraft} fullWidth>
                Create Email Draft
              </Button>
            </div>
            
            <Button variant="secondary" onClick={generateDigest} fullWidth>
              Regenerate Digest
            </Button>
          </>
        )}
        
        {recentStatusUpdates.length > 0 && (
          <Card padding="lg" style={{ marginTop: tokens.spacing.md }}>
            <h2 style={{ fontFamily: tokens.fonts.serif, fontSize: '24px', marginBottom: tokens.spacing.md }}>
              Recent Status Updates
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: tokens.spacing.sm }}>
              {recentStatusUpdates.map(({ job, status }) => job && (
                <div key={job.id} style={{
                  padding: tokens.spacing.sm,
                  border: `1px solid ${tokens.colors.border}`,
                  borderRadius: '4px',
                }}>
                  <p style={{ fontSize: '16px', fontWeight: 500 }}>{job.title}</p>
                  <p style={{ fontSize: '14px', color: tokens.colors.secondaryText }}>{job.company}</p>
                  <Badge color={getStatusBadgeColor(status)}>{status}</Badge>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
      
      <Toast message={toast.message} show={toast.show} onClose={() => setToast({ show: false, message: '' })} />
    </div>
  );
};

// Proof Page
const ProofPage = () => {
  const [proofData, setProofData] = useState(() => {
    const saved = localStorage.getItem('jobTrackerProof');
    return saved ? JSON.parse(saved) : {
      lovableLink: '',
      githubLink: '',
      deployedLink: '',
    };
  });
  const [checklist, setChecklist] = useState(() => {
    const saved = localStorage.getItem('jobTrackerChecklist');
    return saved ? JSON.parse(saved) : {
      preferencesPersist: false,
      matchScoreCalculates: false,
      showMatchesToggle: false,
      saveJobPersists: false,
      applyOpensNewTab: false,
      statusUpdatePersists: false,
      statusFilterWorks: false,
      digestGenerates: false,
      digestPersists: false,
      noConsoleErrors: false,
    };
  });
  const [toast, setToast] = useState({ show: false, message: '' });
  
  const showToast = (message) => {
    setToast({ show: true, message });
  };
  
  const handleProofChange = (field, value) => {
    const newData = { ...proofData, [field]: value };
    setProofData(newData);
    localStorage.setItem('jobTrackerProof', JSON.stringify(newData));
  };
  
  const handleChecklistToggle = (key) => {
    const newChecklist = { ...checklist, [key]: !checklist[key] };
    setChecklist(newChecklist);
    localStorage.setItem('jobTrackerChecklist', JSON.stringify(newChecklist));
  };
  
  const resetChecklist = () => {
    const resetData = Object.keys(checklist).reduce((acc, key) => ({ ...acc, [key]: false }), {});
    setChecklist(resetData);
    localStorage.setItem('jobTrackerChecklist', JSON.stringify(resetData));
    showToast('Test status reset');
  };
  
  const checklistItems = [
    { key: 'preferencesPersist', label: 'Preferences persist after refresh', tip: 'Set preferences, refresh page, verify they are still there' },
    { key: 'matchScoreCalculates', label: 'Match score calculates correctly', tip: 'Check that jobs show match scores based on your preferences' },
    { key: 'showMatchesToggle', label: '"Show only matches" toggle works', tip: 'Enable toggle, verify only high-match jobs show' },
    { key: 'saveJobPersists', label: 'Save job persists after refresh', tip: 'Save a job, refresh, check it appears in Saved page' },
    { key: 'applyOpensNewTab', label: 'Apply opens in new tab', tip: 'Click Apply button, verify new tab opens' },
    { key: 'statusUpdatePersists', label: 'Status update persists after refresh', tip: 'Change job status, refresh, verify it persists' },
    { key: 'statusFilterWorks', label: 'Status filter works correctly', tip: 'Filter by status, verify correct jobs show' },
    { key: 'digestGenerates', label: 'Digest generates top 10 by score', tip: 'Generate digest, verify top 10 highest match scores' },
    { key: 'digestPersists', label: 'Digest persists for the day', tip: 'Generate digest, refresh, verify same digest loads' },
    { key: 'noConsoleErrors', label: 'No console errors on main pages', tip: 'Check browser console on each page' },
  ];
  
  const testsPassed = Object.values(checklist).filter(Boolean).length;
  const allTestsPassed = testsPassed === 10;
  const allLinksProvided = proofData.lovableLink && proofData.githubLink && proofData.deployedLink;
  const isShipped = allTestsPassed && allLinksProvided;
  
  const copySubmission = () => {
    const text = `Job Notification Tracker — Final Submission

Lovable Project:
${proofData.lovableLink || '[Not provided]'}

GitHub Repository:
${proofData.githubLink || '[Not provided]'}

Live Deployment:
${proofData.deployedLink || '[Not provided]'}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced

Tests Passed: ${testsPassed}/10
Status: ${isShipped ? 'Shipped' : 'In Progress'}`;
    
    navigator.clipboard.writeText(text);
    showToast('Submission copied to clipboard');
  };
  
  return (
    <div style={{ padding: tokens.spacing.lg }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{
          fontFamily: tokens.fonts.serif,
          fontSize: '48px',
          marginBottom: tokens.spacing.sm,
        }}>
          Proof & Submission
        </h1>
        <p style={{
          fontSize: '18px',
          color: tokens.colors.secondaryText,
          marginBottom: tokens.spacing.lg,
        }}>
          Project 1 — Job Notification Tracker
        </p>
        
        {/* Step Completion Summary */}
        <Card padding="lg" style={{ marginBottom: tokens.spacing.md }}>
          <h2 style={{ fontFamily: tokens.fonts.serif, fontSize: '28px', marginBottom: tokens.spacing.md }}>
            Step Completion Summary
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: tokens.spacing.sm }}>
            {[
              'Route Skeleton',
              'Landing & Navigation',
              'Dataset & Rendering',
              'Filters & Search',
              'Daily Digest',
              'Status Tracking',
              'Test Checklist',
              'Proof System',
            ].map((step, i) => (
              <div key={i} style={{ padding: tokens.spacing.sm, border: `1px solid ${tokens.colors.border}`, borderRadius: '4px' }}>
                <Badge color={tokens.colors.success}>Completed</Badge>
                <p style={{ marginTop: '4px', fontSize: '14px' }}>{step}</p>
              </div>
            ))}
          </div>
        </Card>
        
        {/* Test Checklist */}
        <Card padding="lg" style={{ marginBottom: tokens.spacing.md }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: tokens.spacing.md }}>
            <h2 style={{ fontFamily: tokens.fonts.serif, fontSize: '28px' }}>
              Test Checklist
            </h2>
            <div>
              <span style={{ fontSize: '18px', fontWeight: 500, marginRight: tokens.spacing.sm }}>
                Tests Passed: {testsPassed} / 10
              </span>
              <Button small variant="secondary" onClick={resetChecklist}>
                Reset Test Status
              </Button>
            </div>
          </div>
          
          {testsPassed < 10 && (
            <p style={{
              color: tokens.colors.warning,
              marginBottom: tokens.spacing.md,
              padding: tokens.spacing.sm,
              backgroundColor: '#FFF8E1',
              borderRadius: '4px',
            }}>
              ⚠ Resolve all issues before shipping.
            </p>
          )}
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: tokens.spacing.sm }}>
            {checklistItems.map(item => (
              <label key={item.key} style={{
                display: 'flex',
                alignItems: 'start',
                gap: tokens.spacing.sm,
                padding: tokens.spacing.sm,
                border: `1px solid ${tokens.colors.border}`,
                borderRadius: '4px',
                cursor: 'pointer',
              }}>
                <input
                  type="checkbox"
                  checked={checklist[item.key]}
                  onChange={() => handleChecklistToggle(item.key)}
                  style={{ width: '20px', height: '20px', marginTop: '2px', cursor: 'pointer', accentColor: tokens.colors.accent }}
                />
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 500 }}>{item.label}</p>
                  <p style={{ fontSize: '12px', color: tokens.colors.secondaryText, marginTop: '4px' }}>
                    {item.tip}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </Card>
        
        {/* Artifact Collection */}
        <Card padding="lg" style={{ marginBottom: tokens.spacing.md }}>
          <h2 style={{ fontFamily: tokens.fonts.serif, fontSize: '28px', marginBottom: tokens.spacing.md }}>
            Artifact Collection
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: tokens.spacing.md }}>
            <div>
              <label style={{ display: 'block', marginBottom: tokens.spacing.xs, fontWeight: 500 }}>
                Lovable Project Link *
              </label>
              <Input
                placeholder="https://lovable.dev/projects/..."
                value={proofData.lovableLink}
                onChange={(e) => handleProofChange('lovableLink', e.target.value)}
                fullWidth
              />
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: tokens.spacing.xs, fontWeight: 500 }}>
                GitHub Repository Link *
              </label>
              <Input
                placeholder="https://github.com/username/repo"
                value={proofData.githubLink}
                onChange={(e) => handleProofChange('githubLink', e.target.value)}
                fullWidth
              />
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: tokens.spacing.xs, fontWeight: 500 }}>
                Deployed URL (Vercel) *
              </label>
              <Input
                placeholder="https://your-app.vercel.app"
                value={proofData.deployedLink}
                onChange={(e) => handleProofChange('deployedLink', e.target.value)}
                fullWidth
              />
            </div>
          </div>
        </Card>
        
        {/* Submission */}
        <Card padding="lg">
          <h2 style={{ fontFamily: tokens.fonts.serif, fontSize: '28px', marginBottom: tokens.spacing.md }}>
            Final Submission
          </h2>
          
          <div style={{
            padding: tokens.spacing.md,
            backgroundColor: isShipped ? '#E8F5E9' : '#FFF8E1',
            borderRadius: '4px',
            marginBottom: tokens.spacing.md,
          }}>
            <p style={{ fontWeight: 500, marginBottom: tokens.spacing.xs }}>
              Status: <Badge color={isShipped ? tokens.colors.success : tokens.colors.warning}>
                {isShipped ? 'Shipped' : 'In Progress'}
              </Badge>
            </p>
            {!allTestsPassed && (
              <p style={{ fontSize: '14px', color: tokens.colors.secondaryText }}>
                • Complete all 10 test checklist items
              </p>
            )}
            {!allLinksProvided && (
              <p style={{ fontSize: '14px', color: tokens.colors.secondaryText }}>
                • Provide all 3 required links
              </p>
            )}
          </div>
          
          <Button onClick={copySubmission} fullWidth disabled={!isShipped}>
            Copy Final Submission
          </Button>
          
          {isShipped && (
            <p style={{
              textAlign: 'center',
              marginTop: tokens.spacing.md,
              color: tokens.colors.success,
              fontWeight: 500,
            }}>
              Project 1 Shipped Successfully.
            </p>
          )}
        </Card>
      </div>
      
      <Toast message={toast.message} show={toast.show} onClose={() => setToast({ show: false, message: '' })} />
    </div>
  );
};

// ============================================================================
// MAIN APP
// ============================================================================

const JobNotificationTracker = () => {
  const [currentRoute, setCurrentRoute] = useState('/');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const renderPage = () => {
    switch(currentRoute) {
      case '/':
        return <LandingPage onNavigate={setCurrentRoute} />;
      case '/dashboard':
        return <DashboardPage />;
      case '/saved':
        return <SavedPage />;
      case '/digest':
        return <DigestPage />;
      case '/settings':
        return <SettingsPage />;
      case '/proof':
        return <ProofPage />;
      default:
        return <LandingPage onNavigate={setCurrentRoute} />;
    }
  };
  
  return (
    <>
      <GlobalStyles />
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {currentRoute !== '/' && (
          <Navigation currentRoute={currentRoute} onNavigate={setCurrentRoute} isMobile={isMobile} />
        )}
        <main style={{ flex: 1 }}>
          {renderPage()}
        </main>
      </div>
    </>
  );
};

export default JobNotificationTracker;
