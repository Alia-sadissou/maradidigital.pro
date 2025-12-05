import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import emailjs from '@emailjs/browser';
import Airtable from 'airtable';

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    whatsapp: '',
    activity: '',
    location: '',
    wantWebsite: 'oui',
    howKnown: ''
  });

  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Données du formulaire:', formData);
    
    try {
      // Initialize Airtable with API key from environment variables
      const base = new Airtable({ apiKey: import.meta.env.VITE_AIRTABLE_API_KEY }).base(
        import.meta.env.VITE_AIRTABLE_BASE_ID
      );

      // Save to Airtable first
      await base(import.meta.env.VITE_AIRTABLE_TABLE_NAME).create([
        {
          fields: {
            'Nom Complet': formData.fullName,
            'Numéro WhatsApp': formData.whatsapp,
            'Activité': formData.activity,
            'Lieu': formData.location,
            'Site vitrine': formData.wantWebsite,
            'Comment': formData.howKnown || 'Non spécifié',
            'Date': new Date().toISOString().split('T')[0]
          }
        }
      ]);

      // Envoyer l'email avec EmailJS
      const templateParams = {
        to_email: 'sadissalia24@gmail.com',
        from_name: formData.fullName,
        whatsapp: formData.whatsapp,
        activity: formData.activity,
        location: formData.location,
        want_website: formData.wantWebsite,
        how_known: formData.howKnown || 'Non spécifié',
        submission_date: new Date().toLocaleString('fr-FR')
      };

      await emailjs.send(
        'service_w7u8k6s', // À remplacer par votre Service ID EmailJS
        'template_fpe7xhe', // À remplacer par votre Template ID EmailJS
        templateParams,
        'irphfIel2zv2arV9Z' // À remplacer par votre clé publique EmailJS
      );

      toast({
        title: "✅ Inscription enregistrée !",
        description: "Nous vous contacterons très bientôt pour démarrer votre transformation digitale.",
      });

      // Reset form
      setFormData({
        fullName: '',
        whatsapp: '',
        activity: '',
        location: '',
        wantWebsite: 'oui',
        howKnown: ''
      });
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement:', error);
      toast({
        title: "⚠️ Erreur",
        description: "Une erreur s'est produite lors de l'enregistrement. Veuillez réessayer.",
        variant: "destructive"
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="inscription" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-maradi-blue mb-6">
               Formulaire d'inscription
            </h2>
            <p className="text-xl text-gray-600">
              Rejoignez la révolution digitale de Maradi ! Remplissez ce formulaire pour commencer votre transformation.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-maradi-blue font-semibold mb-2">
                  Nom complet *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maradi-orange focus:border-transparent transition-all duration-300"
                  placeholder="Votre nom et prénom"
                />
              </div>

              <div>
                <label className="block text-maradi-blue font-semibold mb-2">
                  Numéro WhatsApp *
                </label>
                <input
                  type="tel"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maradi-orange focus:border-transparent transition-all duration-300"
                  placeholder="+227 XX XX XX XX"
                />
              </div>

              <div>
                <label className="block text-maradi-blue font-semibold mb-2">
                  Activité *
                </label>
                <input
                  type="text"
                  name="activity"
                  value={formData.activity}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maradi-orange focus:border-transparent transition-all duration-300"
                  placeholder="Ex: Vente de tissus, Coiffure, Restaurant..."
                />
              </div>

              <div>
                <label className="block text-maradi-blue font-semibold mb-2">
                  Lieu (Marché / Quartier) *
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maradi-orange focus:border-transparent transition-all duration-300"
                  placeholder="Ex: Grand Marché, Sabon Gari, Dan Kassari..."
                />
              </div>

              <div>
                <label className="block text-maradi-blue font-semibold mb-2">
                  Souhaitez-vous un site vitrine ? *
                </label>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="wantWebsite"
                      value="oui"
                      checked={formData.wantWebsite === 'oui'}
                      onChange={handleChange}
                      className="mr-2 text-maradi-orange focus:ring-maradi-orange"
                    />
                    ✅ Oui
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="wantWebsite"
                      value="non"
                      checked={formData.wantWebsite === 'non'}
                      onChange={handleChange}
                      className="mr-2 text-maradi-orange focus:ring-maradi-orange"
                    />
                    ❌ Non
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-maradi-blue font-semibold mb-2">
                  Comment avez-vous connu le projet ?
                </label>
                <textarea
                  name="howKnown"
                  value={formData.howKnown}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maradi-orange focus:border-transparent transition-all duration-300"
                  placeholder="Ex: Réseaux sociaux, bouche à oreille, radio..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-maradi-orange hover:bg-orange-600 text-white py-4 px-8 rounded-lg text-lg font-semibold transform hover:scale-105 transition-all duration-300 hover:shadow-lg animate-bounce"
              >
                 Je m'inscris maintenant
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;