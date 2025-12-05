
import { useEffect, useState } from 'react';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Banner Background */}
      <div className="absolute inset-0">
        <img 
          src="/lovable-uploads/203f6127-02ab-4f01-976f-189a5acb197a.png" 
          alt="Maradi Digital Pro Banner" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-maradi-blue/80 via-maradi-blue/70 to-maradi-orange/60"></div>
      </div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? 'animate-bounce-in' : 'opacity-0'}`}>
          <div className="flex items-center justify-center gap-6 mb-6">
            <img 
              src="/lovable-uploads/d6e23070-7930-4f0d-82b0-03ce0f8bb35d.png" 
              alt="Maradi Digital Pro Logo" 
              className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 object-contain"
            />
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white">
            <span className="text-maradi-orange">Maradi</span> Digital Pro
            </h1>
          </div>
        </div>
        
        <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`}>
          <h2 className="text-2xl md:text-4xl text-maradi-orange mb-4 font-bold">
            Votre commerce dans l'ère du numérique
          </h2>
          <p className="text-xl md:text-2xl text-white mb-12 max-w-4xl mx-auto leading-relaxed">
            Formations – Sites vitrines – Accompagnement
          </p>
        </div>

        <div className={`flex flex-col md:flex-row gap-6 justify-center items-center transition-all duration-1000 delay-500 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <button 
            onClick={() => scrollToSection('contact')}
            className="bg-maradi-orange hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold transform hover:scale-105 transition-all duration-300 hover:shadow-lg animate-float"
          >
             Nous contacter
          </button>
          
          <button 
            onClick={() => scrollToSection('inscription')}
            className="bg-transparent border-2 border-maradi-orange text-maradi-orange hover:bg-maradi-orange hover:text-white px-8 py-4 rounded-full text-lg font-semibold transform hover:scale-105 transition-all duration-300"
          >
             Je m'inscris
          </button>
          
          <button 
            onClick={() => scrollToSection('solutions')}
            className="bg-white text-maradi-blue hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-semibold transform hover:scale-105 transition-all duration-300 hover:shadow-lg"
          >
             En savoir plus
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
