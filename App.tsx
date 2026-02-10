import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, MapPin, Phone, Mail, Instagram, Linkedin, Youtube, CheckCircle, ChevronDown, Facebook } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { NAV_ITEMS, CORE_VALUES, SERVICES, EXPERTS, INDUSTRIES, WORK_CULTURE_5R, FAQS, JOBS } from './constants';
import { ServiceItem, TeamMember } from './types';

// --- Sub-Components ---

const SectionTitle = ({ title, subtitle, light = false }: { title: string, subtitle?: string, light?: boolean }) => (
  <div className="mb-12 text-center">
    <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${light ? 'text-white' : 'text-sapta-navy'}`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`max-w-2xl mx-auto ${light ? 'text-blue-100' : 'text-gray-600'}`}>
        {subtitle}
      </p>
    )}
    <div className={`h-1 w-24 mx-auto mt-4 ${light ? 'bg-sapta-lightBlue' : 'bg-sapta-red'}`}></div>
  </div>
);

const Modal = ({ isOpen, onClose, children }: { isOpen: boolean; onClose: () => void; children?: React.ReactNode }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden relative" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>
        {children}
      </div>
    </div>
  );
};

// --- Page Sections ---

const Home = ({ setView }: { setView: (view: string) => void }) => (
  <div className="animate-fade-in">
    {/* Hero Section */}
    <div className="relative h-screen min-h-[600px] flex items-center">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/1031/1920/1080" 
          alt="Sapta HQ" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-sapta-navy/80 mix-blend-multiply"></div>
      </div>
      
      <div className="container mx-auto px-4 z-10 relative text-white">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Environmental Intelligence <br/>
            <span className="text-sapta-lightBlue">by One-Step System</span>
          </h1>
          <div className="space-y-4 text-gray-200 text-lg md:text-xl mb-8">
            <p>
              Since 2017, Sapta Corporation has stood as a premier Environmental Consulting Firm in Indonesia. 
              We redefine the industry by integrating cutting-edge Environmental Intelligence with sustainable practices.
            </p>
          </div>
          <button 
            onClick={() => setView('about')}
            className="bg-sapta-red hover:bg-red-700 text-white font-semibold py-4 px-8 rounded-lg transition-all transform hover:translate-y-[-2px] shadow-lg flex items-center gap-2"
          >
            See Details <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  </div>
);

const About = () => {
  const [selectedExpert, setSelectedExpert] = useState<TeamMember | null>(null);

  return (
    <div className="py-20 bg-gray-50 animate-fade-in">
      <div className="container mx-auto px-4">
        <SectionTitle title="About Sapta Corporation" subtitle="Leading with Integrity, Innovating for Sustainability" />
        
        {/* Entities */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-sapta-navy">
            <h3 className="text-2xl font-bold text-sapta-navy mb-4">BioKimia Lingkungan</h3>
            <p className="text-gray-600">
              An entity of Sapta Corporation engaged in professional environmental consulting and mining services. 
              Delivering strategic solutions for complex regulatory frameworks.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-sapta-lightBlue">
            <h3 className="text-2xl font-bold text-sapta-navy mb-4">Superintendent Analytical International (SAI)</h3>
            <p className="text-gray-600">
              Specializing in environmental laboratory testing and geospatial mapping measurements. 
              Providing precise data for monitoring and compliance.
            </p>
          </div>
        </div>

        {/* Vision Mission */}
        <div className="bg-sapta-navy text-white rounded-2xl p-8 md:p-12 mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-sapta-lightBlue mb-4">OUR VISION</h3>
              <p className="text-lg leading-relaxed">
                To become a world-class public company (Tbk) providing leading environmental and geospatial solutions in Sumatra 
                that are integrated, accurate, and trusted.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-sapta-lightBlue mb-4">OUR MISSION</h3>
              <ul className="space-y-3">
                {[
                  "Provide precise lab data & surveys with latest tech.",
                  "Deliver adaptive consulting solutions for gov regulations.",
                  "Build strong HSE (K3) culture & anti-bribery integrity.",
                  "Develop local Palembang human resources to global standards."
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="text-sapta-red shrink-0 mt-1" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-center text-sapta-navy mb-8">CORE VALUES (S-A-P-T-A)</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {CORE_VALUES.map((val) => (
              <div key={val.letter} className="group bg-white p-6 rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-default">
                <div className="text-5xl font-black text-sapta-lightBlue mb-2 group-hover:text-sapta-red transition-colors">{val.letter}</div>
                <div className="font-bold text-sapta-navy text-lg mb-2">{val.word}</div>
                <p className="text-sm text-gray-500">{val.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Management & Expertise */}
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
               <img src="https://picsum.photos/id/1025/400/500" alt="Director" className="w-full h-64 object-cover" />
               <div className="p-6">
                 <h4 className="font-bold text-xl text-sapta-navy">Pandu Sapta Nugraha, S.Si., M.Si., C.EIA</h4>
                 <p className="text-sapta-red text-sm font-semibold mb-4">DIREKTUR</p>
                 <p className="text-gray-600 text-sm italic">"Environmental Intelligence is the key to unlocking sustainable value."</p>
               </div>
            </div>
          </div>
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-sapta-navy mb-6">Professional Expertise</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {EXPERTS.map((expert) => (
                <div 
                  key={expert.id} 
                  onClick={() => setSelectedExpert(expert)}
                  className="bg-white p-4 rounded-lg shadow cursor-pointer hover:bg-blue-50 transition-colors flex flex-col items-center text-center"
                >
                  <img src={expert.image} alt={expert.name} className="w-24 h-24 rounded-full mb-3 object-cover" />
                  <h5 className="font-bold text-sapta-navy text-sm">{expert.name}</h5>
                  <p className="text-xs text-gray-500 mt-1">{expert.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Expert Modal */}
      <Modal isOpen={!!selectedExpert} onClose={() => setSelectedExpert(null)}>
        {selectedExpert && (
          <div className="text-center p-6">
            <img src={selectedExpert.image} alt={selectedExpert.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-sapta-lightBlue" />
            <h3 className="text-xl font-bold text-sapta-navy">{selectedExpert.name}</h3>
            <p className="text-sapta-red font-medium mb-4">{selectedExpert.role}</p>
            <p className="text-gray-600 text-sm">{selectedExpert.bio}</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

const Services = () => {
  const [activeService, setActiveService] = useState<ServiceItem>(SERVICES[0]);

  return (
    <div className="py-20 bg-white animate-fade-in">
      <div className="container mx-auto px-4">
        <SectionTitle title="Our Professional Services" subtitle="Comprehensive solutions for environmental compliance and monitoring" />

        <div className="flex flex-col lg:flex-row gap-8 min-h-[600px]">
          {/* Menu */}
          <div className="lg:w-1/3 flex flex-col gap-2">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveService(service)}
                className={`text-left p-4 rounded-lg transition-all flex justify-between items-center group ${
                  activeService.id === service.id 
                    ? 'bg-sapta-navy text-white shadow-lg' 
                    : 'bg-gray-50 text-gray-700 hover:bg-blue-50'
                }`}
              >
                <span className="font-semibold">{service.title}</span>
                <ChevronRight size={16} className={`transition-transform ${activeService.id === service.id ? 'translate-x-1' : ''}`} />
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="lg:w-2/3">
             <div className="bg-gray-50 rounded-2xl p-6 h-full shadow-inner border border-gray-100 flex flex-col">
                <img 
                  src={activeService.image} 
                  alt={activeService.title} 
                  className="w-full h-64 object-cover rounded-xl mb-6 shadow-md"
                />
                <h3 className="text-2xl font-bold text-sapta-navy mb-2">{activeService.title}</h3>
                <p className="text-gray-600 mb-6">{activeService.description}</p>
                
                <div className="bg-white p-6 rounded-xl border border-gray-200 mt-auto">
                  <h4 className="font-bold text-sapta-lightBlue mb-3 uppercase text-sm tracking-wider">Service Scope</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeService.details.map((detail, idx) => (
                      <span key={idx} className="bg-blue-50 text-sapta-navy px-3 py-1 rounded-full text-sm font-medium">
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Growth = () => {
  const data = [
    { year: '2017', projects: 20 },
    { year: '2018', projects: 45 },
    { year: '2019', projects: 80 },
    { year: '2020', projects: 120 },
    { year: '2021', projects: 180 },
    { year: '2022', projects: 250 },
    { year: '2023', projects: 320 },
    { year: '2024', projects: 450 },
    { year: '2025', projects: 580 },
    { year: '2026', projects: 700 }, // Projected
  ];

  return (
    <div className="py-20 bg-gray-50 animate-fade-in">
      <div className="container mx-auto px-4">
        <SectionTitle title="Highlight Project & Growth" subtitle="Driving excellence and sustainable growth across industries" />

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          <div className="bg-sapta-navy text-white p-6 rounded-xl text-center">
            <div className="text-4xl font-bold text-sapta-lightBlue mb-1">8+</div>
            <div className="text-sm opacity-80">Years Experience</div>
          </div>
          <div className="bg-sapta-navy text-white p-6 rounded-xl text-center">
            <div className="text-4xl font-bold text-sapta-lightBlue mb-1">100+</div>
            <div className="text-sm opacity-80">Documents Finished</div>
          </div>
          <div className="bg-sapta-navy text-white p-6 rounded-xl text-center">
            <div className="text-4xl font-bold text-sapta-lightBlue mb-1">500+</div>
            <div className="text-sm opacity-80">Monitoring Projects</div>
          </div>
          <div className="bg-sapta-navy text-white p-6 rounded-xl text-center">
            <div className="text-4xl font-bold text-sapta-lightBlue mb-1">2026</div>
            <div className="text-sm opacity-80">Future Vision</div>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white p-8 rounded-xl shadow-lg mb-20">
          <h3 className="text-xl font-bold text-sapta-navy mb-6">Project Growth 2017-2026</h3>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000080', color: '#fff', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="projects" fill="#1E90FF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Industries List */}
        <div className="space-y-12">
          {INDUSTRIES.map((ind, idx) => (
            <div key={idx} className={`flex flex-col ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 items-center`}>
              <div className="md:w-1/2">
                <img src={ind.image} alt={ind.title} className="rounded-xl shadow-md w-full h-72 object-cover" />
              </div>
              <div className="md:w-1/2 space-y-4">
                <h3 className="text-2xl font-bold text-sapta-navy">{ind.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">{ind.description}</p>
                <div className="h-1 w-16 bg-sapta-red"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Career = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="py-20 bg-white animate-fade-in">
      <div className="container mx-auto px-4">
        <SectionTitle title="Career at Sapta" subtitle="Join our team and build a sustainable future together" />

        {/* Culture */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-center text-sapta-navy mb-10">Our Work Culture (5R)</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {WORK_CULTURE_5R.map((item) => (
              <div key={item.jp} className="bg-blue-50 p-6 rounded-lg text-center hover:bg-sapta-navy hover:text-white transition-colors group">
                <h4 className="text-xl font-bold mb-1">{item.jp}</h4>
                <div className="text-sm font-semibold text-sapta-red group-hover:text-sapta-lightBlue mb-3">({item.id})</div>
                <p className="text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Vacancies */}
          <div>
            <h3 className="text-2xl font-bold text-sapta-navy mb-6">Open Positions</h3>
            <div className="space-y-6">
              {JOBS.map((job) => (
                <div key={job.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold text-lg text-sapta-navy">{job.title}</h4>
                      <div className="flex gap-2 text-sm text-gray-500 mt-1">
                        <span>{job.type}</span>
                        <span>•</span>
                        <span>{job.location}</span>
                      </div>
                    </div>
                    <button className="bg-sapta-red text-white text-sm px-4 py-2 rounded-full hover:bg-red-700 transition-colors">
                      Apply
                    </button>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{job.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {job.requirements.map((req, i) => (
                      <span key={i} className="bg-gray-100 text-xs px-2 py-1 rounded text-gray-600">{req}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h3 className="text-2xl font-bold text-sapta-navy mb-6">FAQ</h3>
            <div className="space-y-4">
              {FAQS.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                  <button 
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full text-left p-4 bg-gray-50 font-semibold text-sapta-navy flex justify-between items-center hover:bg-blue-50"
                  >
                    {faq.question}
                    <ChevronDown size={16} className={`transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === index && (
                    <div className="p-4 bg-white text-gray-600 text-sm border-t border-gray-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Contact = () => {
  return (
    <div className="py-20 bg-gray-50 animate-fade-in">
      <div className="container mx-auto px-4">
        <SectionTitle title="Get In Touch" subtitle="We are ready to assist you with your environmental needs" />
        
        <div className="grid md:grid-cols-2 gap-12 bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8 md:p-12">
             <form className="space-y-6">
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                 <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sapta-lightBlue focus:outline-none" placeholder="Your Name" />
               </div>
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                 <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sapta-lightBlue focus:outline-none" placeholder="your@email.com" />
               </div>
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                 <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sapta-lightBlue focus:outline-none" placeholder="How can we help?"></textarea>
               </div>
               <button className="w-full bg-sapta-navy text-white font-bold py-3 rounded-lg hover:bg-blue-900 transition-colors">
                 Submit Message
               </button>
             </form>
          </div>
          <div className="bg-sapta-navy text-white p-8 md:p-12 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-sapta-lightBlue">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-sapta-red shrink-0" />
                  <p>Citra Land Ruko Ruby Elite Blok B9,<br/>Kota Palembang, Sumatera Selatan</p>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="text-sapta-red shrink-0" />
                  <p>0821-8715-6060</p>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="text-sapta-red shrink-0" />
                  <div className="text-sm">
                    <p>biokimialingkungan@saptacorp.com</p>
                    <p>sai@saptacorp.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-12">
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-sapta-red transition-colors"><Instagram size={20} /></a>
                <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-sapta-red transition-colors"><Linkedin size={20} /></a>
                <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-sapta-red transition-colors"><Facebook size={20} /></a>
                <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-sapta-red transition-colors"><Youtube size={20} /></a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Simple Map Placeholder */}
        <div className="mt-12 h-64 bg-gray-200 rounded-xl flex items-center justify-center text-gray-500">
           <div className="text-center">
             <MapPin size={48} className="mx-auto mb-2 opacity-50" />
             <p>Google Maps API Integration Here</p>
           </div>
        </div>
      </div>
    </div>
  );
};

const News = () => (
  <div className="py-20 bg-gray-50 animate-fade-in">
    <div className="container mx-auto px-4">
      <SectionTitle title="Latest News" subtitle="Updates on our activities and internal bonding" />
      <div className="grid md:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
            <img src={`https://picsum.photos/id/${10 + i}/600/400`} alt="News" className="w-full h-48 object-cover" />
            <div className="p-6">
              <span className="text-sapta-red text-xs font-bold uppercase tracking-wider">Company Activity</span>
              <h3 className="font-bold text-lg text-sapta-navy mt-2 mb-3">Sapta Corporation Internal Gathering 2025</h3>
              <p className="text-gray-600 text-sm mb-4">Building stronger bonds and aligning our vision for the upcoming year.</p>
              <button className="text-sapta-lightBlue font-semibold text-sm hover:underline">Read More &rarr;</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Gallery = () => (
  <div className="py-20 bg-white animate-fade-in">
    <div className="container mx-auto px-4">
      <SectionTitle title="Gallery" subtitle="Field documentation and office activities" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="aspect-square rounded-lg overflow-hidden group relative cursor-pointer">
            <img 
              src={`https://picsum.photos/id/${50 + i}/400/400`} 
              alt="Gallery" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold">
              View
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// --- Main App Component ---

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
  }, [currentView]);

  const renderView = () => {
    switch(currentView) {
      case 'home': return <Home setView={setCurrentView} />;
      case 'about': return <About />;
      case 'services': return <Services />;
      case 'growth': return <Growth />;
      case 'news': return <News />;
      case 'gallery': return <Gallery />;
      case 'career': return <Career />;
      case 'contact': return <Contact />;
      default: return <Home setView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div 
              className="flex items-center gap-2 cursor-pointer" 
              onClick={() => setCurrentView('home')}
            >
              <div className="bg-sapta-navy text-white p-2 rounded font-bold text-2xl tracking-tighter">
                Sapta<span className="text-sapta-red text-3xl">.</span>
              </div>
              <div className="hidden md:block leading-tight text-sapta-navy text-xs font-bold uppercase">
                Corporation
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex space-x-6">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`text-sm font-bold uppercase tracking-wide transition-colors ${
                    currentView === item.id 
                      ? 'text-sapta-red' 
                      : 'text-sapta-navy hover:text-sapta-lightBlue'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <div className="lg:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-sapta-navy p-2"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl">
            <div className="flex flex-col p-4 space-y-4">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`text-left font-bold uppercase p-2 rounded ${
                    currentView === item.id 
                      ? 'bg-blue-50 text-sapta-red' 
                      : 'text-sapta-navy'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {renderView()}
      </main>

      {/* Footer */}
      <footer className="bg-sapta-navy text-white pt-16 pb-8 border-t-4 border-sapta-red">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div>
              <div className="text-3xl font-bold mb-6">Sapta<span className="text-sapta-red">.</span> Corp</div>
              <p className="text-blue-200 text-sm leading-relaxed mb-6">
                Environmental Intelligence by One-Step System.
                Building a resilient and sustainable future through integrity and innovation.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3 text-sm text-blue-200">
                <li className="hover:text-white cursor-pointer" onClick={() => setCurrentView('about')}>About Us</li>
                <li className="hover:text-white cursor-pointer" onClick={() => setCurrentView('services')}>Services</li>
                <li className="hover:text-white cursor-pointer" onClick={() => setCurrentView('career')}>Careers</li>
                <li className="hover:text-white cursor-pointer" onClick={() => setCurrentView('contact')}>Contact</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Connect</h4>
              <div className="flex gap-4 mb-6">
                <Instagram className="cursor-pointer hover:text-sapta-red" />
                <Linkedin className="cursor-pointer hover:text-sapta-red" />
                <Youtube className="cursor-pointer hover:text-sapta-red" />
              </div>
              <p className="text-xs text-blue-300">
                Citra Land Ruko Ruby Elite Blok B9, Palembang
              </p>
            </div>
          </div>
          
          <div className="border-t border-blue-900 pt-8 text-center text-sm text-blue-300">
            &copy; Sapta Corporation 2026. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;