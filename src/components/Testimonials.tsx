import { forwardRef, useState, useEffect } from "react";
import { Quote, ChevronLeft, ChevronRight, Star, MessageSquare } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { Button } from "@/components/ui/button";

const Testimonials = forwardRef<HTMLElement>((_, ref) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      quote:
        "A Empresa Pro foi fundamental na reestruturação da nossa operação. Em apenas 8 meses, aumentamos a produtividade em 47% e reduzimos custos operacionais em R$ 2,3 milhões. O retorno sobre o investimento superou todas as expectativas.",
      author: "Carlos Eduardo Mendes",
      role: "CEO",
      company: "TechSolutions Brasil",
      initials: "CM",
      rating: 5,
    },
    {
      quote:
        "O nível de profissionalismo e dedicação é excepcional. A equipe mergulhou na nossa realidade, entendeu nossos desafios e entregou soluções que realmente funcionam. Hoje somos uma empresa muito mais competitiva.",
      author: "Ana Paula Rodrigues",
      role: "Diretora Financeira",
      company: "Grupo Horizonte",
      initials: "AR",
      rating: 5,
    },
    {
      quote:
        "Já trabalhamos com diversas consultorias, mas a Empresa Pro se destaca pela abordagem genuinamente personalizada. Eles não aplicam fórmulas prontas - desenvolvem estratégias específicas para cada situação.",
      author: "Roberto Silva",
      role: "Sócio-fundador",
      company: "Inovare Indústria",
      initials: "RS",
      rating: 5,
    },
    {
      quote:
        "A consultoria transformou nossa gestão de pessoas. Conseguimos reduzir o turnover em 60% e aumentar significativamente o engajamento da equipe. Os resultados são visíveis no clima organizacional.",
      author: "Marina Santos",
      role: "Diretora de RH",
      company: "Logística Express",
      initials: "MS",
      rating: 5,
    },
  ];

  // Auto-play para mobile
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const nextTestimonial = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section ref={ref} id="depoimentos" className="py-24 md:py-32 bg-card overflow-hidden relative">
      {/* Elementos decorativos */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background/50 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
            <MessageSquare className="w-4 h-4" />
            Depoimentos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            O que dizem nossos clientes
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Resultados reais de empresas que transformaram seus negócios 
            com nossas soluções.
          </p>
        </AnimatedSection>

        {/* Grid para desktop (3 cards visíveis) */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-8">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <AnimatedSection
              key={index}
              animation="fade-up"
              delay={index * 150}
              as="article"
            >
              <div className="bg-background h-full p-8 border border-border relative group hover:border-secondary/40 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                {/* Quote icon */}
                <Quote className="w-12 h-12 text-secondary/10 absolute top-6 right-6 group-hover:text-secondary/20 transition-colors duration-300" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                
                {/* Quote text */}
                <p className="text-muted-foreground mb-8 leading-relaxed relative z-10">
                  "{testimonial.quote}"
                </p>
                
                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-border">
                  <div className="w-12 h-12 bg-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-primary-foreground font-bold">
                      {testimonial.initials}
                    </span>
                  </div>
                  <div>
                    <div className="font-bold text-foreground group-hover:text-secondary transition-colors duration-300">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role} • {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Carrossel para tablet e mobile */}
        <div className="lg:hidden">
          <AnimatedSection animation="fade-up">
            <div className="relative">
              <div className="bg-background p-8 border border-border">
                <Quote className="w-12 h-12 text-secondary/10 absolute top-6 right-6" />
                
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                
                <p className="text-muted-foreground mb-8 leading-relaxed min-h-[120px]">
                  "{testimonials[activeIndex].quote}"
                </p>
                
                <div className="flex items-center gap-4 pt-6 border-t border-border">
                  <div className="w-12 h-12 bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-bold">
                      {testimonials[activeIndex].initials}
                    </span>
                  </div>
                  <div>
                    <div className="font-bold text-foreground">
                      {testimonials[activeIndex].author}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonials[activeIndex].role} • {testimonials[activeIndex].company}
                    </div>
                  </div>
                </div>
              </div>

              {/* Controles */}
              <div className="flex items-center justify-center gap-4 mt-8">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prevTestimonial}
                  className="w-11 h-11"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                
                <div className="flex gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setIsAutoPlaying(false);
                        setActiveIndex(index);
                      }}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === activeIndex ? "w-8 bg-secondary" : "w-2 bg-border hover:bg-muted"
                      }`}
                      aria-label={`Ir para depoimento ${index + 1}`}
                    />
                  ))}
                </div>
                
                <Button
                  variant="outline"
                  size="icon"
                  onClick={nextTestimonial}
                  className="w-11 h-11"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
});

Testimonials.displayName = "Testimonials";

export default Testimonials;
