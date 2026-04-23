import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import {
  Activity,
  Award,
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  Phone,
  Shield,
  Stethoscope,
  Users,
  ChevronRight,
  Building,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BeamsBackground } from "@/components/BeamsBackground";

const WHATSAPP_LINK = "http://wa.me/5545999562756?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es.%20Voc%C3%AA%20pode%20me%20ajudar?%20";

const Navbar = () => (
  <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
    <div className="container mx-auto px-4 h-28 flex items-center justify-between">
      <a href="#" className="flex items-center">
        <img
          src="https://opussst.com/wp-content/uploads/2025/02/logo-02-1024x576.png"
          alt="Opus SST Logo"
          className="h-20 w-auto object-contain"
        />
      </a>
      <nav className="hidden lg:flex items-center gap-6">
        <a href="#inicio" className="text-sm font-medium hover:text-primary transition-colors">Início</a>
        <a href="#medicina" className="text-sm font-medium hover:text-primary transition-colors">Medicina Ocupacional</a>
        <a href="#seguranca" className="text-sm font-medium hover:text-primary transition-colors">Segurança do Trabalho</a>
        <a href="#sobre" className="text-sm font-medium hover:text-primary transition-colors">A Opus</a>
        <a href="#diferencial" className="text-sm font-medium hover:text-primary transition-colors">Diferencial</a>
        <a href="#contato" className="text-sm font-medium hover:text-primary transition-colors">Contato</a>
      </nav>
      <div className="hidden md:flex items-center gap-4">
        <div className="text-xs text-secondary flex items-center gap-1">
          <MapPin className="h-3 w-3" />
          Florianópolis-SC
        </div>
        <Button
          onClick={() => window.open(WHATSAPP_LINK, "_blank")}
          className="rounded-full bg-primary hover:bg-primary/90 text-white"
        >
          <FaWhatsapp className="mr-2 h-4 w-4" />
          Fale Conosco
        </Button>
      </div>
    </div>
  </header>
);

const Hero = () => (
  <BeamsBackground
    intensity="strong"
    className="pt-20 pb-32 lg:pt-32 lg:pb-48"
  >
    <section id="inicio">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/90 border border-white/20 text-sm font-medium mb-6">
              <Shield className="h-4 w-4" />
              Especialistas em Saúde Corporativa
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white">
              Medicina e Segurança do Trabalho com{" "}
              <span className="text-[#7ecbe0]">Qualidade e Agilidade</span>
            </h1>
            <p className="text-lg text-white/70 mb-8 leading-relaxed max-w-xl">
              A Opus SST é a sua parceira estratégica para garantir a segurança e a saúde ocupacional da sua empresa. Contamos com uma equipe especializada e serviços completos para que sua empresa esteja sempre em conformidade com a legislação trabalhista.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="rounded-full bg-[#436D82] hover:bg-[#355a6d] text-white text-base h-14 px-8 shadow-lg shadow-[#436D82]/40"
                onClick={() => window.open(WHATSAPP_LINK, "_blank")}
              >
                Fale com um de nossos especialistas
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[#436D82]/40 to-transparent rounded-3xl transform rotate-3" />
            <div className="relative z-10 w-full max-w-lg mx-auto">
              <img
                src="https://opussst.com/wp-content/uploads/2025/02/1-1024x1024.png"
                alt="Profissionais de Saúde"
                className="w-full rounded-3xl shadow-2xl object-cover ring-1 ring-white/10"
              />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-[#0b1f2a]/80 via-[#436D82]/10 to-transparent" />
              <div className="absolute bottom-6 left-0 right-0 flex flex-col items-center z-20">
                <img
                  src="https://opussst.com/wp-content/uploads/2025/02/logo-02-1024x576.png"
                  alt="Opus SST"
                  className="h-16 w-auto object-contain drop-shadow-xl brightness-0 invert"
                />
                <p className="text-white text-xs tracking-widest font-semibold mt-1 drop-shadow-lg opacity-90">
                  SAÚDE E SEGURANÇA DO TRABALHO
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  </BeamsBackground>
);

const Services = () => (
  <section id="servicos" className="py-24 bg-white">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">NOSSOS SERVIÇOS</h2>
        <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
      </div>
      
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <motion.div
          id="medicina"
          whileHover={{ y: -5 }}
          className="rounded-3xl border bg-card text-card-foreground shadow-sm overflow-hidden flex flex-col"
        >
          <div className="h-64 overflow-hidden relative">
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply z-10" />
            <img
              src="https://opussst.com/wp-content/uploads/2025/02/freepik__expand__31439-768x1024.png"
              alt="Medicina Ocupacional"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 z-20 bg-white/90 backdrop-blur p-3 rounded-2xl flex items-center gap-3 shadow-lg">
              <div className="bg-primary text-white p-2 rounded-xl">
                <Stethoscope className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg">Medicina Ocupacional</h3>
            </div>
          </div>
          <div className="p-8 flex-1 flex flex-col">
            <ul className="space-y-4 mb-8 flex-1">
              {[
                "ASO (Atestado de Saúde Ocupacional)",
                "Exames Complementares realizados na clínica: Acuidade visual, Audiometria, Avaliação psicossocial, Eletrocardiograma, Eletroencefalograma, Espirometria e Exames laboratoriais.",
                "AMA (Atestado de Manipulação de Alimentos)",
                "Exame Toxicológico para Motoristas de Categorias C, D e E"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-muted-foreground">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button
              variant="outline"
              className="w-full rounded-full h-12"
              onClick={() => window.open(WHATSAPP_LINK, "_blank")}
            >
              Agendar Exame
            </Button>
          </div>
        </motion.div>

        <motion.div
          id="seguranca"
          whileHover={{ y: -5 }}
          className="rounded-3xl border bg-card text-card-foreground shadow-sm overflow-hidden flex flex-col"
        >
          <div className="h-64 overflow-hidden relative">
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply z-10" />
            <img
              src="https://opussst.com/wp-content/uploads/2025/02/freepik__expand__59427-768x1024.png"
              alt="Segurança do Trabalho"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute bottom-4 left-4 z-20 bg-white/90 backdrop-blur p-3 rounded-2xl flex items-center gap-3 shadow-lg">
              <div className="bg-primary text-white p-2 rounded-xl">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg">Segurança do Trabalho</h3>
            </div>
          </div>
          <div className="p-8 flex-1 flex flex-col">
            <ul className="space-y-3 mb-8 flex-1">
              {[
                "PCMSO - Programa de Controle Médico de Saúde Ocupacional",
                "PGR - Programa de Gerenciamento de Riscos",
                "LTCAT - Laudo Técnico das Condições do Ambiente de Trabalho",
                "Laudos de Insalubridade e Periculosidade",
                "PPRA - Programa de Prevenção de Riscos Ambientais",
                "AET - Análise Ergonômica do Trabalho",
                "Treinamentos e Cursos Ocupacionais para Normas Regulamentadoras (NRs)",
                "e-Social"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-muted-foreground text-sm">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button
              variant="outline"
              className="w-full rounded-full h-12"
              onClick={() => window.open(WHATSAPP_LINK, "_blank")}
            >
              Solicitar Proposta
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Credenciamento = () => (
  <section className="py-16 bg-primary text-primary-foreground relative overflow-hidden">
    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
    <div className="container mx-auto px-4 text-center relative z-10">
      <h2 className="text-3xl md:text-4xl font-bold mb-6">Credenciamento de empresas</h2>
      <p className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
        Junte-se às empresas que já confiam na Opus SST para cuidar da saúde de seus colaboradores.
      </p>
      <Button
        size="lg"
        variant="secondary"
        className="rounded-full h-14 px-8 text-primary font-bold hover:bg-white hover:scale-105 transition-transform"
        onClick={() => window.open(WHATSAPP_LINK, "_blank")}
      >
        Clique aqui e faça o credenciamento da sua empresa!
      </Button>
    </div>
  </section>
);

const About = () => (
  <section id="sobre" className="py-24 bg-muted/30">
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Por que escolher a Opus SST?</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>
        
        <div className="space-y-8 text-lg text-muted-foreground leading-relaxed">
          <p className="bg-white p-8 rounded-3xl shadow-sm border">
            Na Opus SST, garantimos <strong className="text-foreground">agilidade</strong>, <strong className="text-foreground">qualidade</strong> e <strong className="text-foreground">confiabilidade</strong> para a saúde ocupacional da sua empresa. Nosso time altamente qualificado assegura serviços completos, desde exames e laudos até treinamentos e programas de segurança.
          </p>
          <p className="bg-white p-8 rounded-3xl shadow-sm border">
            Mais do que cumprir exigências legais, promovemos a <strong className="text-foreground">prevenção</strong> e o <strong className="text-foreground">bem-estar</strong> dos colaboradores, reduzindo riscos e aumentando a produtividade.
          </p>
          <p className="bg-white p-8 rounded-3xl shadow-sm border">
            Valorizamos a <strong className="text-foreground">parceria</strong> com nossos clientes, oferecendo soluções personalizadas e atendimento diferenciado. Escolha a Opus SST e tenha tranquilidade na gestão da segurança do trabalho.
          </p>
        </div>
        
        <div className="mt-12 text-center">
          <Button
            size="lg"
            className="rounded-full bg-primary hover:bg-primary/90 text-white h-14 px-10"
            onClick={() => window.open(WHATSAPP_LINK, "_blank")}
          >
            Seja nosso parceiro
          </Button>
        </div>
      </div>
    </div>
  </section>
);

const Diferencial = () => (
  <section id="diferencial" className="py-24 bg-white">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Nosso Diferencial</h2>
        <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div className="p-8 rounded-3xl bg-muted/50 border text-center hover:shadow-md transition-shadow">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Award className="h-8 w-8" />
          </div>
          <p className="text-muted-foreground font-medium">
            Entendemos as necessidades dos tomadores de decisão e entregamos serviços com agilidade, qualidade e preço competitivo.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-muted/50 border text-center hover:shadow-md transition-shadow">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Activity className="h-8 w-8" />
          </div>
          <p className="text-muted-foreground font-medium">
            Realizamos todos os exames complementares na clínica, exceto raio-X.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-muted/50 border text-center hover:shadow-md transition-shadow">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
            <MapPin className="h-8 w-8" />
          </div>
          <p className="text-muted-foreground font-medium">
            Localização estratégica, com estacionamento amplo e gratuito, além de um ponto de ônibus em frente, garantindo praticidade para os colaboradores.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contato" className="py-24 bg-secondary text-secondary-foreground">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Fale Conosco</h2>
          <p className="opacity-90 mb-10 text-lg">
            Estamos prontos para atender sua empresa e oferecer as melhores soluções em saúde e segurança do trabalho.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-white/10 p-3 rounded-full">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm opacity-70 mb-1">Telefone / WhatsApp</p>
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="text-xl font-bold hover:underline">
                  (48) 3050-5910
                </a>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-white/10 p-3 rounded-full">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm opacity-70 mb-1">E-mail</p>
                <a href="mailto:adm@opussst.com" className="text-xl font-bold hover:underline">
                  adm@opussst.com
                </a>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-white/10 p-3 rounded-full">
                <Building className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm opacity-70 mb-1">Endereço</p>
                <p className="text-lg leading-relaxed">
                  Rodovia José Carlos Daux, 5025<br />
                  Edifício Business Decor - 2° andar, sala 10<br />
                  Saco Grande, Florianópolis - SC
                </p>
                <p className="mt-2 text-sm opacity-80 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" /> Estacionamento gratuito no local
                </p>
                <p className="mt-1 text-sm opacity-80 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" /> Ponto de ônibus em frente ao edifício
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white text-foreground p-8 rounded-3xl shadow-xl flex flex-col justify-center text-center">
          <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <FaWhatsapp className="h-10 w-10" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Atendimento Rápido</h3>
          <p className="text-muted-foreground mb-8">
            Tire suas dúvidas ou solicite um orçamento diretamente pelo nosso WhatsApp com um de nossos especialistas.
          </p>
          <Button
            size="lg"
            className="rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white w-full h-14 text-lg"
            onClick={() => window.open(WHATSAPP_LINK, "_blank")}
          >
            <FaWhatsapp className="mr-2 h-5 w-5" />
            Entre em contato
          </Button>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-foreground text-background py-12 border-t border-white/10">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8 border-b border-white/10 pb-8">
        <div>
          <img
            src="https://opussst.com/wp-content/uploads/2025/02/logo-02-1024x576.png"
            alt="Opus SST Logo"
            className="h-12 w-auto brightness-0 invert opacity-90"
          />
          <p className="mt-4 text-sm opacity-70 tracking-widest font-semibold">SAÚDE E SEGURANÇA DO TRABALHO</p>
        </div>
        <div className="text-center md:text-right opacity-70 text-sm space-y-2">
          <p>Florianópolis - Santa Catarina</p>
          <p>(48) 3050-5910 | adm@opussst.com</p>
        </div>
      </div>
      <div className="text-center text-sm opacity-50">
        <p>&copy; {new Date().getFullYear()} Opus SST. Todos os direitos reservados.</p>
      </div>
    </div>
  </footer>
);

const FloatingWhatsApp = () => (
  <motion.button
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    whileHover={{ scale: 1.1 }}
    onClick={() => window.open(WHATSAPP_LINK, "_blank")}
    className="fixed bottom-6 right-6 z-50 p-4 bg-[#25D366] text-white rounded-full shadow-2xl hover:shadow-[#25D366]/50 hover:bg-[#128C7E] transition-all cursor-pointer group"
  >
    <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75 group-hover:hidden" />
    <FaWhatsapp className="h-8 w-8 relative z-10" />
  </motion.button>
);

export default function Home() {
  return (
    <div className="min-h-screen font-sans selection:bg-primary/30">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Credenciamento />
        <About />
        <Diferencial />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
