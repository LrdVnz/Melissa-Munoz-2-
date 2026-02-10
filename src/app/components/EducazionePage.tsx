import image_094935d0e6d729a38b31df6e1b07f420a6b5adf2 from 'figma:asset/094935d0e6d729a38b31df6e1b07f420a6b5adf2.png';
import { CheckCircle2, AlertCircle, Shield, Clock, MessageCircle, ArrowDown } from "lucide-react";
import { ContactForm } from "./ContactForm";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function EducazionePage() {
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
                  Prima Consulenza Gratuita
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight">
                Il Tuo Cane Tira al Guinzaglio? Abbaia Troppo? Non Ti Ascolta?
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Trasforma il comportamento del tuo cane in sole 4-6 settimane con 
                un metodo gentile e comprovato. Senza sgridate, senza stress.
              </p>
              
              {/* CTA primario */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button
                  onClick={scrollToForm}
                  className="bg-primary text-primary-foreground px-8 py-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-xl text-lg"
                >
                  <MessageCircle className="w-6 h-6" />
                  <span>Richiedi Consulenza Gratuita</span>
                </button>
                <button
                  onClick={scrollToForm}
                  className="border-2 border-primary text-primary px-8 py-4 rounded-lg hover:bg-primary/5 transition-colors flex items-center justify-center gap-2"
                >
                  <span>Scopri Come Funziona</span>
                  <ArrowDown className="w-5 h-5" />
                </button>
              </div>

              {/* Trust indicators */}
              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>100+ Cani Educati</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>Metodi Certificati</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>Solo Rinforzo Positivo</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src={image_094935d0e6d729a38b31df6e1b07f420a6b5adf2}
                  alt="Educazione cinofila con risultati"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTEREST - Problemi che risolviamo */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">Ti Suona Familiare?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Questi sono i problemi più comuni che risolvo ogni giorno
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
            <div className="bg-card border-2 border-destructive/20 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <h3 className="mb-2 text-foreground">Tira Costantemente al Guinzaglio</h3>
                  <p className="text-muted-foreground">
                    Le passeggiate sono diventate una lotta. Ti ritrovi trascinato 
                    invece di goderti il tempo insieme al tuo cane.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border-2 border-destructive/20 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <h3 className="mb-2 text-foreground">Abbaia a Tutto e Tutti</h3>
                  <p className="text-muted-foreground">
                    Altri cani, campanello, rumori... l'abbaiare eccessivo crea stress 
                    per te, il tuo cane e i vicini.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border-2 border-destructive/20 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <h3 className="mb-2 text-foreground">Non Ascolta i Comandi</h3>
                  <p className="text-muted-foreground">
                    "Vieni", "seduto", "resta"... sembra che il tuo cane non capisca 
                    o semplicemente ti ignori completamente.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border-2 border-destructive/20 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <h3 className="mb-2 text-foreground">Ansia da Separazione</h3>
                  <p className="text-muted-foreground">
                    Quando esci di casa, il tuo cane distrugge oggetti, abbaia o 
                    mostra segni evidenti di stress e disagio.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-xl mb-6">
              <strong className="text-foreground">La buona notizia?</strong> 
              <span className="text-muted-foreground"> Tutti questi problemi sono risolvibili con il giusto approccio.</span>
            </p>
            <button
              onClick={scrollToForm}
              className="bg-primary text-primary-foreground px-8 py-4 rounded-lg hover:opacity-90 transition-opacity inline-flex items-center gap-2 shadow-lg"
            >
              <span>Inizia Ora la Trasformazione</span>
              <MessageCircle className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* INTEREST - Cosa otterrai */}
      <section className="py-16 sm:py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">Cosa Otterrai con il Mio Metodo</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Risultati concreti e misurabili che trasformeranno la vostra convivenza
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-3">Passeggiate Piacevoli</h3>
              <p className="text-muted-foreground leading-relaxed">
                Il tuo cane camminerà al tuo fianco senza tirare. Finalmente potrai 
                goderti le passeggiate insieme in relax
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-3">Obbedienza Affidabile</h3>
              <p className="text-muted-foreground leading-relaxed">
                Comandi che funzionano davvero. Il tuo cane risponderà prontamente 
                a "vieni", "seduto", "resta" e altri comandi essenziali.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-3">Comportamenti Corretti</h3>
              <p className="text-muted-foreground leading-relaxed">
                Stop ad abbaiare eccessivo, saltare addosso alle persone, 
                distruggere oggetti e altri comportamenti problematici.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-3">Cane Sereno e Felice</h3>
              <p className="text-muted-foreground leading-relaxed">
                Un cane equilibrato e rilassato che sa cosa ci si aspetta da lui. 
                Meno stress per entrambi.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-3">Fiducia e Legame</h3>
              <p className="text-muted-foreground leading-relaxed">
                Una relazione basata sulla comunicazione chiara e il rispetto 
                reciproco, non sulla paura o la dominanza.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-3">Competenze per Sempre</h3>
              <p className="text-muted-foreground leading-relaxed">
                Imparerai tecniche che potrai usare per tutta la vita del tuo cane 
                e con eventuali futuri cani.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DESIRE - Testimonianze con risultati specifici */}
      {/*
      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">Risultati Reali da Clienti Reali</h2>
            <p className="text-xl text-muted-foreground">
              Ecco cosa hanno ottenuto i miei clienti in poche settimane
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
                "Stiamo terminando un corso di educazione base e Melissa è stata
                molto brava.
                Attenta e professionale, sempre chiara e disponibile nelle spiegazioni.
                Tanti suggerimenti, molto empatica. Ci siamo trovati benissimo."
              </p>
              <p className="text-foreground">— Nadia</p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="text-primary text-xl">★</span>
                ))}
              </div>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                "Melissa è una ragazza con una sensibilità speciale, una passione rara da trovare e una grande professionalità!
                La consiglio vivamente per qualsiasi attività vogliate intraprendere con il vostro cane 🥰"
              </p>
              <p className="text-foreground">— Belinda</p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="text-primary text-xl">★</span>
                ))}
              </div>
              <p className="text-muted-foreground mb-4 leading-relaxed">
              "ho conosciuto Melissa un anno e mezzo fa, è una ragazza super è molto brava nel suo lavoro, con lei abbiamo fatto hooper e lo faremo ancora insieme a Milu' e Azzurra. ha, un grande talento e io l'avevo vista subito.. 
                poi è carinissima è stata molto gentile ad accompagnarmi a prendere Azzurra 🥰😁😋"
              </p>
              <p className="text-foreground">— Katia </p>
            </div>
          </div>

         */} {/* Stats */}
        {/*
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl sm:text-5xl text-primary mb-2">100+</div>
              <p className="text-muted-foreground">Cani Educati</p>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl text-primary mb-2">4-6</div>
              <p className="text-muted-foreground">Settimane in Media</p>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl text-primary mb-2">98%</div>
              <p className="text-muted-foreground">Clienti Soddisfatti</p>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl text-primary mb-2">5+ anni</div>
              <p className="text-muted-foreground">Di Esperienza</p>
            </div>
          </div>
        </div>
      </section> */}

      {/* Come Funziona - versione ridotta */}
      <section className="py-16 sm:py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">Il Percorso in 3 Semplici Passi</h2>
            <p className="text-xl text-muted-foreground">
              Un metodo collaudato che porta risultati concreti
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                1
              </div>
              <h3 className="mb-3">Consulenza Gratuita</h3>
              <p className="text-muted-foreground leading-relaxed">
                Valutiamo insieme il tuo cane e i tuoi obiettivi. Nessun impegno, 
                solo una chiacchierata per capire come aiutarti.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                2
              </div>
              <h3 className="mb-3">Piano Personalizzato</h3>
              <p className="text-muted-foreground leading-relaxed">
                Creo un programma su misura per il tuo cane, che potrai seguire 
                in persona o comodamente online.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                3
              </div>
              <h3 className="mb-3">Risultati Garantiti</h3>
              <p className="text-muted-foreground leading-relaxed">
                In 4-6 settimane vedrai cambiamenti significativi. Con il mio 
                supporto continuo, il successo è assicurato.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DESIRE - Garanzie e urgenza */}
      {/*
      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary/5 border-2 border-primary rounded-2xl p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-primary/10 p-4 rounded-full">
                <Clock className="w-12 h-12 text-primary" />
              </div>
            </div>
            <h2 className="text-3xl mb-4">Offerta Esclusiva per Nuovi Clienti</h2>
            <p className="text-xl text-muted-foreground mb-6">
              <strong className="text-foreground">Prima Consulenza Completamente Gratuita</strong> 
              <br />
              + Piano Personalizzato Incluso (Valore 50€)
            </p>
            <div className="bg-card rounded-lg p-6 mb-6 max-w-2xl mx-auto">
              <p className="text-muted-foreground mb-4">
                ✓ Senza impegno • ✓ In persona o online • ✓ Durata 30-45 minuti
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Nota:</strong> Accetto solo un numero limitato di nuovi clienti al mese 
                per garantire la massima attenzione a ciascun binomio cane-proprietario.
              </p>
            </div>
            <button
              onClick={scrollToForm}
              className="bg-primary text-primary-foreground px-10 py-5 rounded-lg hover:opacity-90 transition-opacity inline-flex items-center gap-3 shadow-xl text-xl"
            >
              <MessageCircle className="w-6 h-6" />
              <span>Prenota la Tua Consulenza Gratuita</span>
            </button>
          </div>
        </div>
      </section>
      */}

      {/* ACTION - Contact Form Section */}
      <section id="contact-form" className="py-16 sm:py-24 bg-secondary scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">Inizia Oggi il Cambiamento</h2>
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
