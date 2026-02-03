import { forwardRef } from "react";
import { Award, Clock, Handshake, Zap, CheckCircle2, Star } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { useScrollAnimation, useCountAnimation } from "@/hooks/useScrollAnimation";

const Differentials = forwardRef<HTMLElement>((_, ref) => {
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation({ threshold: 0.3 });

  const differentials = [
    {
      icon: Award,
      title: "Expertise Comprovada",
      description:
        "Mais de 500 projetos entregues com sucesso em diversos segmentos do mercado.",
    },
    {
      icon: Clock,
      title: "Agilidade & Precisão",
      description:
        "Metodologias ágeis que garantem entregas rápidas sem comprometer a qualidade.",
    },
    {
      icon: Handshake,
      title: "Parceria Estratégica",
      description:
        "Atuamos como extensão da sua equipe, comprometidos com seus objetivos.",
    },
    {
      icon: Zap,
      title: "Inovação Constante",
      description:
        "Ferramentas e metodologias atualizadas para soluções de vanguarda.",
    },
  ];

  const stats = [
    { value: 500, suffix: "+", label: "Projetos Realizados" },
    { value: 98, suffix: "%", label: "Clientes Satisfeitos" },
    { value: 15, suffix: "+", label: "Anos no Mercado" },
    { value: 2, suffix: "Bi+", prefix: "R$", label: "Em Resultados" },
  ];

  const benefits = [
    "Equipe multidisciplinar de alto nível",
    "Suporte contínuo e acompanhamento",
    "Confidencialidade e ética absolutas",
    "Resultados mensuráveis e tangíveis",
    "Metodologias ágeis e adaptáveis",
    "Comunicação clara e transparente",
  ];

  return (
    <section ref={ref} id="diferenciais" className="py-24 md:py-32 bg-primary overflow-hidden relative">
      {/* Elementos decorativos */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px]" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary-foreground/70 uppercase tracking-wider mb-4">
            <Star className="w-4 h-4" />
            Por que nos escolher
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary-foreground mb-6">
            O que nos torna diferentes
          </h2>
          <p className="text-lg text-primary-foreground/70 leading-relaxed">
            Combinamos experiência, inovação e compromisso para entregar 
            resultados que superam expectativas.
          </p>
        </AnimatedSection>

        {/* Cards de diferenciais */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {differentials.map((diff, index) => (
            <AnimatedSection
              key={index}
              animation="zoom-in"
              delay={index * 100}
              as="article"
            >
              <div className="bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 p-7 hover:bg-primary-foreground/10 transition-all duration-400 group hover:-translate-y-2 hover:shadow-2xl h-full">
                <div className="w-14 h-14 bg-accent/20 flex items-center justify-center mb-5 group-hover:bg-accent group-hover:scale-110 transition-all duration-400">
                  <diff.icon className="w-7 h-7 text-accent group-hover:text-primary transition-colors duration-300" />
                </div>
                <h3 className="text-lg font-bold text-primary-foreground mb-3 group-hover:text-accent transition-colors duration-300">
                  {diff.title}
                </h3>
                <p className="text-primary-foreground/70 text-sm leading-relaxed">
                  {diff.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Estatísticas com contagem animada */}
        <div 
          ref={statsRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20 py-12 border-y border-primary-foreground/10"
        >
          {stats.map((stat, index) => (
            <AnimatedSection
              key={index}
              animation="fade-up"
              delay={index * 100}
              className="text-center group"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-accent mb-3 transition-transform duration-300 group-hover:scale-110">
                {stat.prefix || ""}
                <CountNumber value={stat.value} isVisible={statsVisible} />
                {stat.suffix}
              </div>
              <div className="text-primary-foreground/60 text-sm font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Lista de benefícios */}
        <AnimatedSection animation="fade-up" delay={400} className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-primary-foreground mb-2">
              O que você ganha conosco
            </h3>
            <p className="text-primary-foreground/60">
              Benefícios que fazem a diferença no resultado final
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-primary-foreground p-4 bg-primary-foreground/5 border border-primary-foreground/10 hover:bg-primary-foreground/10 hover:translate-x-1 transition-all duration-300 group"
              >
                <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-sm font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
});

const CountNumber = ({ value, isVisible }: { value: number; isVisible: boolean }) => {
  const count = useCountAnimation(value, 2000, isVisible);
  return <>{count}</>;
};

Differentials.displayName = "Differentials";

export default Differentials;
