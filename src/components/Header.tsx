import { forwardRef, useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = forwardRef<HTMLElement>((_, ref) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ["home", "sobre", "servicos", "diferenciais", "depoimentos", "contato"];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Bloquear scroll quando menu mobile está aberto
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const navLinks = [
    { href: "#home", label: "Início", id: "home" },
    { href: "#sobre", label: "Sobre", id: "sobre" },
    { href: "#servicos", label: "Serviços", id: "servicos" },
    { href: "#diferenciais", label: "Diferenciais", id: "diferenciais" },
    { href: "#depoimentos", label: "Depoimentos", id: "depoimentos" },
    { href: "#contato", label: "Contato", id: "contato" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <header
        ref={ref}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? "bg-card/98 backdrop-blur-lg border-b border-border shadow-lg py-2" 
            : "bg-transparent border-b border-transparent py-4"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Logo */}
            <a 
              href="#home" 
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#home");
              }}
              className="flex items-center gap-3 group"
            >
              <div className={`w-10 h-10 flex items-center justify-center transition-all duration-400 group-hover:scale-110 ${
                isScrolled ? "bg-primary" : "bg-card/15 backdrop-blur-md border border-card/20"
              }`}>
                <span className={`font-bold text-xl transition-colors duration-300 ${
                  isScrolled ? "text-primary-foreground" : "text-card"
                }`}>E</span>
              </div>
              <div className="flex flex-col">
                <span className={`font-serif text-xl font-bold leading-none transition-colors duration-300 ${
                  isScrolled ? "text-foreground" : "text-card"
                }`}>
                  Empresa Pro
                </span>
                <span className={`text-[10px] uppercase tracking-wider transition-colors duration-300 ${
                  isScrolled ? "text-muted-foreground" : "text-card/60"
                }`}>
                  Consultoria
                </span>
              </div>
            </a>

            {/* Nav Desktop */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    isScrolled 
                      ? activeSection === link.id
                        ? "text-secondary"
                        : "text-muted-foreground hover:text-foreground"
                      : activeSection === link.id
                        ? "text-card"
                        : "text-card/70 hover:text-card"
                  }`}
                >
                  {link.label}
                  <span 
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-secondary transition-all duration-300 ${
                      activeSection === link.id ? "w-6" : "w-0"
                    }`}
                  />
                </button>
              ))}
            </nav>

            {/* CTA Desktop */}
            <div className="hidden lg:flex items-center gap-4">
              <a 
                href="tel:+551134567890" 
                className={`flex items-center gap-2 text-sm font-medium transition-colors duration-300 ${
                  isScrolled ? "text-muted-foreground hover:text-foreground" : "text-card/70 hover:text-card"
                }`}
              >
                <Phone className="w-4 h-4" />
                (11) 3456-7890
              </a>
              <Button
                variant={isScrolled ? "default" : "secondary"}
                onClick={() => scrollToSection("#contato")}
                className="transition-all duration-300 hover:scale-105"
              >
                Solicitar Proposta
              </Button>
            </div>

            {/* Menu Mobile Button */}
            <button
              className={`lg:hidden p-2.5 transition-colors duration-300 ${
                isScrolled ? "text-foreground" : "text-card"
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isMenuOpen}
            >
              <div className="relative w-6 h-6">
                <Menu 
                  className={`w-6 h-6 absolute inset-0 transition-all duration-300 ${
                    isMenuOpen ? "opacity-0 rotate-180 scale-50" : "opacity-100 rotate-0 scale-100"
                  }`} 
                />
                <X 
                  className={`w-6 h-6 absolute inset-0 transition-all duration-300 ${
                    isMenuOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-180 scale-50"
                  }`} 
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-foreground/90 backdrop-blur-md"
          onClick={() => setIsMenuOpen(false)}
        />
        
        {/* Menu Content */}
        <nav className={`absolute right-0 top-0 h-full w-full max-w-sm bg-card shadow-2xl transition-transform duration-500 ease-out ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}>
          <div className="flex flex-col h-full pt-24 pb-8 px-8">
            <div className="flex-1 space-y-1">
              {navLinks.map((link, index) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className={`block w-full text-left text-xl font-medium py-4 border-b border-border transition-all duration-300 ${
                    activeSection === link.id
                      ? "text-secondary"
                      : "text-foreground hover:text-secondary hover:pl-2"
                  }`}
                  style={{ 
                    transitionDelay: isMenuOpen ? `${index * 50 + 100}ms` : "0ms",
                    opacity: isMenuOpen ? 1 : 0,
                    transform: isMenuOpen ? "translateX(0)" : "translateX(20px)"
                  }}
                >
                  {link.label}
                </button>
              ))}
            </div>
            
            <div 
              className="space-y-4 pt-8"
              style={{ 
                transitionDelay: isMenuOpen ? "400ms" : "0ms",
                opacity: isMenuOpen ? 1 : 0,
                transform: isMenuOpen ? "translateY(0)" : "translateY(20px)"
              }}
            >
              <a 
                href="tel:+551134567890" 
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Phone className="w-5 h-5" />
                (11) 3456-7890
              </a>
              <Button
                variant="default"
                className="w-full h-12 text-base"
                onClick={() => scrollToSection("#contato")}
              >
                Solicitar Proposta
              </Button>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
});

Header.displayName = "Header";

export default Header;
