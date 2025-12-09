import React, { useState } from 'react';
import { BookingSystem } from './components/BookingSystem';
import { ChatAssistant } from './components/ChatAssistant';
import { Menu, X, Phone, MapPin, Mail, Instagram, Linkedin, User, Calendar, Laptop, ClipboardCheck, Users, Mic } from 'lucide-react';

const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-700">
      
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md z-40 border-b border-brand-secondary/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('home')}>
              <span className="text-3xl font-serif font-bold text-brand-primary">Monick Castro</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {['Home', 'Sobre', 'Serviços', 'Agendar'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase() === 'home' ? 'home' : item.toLowerCase() === 'agendar' ? 'booking' : item.toLowerCase())}
                  className={`text-sm font-medium transition-colors hover:text-brand-primary ${activeSection === item.toLowerCase() ? 'text-brand-primary' : 'text-gray-600'}`}
                >
                  {item}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('booking')}
                className="bg-brand-primary text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-brand-dark transition-all shadow-md hover:shadow-lg"
              >
                Agendar Consulta
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-600 p-2">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {['Home', 'Sobre', 'Serviços'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase() === 'home' ? 'home' : item.toLowerCase())}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-brand-primary hover:bg-brand-light rounded-md"
                >
                  {item}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('booking')}
                className="w-full mt-4 bg-brand-primary text-white px-3 py-3 rounded-md font-bold"
              >
                Agendar Consulta
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-12 lg:pt-32 lg:pb-24 bg-gradient-to-br from-brand-light via-white to-brand-light relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-primary/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left space-y-8 animate-fadeIn">
              <div className="inline-block px-4 py-1.5 rounded-full bg-brand-secondary/20 text-brand-primary text-sm font-bold tracking-wide mb-2">
                PSICOLOGIA CLÍNICA & BEM-ESTAR
              </div>
              <h1 className="text-4xl lg:text-6xl font-serif font-bold text-gray-900 leading-tight">
                Especialista em <span className="text-brand-primary">Terapia Cognitivo-Comportamental</span>.
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Atendimento profissional on-line, avaliações psicológicas e desenvolvimento humano através de treinamentos e palestras.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => scrollToSection('booking')}
                  className="px-8 py-4 bg-brand-primary text-white rounded-full font-bold text-lg hover:bg-brand-dark transition-all shadow-lg shadow-brand-primary/30 transform hover:-translate-y-1"
                >
                  Agendar Sessão
                </button>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="px-8 py-4 bg-white text-gray-700 border-2 border-gray-200 rounded-full font-bold text-lg hover:border-brand-primary hover:text-brand-primary transition-all"
                >
                  Conheça a Monick
                </button>
              </div>
            </div>
            
            {/* Image Placeholder */}
            <div className="flex-1 w-full max-w-md lg:max-w-full relative">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] bg-gray-200">
                <img 
                  src="https://picsum.photos/800/1000?grayscale" 
                  alt="Monick Castro" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-brand-primary/10"></div>
              </div>
              {/* Floating Card */}
              <div className="absolute bottom-8 -left-8 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block border-l-4 border-brand-secondary">
                <div className="flex items-center gap-4 mb-2">
                  <div className="bg-green-100 p-2 rounded-full">
                    <User className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">CRP 17/4895</p>
                    <p className="text-xs text-gray-500">Psicóloga Clínica</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="serviços" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-brand-primary mb-4">Serviços Oferecidos</h2>
            <p className="text-gray-600 text-lg">Soluções completas em psicologia, do atendimento clínico ao desenvolvimento corporativo.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Psicoterapia On-line",
                desc: "Atendimento clínico especializado em TCC no conforto e segurança da sua casa.",
                icon: <Laptop className="w-8 h-8 text-brand-primary" />
              },
              {
                title: "Avaliação Psicológica",
                desc: "Processos de avaliação psicológica realizados de forma remota com total rigor técnico.",
                icon: <ClipboardCheck className="w-8 h-8 text-brand-primary" />
              },
              {
                title: "Treinamentos",
                desc: "Capacitação e desenvolvimento de habilidades comportamentais para grupos e empresas.",
                icon: <Users className="w-8 h-8 text-brand-primary" />
              },
              {
                title: "Palestras",
                desc: "Conteúdo educativo e inspirador sobre saúde mental, bem-estar e comportamento.",
                icon: <Mic className="w-8 h-8 text-brand-primary" />
              }
            ].map((service, idx) => (
              <div key={idx} className="bg-brand-light/30 p-8 rounded-2xl hover:bg-brand-light transition-colors group border border-transparent hover:border-brand-secondary/30">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center shadow-md mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 font-serif">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                  {service.desc}
                </p>
                <button onClick={() => scrollToSection('booking')} className="text-brand-primary font-bold text-sm hover:underline">
                  Saiba mais &rarr;
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
             <div className="w-full md:w-1/2">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-xl relative">
                  <img src="https://picsum.photos/800/800" alt="Consultório" className="object-cover w-full h-full" />
                  <div className="absolute inset-0 bg-brand-primary/20 mix-blend-multiply"></div>
                </div>
             </div>
             <div className="w-full md:w-1/2 space-y-6">
                <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-800">Sobre Monick Castro</h2>
                <div className="h-1 w-20 bg-brand-secondary"></div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Psicóloga clínica inscrita no <strong>CRP 17/4895</strong>, especialista em <strong>Terapia Cognitivo-Comportamental (TCC)</strong>.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Dedico minha atuação profissional a promover saúde mental e qualidade de vida através de uma prática baseada em evidências, ética e acolhimento humano, seja no consultório on-line, em avaliações ou através da educação em palestras e treinamentos.
                </p>
                <ul className="space-y-3 pt-4">
                  {['Especialista em Terapia Cognitivo-Comportamental', 'Atendimento On-line para todo o Brasil', 'CRP Ativo 17/4895'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                      <div className="w-2 h-2 rounded-full bg-brand-primary"></div>
                      {item}
                    </li>
                  ))}
                </ul>
             </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-24 bg-white relative">
        <div className="absolute top-0 w-full h-1/2 bg-brand-light/50 -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-brand-primary mb-4">Agende ou Entre em Contato</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Selecione o serviço desejado abaixo. Para Treinamentos e Palestras, o agendamento servirá como uma solicitação de orçamento/contato.
            </p>
          </div>

          <BookingSystem />
          
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <span className="text-2xl font-serif font-bold text-brand-secondary mb-6 block">Monick Castro</span>
              <p className="text-gray-400 max-w-sm mb-6">
                Psicologia clínica com ética e especialização em TCC. Transformando vidas através do autoconhecimento e desenvolvimento humano.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-brand-primary transition-colors"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-brand-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
                <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-brand-primary transition-colors"><Mail className="w-5 h-5" /></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6 text-brand-secondary">Contato</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-brand-primary mt-1" />
                  <span>(11) 99999-9999</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-brand-primary mt-1" />
                  <span>contato@monickcastro.com.br</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-primary mt-1" />
                  <span>Atendimento On-line</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-brand-secondary">Links Rápidos</h4>
              <ul className="space-y-3 text-gray-400">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-brand-secondary transition-colors">Início</button></li>
                <li><button onClick={() => scrollToSection('sobre')} className="hover:text-brand-secondary transition-colors">Sobre Mim</button></li>
                <li><button onClick={() => scrollToSection('serviços')} className="hover:text-brand-secondary transition-colors">Serviços</button></li>
                <li><button onClick={() => scrollToSection('booking')} className="hover:text-brand-secondary transition-colors">Agendamento</button></li>
                <li><a href="#" className="hover:text-brand-secondary transition-colors">Política de Privacidade</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Clínica Monick Castro. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Chat Widget */}
      <ChatAssistant />
    </div>
  );
};

export default App;