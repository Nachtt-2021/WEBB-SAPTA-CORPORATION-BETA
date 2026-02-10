import { CoreValue, ServiceItem, TeamMember, JobVacancy, FaqItem, ProjectCategory } from './types';

export const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT US' },
  { id: 'services', label: 'SERVICE' },
  { id: 'growth', label: 'GROWTH BUSINESS' },
  { id: 'news', label: 'NEWS' },
  { id: 'gallery', label: 'GALLERY' },
  { id: 'career', label: 'CAREER' },
  { id: 'contact', label: 'CONTACT US' },
];

export const CORE_VALUES: CoreValue[] = [
  { letter: 'S', word: 'Sustainability', description: 'Committed to creating lasting, positive impacts for the environment and community.' },
  { letter: 'A', word: 'Accuracy', description: 'Delivering precise, data-driven results that you can trust implicitly.' },
  { letter: 'P', word: 'Professionalism', description: 'Upholding the highest ethical standards and integrity in every interaction.' },
  { letter: 'T', word: 'Technology', description: 'Integrating cutting-edge innovations to stay ahead of the curve.' },
  { letter: 'A', word: 'Agility', description: 'Adapting quickly to dynamic business needs without compromising quality.' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'env-docs',
    title: 'Dokumen Lingkungan',
    description: 'Expert preparation of mandatory environmental regulatory documents.',
    image: 'https://picsum.photos/id/20/800/600',
    details: ['AMDAL', 'UKL-UPL', 'SPPL', 'DELH', 'DPLH']
  },
  {
    id: 'tech-approval',
    title: 'Persetujuan Teknis & ANDALALIN',
    description: 'Technical approvals for waste, emissions, and traffic impact.',
    image: 'https://picsum.photos/id/180/800/600',
    details: [
      'Pertek Pembuangan Air Limbah', 'Pertek Emisi Udara', 'Pertek Pengelolaan LB3', 
      'Pertek Kebisingan & Getaran', 'ANDALALIN'
    ]
  },
  {
    id: 'surveillance',
    title: 'Pemantauan Lingkungan',
    description: 'Comprehensive environmental surveillance and monitoring services.',
    image: 'https://picsum.photos/id/16/800/600',
    details: [
      'Air Limbah & Permukaan', 'Udara Ambien', 'Emisi Bergerak/Tidak Bergerak', 
      'Tanah & Sedimentasi', 'Biota Perairan', 'Industri Hygien'
    ]
  },
  {
    id: 'gis',
    title: 'Pemetaan Lingkungan (GIS)',
    description: 'Spatial mapping and analysis using Geographic Information Systems.',
    image: 'https://picsum.photos/id/56/800/600',
    details: ['Spatial Planning', 'Land Cover Analysis', 'Resource Mapping']
  },
  {
    id: 'planning',
    title: 'Jasa Perencanaan Teknis',
    description: 'Technical planning and environmental studies.',
    image: 'https://picsum.photos/id/60/800/600',
    details: ['DED', 'Feasibility Studies (FS)', 'Masterplan', 'RKL-RPL', 'LARAP', 'KLHS']
  },
  {
    id: 'lab',
    title: 'Pengujian Laboratorium',
    description: 'Accredited laboratory testing for various environmental parameters.',
    image: 'https://picsum.photos/id/48/800/600',
    details: ['Kualitas Air', 'Udara', 'Kebisingan', 'Getaran', 'Elektromagnetik', 'Mikrobiologi']
  },
];

export const EXPERTS: TeamMember[] = [
  { 
    id: 'arum', 
    name: 'Prof. Dr. Arum Setiawan', 
    role: 'Senior Advisor',
    image: 'https://picsum.photos/id/1005/200/200', 
    bio: 'Expert in Biology and Environmental Science with over 20 years of academic and field experience.' 
  },
  { 
    id: 'rully', 
    name: 'Rully', 
    role: 'Lead Consultant',
    image: 'https://picsum.photos/id/1012/200/200', 
    bio: 'Specialist in AMDAL and environmental law compliance for large-scale industrial projects.' 
  },
  { 
    id: 'heri', 
    name: 'Heri', 
    role: 'Technical Manager',
    image: 'https://picsum.photos/id/1025/200/200', 
    bio: 'Expert in technical engineering for waste management systems and emissions control.' 
  },
  { 
    id: 'ilham', 
    name: 'IB Ilham Malik', 
    role: 'Urban Planner',
    image: 'https://picsum.photos/id/1062/200/200', 
    bio: 'Specializing in urban planning, transportation (ANDALALIN), and regional development.' 
  },
];

export const INDUSTRIES: ProjectCategory[] = [
  {
    title: 'Industry',
    description: 'Industrial Compliance & Operational Excellence. End-to-end licensing for manufacturing and estates.',
    image: 'https://picsum.photos/id/1076/600/400'
  },
  {
    title: 'Plant Palm',
    description: 'Sustainable Plantation & Agribusiness. Securing permits while implementing biodiversity conservation.',
    image: 'https://picsum.photos/id/1032/600/400'
  },
  {
    title: 'Mining',
    description: 'Responsible Mining & Natural Resource Management. Lifecycle support from exploration to reclamation.',
    image: 'https://picsum.photos/id/1033/600/400'
  },
  {
    title: 'Real Estate',
    description: 'Green Property Development & Urban Planning. Streamlining permits for residential and mixed-use projects.',
    image: 'https://picsum.photos/id/1031/600/400'
  },
  {
    title: 'Government',
    description: 'Strategic Public Sector Partnerships. High-level consultancy for policies (KLHS) and spatial planning.',
    image: 'https://picsum.photos/id/1047/600/400'
  },
];

export const WORK_CULTURE_5R = [
  { jp: 'Seiri', id: 'Ringkas', desc: 'Separate necessary from unnecessary items. Remove unused items for efficiency.' },
  { jp: 'Seiton', id: 'Rapi', desc: 'Organize items so they are easy to find, use, and return. Label clearly.' },
  { jp: 'Seiso', id: 'Resik', desc: 'Keep the workplace clean from dirt, dust, and odors.' },
  { jp: 'Seiketsu', id: 'Rawat', desc: 'Maintain the high standards of Ringkas, Rapi, and Resik consistently.' },
  { jp: 'Shitsuke', id: 'Rajin', desc: 'Discipline oneself to perform the previous 4R consistently without being asked.' },
];

export const FAQS: FaqItem[] = [
  { question: 'How to Apply?', answer: 'You can apply for the job position simply by filling the form on the job vacancy page, or you can send an email according to which company you want to apply to.' },
  { question: 'Is it open for undergraduate or fresh graduates?', answer: 'You can check the minimum requirements on each job vacancy page.' },
  { question: 'Any contact for more information?', answer: 'Yes! You can contact us via Whatsapp 0821-8715-6060 or via Email hr@saptacorp.com' },
];

export const JOBS: JobVacancy[] = [
  { 
    id: '1', 
    title: 'Environmental Consultant', 
    type: 'Full-time', 
    location: 'Palembang', 
    description: 'Assist in drafting environmental impact assessments (AMDAL, UKL-UPL).',
    requirements: ['S1 Environmental Engineering/Biology', 'Fresh graduates welcome', 'Strong writing skills']
  },
  { 
    id: '2', 
    title: 'Lab Technician', 
    type: 'Full-time', 
    location: 'Palembang', 
    description: 'Perform laboratory testing for water and air quality samples.',
    requirements: ['D3/S1 Chemistry', 'Experience with AAS/Spectrophotometer is a plus', 'Detail oriented']
  },
];