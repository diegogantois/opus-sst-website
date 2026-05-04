import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import {
  Activity,
  Award,
  CheckCircle2,
  MapPin,
  Phone,
  Shield,
  Stethoscope,
  Users,
  Building,
  Mail,
  Zap,
  Star,
  TrendingUp,
  HeartPulse,
  BadgeCheck,
  Handshake,
  Menu,
  X,
  Clock,
  Car,
  Bus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BeamsBackground } from "@/components/BeamsBackground";

const PulseButton = ({
  children,
  onClick,
  className = "",
  glowVariant = "green",
}: {
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
  glowVariant?: "green" | "primary" | "none";
}) => {
  const glowClass =
    glowVariant === "green"
      ? "btn-glow-green"
      : glowVariant === "primary"
      ? "btn-glow-primary"
      : "";
  return (
    <Button
      size="lg"
      className={`${className} ${glowClass}`}
      onClick={onClick}
    >
      {children}
    </Button>
  );
};

const WHATSAPP_LINK = "http://wa.me/5545999562756?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es.%20Voc%C3%AA%20pode%20me%20ajudar?%20";

const NAV_ITEMS = [
  { label: "Início", href: "#inicio" },
  { label: "Medicina Ocupacional", href: "#medicina" },
  { label: "Segurança do Trabalho", href: "#seguranca" },
  { label: "A Opus", href: "#sobre" },
  { label: "Nosso Espaço", href: "#galeria" },
  { label: "Diferencial", href: "#diferencial" },
  { label: "Contato", href: "#contato" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 sm:px-6 h-20 md:h-24 lg:h-28 flex items-center justify-between">
        {/* Logo - bigger on mobile too */}
        <a href="#inicio" className="flex items-center shrink-0" onClick={() => setOpen(false)}>
          <img
            src="https://opussst.com/wp-content/uploads/2025/02/logo-02-1024x576.png"
            alt="Opus SST Logo"
            className="h-14 sm:h-16 md:h-18 lg:h-20 w-auto object-contain"
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <div className="text-xs text-secondary hidden xl:flex items-center gap-1">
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

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center h-11 w-11 rounded-xl text-primary hover:bg-primary/10 active:bg-primary/15 transition-colors"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t bg-white shadow-lg max-h-[calc(100vh-5rem)] overflow-y-auto"
          >
            <nav className="container mx-auto px-4 py-4 flex flex-col">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-base font-medium text-foreground hover:text-primary py-3.5 border-b border-slate-100 last:border-b-0 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="flex items-center gap-2 text-xs text-secondary mt-5 mb-3">
                <MapPin className="h-3.5 w-3.5" />
                Florianópolis-SC
              </div>
              <Button
                onClick={() => {
                  window.open(WHATSAPP_LINK, "_blank");
                  setOpen(false);
                }}
                className="rounded-full bg-[#25D366] hover:bg-[#1db954] text-white w-full h-12 text-base font-bold"
              >
                <FaWhatsapp className="mr-2 h-5 w-5" />
                Fale Conosco
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => (
  <BeamsBackground
    intensity="strong"
    className="pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-32 lg:pb-48"
  >
    <section id="inicio">
      <div className="container mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/90 border border-white/20 text-xs sm:text-sm font-medium mb-4 sm:mb-6">
              <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              Florianópolis-SC
            </div>
            <h1 className="text-[28px] leading-[1.15] sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-white max-w-[20ch] lg:max-w-none">
              Medicina e Segurança do Trabalho com{" "}
              <span className="text-[#7ecbe0]">Qualidade e Agilidade</span>
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-white/70 mb-6 sm:mb-8 leading-relaxed max-w-[42ch] lg:max-w-xl">
              A Opus SST é a sua parceira estratégica para garantir a segurança e a saúde ocupacional da sua empresa. Contamos com uma equipe especializada e serviços completos para que sua empresa esteja sempre em conformidade com a legislação trabalhista.
            </p>
            <div className="w-full flex justify-center lg:justify-start">
              <PulseButton
                className="rounded-full bg-[#25D366] hover:bg-[#1db954] text-white h-14 sm:h-16 px-6 sm:px-10 text-sm sm:text-lg font-bold shadow-xl shadow-[#25D366]/40 w-full sm:w-auto max-w-[360px]"
                onClick={() => window.open(WHATSAPP_LINK, "_blank")}
                glowVariant="green"
              >
                <FaWhatsapp className="mr-2 sm:mr-3 h-5 w-5 sm:h-6 sm:w-6" />
                <span className="sm:hidden">Falar com especialista</span>
                <span className="hidden sm:inline">Fale com um de nossos especialistas</span>
              </PulseButton>
            </div>

            {/* Google Review Badge */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-5 inline-flex items-center gap-2 sm:gap-3 flex-wrap justify-center lg:justify-start"
            >
              {/* Google G */}
              <svg viewBox="0 0 48 48" className="h-5 w-5 shrink-0">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
              </svg>

              {/* Stars */}
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="#FBBC04">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Score + label */}
              <span className="text-white font-semibold text-sm">4,9</span>
              <span className="text-white/40 text-sm">·</span>
              <span className="text-white/60 text-xs sm:text-sm">Avaliação dos pacientes</span>
            </motion.div>
          </motion.div>

          {/* Hero image - hidden on mobile to keep CTA above the fold */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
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
  <section id="servicos" className="py-28 bg-gradient-to-b from-slate-50 via-white to-slate-50/60">
    <div className="container mx-auto px-4">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-24"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/8 text-primary border border-primary/15 text-sm font-semibold mb-5">
          <Stethoscope className="h-3.5 w-3.5" />
          O que oferecemos
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Nossos Serviços</h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
          Soluções completas para manter sua empresa em conformidade e seus colaboradores protegidos.
        </p>
      </motion.div>

      {/* Medicina Ocupacional — image left */}
      <motion.div
        id="medicina"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col lg:flex-row items-center gap-16 mb-28"
      >
        {/* Image */}
        <div className="lg:w-[48%] relative">
          <div className="absolute -inset-3 rounded-[2.5rem] bg-primary/6 -z-10 rotate-1" />
          <img
            src="https://opussst.com/wp-content/uploads/2025/02/freepik__expand__31439-768x1024.png"
            alt="Medicina Ocupacional"
            className="w-full rounded-3xl shadow-2xl object-cover aspect-[4/3]"
          />
          {/* Floating badge */}
          <div className="absolute -bottom-5 left-6 bg-white rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl border border-slate-100">
            <div className="bg-primary text-white p-2.5 rounded-xl shrink-0">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground font-medium uppercase tracking-wider">Serviço</p>
              <p className="font-bold text-sm text-foreground">Medicina Ocupacional</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="lg:w-[52%] pt-6 lg:pt-0">
          <span className="text-xs font-bold tracking-widest text-primary uppercase mb-3 block">
            Medicina do Trabalho
          </span>
          <h3 className="text-3xl md:text-4xl font-bold mb-5 leading-tight">
            Cuidando da saúde de quem faz sua empresa funcionar
          </h3>
          <p className="text-muted-foreground mb-8 leading-relaxed text-base">
            Realizamos todos os exames e emitimos os documentos necessários para manter sua empresa em plena conformidade com a legislação trabalhista — com agilidade e qualidade.
          </p>
          {/* Service tags */}
          <div className="flex flex-wrap gap-2 mb-10">
            {[
              "ASO", "Acuidade Visual", "Audiometria", "Avaliação Psicossocial",
              "Eletrocardiograma", "Eletroencefalograma", "Espirometria",
              "Exames Laboratoriais", "AMA", "Exame Toxicológico (C, D e E)",
            ].map((tag) => (
              <span
                key={tag}
                className="bg-primary/6 text-primary text-xs font-semibold px-3 py-1.5 rounded-full border border-primary/12"
              >
                {tag}
              </span>
            ))}
          </div>
          <PulseButton
            className="rounded-full h-13 px-8 bg-primary hover:bg-primary/90 text-white font-semibold text-base py-3.5"
            onClick={() => window.open(WHATSAPP_LINK, "_blank")}
            glowVariant="primary"
          >
            <FaWhatsapp className="mr-2.5 h-5 w-5" />
            Agendar Exame
          </PulseButton>
        </div>
      </motion.div>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent mb-28" />

      {/* Segurança do Trabalho — image right */}
      <motion.div
        id="seguranca"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col lg:flex-row-reverse items-center gap-16"
      >
        {/* Image */}
        <div className="lg:w-[48%] relative">
          <div className="absolute -inset-3 rounded-[2.5rem] bg-[#7ecbe0]/10 -z-10 -rotate-1" />
          <img
            src="https://opussst.com/wp-content/uploads/2025/02/freepik__expand__59427-768x1024.png"
            alt="Segurança do Trabalho"
            className="w-full rounded-3xl shadow-2xl object-cover object-top aspect-[4/3]"
          />
          {/* Floating badge */}
          <div className="absolute -bottom-5 right-6 bg-white rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl border border-slate-100">
            <div className="bg-primary text-white p-2.5 rounded-xl shrink-0">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground font-medium uppercase tracking-wider">Serviço</p>
              <p className="font-bold text-sm text-foreground">Segurança do Trabalho</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="lg:w-[52%] pt-6 lg:pt-0">
          <span className="text-xs font-bold tracking-widest text-primary uppercase mb-3 block">
            Segurança &amp; Conformidade
          </span>
          <h3 className="text-3xl md:text-4xl font-bold mb-5 leading-tight">
            Prevenção de riscos e conformidade legal para o seu negócio
          </h3>
          <p className="text-muted-foreground mb-8 leading-relaxed text-base">
            Desenvolvemos todos os programas e laudos exigidos pelas normas regulamentadoras, protegendo seus colaboradores e evitando passivos trabalhistas.
          </p>
          {/* Service tags */}
          <div className="flex flex-wrap gap-2 mb-10">
            {[
              "PCMSO", "PGR", "LTCAT", "Insalubridade e Periculosidade",
              "PPRA", "AET", "Treinamentos NRs", "e-Social",
            ].map((tag) => (
              <span
                key={tag}
                className="bg-primary/6 text-primary text-xs font-semibold px-3 py-1.5 rounded-full border border-primary/12"
              >
                {tag}
              </span>
            ))}
          </div>
          <PulseButton
            className="rounded-full h-13 px-8 bg-primary hover:bg-primary/90 text-white font-semibold text-base py-3.5"
            onClick={() => window.open(WHATSAPP_LINK, "_blank")}
            glowVariant="primary"
          >
            <FaWhatsapp className="mr-2.5 h-5 w-5" />
            Solicitar Proposta
          </PulseButton>
        </div>
      </motion.div>

    </div>
  </section>
);

const Credenciamento = () => (
  <section className="relative overflow-hidden bg-primary text-primary-foreground">
    {/* Dot grid texture */}
    <div
      className="absolute inset-0 opacity-[0.06] pointer-events-none"
      style={{
        backgroundImage: "radial-gradient(circle at 1.5px 1.5px, white 1.5px, transparent 0)",
        backgroundSize: "28px 28px",
      }}
    />
    {/* Glow blobs */}
    <div className="absolute top-0 right-1/4 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 left-0 w-56 h-56 bg-[#7ecbe0]/15 rounded-full blur-2xl pointer-events-none" />

    <div className="container mx-auto px-4 py-16 relative z-10">
      <div className="grid md:grid-cols-[1fr_300px] gap-10 items-center max-w-5xl mx-auto">

        {/* Left: copy */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 border border-white/25 text-white/80 text-xs font-bold tracking-widest uppercase mb-5">
            <Building className="h-3 w-3" />
            Credenciamento Empresarial
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
            Proteja sua equipe.<br />
            <span className="text-[#7ecbe0]">Cumpra a legislação.</span>
          </h2>
          <p className="text-white/75 text-base mb-8 max-w-lg leading-relaxed">
            Junte-se às empresas que já confiam na Opus SST para cuidar da saúde de seus colaboradores — com agilidade, qualidade e preço competitivo.
          </p>
          <div className="flex flex-wrap gap-2.5">
            {[
              "Processo ágil",
              "Atendimento personalizado",
              "Documentação completa",
            ].map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/12 border border-white/20 px-3 py-1.5 rounded-full text-white/85"
              >
                <CheckCircle2 className="h-3 w-3 text-[#7ecbe0] shrink-0" />
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* Right: CTA card */}
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-7 text-center shadow-xl">
          <div className="w-14 h-14 bg-[#25D366] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#25D366]/30">
            <FaWhatsapp className="h-7 w-7 text-white" />
          </div>
          <p className="text-white font-bold text-lg mb-1">Fale com a gente</p>
          <p className="text-white/55 text-sm mb-6 leading-snug">
            Credenciamento rápido<br />e sem burocracia
          </p>
          <PulseButton
            className="rounded-2xl h-12 px-5 bg-[#25D366] hover:bg-[#1db954] text-white font-bold text-sm w-full"
            onClick={() => window.open(WHATSAPP_LINK, "_blank")}
            glowVariant="green"
          >
            <FaWhatsapp className="mr-2 h-4 w-4" />
            Credenciar minha empresa
          </PulseButton>
        </div>

      </div>
    </div>
  </section>
);

const About = () => (
  <section id="sobre" className="py-28 relative overflow-hidden bg-gradient-to-br from-[#0b1f2a] via-[#12303f] to-[#0b1f2a]">
    {/* Subtle dot grid */}
    <div
      className="absolute inset-0 opacity-[0.04]"
      style={{
        backgroundImage: "radial-gradient(circle at 1.5px 1.5px, white 1.5px, transparent 0)",
        backgroundSize: "36px 36px",
      }}
    />
    {/* Glow blobs */}
    <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#436D82]/20 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#7ecbe0]/10 rounded-full blur-3xl pointer-events-none" />

    <div className="container mx-auto px-4 relative z-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/80 text-sm font-medium mb-6">
          <Star className="h-4 w-4 text-[#7ecbe0]" />
          Por que somos diferentes
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
          Por que escolher a{" "}
          <span className="text-[#7ecbe0]">Opus SST?</span>
        </h2>
        <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
          Muito mais do que conformidade legal — somos parceiros estratégicos para a saúde e segurança do seu negócio.
        </p>
      </motion.div>

      {/* Value cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-20">
        {[
          {
            icon: <Zap className="h-8 w-8" />,
            color: "from-[#436D82] to-[#7ecbe0]",
            glow: "shadow-[#436D82]/30",
            title: "Agilidade & Qualidade",
            label: "Entrega rápida",
            description:
              "Nosso time altamente qualificado garante serviços completos — exames, laudos, treinamentos e programas de segurança — com a agilidade que sua empresa precisa.",
          },
          {
            icon: <HeartPulse className="h-8 w-8" />,
            color: "from-[#1d6b47] to-[#25D366]",
            glow: "shadow-[#25D366]/20",
            title: "Prevenção & Bem-estar",
            label: "Foco em saúde",
            description:
              "Mais do que cumprir exigências legais, promovemos a prevenção ativa e o bem-estar dos colaboradores, reduzindo riscos e aumentando a produtividade.",
          },
          {
            icon: <Handshake className="h-8 w-8" />,
            color: "from-[#5a3a8a] to-[#9b6eca]",
            glow: "shadow-purple-500/20",
            title: "Parceria & Confiança",
            label: "Atendimento personalizado",
            description:
              "Valorizamos a parceria com nossos clientes, oferecendo soluções personalizadas e atendimento diferenciado para cada realidade empresarial.",
          },
        ].map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className={`relative bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm shadow-xl ${card.glow} hover:border-white/20 transition-all group`}
          >
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white mb-6 shadow-lg`}>
              {card.icon}
            </div>
            <span className="text-xs font-semibold tracking-widest text-white/40 uppercase mb-2 block">
              {card.label}
            </span>
            <h3 className="text-xl font-bold text-white mb-4">{card.title}</h3>
            <p className="text-white/60 leading-relaxed text-sm">{card.description}</p>
            {/* Bottom accent line */}
            <div className={`absolute bottom-0 left-8 right-8 h-0.5 rounded-full bg-gradient-to-r ${card.color} opacity-0 group-hover:opacity-60 transition-opacity`} />
          </motion.div>
        ))}
      </div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="grid grid-cols-3 gap-4 mb-20 border-y border-white/10 py-12 max-w-3xl mx-auto"
      >
        {[
          { value: "100%", label: "Exames na clínica", sub: "exceto raio-X" },
          { value: "Gratuito", label: "Estacionamento", sub: "amplo e no local" },
          { value: "Ágil", label: "Atendimento", sub: "preço competitivo" },
        ].map((stat, i) => (
          <div key={i} className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#7ecbe0] mb-1">{stat.value}</div>
            <div className="text-white font-semibold text-sm mb-0.5">{stat.label}</div>
            <div className="text-white/40 text-xs">{stat.sub}</div>
          </div>
        ))}
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="text-center"
      >
        <p className="text-white/50 text-sm mb-6 uppercase tracking-widest font-medium">
          Pronto para proteger sua equipe?
        </p>
        <PulseButton
          className="rounded-full bg-[#25D366] hover:bg-[#1db954] text-white h-18 px-12 text-xl font-bold shadow-2xl shadow-[#25D366]/40 py-5"
          onClick={() => window.open(WHATSAPP_LINK, "_blank")}
          glowVariant="green"
        >
          <FaWhatsapp className="mr-3 h-7 w-7" />
          Seja nosso parceiro — fale agora
        </PulseButton>
      </motion.div>
    </div>
  </section>
);

const DIFERENCIAIS = [
  {
    icon: Clock,
    title: "Atendimento por ordem de chegada",
    description: "Manhã e tarde, sem agendamento prévio para exames de rotina.",
    accent: "from-[#436D82] to-[#7ecbe0]",
  },
  {
    icon: Stethoscope,
    title: "Exames complementares na clínica",
    description: "Realizamos todos os exames complementares no local (exceto raio-X).",
    accent: "from-[#1d6b47] to-[#25D366]",
  },
  {
    icon: Car,
    title: "Estacionamento amplo e gratuito",
    description: "Conforto e praticidade para você e seus colaboradores.",
    accent: "from-[#5a3a8a] to-[#9b6eca]",
  },
  {
    icon: Bus,
    title: "Ponto de ônibus em frente",
    description: "Acesso fácil por transporte público, em frente ao Edifício.",
    accent: "from-[#b85c00] to-[#ffa940]",
  },
];

const Diferencial = () => (
  <section id="diferencial" className="py-20 sm:py-28 bg-gradient-to-b from-white via-slate-50/60 to-white relative overflow-hidden">
    {/* Subtle dot grid */}
    <div
      className="absolute inset-0 opacity-[0.04] pointer-events-none"
      style={{
        backgroundImage: "radial-gradient(circle at 1.5px 1.5px, #436D82 1.5px, transparent 0)",
        backgroundSize: "32px 32px",
      }}
    />
    {/* Glow blobs */}
    <div className="absolute top-20 -left-24 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#7ecbe0]/8 rounded-full blur-3xl pointer-events-none" />

    <div className="container mx-auto px-5 sm:px-6 relative z-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-14 sm:mb-20"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-5">
          <Sparkles className="h-3.5 w-3.5" />
          Por que escolher a Opus
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight text-slate-800 leading-tight">
          Nossos <span className="text-primary">Diferenciais</span>
        </h2>
        <p className="text-slate-500 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          Praticidade, agilidade e estrutura completa — pensados para a rotina das empresas.
        </p>
      </motion.div>

      {/* Bento grid: featured large card + 4 supporting cards */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-5 max-w-6xl mx-auto">

        {/* FEATURED — NR exams in <24h */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-2 lg:row-span-2 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1f2a] via-[#12303f] to-[#0b1f2a] text-white p-7 sm:p-10 shadow-xl border border-white/5 group"
        >
          {/* Decorative background */}
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle at 1.5px 1.5px, white 1.5px, transparent 0)",
              backgroundSize: "28px 28px",
            }}
          />
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-[#7ecbe0]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-56 h-56 bg-[#25D366]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col h-full min-h-[280px] sm:min-h-[420px]">
            {/* Top: badge + icon */}
            <div className="flex items-start justify-between mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#25D366]/15 border border-[#25D366]/30 text-[#5dd98e] text-[11px] font-bold tracking-widest uppercase">
                <Zap className="h-3 w-3" />
                Liberado em &lt; 24h
              </div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#436D82] to-[#7ecbe0] flex items-center justify-center text-white shadow-lg shadow-[#436D82]/30">
                <ShieldCheck className="h-7 w-7" />
              </div>
            </div>

            {/* Middle: copy */}
            <div className="mt-auto">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight mb-4">
                Exames de NR liberados em <span className="text-[#7ecbe0]">menos de 24h</span>
              </h3>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-6 max-w-md">
                Trabalho em altura, eletricidade e espaço confinado — agilidade que mantém sua operação rodando.
              </p>

              {/* NR chips */}
              <div className="flex flex-wrap gap-2">
                {[
                  { code: "NR-35", label: "Trabalho em altura" },
                  { code: "NR-10", label: "Eletricidade" },
                  { code: "NR-33", label: "Espaço confinado" },
                ].map((nr) => (
                  <div
                    key={nr.code}
                    className="inline-flex items-center gap-2 bg-white/8 border border-white/15 backdrop-blur-sm rounded-xl px-3 py-2"
                  >
                    <span className="text-[#7ecbe0] text-xs font-bold tracking-wide">{nr.code}</span>
                    <span className="text-white/55 text-xs hidden sm:inline">·</span>
                    <span className="text-white/70 text-xs hidden sm:inline">{nr.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* 4 supporting cards */}
        {DIFERENCIAIS.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 + i * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="lg:col-span-1 relative bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-7 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all group overflow-hidden"
            >
              {/* Top accent line on hover */}
              <div className={`absolute top-0 left-6 right-6 h-0.5 rounded-full bg-gradient-to-r ${item.accent} opacity-0 group-hover:opacity-100 transition-opacity`} />

              <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${item.accent} flex items-center justify-center text-white mb-5 shadow-md group-hover:scale-110 transition-transform`}>
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-2 leading-snug">
                {item.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          );
        })}

      </div>
    </div>
  </section>
);

const CLINIC_PHOTOS = [
  "https://opussst.com/wp-content/uploads/2025/02/8.png",
  "https://opussst.com/wp-content/uploads/2025/02/9.png",
  "https://opussst.com/wp-content/uploads/2025/02/10.png",
  "https://opussst.com/wp-content/uploads/2025/02/11.png",
];

const Galeria = () => (
  <section id="galeria" className="py-20 bg-white">
    <div className="container mx-auto px-4">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-4">
          <Building className="h-3.5 w-3.5" />
          Nosso Espaço
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-3 leading-tight">
          Conheça a nossa <span className="text-primary">clínica</span>
        </h2>
        <p className="text-slate-400 text-base max-w-sm mx-auto">
          Estrutura moderna e acolhedora para o atendimento dos seus colaboradores.
        </p>
      </motion.div>

      {/* 4-column uniform photo strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {CLINIC_PHOTOS.map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="group relative overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 bg-slate-100"
            style={{ aspectRatio: "4/5" }}
          >
            <img
              src={src}
              alt={`Clínica Opus SST — foto ${i + 1}`}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
            />
            {/* Subtle overlay on hover */}
            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
          </motion.div>
        ))}
      </div>

    </div>
  </section>
);

const MAPS_DIRECTIONS = "https://www.google.com/maps/dir/?api=1&destination=Rodovia+José+Carlos+Daux,+5025,+Saco+Grande,+Florianópolis,+SC,+Brasil";
const MAPS_EMBED = "https://maps.google.com/maps?q=Rodovia+Jos%C3%A9+Carlos+Daux,+5025,+Saco+Grande,+Florian%C3%B3polis,+SC,+Brasil&output=embed&hl=pt-BR&z=15";

const Contact = () => (
  <section id="contato" className="relative overflow-hidden bg-gradient-to-br from-[#0b1f2a] via-[#0f2a38] to-[#0b1f2a] text-white">
    {/* Dot grid */}
    <div
      className="absolute inset-0 opacity-[0.035] pointer-events-none"
      style={{
        backgroundImage: "radial-gradient(circle at 1.5px 1.5px, white 1.5px, transparent 0)",
        backgroundSize: "36px 36px",
      }}
    />
    {/* Glow accents */}
    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#436D82]/15 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#25D366]/8 rounded-full blur-3xl pointer-events-none" />

    <div className="relative z-10 container mx-auto px-4 py-24">

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/80 text-sm font-medium mb-5">
          <Phone className="h-3.5 w-3.5" />
          Entre em Contato
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
          Estamos aqui <span className="text-[#7ecbe0]">para você</span>
        </h2>
        <p className="text-white/55 text-lg max-w-xl mx-auto">
          Fale com nossa equipe e descubra como podemos cuidar da saúde e segurança da sua empresa.
        </p>
      </motion.div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">

        {/* Left: contact cards (2 cols) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 flex flex-col gap-4"
        >
          {/* Phone card */}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-4 bg-white/6 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl p-5 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-[#436D82]/40 flex items-center justify-center shrink-0 group-hover:bg-[#436D82]/60 transition-colors">
              <Phone className="h-5 w-5 text-[#7ecbe0]" />
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-white/40 mb-0.5">Telefone / WhatsApp</p>
              <p className="text-lg font-bold text-white">(48) 3050-5910</p>
            </div>
          </a>

          {/* Email card */}
          <a
            href="mailto:adm@opussst.com"
            className="group flex items-center gap-4 bg-white/6 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl p-5 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-[#436D82]/40 flex items-center justify-center shrink-0 group-hover:bg-[#436D82]/60 transition-colors">
              <Mail className="h-5 w-5 text-[#7ecbe0]" />
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-white/40 mb-0.5">E-mail</p>
              <p className="text-lg font-bold text-white">adm@opussst.com</p>
            </div>
          </a>

          {/* Address card */}
          <div className="flex items-start gap-4 bg-white/6 border border-white/10 rounded-2xl p-5">
            <div className="w-12 h-12 rounded-xl bg-[#436D82]/40 flex items-center justify-center shrink-0 mt-0.5">
              <Building className="h-5 w-5 text-[#7ecbe0]" />
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-white/40 mb-1">Endereço</p>
              <p className="text-base font-semibold text-white leading-relaxed">
                Rodovia José Carlos Daux, 5025<br />
                Edifício Business Decor — Térreo - Loja 12<br />
                Saco Grande, Florianópolis - SC
              </p>
              <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3">
                <p className="text-xs text-white/55 flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#7ecbe0] shrink-0" />
                  Estacionamento gratuito no local
                </p>
                <p className="text-xs text-white/55 flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#7ecbe0] shrink-0" />
                  Ponto de ônibus em frente ao edifício
                </p>
              </div>
            </div>
          </div>

          {/* WhatsApp CTA */}
          <div className="mt-2">
            <PulseButton
              className="w-full rounded-2xl bg-[#25D366] hover:bg-[#1db954] text-white h-14 text-base font-bold"
              onClick={() => window.open(WHATSAPP_LINK, "_blank")}
              glowVariant="green"
            >
              <FaWhatsapp className="mr-2.5 h-5 w-5" />
              Fale pelo WhatsApp agora
            </PulseButton>
          </div>
        </motion.div>

        {/* Right: Map (3 cols) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-3 flex flex-col gap-3"
        >
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex-1 min-h-[420px]">
            <iframe
              src={MAPS_EMBED}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "420px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Opus SST"
            />
          </div>
          <a
            href={MAPS_DIRECTIONS}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2.5 bg-white/8 hover:bg-white/14 border border-white/15 hover:border-white/25 text-white font-semibold text-sm py-3.5 px-6 rounded-xl transition-all"
          >
            <MapPin className="h-4 w-4 text-[#7ecbe0]" />
            Traçar rota — abrir no Google Maps
          </a>
        </motion.div>

      </div>
    </div>
  </section>
);

const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Medicina Ocupacional", href: "#servicos" },
  { label: "Segurança do Trabalho", href: "#servicos" },
  { label: "A Opus", href: "#sobre" },
  { label: "Diferencial", href: "#diferencial" },
  { label: "Contato", href: "#contato" },
];

const Footer = () => (
  <footer className="bg-white">
    {/* Top accent line */}
    <div className="h-[3px] w-full bg-gradient-to-r from-[#436D82] via-[#7ecbe0] to-[#436D82]" />

    <div className="container mx-auto px-6 py-10">
      <div className="grid md:grid-cols-[2fr_1fr_1.4fr] gap-10 md:gap-12">

        {/* Col 1: Brand + Instagram */}
        <div className="flex flex-col gap-5">
          <img
            src="https://opussst.com/wp-content/uploads/2025/02/logo-02-1024x576.png"
            alt="Opus SST Logo"
            className="h-24 w-auto object-contain object-left"
          />
          <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
            Sua parceira estratégica em medicina ocupacional e segurança do trabalho em Florianópolis - SC.
          </p>
          {/* Instagram */}
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-slate-300 uppercase mb-3">
              Siga-nos no Instagram
            </p>
            <a
              href="https://www.instagram.com/opus.sst/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2.5"
            >
              <div className="w-9 h-9 rounded-full bg-primary group-hover:bg-[#355870] flex items-center justify-center transition-colors shadow-sm">
                <FaInstagram className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm font-semibold text-slate-600 group-hover:text-primary transition-colors">
                @opus.sst
              </span>
            </a>
          </div>
        </div>

        {/* Col 2: Navigation */}
        <div>
          <p className="text-[10px] font-bold tracking-[0.2em] text-slate-300 uppercase mb-5">Navegação</p>
          <ul className="space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="group flex items-center gap-2 text-sm text-slate-500 hover:text-primary font-medium transition-colors"
                >
                  <span className="block w-3 h-px bg-slate-200 group-hover:w-5 group-hover:bg-primary transition-all duration-200" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Contact */}
        <div>
          <p className="text-[10px] font-bold tracking-[0.2em] text-slate-300 uppercase mb-5">Contato</p>
          <div className="space-y-4">
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="flex items-center gap-3 group">
              <div className="w-8 h-8 rounded-full bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center shrink-0 transition-colors">
                <Phone className="h-3.5 w-3.5 text-primary" />
              </div>
              <span className="text-sm font-medium text-slate-600 group-hover:text-primary transition-colors">(48) 3050-5910</span>
            </a>
            <a href="mailto:adm@opussst.com" className="flex items-center gap-3 group">
              <div className="w-8 h-8 rounded-full bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center shrink-0 transition-colors">
                <Mail className="h-3.5 w-3.5 text-primary" />
              </div>
              <span className="text-sm font-medium text-slate-600 group-hover:text-primary transition-colors">adm@opussst.com</span>
            </a>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="h-3.5 w-3.5 text-primary" />
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                Rod. José Carlos Daux, 5025<br />
                Ed. Business Decor — Térreo - Loja 12<br />
                Saco Grande · Florianópolis - SC
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>

    {/* Bottom bar */}
    <div className="border-t border-slate-100">
      <div className="container mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-1.5">
        <p className="text-xs text-slate-400">
          &copy; {new Date().getFullYear()} Opus SST. Todos os direitos reservados.
        </p>
        <p className="text-xs text-slate-300 tracking-wider uppercase">
          Florianópolis · SC
        </p>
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
        <Diferencial />
        <Services />
        <Credenciamento />
        <About />
        <Galeria />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
