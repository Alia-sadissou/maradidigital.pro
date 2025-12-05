
import { useEffect, useState } from 'react';
import { ExternalLink, Eye, GraduationCap, Folder } from 'lucide-react';

const ServicesSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('services');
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

  const services = [
    {
      icon: ExternalLink,
      title: "Création de site vitrine",
      description: "Un mini site pour présenter votre activité 24h/24",
      buttonText: " Voir démo",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: GraduationCap,
      title: "Formation express",
      description: "Apprenez à vendre sur WhatsApp, Facebook, TikTok",
      buttonText: " Je m'inscris",
      color: "from-green-500 to-green-600"
    },
    {
      icon: Folder,
      title: "Pack visuel pro",
      description: "Bannières, flyers, photos produits",
      buttonText: " Voir portfolio",
      color: "from-purple-500 to-purple-600"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
             Nos Services
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Des services clés en main pour booster votre présence digitale
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                isVisible ? 'animate-bounce-in' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-90`}></div>
              <div className="relative p-8 text-center">
                <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 animate-float">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">
                   {service.title}
                </h3>
                <p className="text-white/90 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <button className="bg-white text-gray-900 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 group-hover:animate-bounce">
                  {service.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
