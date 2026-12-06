export const profile = {
  name: 'Konstantinos Zouridakis',
  role: 'Computer Scientist & Engineer',
  location: 'Athens, Greece',
  email: 'konzouridakis@gmail.com',
  intro: 'Hi, I’m Konstantinos, a computer scientist and engineer in Athens. I’m curious about how things work — especially electronics, and how they can connect with health sciences to make a difference in people’s lives.',
  bio: 'What I enjoy about electronics is the mix of creativity and science: understanding an idea, then finding a way to make it work. Bringing that together with health sciences feels especially meaningful to me — a way to turn curiosity into something that could help others.',
};

export const experience = [
  { period: '2026 — Present', company: 'Microelectronic Circuit Design Laboratory', role: 'Research Member', location: 'National Technical University of Athens', current: true, description: 'Extending my computer science background into hardware design, microelectronics, and electronic systems research.', details: ['Analog and digital circuit design, modeling, and analysis.', 'Circuit simulation and verification using EDA tools.', 'Hands-on exploration of electronic systems and circuit-design workflows.'] },
  { period: 'Feb — Sep 2025', company: 'Space Hellas', role: 'Unified Communications & Collaboration Engineer', location: 'Cholargos, Attiki', current: false, description: 'Supporting Syzefxis VoIP telephony as part of Greece’s Digital Transformation program.', details: ['Diagnosed VoIP issues and optimized SIP communications.', 'Analyzed jitter, packet loss, call success rates, and audio codecs.', 'Automated monthly reporting and client information retrieval.'] },
  { period: 'May — Nov 2024', company: 'Core Innovation', role: 'Machine Learning Engineer Intern', location: 'Athens · Part-time', current: false, description: 'Bringing signal processing and machine learning together to make sense of complex data.', details: ['Developed signal-feature extraction and data-cleaning algorithms.', 'Created spectral visualizations and deployed signal-classification models.', 'Implemented a 3D printing visualization program in OpenGL.'] },
  { period: 'Jul — Oct 2022', company: 'modulus', role: 'VoIP Engineer Intern', location: 'Cholargos, Attiki · Full-time', current: false, description: 'Working directly with VoIP infrastructure, network protocols, and call-quality diagnostics.', details: ['Traced SIP packets and diagnosed network issues with Wireshark.', 'Resolved call-quality and connectivity problems.', 'Assisted with VoIP system configuration and maintenance.'] },
];

export const education = [
  { period: 'Sep 2026 — Sep 2028', degree: 'MSc in Automation Systems & Robotics', institution: 'National Technical University of Athens', department: 'Department of Mechanical Engineering', status: 'In progress', description: 'Building on a computer science foundation through advanced study in automation and robotics.' },
  { period: 'Sep 2020 — Jun 2025', degree: 'BSc in Computer Science', institution: 'National and Kapodistrian University of Athens', department: 'Department of Informatics and Telecommunications', status: 'Completed', description: 'A broad foundation spanning algorithms, computer systems, telecommunications, mathematics, and physics.' },
];

export const interests = [
  { number: '01', title: 'Computation & intelligence', description: 'Algorithms, computational geometry, and the ways machines learn from data.', topics: ['Machine learning', 'Deep learning', 'Computer graphics', 'Data science'], icon: 'computation' },
  { number: '02', title: 'Electronics & robotics', description: 'The meeting point of software and the physical world, from circuit-level design to autonomous systems.', topics: ['Microelectronics', 'Analog & digital design', 'Computer architecture', 'Automation'], icon: 'electronics' },
  { number: '03', title: 'Signals & communication', description: 'Understanding how information moves through networks, electromagnetic waves, and noisy environments.', topics: ['Signal processing', 'RF electronics', 'Photonics', 'Computer networks'], icon: 'signals' },
  { number: '04', title: 'Science & human health', description: 'Applying computational thinking to biological systems and questions in health sciences.', topics: ['Biomedical signals', 'Bioinformatics', 'Computational chemistry', 'Physics'], icon: 'science' },
];

export const skills = [
  { title: 'Languages', items: 'C / C++ · Python · Java · JavaScript · MATLAB · Assembly' },
  { title: 'Machine learning', items: 'TensorFlow · PyTorch · NLTK · spaCy' },
  { title: 'Electronics & systems', items: 'VHDL · LTSpice · MIPS · Linux · Multithreading' },
  { title: 'Visualization & tools', items: 'OpenGL · Matplotlib · Seaborn · Plotly · Git · Wireshark' },
];
