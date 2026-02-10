import { Dog, Home, MessageCircle, Menu, X } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToForm = () => {
    const formSection = document.getElementById("contact-form");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsMobileMenuOpen(false);
  };

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => handleNavigate("home")}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="bg-primary p-2 rounded-full">
              <Dog className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="text-left">
              <h1 className="text-foreground">Melissa Munoz</h1>
              <p className="text-muted-foreground text-sm">Educatrice Cinofila</p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => handleNavigate("home")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                currentPage === "home"
                  ? "text-foreground"
                  : "text-foreground hover:bg-secondary"
              }`}
              style={currentPage === "home" ? { backgroundColor: "#F8CBBD" } : {}}
            >
              <Home className="w-5 h-5" />
              <span>Home</span>
            </button>
            <button
              onClick={() => handleNavigate("educazione")}
              className={`px-4 py-2 rounded-lg transition-colors ${
                currentPage === "educazione"
                  ? "text-foreground"
                  : "text-foreground hover:bg-secondary"
              }`}
              style={currentPage === "educazione" ? { backgroundColor: "#F8CBBD" } : {}}
            >
              Educazione
            </button>
            <button
              onClick={() => handleNavigate("dogdance")}
              className={`px-4 py-2 rounded-lg transition-colors ${
                currentPage === "dogdance"
                  ? "text-foreground"
                  : "text-foreground hover:bg-secondary"
              }`}
              style={currentPage === "dogdance" ? { backgroundColor: "#F8CBBD" } : {}}
            >
              Dog Dance
            </button>
            
            {/* CTA Button - Desktop */}
            {(currentPage === "educazione" || currentPage === "dogdance" || currentPage === "home") && (
              <button
                onClick={scrollToForm}
                className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2 shadow-lg"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Contattami</span>
              </button>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-foreground hover:bg-secondary rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-2">
              <button
                onClick={() => handleNavigate("home")}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                  currentPage === "home"
                    ? "text-foreground hover:bg-secondary"
                    : "text-foreground hover:bg-secondary"
                }`}
                style={currentPage === "home" ? { backgroundColor: "#F8CBBD" } : {}}
              >
                <Home className="w-5 h-5" />
                <span>Home</span>
              </button>
              <button
                onClick={() => handleNavigate("educazione")}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                  currentPage === "educazione"
                    ? "text-foreground hover:bg-secondary"
                    : "text-foreground hover:bg-secondary"
                }`}
                style={currentPage === "educazione" ? { backgroundColor: "#F8CBBD" } : {}}
              >
                <span>Educazione</span>
              </button>
              <button
                onClick={() => handleNavigate("dogdance")}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                  currentPage === "dogdance"
                    ? "text-foreground hover:bg-secondary"
                    : "text-foreground hover:bg-secondary"
                }`}
                style={currentPage === "dogdance" ? { backgroundColor: "#F8CBBD" } : {}}
              >
                <span>Dog Dance</span>
              </button>
              
              {/* CTA Button - Mobile */}
              {(currentPage === "educazione" || currentPage === "dogdance" || currentPage === "home") && (
                <button
                  onClick={scrollToForm}
                  className="bg-primary text-primary-foreground px-4 py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-lg mt-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Contattami</span>
                </button>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}