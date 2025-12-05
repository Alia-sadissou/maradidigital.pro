
import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <footer className="bg-maradi-blue text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-maradi-orange mb-6">
                 Maradi Digital Pro
              </h3>
              <p className="text-blue-100 leading-relaxed mb-6">
                Votre partenaire pour la transformation digitale à Maradi. 
                Ensemble, digitalisons l'économie locale !
              </p>
              <div className="space-y-2">
                <p className="flex items-center">
                  <span className="mr-2">📌</span>
                  Maradi – Niger
                </p>
                <p className="flex items-center">
                  <span className="mr-2">📞</span>
                  WhatsApp: +227 88 91 18 08
                </p>
                <p className="flex items-center">
                  <span className="mr-2">💳</span>
                  Paiement: +227 99 48 28 14
                </p>
                <p className="flex items-center">
                  <span className="mr-2">📧</span>
                  maradidigitalpro@gmail.com
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-6">Liens utiles</h4>
              <div className="space-y-3">
                <button 
                  onClick={() => scrollToSection('inscription')}
                  className="block text-blue-100 hover:text-maradi-orange transition-colors"
                >
                  📥 Formulaire d'inscription
                </button>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="block text-blue-100 hover:text-maradi-orange transition-colors"
                >
                  🔧 Nos services
                </button>
                <button 
                  onClick={() => scrollToSection('galerie')}
                  className="block text-blue-100 hover:text-maradi-orange transition-colors"
                >
                  📸 Galerie
                </button>
                <button 
                  onClick={() => scrollToSection('paiement')}
                  className="block text-blue-100 hover:text-maradi-orange transition-colors"
                >
                  💳 Paiement
                </button>
                <a href="#" className="block text-blue-100 hover:text-maradi-orange transition-colors">
                  📎 Plan du projet (PDF)
                </a>
                <a href="#" className="block text-blue-100 hover:text-maradi-orange transition-colors">
                  📁 Portfolio / Réalisations
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-6">Nos services</h4>
              <div className="space-y-3">
                <p className="text-blue-100">🛠️ Sites vitrines professionnels</p>
                <p className="text-blue-100">📲 Formation marketing digital</p>
                <p className="text-blue-100">📸 Shooting photo produits</p>
                <p className="text-blue-100">🎥 Sensibilisation influenceurs</p>
                <p className="text-blue-100">🤝 Partenariats numériques</p>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-6">🌐 Suivez-nous</h4>
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button className="bg-blue-600 hover:bg-blue-700 p-3 rounded-lg text-center transform hover:scale-105 transition-all duration-300">
                  <a href="https://facebook.com/maradiDigitalPro">Facebook</a>
                </button>
                <button className="bg-pink-600 hover:bg-pink-700 p-3 rounded-lg text-center transform hover:scale-105 transition-all duration-300">
                  <a href="https://instagram.com/maradi_digital_pro">Instagram</a>
                </button>
                <button className="bg-black hover:bg-gray-800 p-3 rounded-lg text-center transform hover:scale-105 transition-all duration-300">
                  <a href="https://www.tiktok.com/@maradi_digital_pro">Tiktok</a>
                </button>
                <button className="bg-blue-800 hover:bg-blue-900 p-3 rounded-lg text-center transform hover:scale-105 transition-all duration-300">
                  <a href="https://www.linkedin.com/in/alia-sadissou-86aa38210">LinkedIn</a>
                </button>
              </div>
              
              <div className="pt-4 border-t border-blue-600">
                <h5 className="font-semibold mb-2">Informations légales</h5>
                <a href="#" className="block text-blue-100 hover:text-maradi-orange transition-colors text-sm mb-1">
                  Mentions légales
                </a>
                <a href="#" className="block text-blue-100 hover:text-maradi-orange transition-colors text-sm mb-1">
                  Politique de confidentialité
                </a>
                <a href="#" className="block text-blue-100 hover:text-maradi-orange transition-colors text-sm">
                  Conditions d'utilisation
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-blue-600 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-blue-100 mb-4 md:mb-0">
                © 2024 Maradi Digital Pro. Tous droits réservés.
              </p>
              <p className="text-blue-100">
                🚀 Propulsé par l'innovation et la passion du développement local
              </p>
            </div>
          </div>
        </div>
      </footer>

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-maradi-orange hover:bg-orange-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 z-50 animate-bounce"
        >
          <ArrowUp className="w-6 h-6" />
        </button>
      )}
    </>
  );
};

export default Footer;
