import image_4b34d46ac5a42b7646a48feef6d165dae8a6f2ae from 'figma:asset/4b34d46ac5a42b7646a48feef6d165dae8a6f2ae.png';
import image_ea895d2b4db96e003a0ecb7c24f66b8535be16b5 from 'figma:asset/ea895d2b4db96e003a0ecb7c24f66b8535be16b5.png';
import image_094935d0e6d729a38b31df6e1b07f420a6b5adf2 from 'figma:asset/094935d0e6d729a38b31df6e1b07f420a6b5adf2.png';
import image_133bbb965962504699d56c7542cbb50d4064ac02 from 'figma:asset/133bbb965962504699d56c7542cbb50d4064ac02.png';
import { Heart, Video, MapPin, Sparkles, ArrowRight, MessageCircle } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ContactForm } from "./ContactForm";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const scrollToForm = () => {
    const formSection = document.getElementById("contact-form");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-secondary to-background py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Educatrice Cinofila Certificata
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-6">
                Ciao! Sono Melissa Munoz
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Aiuto te e il tuo cane a costruire una relazione armoniosa e divertente 
                attraverso l'educazione cinofila e la dog dance. Ogni cane ha un potenziale 
                unico, e insieme possiamo farlo brillare! 🐕✨
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={scrollToForm}
                  className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2 shadow-lg"
                >
                  <MessageCircle className="w-5 h-5" />
                  Contattami Ora
                </button>
                <button
                  onClick={() => onNavigate("educazione")}
                  className="bg-card text-foreground border border-border px-6 py-3 rounded-lg hover:bg-secondary transition-colors flex items-center gap-2"
                >
                  Scopri l'Educazione
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => onNavigate("dogdance")}
                  className="bg-card text-foreground border border-border px-6 py-3 rounded-lg hover:bg-secondary transition-colors flex items-center gap-2"
                >
                  Scopri la Dog Dance
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src={image_133bbb965962504699d56c7542cbb50d4064ac02}
                  alt="Melissa con un cane"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-lg border border-border">
                <div className="flex items-center gap-3">
                  <Heart className="w-8 h-8 text-primary" />
                  <div>
                    <p className="text-2xl">100+</p>
                    <p className="text-muted-foreground text-sm">Cani Felici</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">Chi Sono</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              La mia passione per i cani e il loro benessere mi ha portato a diventare 
              un'educatrice cinofila professionale specializzata in metodi positivi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-3">La Mia Filosofia</h3>
              <p className="text-muted-foreground leading-relaxed">
                Credo nell'educazione basata sul rinforzo positivo e sulla comprensione reciproca. 
                Ogni cane è unico e merita un approccio personalizzato che rispetti la sua natura 
                e il suo ritmo di apprendimento.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-3">La Mia Esperienza</h3>
              <p className="text-muted-foreground leading-relaxed">
                Con anni di esperienza nell'educazione cinofila e nella dog dance, ho aiutato 
                centinaia di cani e loro proprietari a costruire relazioni più forti e divertenti. 
                La mia specialità è rendere l'apprendimento un gioco!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 sm:py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">I Miei Servizi</h2>
            <p className="text-xl text-muted-foreground">
              Scegli il percorso più adatto a te e al tuo cane
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Educazione Card */}
            <div className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="aspect-video relative">
                <ImageWithFallback
                  src={image_094935d0e6d729a38b31df6e1b07f420a6b5adf2}
                  alt="Educazione cinofila"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl mb-4">Educazione Cinofila</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Percorsi personalizzati per insegnare al tuo cane i comandi base, gestire 
                  comportamenti indesiderati e migliorare la comunicazione tra voi. 
                  Perfetto per cuccioli e cani adulti!
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary text-xs">✓</span>
                    </div>
                    <span className="text-muted-foreground">Comandi di base (seduto, resta, vieni...)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary text-xs">✓</span>
                    </div>
                    <span className="text-muted-foreground">Gestione del comportamento</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary text-xs">✓</span>
                    </div>
                    <span className="text-muted-foreground">Socializzazione</span>
                  </li>
                </ul>
                <button
                  onClick={() => onNavigate("educazione")}
                  className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  Scopri di più
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Dog Dance Card */}
            <div className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="aspect-video relative">
                <ImageWithFallback
                  src={image_4b34d46ac5a42b7646a48feef6d165dae8a6f2ae}
                  alt="Dog dance"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl mb-4">Dog Dance</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Un'attività divertente e creativa che combina musica, movimento e addestramento! 
                  Crea coreografie uniche con il tuo cane e rafforza il vostro legame in modo giocoso.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary text-xs">✓</span>
                    </div>
                    <span className="text-muted-foreground">Coreografie personalizzate</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary text-xs">✓</span>
                    </div>
                    <span className="text-muted-foreground">Tricks e movimenti avanzati</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary text-xs">✓</span>
                    </div>
                    <span className="text-muted-foreground">Preparazione per esibizioni</span>
                  </li>
                </ul>
                <button
                  onClick={() => onNavigate("dogdance")}
                  className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  Scopri di più
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modalità Section */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">Scegli Come Iniziare</h2>
            <p className="text-xl text-muted-foreground">
              Offro sessioni sia in persona che online, per adattarmi alle tue esigenze
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-card border border-border rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="mb-3">Sessioni in Persona</h3>
              <p className="text-muted-foreground leading-relaxed">
                Lavoro direttamente con te e il tuo cane in un ambiente familiare 
                o in uno spazio adatto all'addestramento. Ideale per un'esperienza 
                hands-on completa.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Video className="w-8 h-8 text-primary" />
              </div>
              <h3 className="mb-3">Sessioni Online</h3>
              <p className="text-muted-foreground leading-relaxed">
                Consulenze e lezioni tramite videochiamata, perfette se preferisci 
                la comodità di casa tua o hai difficoltà a spostarti. Altrettanto 
                efficaci e personalizzate!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl mb-6">
            Pronto a Iniziare il Viaggio?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contattami per una prima consulenza gratuita e scopriamo insieme 
            quale percorso è più adatto a te e al tuo cane! 🐾
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => onNavigate("educazione")}
              className="bg-card text-foreground px-6 py-3 rounded-lg hover:bg-background transition-colors"
            >
              Educazione Cinofila
            </button>
            <button
              onClick={() => onNavigate("dogdance")}
              className="bg-card text-foreground px-6 py-3 rounded-lg hover:bg-background transition-colors"
            >
              Dog Dance
            </button>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact-form" className="py-16 sm:py-24 bg-secondary scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">Contattami Ora</h2>
            <p className="text-xl text-muted-foreground">
              Compila il form qui sotto e ti ricontatterò entro 24 ore per organizzare 
              la tua prima consulenza gratuita! 🐾
            </p>
          </div>
          <ContactForm />
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>🔒 I tuoi dati sono al sicuro e non verranno mai condivisi con terzi</p>
          </div>
        </div>
      </section>
    </div>
  );
}