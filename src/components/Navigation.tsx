
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showServicesDropdown, setShowServicesDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const services = [
    { name: "Sites vitrines", description: "Créez votre présence en ligne 24h/24" },
    { name: "Formation WhatsApp", description: "Vendez efficacement sur les réseaux" },
    { name: "Pack visuel", description: "Photos et designs professionnels" },
    { name: "Accompagnement", description: "Support personnalisé continu" }
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <img 
              src="/lovable-uploads/b179ab79-ad57-4753-b7d5-afb5bd7a400d.png" 
              alt="Maradi Digital Pro Logo" 
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="text-xl font-bold text-maradi-orange">
              Maradi Digital Pro
            </div>
          </div>
          
          <div className="hidden md:flex space-x-6 items-center">
            <button onClick={() => scrollToSection('home')} className="text-maradi-blue hover:text-maradi-orange transition-colors">
              Accueil
            </button>
            
            <div className="relative group">
              <button 
                onMouseEnter={() => setShowServicesDropdown(true)}
                onMouseLeave={() => setShowServicesDropdown(false)}
                className="flex items-center text-maradi-blue hover:text-maradi-orange transition-colors"
              >
                Nos services <ChevronDown className="ml-1 w-4 h-4" />
              </button>
              
              {showServicesDropdown && (
                <div 
                  className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border z-50 animate-fade-in"
                  onMouseEnter={() => setShowServicesDropdown(true)}
                  onMouseLeave={() => setShowServicesDropdown(false)}
                >
                  {services.map((service, index) => (
                    <div key={index} className="p-4 hover:bg-gray-50 border-b last:border-b-0">
                      <h4 className="font-semibold text-maradi-blue">{service.name}</h4>
                      <p className="text-sm text-gray-600">{service.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button onClick={() => scrollToSection('inscription')} className="text-maradi-blue hover:text-maradi-orange transition-colors">
              S'inscrire au projet
            </button>
            <button onClick={() => scrollToSection('galerie')} className="text-maradi-blue hover:text-maradi-orange transition-colors">
              Galerie
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-maradi-blue hover:text-maradi-orange transition-colors">
              Contact
            </button>
          </div>

          <button 
            className="md:hidden text-maradi-blue"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t animate-fade-in">
            <div className="py-4 space-y-2">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left px-4 py-2 text-maradi-blue hover:bg-gray-100">
                Accueil
              </button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-left px-4 py-2 text-maradi-blue hover:bg-gray-100">
                Nos services
              </button>
              <button onClick={() => scrollToSection('inscription')} className="block w-full text-left px-4 py-2 text-maradi-blue hover:bg-gray-100">
                S'inscrire au projet
              </button>
              <button onClick={() => scrollToSection('galerie')} className="block w-full text-left px-4 py-2 text-maradi-blue hover:bg-gray-100">
                Galerie
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-2 text-maradi-blue hover:bg-gray-100">
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
