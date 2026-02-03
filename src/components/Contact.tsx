import { forwardRef, useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import AnimatedSection from "./AnimatedSection";

const Contact = forwardRef<HTMLElement>((_, ref) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const contactInfo = [
    {
      icon: MapPin,
      title: "Endereço",
      content: "R. Augusta, 2840 - Cj. 41\nCerqueira César - São Paulo/SP",
    },
    {
      icon: Phone,
      title: "Telefone",
      content: "(11) 3251-5800\n(11) 97845-2100",
    },
    {
      icon: Mail,
      title: "E-mail",
      content: "contato@verticeconsultoria.com.br\natendimento@verticeconsultoria.com.br",
    },
    {
      icon: Clock,
      title: "Atendimento",
      content: "Segunda a Sexta\n9h às 18h",
    },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Mensagem enviada com sucesso!",
      description:
        "Nossa equipe entrará em contato em até 24 horas úteis.",
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
    });
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section ref={ref} id="contato" className="py-24 md:py-32 bg-background overflow-hidden relative">
      {/* Elementos decorativos */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-gradient-to-bl from-primary/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
            <MessageCircle className="w-4 h-4" />
            Fale Conosco
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            Vamos conversar sobre o seu projeto?
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Preencha o formulário abaixo e nossa equipe entrará em contato 
            para entender suas necessidades e apresentar as melhores soluções.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Informações de contato */}
          <AnimatedSection animation="fade-right" className="lg:col-span-1 space-y-6">
            <div className="mb-8">
              <h3 className="text-xl font-bold text-foreground mb-2">
                Informações de Contato
              </h3>
              <p className="text-muted-foreground text-sm">
                Entre em contato pelos canais abaixo ou preencha o formulário.
              </p>
            </div>
            
            {contactInfo.map((info, index) => (
              <div 
                key={index} 
                className="flex gap-4 group hover:translate-x-2 transition-transform duration-300 p-4 bg-card border border-border hover:border-secondary/40"
              >
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:scale-105 transition-all duration-300">
                  <info.icon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1 group-hover:text-secondary transition-colors duration-300">
                    {info.title}
                  </h4>
                  <p className="text-muted-foreground text-sm whitespace-pre-line leading-relaxed">
                    {info.content}
                  </p>
                </div>
              </div>
            ))}
          </AnimatedSection>

          {/* Formulário */}
          <AnimatedSection animation="fade-left" className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="bg-card p-8 lg:p-10 border border-border hover:border-secondary/30 transition-colors duration-300 relative overflow-hidden"
            >
              {/* Success overlay */}
              {isSubmitted && (
                <div className="absolute inset-0 bg-card flex items-center justify-center z-20">
                  <div className="text-center animate-fade-in">
                    <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-secondary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">Mensagem Enviada!</h3>
                    <p className="text-muted-foreground">Entraremos em contato em breve.</p>
                  </div>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium">
                    Nome completo <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Digite seu nome"
                    required
                    className="h-12 transition-all duration-300 focus:scale-[1.01]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    E-mail corporativo <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="seu@empresa.com.br"
                    required
                    className="h-12 transition-all duration-300 focus:scale-[1.01]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium">
                    Telefone / WhatsApp
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="(11) 99999-9999"
                    className="h-12 transition-all duration-300 focus:scale-[1.01]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company" className="text-sm font-medium">
                    Empresa
                  </Label>
                  <Input
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Nome da sua empresa"
                    className="h-12 transition-all duration-300 focus:scale-[1.01]"
                  />
                </div>
              </div>
              
              <div className="space-y-2 mb-8">
                <Label htmlFor="message" className="text-sm font-medium">
                  Como podemos ajudar? <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Descreva brevemente seu desafio ou objetivo..."
                  rows={5}
                  required
                  className="transition-all duration-300 focus:scale-[1.005] resize-none"
                />
              </div>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p className="text-xs text-muted-foreground">
                  Ao enviar, você concorda com nossa{" "}
                  <a href="#" className="text-secondary hover:underline">Política de Privacidade</a>.
                </p>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto group text-base px-8"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Enviando...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Enviar Mensagem
                      <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    </span>
                  )}
                </Button>
              </div>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
});

Contact.displayName = "Contact";

export default Contact;
