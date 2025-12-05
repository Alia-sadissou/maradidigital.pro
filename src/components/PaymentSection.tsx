
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { CreditCard, Smartphone, CheckCircle, Upload, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

const paymentSchema = z.object({
  fullName: z.string().min(2, 'Le nom complet est requis'),
  whatsappPhone: z.string().min(8, 'Numéro WhatsApp requis'),
  address: z.string().min(5, 'Adresse requise'),
  paymentObject: z.enum(['inscription', 'site-vitrine', 'soutien', 'autre'], {
    required_error: 'Veuillez sélectionner l\'objet du paiement',
  }),
  paymentObjectOther: z.string().optional(),
  amount: z.string().min(1, 'Montant requis'),
  customAmount: z.string().optional(),
  paymentMethod: z.enum(['mynita', 'amanata'], {
    required_error: 'Veuillez choisir un mode de paiement',
  }),
  paymentDate: z.string().min(1, 'Date de paiement requise'),
  proofFile: z.any().optional(),
});

type PaymentFormValues = z.infer<typeof paymentSchema>;

const PaymentSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const { toast } = useToast();

  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      fullName: '',
      whatsappPhone: '',
      address: '',
      amount: '',
      paymentDate: new Date().toISOString().split('T')[0],
    },
  });

  const { watch } = form;
  const paymentObject = watch('paymentObject');
  const selectedAmount = watch('amount');

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('paiement');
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

  const onSubmit = (data: PaymentFormValues) => {
    console.log('Payment form submitted:', data);
    toast({
      title: "Paiement confirmé !",
      description: "Votre demande de paiement a été enregistrée avec succès.",
    });
    setShowPaymentForm(false);
    form.reset();
  };

  return (
    <section id="paiement" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-maradi-blue mb-6">
             Soutenez le projet
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Payez votre inscription ou soutenez le développement digital de Maradi via MyNita ou AmanaTa
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          <div className={`bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 ${isVisible ? 'animate-bounce-in' : 'opacity-0'}`}>
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <img src="/lovable-uploads/c6b8f642-c397-4b51-a545-4c967f209c2f.png" alt="MyNITA" className="w-12 h-12 object-contain" />
              </div>
              <h3 className="text-2xl font-bold text-maradi-blue mb-4">MyNITA</h3>
              <div className="flex items-center justify-center mb-4">
                <Smartphone className="w-5 h-5 text-maradi-orange mr-2" />
                <span className="text-xl font-semibold text-maradi-blue">+227 99 48 28 14</span>
              </div>
              <p className="text-gray-600">Paiement mobile sécurisé</p>
            </div>
          </div>

          <div className={`bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 ${isVisible ? 'animate-bounce-in' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <div className="text-center">
              <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <img src="/lovable-uploads/016b597e-dcfa-495c-abc9-a44201489d11.png" alt="AmanaTa" className="w-12 h-12 object-contain" />
              </div>
              <h3 className="text-2xl font-bold text-maradi-blue mb-4">AmanaTa</h3>
              <div className="flex items-center justify-center mb-4">
                <Smartphone className="w-5 h-5 text-maradi-orange mr-2" />
                <span className="text-xl font-semibold text-maradi-blue">+227 99 48 28 14</span>
              </div>
              <p className="text-gray-600">Solution de paiement local</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button 
            onClick={() => setShowPaymentForm(true)}
            className="bg-maradi-orange hover:bg-orange-600 text-white px-12 py-4 rounded-full text-xl font-bold transform hover:scale-105 transition-all duration-300 animate-pulse-payment shadow-lg hover:shadow-xl"
          >
             Payer maintenant
          </Button>
        </div>

        <Dialog open={showPaymentForm} onOpenChange={setShowPaymentForm}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-maradi-blue text-center mb-4">
                 Formulaire de Paiement – Maradi Digital Pro
              </DialogTitle>
              <p className="text-center text-gray-600 mb-6">
                Merci de soutenir le projet Maradi Digital Pro ou de régler vos frais de participation.
              </p>
            </DialogHeader>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                {/* Informations personnelles */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-maradi-blue mb-4">📝 Informations personnelles</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nom complet</FormLabel>
                          <FormControl>
                            <Input placeholder="Votre nom complet" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="whatsappPhone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Téléphone WhatsApp</FormLabel>
                          <FormControl>
                            <Input placeholder="+227 XX XX XX XX" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem className="mt-4">
                        <FormLabel>Adresse (quartier/village)</FormLabel>
                        <FormControl>
                          <Input placeholder="Votre quartier ou village" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Objet du paiement */}
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-maradi-blue mb-4">💼 Objet du paiement</h3>
                  <FormField
                    control={form.control}
                    name="paymentObject"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="space-y-3"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="inscription" id="inscription" />
                              <label htmlFor="inscription" className="cursor-pointer">
                                Inscription au projet (formation & accompagnement)
                              </label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="site-vitrine" id="site-vitrine" />
                              <label htmlFor="site-vitrine" className="cursor-pointer">
                                Création de site vitrine
                              </label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="soutien" id="soutien" />
                              <label htmlFor="soutien" className="cursor-pointer">
                                Soutien volontaire au projet
                              </label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="autre" id="autre" />
                              <label htmlFor="autre" className="cursor-pointer">
                                Autre (précisez)
                              </label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {paymentObject === 'autre' && (
                    <FormField
                      control={form.control}
                      name="paymentObjectOther"
                      render={({ field }) => (
                        <FormItem className="mt-4">
                          <FormControl>
                            <Input placeholder="Précisez l'objet du paiement" {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  )}
                </div>

                {/* Montant */}
                <div className="bg-orange-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-maradi-blue mb-4">💰 Montant à payer</h3>
                  <FormField
                    control={form.control}
                    name="amount"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="space-y-3"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="2000" id="2000" />
                              <label htmlFor="2000" className="cursor-pointer">2 000 FCFA</label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="5000" id="5000" />
                              <label htmlFor="5000" className="cursor-pointer">5 000 FCFA</label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="10000" id="10000" />
                              <label htmlFor="10000" className="cursor-pointer">10 000 FCFA</label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="autre" id="autre-montant" />
                              <label htmlFor="autre-montant" className="cursor-pointer">Autre montant</label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {selectedAmount === 'autre' && (
                    <FormField
                      control={form.control}
                      name="customAmount"
                      render={({ field }) => (
                        <FormItem className="mt-4">
                          <FormControl>
                            <div className="flex items-center space-x-2">
                              <Input placeholder="Montant personnalisé" {...field} />
                              <span className="text-gray-600">FCFA</span>
                            </div>
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  )}
                </div>

                {/* Mode de paiement */}
                <div className="bg-green-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-maradi-blue mb-4">📲 Mode de paiement utilisé</h3>
                  <FormField
                    control={form.control}
                    name="paymentMethod"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="space-y-4"
                          >
                            <div className="flex items-center space-x-3 p-4 border rounded-lg">
                              <RadioGroupItem value="mynita" id="mynita" />
                              <label htmlFor="mynita" className="flex items-center space-x-3 cursor-pointer flex-1">
                                 <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                   <img src="/lovable-uploads/c6b8f642-c397-4b51-a545-4c967f209c2f.png" alt="MyNITA" className="w-8 h-8 object-contain" />
                                </div>
                                <div>
                                  <div className="font-semibold">MyNITA</div>
                                  <div className="text-sm text-gray-600">+227 99 48 28 14</div>
                                </div>
                              </label>
                            </div>
                            <div className="flex items-center space-x-3 p-4 border rounded-lg">
                              <RadioGroupItem value="amanata" id="amanata" />
                              <label htmlFor="amanata" className="flex items-center space-x-3 cursor-pointer flex-1">
                                 <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                                   <img src="/lovable-uploads/016b597e-dcfa-495c-abc9-a44201489d11.png" alt="AmanaTa" className="w-8 h-8 object-contain" />
                                </div>
                                <div>
                                  <div className="font-semibold">AmanaTa</div>
                                  <div className="text-sm text-gray-600">+227 99 48 28 14</div>
                                </div>
                              </label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Preuve de paiement et date */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-purple-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-maradi-blue mb-4">📄 Preuve de paiement</h3>
                    <FormField
                      control={form.control}
                      name="proofFile"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                              <p className="text-gray-600 mb-2">Téléversez votre reçu de paiement</p>
                              <Input
                                type="file"
                                accept="image/*,.pdf"
                                onChange={(e) => field.onChange(e.target.files?.[0])}
                                className="hidden"
                                id="file-upload"
                              />
                              <label
                                htmlFor="file-upload"
                                className="bg-maradi-blue text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-700 transition-colors"
                              >
                                 Choisir un fichier
                              </label>
                            </div>
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="bg-yellow-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-maradi-blue mb-4">📆 Date du paiement</h3>
                    <FormField
                      control={form.control}
                      name="paymentDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="relative">
                              <Input
                                type="date"
                                {...field}
                                className="pl-10"
                              />
                              <Calendar className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Bouton de validation */}
                <div className="text-center pt-6">
                  <Button
                    type="submit"
                    className="bg-maradi-orange hover:bg-orange-600 text-white px-12 py-4 rounded-full text-xl font-bold transform hover:scale-105 transition-all duration-300 animate-pulse shadow-lg hover:shadow-xl"
                  >
                    ✔️ Confirmer mon paiement
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default PaymentSection;
