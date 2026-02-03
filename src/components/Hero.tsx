import { forwardRef, useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-business.jpg";

const Hero = forwardRef<HTMLElement>((_, ref) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToContact = () => {
    const element = document.querySelector("#contato");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToServices = () => {
    const element = document.querySelector("#servicos");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToAbout = () => {
    const element = document.querySelector("#sobre");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center pt-16 md:pt-20 overflow-hidden"
    >
      {/* Imagem de fundo com overlay premium */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Equipe de consultores empresariais em reunião estratégica"
          className={`w-full h-full object-cover transition-all duration-[2000ms] ease-out ${
            isLoaded ? "scale-100 opacity-100" : "scale-110 opacity-0"
          }`}
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/85 to-secondary/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
      </div>

      {/* Elementos decorativos */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: "1.5s" }} />
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ 
          backgroundImage: "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
          backgroundSize: "50px 50px"
        }} />
      </div>

      {/* Conteúdo principal */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          {/* Badge premium */}
          <div 
            className={`inline-flex items-center gap-2 px-5 py-2.5 bg-card/10 backdrop-blur-md border border-card/20 text-card text-sm font-medium mb-8 transition-all duration-700 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            Consultoria Empresarial de Alto Impacto
          </div>
          
          {/* Título principal */}
          <h1 
            className={`text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-card mb-8 leading-[1.1] transition-all duration-700 delay-150 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Acelere o crescimento{" "}
            <br className="hidden md:block" />
            <span className="relative inline-block">
              <span className="text-accent">do seu negócio</span>
              <span className={`absolute -bottom-2 left-0 h-1 bg-accent/60 transition-all duration-1000 delay-700 ${
                isLoaded ? "w-full" : "w-0"
              }`} />
            </span>
          </h1>
          
          {/* Descrição */}
          <p 
            className={`text-lg md:text-xl text-card/85 mb-10 max-w-2xl leading-relaxed transition-all duration-700 delay-300 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Há mais de 15 anos transformamos empresas com estratégias personalizadas, 
            gestão eficiente e resultados mensuráveis. Sua próxima conquista começa aqui.
          </p>
          
          {/* CTAs */}
          <div 
            className={`flex flex-col sm:flex-row gap-4 mb-16 transition-all duration-700 delay-450 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <Button
              size="lg"
              variant="secondary"
              onClick={scrollToContact}
              className="group text-base px-8 py-6"
            >
              Agende uma Consultoria Gratuita
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
            </Button>
            <Button
              size="lg"
              variant="hero"
              onClick={scrollToServices}
              className="group text-base px-8 py-6"
            >
              <Play className="mr-2 w-4 h-4" />
              Ver Nossos Serviços
            </Button>
          </div>

          {/* Estatísticas */}
          <div 
            className={`grid grid-cols-3 gap-8 md:gap-12 pt-8 border-t border-card/15 transition-all duration-700 delay-600 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            {[
              { value: "500+", label: "Projetos Entregues" },
              { value: "98%", label: "Taxa de Satisfação" },
              { value: "R$2Bi+", label: "Em Resultados Gerados" },
            ].map((stat, index) => (
              <div key={index} className="text-center sm:text-left group">
                <div className="text-2xl md:text-4xl font-bold text-accent group-hover:scale-105 transition-transform duration-300">{stat.value}</div>
                <div className="text-xs md:text-sm text-card/60 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 z-10 group cursor-pointer transition-all duration-700 delay-800 ${
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
        aria-label="Rolar para baixo"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-card/50 text-xs uppercase tracking-[0.2em] group-hover:text-card/80 transition-colors duration-300">
            Explore
          </span>
          <div className="w-7 h-11 border-2 border-card/25 flex items-start justify-center pt-2 rounded-full group-hover:border-card/50 transition-all duration-300">
            <ChevronDown className="w-4 h-4 text-card/40 animate-bounce group-hover:text-card/70 transition-colors duration-300" />
          </div>
        </div>
      </button>
    </section>
  );
});

Hero.displayName = "Hero";

export default Hero;
