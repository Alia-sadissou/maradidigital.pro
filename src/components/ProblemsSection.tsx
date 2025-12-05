
import { useEffect, useState } from 'react';
import { Search, Monitor, GraduationCap, Wifi } from 'lucide-react';

const ProblemsSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('problemes');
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

  const problems = [
    {
      icon: Search,
      title: "Manque de visibilité en ligne",
      description: "Les commerçants peinent à être trouvés par leurs clients potentiels sur internet"
    },
    {
      icon: Monitor,
      title: "Faible utilisation des outils numériques",
      description: "Peu de maîtrise des plateformes digitales et des réseaux sociaux"
    },
    {
      icon: GraduationCap,
      title: "Absence de formation adaptée",
      description: "Manque de soutien et d'accompagnement dans la transformation digitale"
    },
    {
      icon: Wifi,
      title: "Accès limité au digital",
      description: "Difficultés d'accès à Internet et aux solutions de paiement en ligne"
    }
  ];

  return (
    <section id="problemes" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-maradi-blue mb-6">
            Quels sont les défis numériques à Maradi ?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Identifions ensemble les obstacles qui freinent le développement digital local
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className={`bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 ${
                isVisible ? 'animate-bounce-in' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="text-center">
                <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 animate-float">
                  <problem.icon className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-maradi-blue mb-4">
                  💢 {problem.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {problem.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemsSection;
