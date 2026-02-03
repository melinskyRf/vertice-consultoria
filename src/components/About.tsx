import { forwardRef } from "react";
import { Target, Eye, Heart, Award } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const About = forwardRef<HTMLElement>((_, ref) => {
  const values = [
    {
      icon: Target,
      title: "Nossa Missão",
      description:
        "Impulsionar o crescimento sustentável de empresas através de estratégias inovadoras e soluções personalizadas que geram valor real e mensurável.",
    },
    {
      icon: Eye,
      title: "Nossa Visão",
      description:
        "Ser a consultoria de referência no Brasil, reconhecida pela excelência na entrega de resultados e pelo compromisso com o sucesso de cada cliente.",
    },
    {
      icon: Heart,
      title: "Nossos Valores",
      description:
        "Integridade em cada decisão, transparência nas relações, inovação constante e dedicação absoluta aos objetivos dos nossos parceiros.",
    },
  ];

  const highlights = [
    { number: "12+", text: "Anos de mercado" },
    { number: "180+", text: "Empresas atendidas" },
    { number: "25", text: "Profissionais" },
  ];

  return (
    <section ref={ref} id="sobre" className="py-24 md:py-32 bg-card overflow-hidden relative">
      {/* Elemento decorativo */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Coluna de texto */}
          <AnimatedSection animation="fade-right" className="space-y-8">
            <div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
                <Award className="w-4 h-4" />
                Quem Somos
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground leading-tight">
                Transformando empresas há mais de uma década
              </h2>
            </div>
            
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <p className="text-lg">
                A <strong className="text-foreground">Vértice Consultoria</strong> nasceu 
                em 2012 com um objetivo claro: 
                <span className="text-secondary font-medium"> ajudar empresários a tomar melhores decisões</span>.
              </p>
              <p>
                Trabalhamos lado a lado com nossos clientes para identificar 
                oportunidades de melhoria, organizar processos e implementar 
                mudanças que realmente fazem diferença no dia a dia. Nada de 
                relatórios engavetados — entregamos soluções práticas.
              </p>
              <p>
                Nosso time reúne profissionais com experiência em diferentes 
                setores, o que nos permite entender os desafios específicos 
                de cada negócio e propor caminhos viáveis.
              </p>
            </div>

            {/* Highlights em linha */}
            <div className="flex flex-wrap gap-8 pt-4">
              {highlights.map((item, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary">{item.number}</div>
                  <div className="text-sm text-muted-foreground mt-1">{item.text}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Coluna de cards */}
          <div className="grid gap-5">
            {values.map((value, index) => (
              <AnimatedSection
                key={index}
                animation="fade-left"
                delay={index * 120}
              >
                <div className="bg-background p-7 border border-border hover:border-secondary/40 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 group">
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:scale-110 transition-all duration-400">
                      <value.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-secondary transition-colors duration-300">
                        {value.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

About.displayName = "About";

export default About;
