import { forwardRef } from "react";
import {
  BarChart3,
  Users,
  Lightbulb,
  Shield,
  TrendingUp,
  Settings,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "./AnimatedSection";

const Services = forwardRef<HTMLElement>((_, ref) => {
  const services = [
    {
      icon: BarChart3,
      title: "Consultoria Estratégica",
      description:
        "Diagnóstico completo e planejamento estratégico para posicionar sua empresa à frente da concorrência.",
      features: ["Análise de mercado", "Plano de ação", "KPIs definidos"],
    },
    {
      icon: Users,
      title: "Gestão de Pessoas",
      description:
        "Desenvolvimento de lideranças e equipes de alta performance alinhadas à cultura organizacional.",
      features: ["Recrutamento estratégico", "Treinamentos", "Clima organizacional"],
    },
    {
      icon: Lightbulb,
      title: "Transformação Digital",
      description:
        "Modernização de processos e implementação de tecnologias que aumentam a eficiência operacional.",
      features: ["Automação", "Sistemas integrados", "Analytics"],
    },
    {
      icon: Shield,
      title: "Compliance & Governança",
      description:
        "Estruturação de políticas e processos que garantem segurança jurídica e transparência.",
      features: ["Políticas internas", "Auditoria", "Gestão de riscos"],
    },
    {
      icon: TrendingUp,
      title: "Gestão Financeira",
      description:
        "Planejamento financeiro estratégico para otimizar recursos e maximizar a rentabilidade.",
      features: ["Fluxo de caixa", "Investimentos", "Redução de custos"],
    },
    {
      icon: Settings,
      title: "Otimização de Processos",
      description:
        "Mapeamento e redesenho de processos para eliminar gargalos e aumentar a produtividade.",
      features: ["Mapeamento", "Lean Six Sigma", "Indicadores"],
    },
  ];

  const scrollToContact = () => {
    const element = document.querySelector("#contato");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section ref={ref} id="servicos" className="py-24 md:py-32 bg-background overflow-hidden relative">
      {/* Elementos decorativos */}
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-primary/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
            <Settings className="w-4 h-4" />
            Nossos Serviços
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            Soluções completas para cada desafio
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Combinamos expertise técnica e visão estratégica para entregar 
            resultados que transformam a realidade do seu negócio.
          </p>
        </AnimatedSection>

        {/* Grid de serviços */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <AnimatedSection
              key={index}
              animation="fade-up"
              delay={index * 80}
              as="article"
            >
              <div className="group bg-card h-full p-8 border border-border hover:border-secondary/40 transition-all duration-500 hover:shadow-2xl relative overflow-hidden">
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-105 transition-all duration-400">
                    <service.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-secondary transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom line animation */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-secondary via-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection animation="fade-up" delay={500} className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Não encontrou o que procura? Temos soluções personalizadas para sua necessidade.
          </p>
          <Button 
            size="lg" 
            onClick={scrollToContact}
            className="group text-base px-8"
          >
            Fale com um Especialista
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Button>
        </AnimatedSection>
      </div>
    </section>
  );
});

Services.displayName = "Services";

export default Services;
