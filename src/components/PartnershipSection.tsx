
import { useEffect, useState } from 'react';
import { Building, Heart, Users, Handshake } from 'lucide-react';

const PartnershipSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('partenariat');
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

  return (
    <section id="partenariat" className="py-20 bg-gradient-to-br from-maradi-blue to-blue-900 text-white">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
             Appel à partenariat
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Institutions, ONG, Mairies... Rejoignez l'impact et soutenez la transformation digitale de Maradi
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className={`text-center transition-all duration-1000 ${isVisible ? 'animate-bounce-in' : 'opacity-0'}`}>
            <div className="bg-white/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-float">
              <Heart className="w-10 h-10 text-maradi-orange" />
            </div>
            <h3 className="text-xl font-bold mb-4"> Soutenir la digitalisation locale</h3>
            <p className="text-blue-100 leading-relaxed">
              Contribuez au développement économique numérique de votre région
            </p>
          </div>

          <div className={`text-center transition-all duration-1000 delay-200 ${isVisible ? 'animate-bounce-in' : 'opacity-0'}`}>
            <div className="bg-white/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-float">
              <Building className="w-10 h-10 text-maradi-orange" />
            </div>
            <h3 className="text-xl font-bold mb-4"> Offrir des formations sponsorisées</h3>
            <p className="text-blue-100 leading-relaxed">
              Financez la formation digitale des commerçants et entrepreneurs locaux
            </p>
          </div>

          <div className={`text-center transition-all duration-1000 delay-400 ${isVisible ? 'animate-bounce-in' : 'opacity-0'}`}>
            <div className="bg-white/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-float">
              <Users className="w-10 h-10 text-maradi-orange" />
            </div>
            <h3 className="text-xl font-bold mb-4"> Mobiliser des ressources humaines</h3>
            <p className="text-blue-100 leading-relaxed">
              Mettez à disposition vos équipes pour accompagner le projet
            </p>
          </div>
        </div>

        <div className={`text-center transition-all duration-1000 delay-600 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <button className="bg-maradi-orange hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold transform hover:scale-105 transition-all duration-300 hover:shadow-lg">
             Devenir partenaire
          </button>
        </div>
      </div>
    </section>
  );
};

export default PartnershipSection;
