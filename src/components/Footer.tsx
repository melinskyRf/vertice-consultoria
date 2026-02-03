import { forwardRef, useState, useEffect } from "react";
import { Linkedin, Instagram, Facebook, ArrowUp, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const Footer = forwardRef<HTMLElement>((_, ref) => {
  const { toast } = useToast();
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollButton(window.scrollY > 600);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Inscrição realizada!",
      description: "Você receberá nossas novidades em breve.",
    });
    setEmail("");
  };

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: "#home", label: "Início" },
    { href: "#sobre", label: "Sobre Nós" },
    { href: "#servicos", label: "Serviços" },
    { href: "#diferenciais", label: "Diferenciais" },
    { href: "#depoimentos", label: "Depoimentos" },
    { href: "#contato", label: "Contato" },
  ];

  const services = [
    "Consultoria Estratégica",
    "Gestão de Pessoas",
    "Transformação Digital",
    "Compliance & Governança",
    "Gestão Financeira",
    "Otimização de Processos",
  ];

  const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer ref={ref} className="bg-foreground text-background relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px]" />
      </div>

      {/* CTA Section */}
      <div className="border-b border-background/10">
        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold mb-4">
              Pronto para transformar seu negócio?
            </h3>
            <p className="text-background/70 mb-8 max-w-2xl mx-auto">
              Entre em contato hoje mesmo e descubra como podemos ajudar sua empresa 
              a alcançar resultados extraordinários.
            </p>
            <Button 
              variant="secondary" 
              size="lg"
              onClick={() => scrollToSection("#contato")}
              className="text-base px-8 hover:scale-105 transition-transform duration-300"
            >
              Agende uma Consultoria Gratuita
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Coluna 1: Sobre */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 group">
              <div className="w-11 h-11 bg-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <span className="text-secondary-foreground font-bold text-xl">V</span>
              </div>
              <div>
                <span className="font-serif text-xl font-bold block leading-none">Vértice</span>
                <span className="text-[10px] text-background/50 uppercase tracking-wider">Consultoria</span>
              </div>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Consultoria empresarial focada em resultados práticos 
              para pequenas e médias empresas.
            </p>
            
            {/* Contato rápido */}
            <div className="space-y-3 pt-2">
              <a href="tel:+551132515800" className="flex items-center gap-3 text-background/70 hover:text-background text-sm transition-colors duration-300">
                <Phone className="w-4 h-4" />
                (11) 3251-5800
              </a>
              <a href="mailto:contato@verticeconsultoria.com.br" className="flex items-center gap-3 text-background/70 hover:text-background text-sm transition-colors duration-300">
                <Mail className="w-4 h-4" />
                contato@verticeconsultoria.com.br
              </a>
              <div className="flex items-start gap-3 text-background/70 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>R. Augusta, 2840 - Cj. 41<br />Cerqueira César - São Paulo/SP</span>
              </div>
            </div>
          </div>

          {/* Coluna 2: Links */}
          <div>
            <h4 className="font-bold mb-6 relative inline-block">
              Links Rápidos
              <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-secondary" />
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-background/70 hover:text-background hover:translate-x-1 transition-all duration-300 text-sm inline-flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-secondary/50 rounded-full" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3: Serviços */}
          <div>
            <h4 className="font-bold mb-6 relative inline-block">
              Nossos Serviços
              <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-secondary" />
            </h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li 
                  key={index} 
                  className="text-background/70 text-sm hover:text-background transition-colors duration-300 flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-secondary/50 rounded-full" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 4: Newsletter */}
          <div>
            <h4 className="font-bold mb-6 relative inline-block">
              Newsletter
              <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-secondary" />
            </h4>
            <p className="text-background/70 text-sm mb-5 leading-relaxed">
              Receba insights exclusivos sobre gestão, estratégia e tendências de mercado.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Seu melhor e-mail"
                required
                className="w-full px-4 py-3 bg-background/10 border border-background/20 text-background placeholder:text-background/40 text-sm focus:outline-none focus:border-secondary focus:bg-background/15 transition-all duration-300"
              />
              <button
                type="submit"
                className="w-full px-4 py-3 bg-secondary text-secondary-foreground font-semibold text-sm hover:bg-secondary/90 hover:scale-[1.02] transition-all duration-300"
              >
                Inscrever-se
              </button>
            </form>
            
            {/* Redes sociais */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-background/10 flex items-center justify-center hover:bg-secondary hover:scale-110 transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-background/50 text-sm text-center md:text-left">
              © {currentYear} Vértice Consultoria Empresarial Ltda. CNPJ: 18.456.789/0001-02
            </p>
            <div className="flex items-center gap-6 text-sm text-background/50">
              <a href="#" className="hover:text-background transition-colors duration-300">
                Política de Privacidade
              </a>
              <a href="#" className="hover:text-background transition-colors duration-300">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to top */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 w-12 h-12 bg-secondary text-secondary-foreground flex items-center justify-center shadow-xl hover:bg-primary hover:scale-110 transition-all duration-400 z-40 ${
          showScrollButton 
            ? "opacity-100 translate-y-0" 
            : "opacity-0 translate-y-10 pointer-events-none"
        }`}
        aria-label="Voltar ao topo"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
});

Footer.displayName = "Footer";

export default Footer;
