
import { useEffect, useState } from 'react';
import { User, Scissors, UtensilsCrossed, Laptop, Target } from 'lucide-react';

const TargetSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('cible');
      if (element) {
        const rect = element.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight && rect.bottom > 0;
        setIsVisible(isInView);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const targets = [
    { icon: User, text: "Commerçants des marchés", emoji: "" },
    { icon: Scissors, text: "Coiffeuses, esthéticiennes", emoji: "" },
    { icon: UtensilsCrossed, text: "Restaurateurs, vendeurs de jus ou plats", emoji: "" },
    { icon: Laptop, text: "Jeunes entrepreneurs / auto-entrepreneurs", emoji: "" },
    { icon: Target, text: "Toute personne qui veut exister sur Internet", emoji: "" }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="cible" className="py-20 bg-gradient-to-br from-maradi-orange/10 to-maradi-blue/10">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-maradi-blue mb-6">
             À qui s'adresse le projet ?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Notre cible : tous les acteurs économiques de Maradi qui veulent se digitaliser
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {targets.map((target, index) => (
            <div 
              key={index}
              className={`bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 ${
                isVisible ? 'animate-bounce-in' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center space-x-4">
                <div className="text-3xl animate-float">
                  {target.emoji}
                </div>
                <div className="bg-maradi-orange/10 w-12 h-12 rounded-full flex items-center justify-center">
                  <target.icon className="w-6 h-6 text-maradi-orange" />
                </div>
                <span className="font-semibold text-maradi-blue flex-1">
                  {target.text}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center transition-all duration-1000 delay-500 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <button 
            onClick={() => scrollToSection('inscription')}
            className="bg-maradi-orange hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold transform hover:scale-105 transition-all duration-300 hover:shadow-lg animate-bounce"
          >
            📥 Remplir le formulaire d'adhésion
          </button>
        </div>
      </div>
    </section>
  );
};

export default TargetSection;
