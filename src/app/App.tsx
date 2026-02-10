import { useState } from "react";
import { Header } from "./components/Header";
import { HomePage } from "./components/HomePage";
import { EducazionePage } from "./components/EducazionePage";
import { DogDancePage } from "./components/DogDancePage";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={handleNavigate} />;
      case "educazione":
        return <EducazionePage />;
      case "dogdance":
        return <DogDancePage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main>{renderPage()}</main>
      
      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted-foreground mb-2">
            © 2026 Melissa Munoz - Educatrice Cinofila
          </p>
          <p className="text-muted-foreground text-sm">
            Costruiamo insieme una relazione felice con il tuo cane 🐾
          </p>
        </div>
      </footer>
    </div>
  );
}
