import image_ce04dc2c4a23c8500b54e38bc9e5ee3629f33c54 from 'figma:asset/ce04dc2c4a23c8500b54e38bc9e5ee3629f33c54.png';
import { Music, Sparkles, MessageCircle, ArrowDown, CheckCircle2, Heart, Trophy, Shield, Clock } from "lucide-react";
import { ContactForm } from "./ContactForm";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function DogDancePage() {
  const scrollToForm = () => {
    const formSection = document.getElementById("contact-form");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen">
      {/* ATTENTION - Hero Section ottimizzato per conversione */}
      <section className="relative bg-gradient-to-b from-secondary to-background py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-primary text-primary-foreground px-4 py-2 rounded-full mb-6">
                <span className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Lezione di Prova Gratuita
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight">
                Trasforma il Tuo Cane in una Star della Danza! 💃🐕✨
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Scopri la Dog Dance: l'attività più divertente e creativa per rafforzare 
                il legame con il tuo cane. Crea coreografie spettacolari a ritmo di musica!
              </p>
              
              {/* CTA primario */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button
                  onClick={scrollToForm}
                  className="bg-primary text-primary-foreground px-8 py-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-xl text-lg"
                >
                  <MessageCircle className="w-6 h-6" />
                  <span>Prenota Lezione di Prova Gratuita</span>
                </button>
                <button
                  onClick={scrollToForm}
                  className="border-2 border-primary text-primary px-8 py-4 rounded-lg hover:bg-primary/5 transition-colors flex items-center justify-center gap-2"
                >
                  <span>Scopri di Più</span>
                  <ArrowDown className="w-5 h-5" />
                </button>
              </div>

              {/* Trust indicators */}
              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>Adatta a Tutti i Cani</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>Divertimento Garantito</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>In Persona o Online</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src={image_ce04dc2c4a23c8500b54e38bc9e5ee3629f33c54}
                  alt="Dog dance con Melissa"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTEREST - Perché scegliere la Dog Dance */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">Perché la Dog Dance è Speciale?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Non è solo addestramento, è un modo unico di connettersi con il tuo cane
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Music className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-2">Divertimento Puro</h3>
              <p className="text-muted-foreground">
                Tu e il tuo cane vi divertirete come mai prima d'ora!
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-2">Legame Fortissimo</h3>
              <p className="text-muted-foreground">
                La sincronizzazione crea una connessione unica
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-2">Stimolazione Mentale</h3>
              <p className="text-muted-foreground">
                Mantiene la mente del tuo cane attiva e felice
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-2">Esibizioni Wow</h3>
              <p className="text-muted-foreground">
                Crea spettacoli che lasceranno tutti a bocca aperta
              </p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-xl mb-6 max-w-3xl mx-auto">
              <strong className="text-foreground">La Dog Dance è perfetta se:</strong> 
              <span className="text-muted-foreground"> cerchi un'attività stimolante, vuoi rafforzare 
              il vostro legame in modo creativo, o semplicemente desideri provare qualcosa di 
              nuovo e spettacolare insieme al tuo cane!</span>
            </p>
            <button
              onClick={scrollToForm}
              className="bg-primary text-primary-foreground px-8 py-4 rounded-lg hover:opacity-90 transition-opacity inline-flex items-center gap-2 shadow-lg"
            >
              <span>Prenota la Tua Lezione di Prova</span>
              <MessageCircle className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* INTEREST - Cosa Imparerai */}
      <section className="py-16 sm:py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">Cosa Imparerai nel Percorso</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Dalle basi ai tricks avanzati, ti guiderò passo dopo passo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-3">Movimenti Base</h3>
              <p className="text-muted-foreground leading-relaxed">
                Slalom tra le gambe, giri su se stesso, camminata all'indietro 
                e altri movimenti fondamentali sincronizzati con la musica.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-3">Tricks Spettacolari</h3>
              <p className="text-muted-foreground leading-relaxed">
                Salti coordinati, rotazioni, "moonwalk" canino, e movimenti 
                che stupiranno amici e familiari.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-3">Sincronizzazione Perfetta</h3>
              <p className="text-muted-foreground leading-relaxed">
                Imparerai a muoverti in perfetta armonia con il tuo cane, 
                creando una vera magia sul ritmo della musica.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-3">Coreografie Personalizzate</h3>
              <p className="text-muted-foreground leading-relaxed">
                Creiamo insieme routine uniche che valorizzano le caratteristiche 
                del tuo cane e riflettono il vostro stile personale.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-3">Presenza Scenica</h3>
              <p className="text-muted-foreground leading-relaxed">
                Ti preparerò per esibizioni e competizioni, lavorando su 
                espressività, precisione e gestione dell'emozione.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-3">Adatto a Tutti</h3>
              <p className="text-muted-foreground leading-relaxed">
                Non importa l'età o la razza del tuo cane. La dog dance si 
                adatta a ogni binomio, dal cucciolo al cane senior!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DESIRE - Testimonianze */}
      {/*
      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">Storie di Successo dalla Pista</h2>
            <p className="text-xl text-muted-foreground">
              Guarda cosa hanno raggiunto i miei studenti in pochi mesi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="text-primary text-xl">★</span>
                ))}
              </div>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                "In <strong className="text-foreground">3 mesi</strong> dalla prima lezione, 
                io e Bella abbiamo fatto la nostra prima esibizione! Non avrei mai pensato 
                che potessimo fare cose così belle insieme. Melissa è magica!"
              </p>
              <p className="text-foreground">— Elena e Bella (Cocker Spaniel)</p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="text-primary text-xl">★</span>
                ))}
              </div>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                "Oscar era un cane <strong className="text-foreground">iperattivo</strong> e 
                difficile da gestire. La dog dance è stata la soluzione perfetta: ora è 
                concentrato, felice e ci divertiamo tantissimo!"
              </p>
              <p className="text-foreground">— Andrea e Oscar (Jack Russell)</p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="text-primary text-xl">★</span>
                ))}
              </div>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                "Abbiamo <strong className="text-foreground">vinto il primo concorso</strong> 
                grazie alla preparazione di Melissa! È un'insegnante paziente, creativa e 
                super appassionata. Top!"
              </p>
              <p className="text-foreground">— Chiara e Zeus (Pastore Australiano)</p>
            </div>
          </div> */}

          {/* Stats */}
      {/*
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl sm:text-5xl text-primary mb-2">50+</div>
              <p className="text-muted-foreground">Coreografie Create</p>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl text-primary mb-2">100%</div>
              <p className="text-muted-foreground">Soddisfazione</p>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl text-primary mb-2">15+</div>
              <p className="text-muted-foreground">Esibizioni</p>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl text-primary mb-2">3-6</div>
              <p className="text-muted-foreground">Mesi al Primo Show</p>
            </div>
          </div>
        </div>
      </section> */}

      {/* Come Funziona - versione ridotta */}
      <section className="py-16 sm:py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">Come Funziona il Percorso</h2>
            <p className="text-xl text-muted-foreground">
              Un metodo progressivo che ti porta dalle basi alle esibizioni
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                1
              </div>
              <h3 className="mb-3">Lezione di Prova Gratuita</h3>
              <p className="text-muted-foreground leading-relaxed">
                Proviamo insieme i primi movimenti base e vediamo subito 
                quanto è divertente! Zero impegno, solo puro divertimento.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                2
              </div>
              <h3 className="mb-3">Costruiamo le Basi</h3>
              <p className="text-muted-foreground leading-relaxed">
                Lavoriamo su movimenti, timing e sincronizzazione. 
                Ogni lezione aggiungiamo nuovi tricks alla vostra routine.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                3
              </div>
              <h3 className="mb-3">Creiamo la Magia</h3>
              <p className="text-muted-foreground leading-relaxed">
                Sviluppiamo una coreografia completa su misura per voi. 
                Pronti per esibirvi o semplicemente stupire gli amici!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Livelli - versione semplificata */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">Per Ogni Livello di Esperienza</h2>
            <p className="text-xl text-muted-foreground">
              Dal principiante assoluto al binomio competitivo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-card rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🌟</div>
              <h3 className="text-xl mb-3">Base</h3>
              <p className="text-muted-foreground mb-4">
                Prime coreografie semplici
              </p>
              <p className="text-sm text-muted-foreground">
                Per chi inizia da zero
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 text-center hover:shadow-lg transition-shadow border-2 border-primary">
              <div className="text-4xl mb-4">⭐⭐</div>
              <h3 className="text-xl mb-3">Intermedio</h3>
              <p className="text-muted-foreground mb-4">
                Tricks avanzati e routine complete
              </p>
              <p className="text-sm text-muted-foreground">
                Per chi ha esperienza
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-xl mb-3">Competitivo</h3>
              <p className="text-muted-foreground mb-4">
                Preparazione esibizioni e gare
              </p>
              <p className="text-sm text-muted-foreground">
                Per chi vuole competere
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DESIRE - Urgenza e offerta */}
      {/*}
      <section className="py-16 sm:py-20 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary/5 border-2 border-primary rounded-2xl p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-primary/10 p-4 rounded-full">
                <Clock className="w-12 h-12 text-primary" />
              </div>
            </div>
            <h2 className="text-3xl mb-4">Offerta Speciale Nuovi Studenti</h2>
            <p className="text-xl text-muted-foreground mb-6">
              <strong className="text-foreground">Prima Lezione di Prova Completamente Gratuita</strong> 
              <br />
              + Video Tutorial Personalizzato per Praticare a Casa (Valore 35€)
            </p>
            <div className="bg-card rounded-lg p-6 mb-6 max-w-2xl mx-auto">
              <p className="text-muted-foreground mb-4">
                ✓ Senza impegno • ✓ In persona o online • ✓ Materiale incluso
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Importante:</strong> Per garantire la qualità delle lezioni, accetto 
                solo un numero limitato di nuovi binomi al mese. I posti si esauriscono velocemente!
              </p>
            </div>
            <button
              onClick={scrollToForm}
              className="bg-primary text-primary-foreground px-10 py-5 rounded-lg hover:opacity-90 transition-opacity inline-flex items-center gap-3 shadow-xl text-xl"
            >
              <MessageCircle className="w-6 h-6" />
              <span>Prenota la Tua Lezione Gratuita Ora</span>
            </button>
          </div>
        </div>
      </section>
      /*}

      {/* ACTION - Contact Form Section */}
      <section id="contact-form" className="py-16 sm:py-24 bg-background scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">Inizia la Tua Avventura di Dog Dance!</h2>
            <p className="text-xl text-muted-foreground">
              Compila il form qui sotto e ti ricontatterò entro 24 ore per organizzare 
              la tua prima lezione di prova gratuita! 🎵🐾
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
