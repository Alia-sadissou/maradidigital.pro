
import { useEffect, useState } from 'react';
import { Globe, BookOpen, Camera, Users, Handshake } from 'lucide-react';

const SolutionsSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('solutions');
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

  const solutions = [
    {
      icon: Globe,
      title: "Sites vitrines professionnels",
      description: "Création de sites web modernes et responsives pour présenter votre activité",
      emoji: ""
    },
    {
      icon: BookOpen,
      title: "Formation pratique en marketing digital",
      description: "Apprentissage des techniques de vente sur les réseaux sociaux",
      emoji: ""
    },
    {
      icon: Camera,
      title: "Shooting photo de produits",
      description: "Photos professionnelles pour valoriser vos produits en ligne",
      emoji: ""
    },
    {
      icon: Users,
      title: "Sensibilisation via influenceurs locaux",
      description: "Collaboration avec des personnalités locales pour amplifier votre visibilité",
      emoji: ""
    },
    {
      icon: Handshake,
      title: "Partenariats numériques",
      description: "Mise en relation avec des plateformes et réseaux sociaux adaptés",
      emoji: ""
    }
  ];

  return (
    <section id="solutions" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-maradi-blue mb-6">
            Nos Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Des solutions concrètes pour transformer votre présence digitale
          </p>
          
          {/* Bannière alternative orange */}
          <div className="mb-12">
            <img 
              src="/lovable-uploads/75c85c6d-1332-48e7-99fb-e45b39757aa5.png" 
              alt="Bannière Maradi Digital Pro" 
              className="w-full max-w-4xl mx-auto rounded-2xl shadow-lg"
            />
          </div>
          
          <button className="bg-maradi-orange hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transform hover:scale-105 transition-all duration-300">
            Voir des exemples de vitrines
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div 
              key={index}
              className={`bg-gradient-to-br from-blue-50 to-orange-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 ${
                isVisible ? 'animate-bounce-in' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="text-center">
                <div className="text-4xl mb-4 animate-float">
                  {solution.emoji}
                </div>
                <div className="bg-maradi-orange/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <solution.icon className="w-8 h-8 text-maradi-orange" />
                </div>
                <h3 className="text-xl font-bold text-maradi-blue mb-4">
                  {solution.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {solution.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
