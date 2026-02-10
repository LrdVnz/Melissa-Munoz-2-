import { useState } from "react";
import { Send } from "lucide-react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefono: "",
    modalita: "in-persona",
    messaggio: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        nome: "",
        email: "",
        telefono: "",
        modalita: "in-persona",
        messaggio: "",
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (submitted) {
    return (
      <div className="bg-primary/10 border border-primary rounded-lg p-8 text-center">
        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
          <Send className="w-8 h-8 text-primary-foreground" />
        </div>
        <h3 className="text-foreground mb-2">Grazie per avermi contattato!</h3>
        <p className="text-muted-foreground">
          Ti risponderò al più presto per organizzare la prima sessione con il tuo amico a quattro zampe! 🐾
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-card border border-border rounded-lg p-6 sm:p-8 space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="nome" className="block text-foreground mb-2">
            Nome *
          </label>
          <input
            type="text"
            id="nome"
            name="nome"
            required
            value={formData.nome}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-shadow"
            placeholder="Il tuo nome"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-foreground mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-shadow"
            placeholder="tua@email.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="telefono" className="block text-foreground mb-2">
            Telefono *
          </label>
          <input
            type="tel"
            id="telefono"
            name="telefono"
            required
            value={formData.telefono}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-shadow"
            placeholder="+39 123 456 7890"
          />
        </div>

        <div>
          <label htmlFor="modalita" className="block text-foreground mb-2">
            Modalità *
          </label>
          <select
            id="modalita"
            name="modalita"
            value={formData.modalita}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-shadow"
          >
            <option value="in-persona">In persona</option>
            <option value="videochiamata">Videochiamata</option>
            <option value="entrambe">Entrambe le opzioni</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="messaggio" className="block text-foreground mb-2">
          Messaggio
        </label>
        <textarea
          id="messaggio"
          name="messaggio"
          value={formData.messaggio}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-shadow resize-none"
          placeholder="Raccontami del tuo cane e cosa vorresti imparare insieme..."
        />
      </div>

      <button
        type="submit"
        className="w-full bg-primary text-primary-foreground px-6 py-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
      >
        <Send className="w-5 h-5" />
        <span>Invia Richiesta</span>
      </button>
    </form>
  );
}
