// Single source of truth. Fill a social's url to show it automatically.
export const person = { name:'Deepak Krishna MS', email:'deepakkrishna341@gmail.com', location:'Idukki, Kerala, India', resume:'/resume/Deepak-Krishna-MS-Resume.pdf' }
export const socials = [
  { key:'linkedin', label:'LinkedIn', url:'https://linkedin.com/in/deepak-krishna-877772332/' },
  { key:'github', label:'GitHub', url:'https://github.com/deepakkrishna341-pixel' },
  { key:'leetcode', label:'LeetCode', url:'https://leetcode.com/u/deepakkrishna341/' },
  { key:'youtube', label:'YouTube', url:'https://youtube.com/@deepakkrishna122' },
  { key:'instagram', label:'Instagram', url:'https://www.instagram.com/deepak_krishna_ms_.i/' },
  { key:'email', label:'Email', url:'mailto:deepakkrishna341@gmail.com' },
]
export const nav = ['Home','About','Education','Skills','Projects','Experience','Credentials','Contact']
export const education = [
  { title:'Master of Computer Applications', place:'Santhigiri College of Computer Sciences, Vazhithala, Thodupuzha', uni:'Mahatma Gandhi University', when:'2025 – 2027', note:'Currently pursuing' },
  { title:'Bachelor of Computer Applications', place:'Jai Bharat College of Arts and Sciences, Perumbavoor', uni:'Mahatma Gandhi University', when:'2022 – 2025', note:'CGPA 7.00' },
  { title:'Higher Secondary (Plus Two)', place:'MES HSS Vandenmedu', uni:'', when:'2020 – 2022', note:'79%' },
  { title:'SSLC', place:'GHSS Kallar', uni:'', when:'2019 – 2020', note:'93% (8 A+ and 2 A)' },
]
// Levels are self-assessed percentages for the skills chart. Edit the numbers to match how you rate yourself.
export const skills = [
  ['Languages',[['Python',70,'python'],['C',65],['C++',60,'cpp'],['JavaScript',75,'js'],['PHP',80,'php']]],
  ['Web',[['React',70,'react'],['HTML5',90,'html'],['CSS3',85,'css'],['Laravel',75,'laravel'],['Responsive Design',85],['CSS Animations',80]]],
  ['Databases',[['MySQL',80,'mysql'],['Relational DB Design',75]]],
  ['Tools',[['Git',75,'git'],['GitHub',80,'github'],['Netlify',80,'netlify']]],
  ['Concepts',[['Object-Oriented Programming',75],['Cloud Computing',65],['Cybersecurity Fundamentals',60],['AI Prompt Engineering',80]]],
  ['Professional',[['Problem Solving',80],['Communication',75],['Teamwork',80],['Analytical Thinking',75]]],
]
export const projects = [
  { title:'Smart Event Management System (EventPro)', kind:'MCA Main Project', img:'/portfolio-media/smart-event-management.webp', tech:['PHP','Laravel','MySQL'],
    desc:'A web-based event management application with three user roles: Admin, Organizer and Participant.',
    features:['Organizer registration with admin approval','Event and category management','Participant registration workflows','AI-assisted event banner generation explored as an additional feature'] },
  { title:'Travel Planner with Buddy Finder', kind:'BCA Main Project', img:'/portfolio-media/travel-buddy-project.webp', tech:['HTML','CSS','JavaScript','MySQL'],
    desc:'A travel-planning application that helps users plan trips and find travel companions heading to similar destinations.',
    features:['User-facing travel pages','Supporting relational database structure','Companion discovery by destination'] },
  { title:'React-Based Personal Portfolio', kind:'Personal Project', tech:['React','JavaScript','HTML','CSS'], live:'https://deepakdom.netlify.app/',
    desc:'A responsive portfolio deployed on Netlify to showcase technical skills, academic projects and professional profiles.',
    features:['Reusable React components','Responsive layouts','CSS animations and visual effects'] },
  { title:'Kerala Tourism Guide', kind:'Live Project', tech:['Web Development','Netlify'], live:'https://keralasss.netlify.app/',
    desc:'A live website presenting Kerala tourism information to help visitors explore destinations.',
    features:['Destination information','Deployed on Netlify'] },
  { title:'Virtual Reality in Pilot Training', kind:'Academic Paper Presentation', tech:['Research'],
    desc:'A presentation of research comparing three groups: VR-based pilot practice, PC-based simulator practice and a control group. This is a research presentation, not a software application.',
    features:['Three performance measures: altitude, airspeed, cross-track accuracy','Review of the study’s statistical comparisons'] },
]
export const certs = [
  { title:'NPTEL Certification in Cloud Computing', img:'/portfolio-media/nptel-cloud-certificate.webp' },
  { title:'Add-on Certificate in Cloud Computing and Cybersecurity' },
  { title:'AI Online Internship Certification' },
]
export const award = { title:'Second Prize, AI Prompt Generation Competition', img:'/portfolio-media/ai-prompt-award.webp' }
