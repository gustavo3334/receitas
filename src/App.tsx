/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ReactNode, useRef } from "react";
import { generateProductImage } from "./services/imageService";
import { motion, AnimatePresence } from "motion/react";
import { 
  CheckCircle2, 
  ArrowRight, 
  Play, 
  Clock, 
  Users, 
  Star, 
  AlertCircle, 
  ChevronDown, 
  MessageCircle,
  ShieldCheck,
  Zap,
  TrendingDown,
  Check
} from "lucide-react";

// --- Components ---

const Button = ({ children, className = "", onClick, variant = "default" }: { children: ReactNode, className?: string, onClick?: () => void, variant?: "default" | "pulse" }) => (
  <motion.button 
    onClick={onClick}
    whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
    whileTap={{ scale: 0.95 }}
    animate={variant === "pulse" ? { 
      scale: [1, 1.03, 1],
      boxShadow: [
        "0 0 0px rgba(34, 197, 94, 0)",
        "0 0 25px rgba(34, 197, 94, 0.4)",
        "0 0 0px rgba(34, 197, 94, 0)"
      ]
    } : {
      scale: [1, 1.02, 1],
    }}
    transition={{ 
      duration: 2, 
      repeat: Infinity, 
      ease: "easeInOut" 
    }}
    className={`w-full py-4 px-6 rounded-xl font-bold text-xl relative overflow-hidden flex items-center justify-center gap-2 shadow-lg transition-colors ${className}`}
  >
    <motion.div
      initial={{ x: "-100%" }}
      animate={{ x: "200%" }}
      transition={{ 
        duration: 2, 
        repeat: Infinity, 
        repeatDelay: 3,
        ease: "linear" 
      }}
      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
    />
    <span className="relative z-10 flex items-center gap-2">
      {children}
    </span>
  </motion.button>
);

const Testimonial = ({ name, age, text, delay, image }: { name: string, age: number, text: string, delay: number, image?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    viewport={{ once: true }}
    className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-3"
  >
    <div className="flex gap-1 text-yellow-400">
      {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
    </div>
    <p className="text-gray-700 italic">"{text}"</p>
    <div className="flex items-center gap-3 mt-2">
      {image ? (
        <SafeImage 
          src={image} 
          alt={name} 
          className="w-10 h-10 rounded-full border border-pink-100"
          fallback={`https://ui-avatars.com/api/?name=${name}&background=fce7f3&color=db2777&bold=true`}
        />
      ) : (
        <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 font-bold">
          {name[0]}
        </div>
      )}
      <div>
        <h4 className="font-bold text-gray-900">{name}, {age} anos</h4>
        <span className="text-xs text-green-600 font-medium">Cliente Verificada</span>
      </div>
    </div>
  </motion.div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left font-bold text-gray-900 text-lg"
      >
        {question}
        <ChevronDown className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pt-3 text-gray-600 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SafeImage = ({ 
  src, 
  alt, 
  className = "", 
  fallback = "https://picsum.photos/seed/fallback/800/1000",
  aspectRatio = "aspect-auto"
}: { 
  src: string | null | undefined, 
  alt: string, 
  className?: string,
  fallback?: string,
  aspectRatio?: string
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [currentSrc, setCurrentSrc] = useState<string | null>(null);

  // Reset state when src changes
  useEffect(() => {
    if (src) {
      setCurrentSrc(src);
      setHasError(false);
      setIsLoaded(false);
    } else {
      setCurrentSrc(fallback);
      setHasError(false);
      setIsLoaded(false);
    }
  }, [src, fallback]);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setCurrentSrc(fallback);
    }
  };

  return (
    <div className={`relative overflow-hidden bg-gray-50 ${aspectRatio} ${className}`}>
      {/* Loading Spinner */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center z-10 bg-gray-50">
          <div className="w-8 h-8 border-4 border-pink-200 border-t-pink-600 rounded-full animate-spin" />
        </div>
      )}
      
      {/* Actual Image */}
      {currentSrc && (
        <img
          src={currentSrc}
          alt={alt}
          onLoad={() => setIsLoaded(true)}
          onError={handleError}
          className={`w-full h-full object-cover transition-all duration-700 ${isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
          referrerPolicy="no-referrer"
          loading="lazy"
        />
      )}
      
      {/* Error State (if fallback also fails) */}
      {hasError && !isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-400 p-4 text-center text-xs">
          <AlertCircle size={24} className="mb-2 opacity-20" />
        </div>
      )}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 minutes countdown
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const fetchImage = async () => {
      setIsGenerating(true);
      const img = await generateProductImage();
      setGeneratedImage(img);
      setIsGenerating(false);
    };
    fetchImage();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const scrollToOffer = () => {
    document.getElementById("offer")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-pink-100 selection:text-pink-600">
      
      {/* Top Urgency Bar */}
      <div className="bg-red-600 text-white py-2 px-4 text-center text-sm font-bold flex items-center justify-center gap-2 sticky top-0 z-50">
        <Clock size={16} />
        OFERTA POR TEMPO LIMITADO: {formatTime(timeLeft)}
      </div>

      {/* 1. Headline & Subheadline */}
      <header className="bg-white pt-12 pb-8 px-6 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block bg-pink-50 text-pink-600 px-4 py-1 rounded-full text-sm font-bold mb-6 tracking-wide uppercase"
        >
          Método Testado e Aprovado
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="font-black text-gray-900 leading-tight mb-8 tracking-tight"
        >
          <span className="text-3xl md:text-5xl block mb-3">
            O método simples que está ajudando mulheres a <span className="text-pink-600">eliminar até 4kg de inchaço</span> em poucos dias
          </span>
          <span className="text-lg md:text-2xl block text-gray-500 font-bold">— sem dieta restritiva e sem academia</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          Descubra o <span className="font-bold text-gray-900">Protocolo Anti-Inchaço 14D</span> que ativa seu corpo para eliminar retenção de líquido naturalmente e reduzir a barriga visivelmente.
        </motion.p>
        
        {/* 3. CTA Top */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <a href="https://go.tribopay.com.br/bksbydj6zb" className="block w-full max-w-md mx-auto">
            <Button 
              className="bg-green-500 hover:bg-green-600 text-white"
            >
              QUERO ELIMINAR O INCHAÇO AGORA! <ArrowRight size={20} />
            </Button>
          </a>
          <p className="mt-4 text-sm text-gray-500 flex items-center justify-center gap-1">
            <ShieldCheck size={14} className="text-green-500" /> Acesso imediato + garantia
          </p>
        </motion.div>

        {/* 4. Mini VSL Section (Moved here) */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div 
            className="relative aspect-video bg-gray-900 rounded-3xl overflow-hidden shadow-2xl group border-4 border-white cursor-pointer"
            onClick={() => setIsVideoPlaying(true)}
          >
            {!isVideoPlaying ? (
              <>
                <SafeImage 
                  src="https://img.youtube.com/vi/_pyeJVOnuY4/maxresdefault.jpg" 
                  alt="Thumbnail VSL" 
                  className="w-full h-full opacity-60 group-hover:scale-105 transition-transform duration-700"
                  fallback="https://picsum.photos/seed/vsl_thumb/1280/720"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center z-20">
                  <div className="w-20 h-20 bg-pink-600 rounded-full flex items-center justify-center mb-6 shadow-lg group-hover:bg-pink-500 transition-colors animate-pulse">
                    <Play size={40} fill="white" className="ml-2" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black mb-2 drop-shadow-md uppercase">Assista ao vídeo abaixo</h3>
                  <p className="text-lg font-medium opacity-90 drop-shadow-md">Veja como mulheres comuns estão desinchando até 4kg em poucos dias</p>
                </div>
              </>
            ) : (
              <iframe 
                src="https://www.youtube.com/embed/_pyeJVOnuY4?autoplay=1&mute=0&rel=0&modestbranding=1&playsinline=1" 
                title="VSL Video"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              />
            )}
            
            {!isVideoPlaying && (
              <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gray-800">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 60, ease: "linear" }}
                  className="h-full bg-pink-600"
                />
              </div>
            )}
          </div>
          
        </div>
      </header>

      {/* 🎯 ABERTURA (conexão com dor) */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <div className="space-y-4 text-xl md:text-2xl text-gray-700 font-medium leading-relaxed">
            <p>Se no final do dia sua barriga parece maior do que de manhã…</p>
            <p>Se suas roupas estão apertando mesmo sem você ter engordado…</p>
            <p>E se você já tentou de tudo, mas o inchaço sempre volta…</p>
            <p className="text-2xl md:text-3xl font-black text-gray-900 mt-8">👉 O problema pode não ser gordura.</p>
            <p className="mt-4">Na maioria dos casos, é <span className="text-pink-600 font-bold underline">retenção de líquido e inflamação</span> no corpo.</p>
            <p className="text-gray-900 font-bold">E é exatamente isso que esse método resolve.</p>
          </div>
        </div>
      </section>

      {/* 5. Pain & Identification */}
      <section className="bg-gray-900 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black mb-12 text-center leading-tight uppercase">
            Você se identifica com isso?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Acorda com a barriga ok, mas termina o dia inchada",
              "Sente as roupas apertarem ao longo do dia",
              "Já tentou dietas e nada resolveu de verdade",
              "Evita fotos ou espelho por causa da barriga",
              "Sente desconforto abdominal frequente"
            ].map((pain, i) => (
              <div key={i} className="flex gap-4 items-start bg-gray-800 p-6 rounded-2xl border border-gray-700">
                <AlertCircle className="text-pink-500 shrink-0" />
                <p className="text-lg font-medium">{pain}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-center text-xl text-gray-400 font-medium">
            👉 Se respondeu <span className="text-white font-bold">“sim”</span>, você <span className="text-white font-bold underline">NÃO está sozinha</span>.
          </p>
        </div>
      </section>

      {/* 6. Presentation of Solution (Merged with Protocolo 14D) */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          {/* Top Part: Protocol Branding */}
          <div className="text-center mb-20">
            <p className="text-pink-600 font-bold uppercase tracking-widest text-sm mb-4">Apresentamos o:</p>
            <h2 className="text-4xl md:text-7xl font-black text-gray-900 mb-8 leading-tight tracking-tighter">Protocolo Anti-Inchaço 14D</h2>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">Um método simples baseado em combinações estratégicas de alimentos que:</p>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left max-w-5xl mx-auto">
              {[
                "Desinflamam o organismo",
                "Eliminam líquidos retidos",
                "Aceleram o metabolismo naturalmente",
                "Reduzem a barriga em poucos dias"
              ].map((item, idx) => (
                <div key={idx} className="bg-pink-50 p-6 rounded-2xl shadow-sm flex items-center gap-4 border border-pink-100">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 shrink-0">
                    <Check size={20} />
                  </div>
                  <p className="font-bold text-gray-800 text-sm leading-tight">{item}</p>
                </div>
              ))}
            </div>
            <p className="mt-12 text-gray-500 italic">Tudo isso usando receitas fáceis e acessíveis.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-pink-100/50 rounded-[40px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <SafeImage 
                src={generatedImage} 
                alt="70 Receitas Anti-Inchaço - Guia Premium" 
                aspectRatio="aspect-[4/5]"
                className="rounded-3xl shadow-2xl relative z-10 rotate-2 group-hover:rotate-0 transition-all duration-700 border-8 border-white"
                fallback="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1000&auto=format&fit=crop"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-5 rounded-2xl shadow-2xl border border-gray-100 flex items-center gap-4 z-20 transform group-hover:scale-110 transition-transform duration-500">
                <div className="bg-green-100 p-2 rounded-full">
                  <TrendingDown className="text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Resultado Médio</p>
                  <p className="text-lg font-black text-gray-900">-4kg em poucos dias</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col gap-6">
              <h3 className="text-4xl md:text-5xl font-black text-gray-900 mb-2 leading-tight uppercase tracking-tighter">70 Receitas Anti-Inchaço</h3>
              <p className="text-lg text-gray-600 mb-4">O guia prático que materializa o protocolo no seu dia a dia, com receitas deliciosas e fáceis de fazer.</p>
              
              <div className="space-y-4 mb-6">
                <h4 className="font-black text-gray-900 uppercase tracking-wider text-sm">O que você vai receber:</h4>
                {[
                  "Protocolo Anti-Inchaço 14D (Guia Principal)",
                  "70 Receitas Práticas (Sucos, Chás e Refeições)",
                  "Guia de Combinações Estratégicas",
                  "BÔNUS: Lista de Compras Econômica",
                  "BÔNUS: Guia de Desintoxicação Express"
                ].map((item, i) => (
                  <div key={i} className="flex gap-3 items-center font-bold text-gray-800">
                    <CheckCircle2 className="text-green-500 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="p-8 bg-pink-50 rounded-3xl border border-pink-100">
                <h4 className="font-black text-pink-600 mb-4 uppercase text-sm tracking-widest">Resultados esperados:</h4>
                <ul className="space-y-2">
                  {[
                    "Reduzir medidas rapidamente",
                    "Diminuir o inchaço abdominal",
                    "Sentir a barriga mais leve já nos primeiros dias",
                    "Ter mais energia no dia a dia",
                    "Voltar a se sentir bem com o próprio corpo"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700 font-medium">
                      <div className="w-1.5 h-1.5 bg-pink-400 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 📸 RESULTADOS REAIS (Animated Marquee) */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 mb-12 text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-6 uppercase tracking-tighter">📸 Resultados Reais</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Veja a transformação real de quem seguiu o protocolo completo nos últimos 14 dias.</p>
        </div>
        
        <div className="relative flex overflow-hidden">
          {/* Marquee Container */}
          <motion.div 
            className="flex gap-6 whitespace-nowrap py-4"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              duration: 30, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {[
              "https://i.pinimg.com/736x/00/c7/ef/00c7ef3b45086f44b07e56c5b1366cd5.jpg",
              "https://conteudo.imguol.com.br/c/entretenimento/42/2020/11/18/como-emagreci---ana-1605713550826_v2_1080x1080.png",
              "https://i.pinimg.com/1200x/25/f4/d9/25f4d9f2d6eced3f74e8b6ec1158d676.jpg",
              "https://i.pinimg.com/1200x/82/88/1a/82881ab5a82d7d82995a2a6c00bfad45.jpg",
              "https://i.pinimg.com/736x/2a/a2/ef/2aa2ef1cab9740ad0e612978a0110bfa.jpg",
              // Duplicates for infinite effect
              "https://i.pinimg.com/736x/00/c7/ef/00c7ef3b45086f44b07e56c5b1366cd5.jpg",
              "https://conteudo.imguol.com.br/c/entretenimento/42/2020/11/18/como-emagreci---ana-1605713550826_v2_1080x1080.png",
              "https://i.pinimg.com/1200x/25/f4/d9/25f4d9f2d6eced3f74e8b6ec1158d676.jpg",
              "https://i.pinimg.com/1200x/82/88/1a/82881ab5a82d7d82995a2a6c00bfad45.jpg",
              "https://i.pinimg.com/736x/2a/a2/ef/2aa2ef1cab9740ad0e612978a0110bfa.jpg"
            ].map((src, i) => (
              <div 
                key={i} 
                className="w-[300px] md:w-[400px] shrink-0 rounded-3xl overflow-hidden shadow-xl border-4 border-pink-50 bg-gray-50 group"
              >
                <SafeImage 
                  src={src} 
                  alt={`Resultado Real ${i + 1}`} 
                  className="w-full h-[400px] md:h-[500px] transition-transform group-hover:scale-[1.05] duration-500"
                  fallback={`https://picsum.photos/seed/result_${i % 5}/400/500`}
                />
                <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                  <Star size={12} className="text-yellow-400" fill="currentColor" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-900">Prova Real</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 8. Social Proof (Testimonials) */}
      <section className="bg-pink-50 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4">MAIS DE <span className="text-pink-600">5.000 MULHERES</span> JÁ TRANSFORMARAM SEUS CORPOS</h2>
            <p className="text-gray-600 font-medium">Veja o que quem já testou está dizendo:</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Testimonial 
              name="Patrícia Melo" age={31} delay={0.1}
              image="https://f.i.uol.com.br/fotografia/2019/11/25/15747303665ddc7a7e36d20_1574730366_3x2_md.jpg"
              text="O melhor investimento que fiz esse ano. Simples, prático e funciona de verdade." 
            />
            <Testimonial 
              name="Renata Alves" age={37} delay={0.2}
              image="https://f.i.uol.com.br/fotografia/2019/11/25/15747303665ddc7a7e6e6ee_1574730366_3x2_md.jpg"
              text="Senti diferença logo no segundo dia. O estufamento abdominal acabou completamente." 
            />
            <Testimonial 
              name="Sônia Rocha" age={52} delay={0.3}
              image="https://static7.depositphotos.com/1192060/736/i/450/depositphotos_7361867-stock-photo-portrait-of-an-older-woman.jpg"
              text="Mesmo na menopausa, consegui desinchar muito. Esse guia é essencial pra toda mulher." 
            />
          </div>
        </div>
      </section>


      {/* 10. Objection Killing (FAQ) */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-12 italic">DÚVIDAS FREQUENTES</h2>
          <div className="space-y-2">
            <FAQItem 
              question="Isso funciona mesmo?" 
              answer="Sim, porque atua na causa do inchaço (retenção e inflamação) através de combinações estratégicas de alimentos." 
            />
            <FAQItem 
              question="Preciso fazer dieta restrita?" 
              answer="Não. As receitas são simples, equilibradas e pensadas para serem incluídas na sua rotina sem sofrimento." 
            />
            <FAQItem 
              question="Serve pra quem não faz academia?" 
              answer="Sim. O foco total do método é a alimentação estratégica para desinflamar o corpo." 
            />
            <FAQItem 
              question="Em quanto tempo vejo resultado?" 
              answer="Muitas mulheres relatam resultados visíveis já nos primeiros dias seguindo o protocolo corretamente." 
            />
            <FAQItem 
              question="Como recebo o acesso?" 
              answer="Imediatamente após a confirmação do pagamento, você receberá um e-mail com o link para acessar o seu guia digital." 
            />
            <FAQItem 
              question="Tenho garantia?" 
              answer="Sim. Você tem 7 dias de garantia incondicional. Se não gostar, devolvemos seu dinheiro." 
            />
          </div>
        </div>
      </section>

      {/* 11. Scarcity & Urgency + Offer */}
      <section id="offer" className="bg-gray-900 text-white py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            className="bg-pink-600 inline-block px-6 py-2 rounded-full font-black text-sm uppercase tracking-widest mb-8"
          >
            ⚠️ Oferta disponível por tempo limitado
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight uppercase">
            Recupere sua autoestima e seu corpo hoje!
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Não deixe para amanhã o corpo que você pode começar a construir agora. O acesso pode ser encerrado a qualquer momento.
          </p>

          {/* 💰 ANCORAGEM DE VALOR */}
          <div className="mb-16 bg-gray-800 p-8 rounded-3xl border border-gray-700 text-left">
            <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-wider">Se você fosse resolver isso com um profissional, gastaria:</h3>
            <div className="space-y-3 mb-8">
              <div className="flex justify-between text-gray-400">
                <span>Nutricionista</span>
                <span className="font-bold text-white">R$200 a R$500</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Plano alimentar</span>
                <span className="font-bold text-white">R$150+</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Consultas contínuas</span>
                <span className="font-bold text-white">R$300+</span>
              </div>
              <div className="pt-3 border-t border-gray-700 flex justify-between text-lg">
                <span className="font-bold text-gray-300">Investimento Total</span>
                <span className="font-black text-red-500 line-through">Fácil passar de R$1.000</span>
              </div>
            </div>
            <p className="text-center text-gray-300 font-medium italic">Mas hoje você não precisa disso.</p>
          </div>
          
          <div className="bg-white text-gray-900 p-8 md:p-12 rounded-[40px] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-yellow-400 text-gray-900 font-black px-8 py-2 rotate-45 translate-x-8 translate-y-4 shadow-md">
              60% OFF
            </div>
            
            <p className="text-gray-500 line-through text-xl mb-2">De R$ 97,00</p>
            <p className="text-gray-500 text-lg mb-4">Pagamento único — acesso imediato por apenas:</p>
            <div className="flex items-center justify-center gap-2 mb-8">
              <span className="text-2xl font-bold">3x de</span>
              <span className="text-6xl md:text-7xl font-black text-pink-600 tracking-tighter">R$ 10,96</span>
            </div>
            <p className="text-gray-900 font-bold text-xl mb-8">Ou R$ 32,90 à vista</p>
            
            {/* 12. Final CTA */}
            <a href="https://go.tribopay.com.br/bksbydj6zb" className="block w-full">
              <Button variant="pulse" className="bg-green-500 hover:bg-green-600 text-white py-6 text-2xl">
                QUERO ELIMINAR O INCHAÇO AGORA! <ArrowRight size={24} />
              </Button>
            </a>

            {/* 🛡️ GARANTIA */}
            <div className="mt-10 p-6 bg-blue-50 rounded-2xl border border-blue-100 text-left flex flex-col md:flex-row items-center gap-6">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center shrink-0 shadow-lg">
                <ShieldCheck size={40} className="text-white" />
              </div>
              <div>
                <h4 className="font-black text-blue-900 text-xl mb-1 uppercase">7 Dias de Garantia Total</h4>
                <p className="text-blue-800 text-sm leading-relaxed">
                  Se não gostar ou não ver resultados: <span className="font-bold underline">devolvemos 100% do seu dinheiro</span>. Sem perguntas.
                </p>
              </div>
            </div>
            
            <div className="mt-8 flex flex-wrap justify-center gap-6 items-center">
              <img src="https://www.bh1.com.br/wp-content/uploads/2018/05/logomarca-visa.gif" alt="Visa" className="h-8" referrerPolicy="no-referrer" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Mastercard_2019_logo.svg/1280px-Mastercard_2019_logo.svg.png" alt="Mastercard" className="h-8" referrerPolicy="no-referrer" />
              <img src="https://www.advocacianunes.com.br/wp-content/uploads/2022/04/logo-pix-icone-1024.png" alt="Pix" className="h-10" referrerPolicy="no-referrer" />
            </div>
          </div>
          
          <div className="mt-12 flex items-center justify-center gap-4 text-gray-400">
            <div className="flex items-center gap-2">
              <ShieldCheck size={20} className="text-green-500" />
              <span className="text-sm font-bold uppercase">Compra 100% Segura</span>
            </div>
            <div className="w-px h-4 bg-gray-700" />
            <div className="flex items-center gap-2">
              <Users size={20} className="text-blue-500" />
              <span className="text-sm font-bold uppercase">5.421 Alunas</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-600 py-12 px-6 text-center text-xs">
        <div className="max-w-4xl mx-auto space-y-4">
          <p>© 2026 70 Receitas Anti-Inchaço. Todos os direitos reservados.</p>
          <p>Este site não faz parte do Google ou do Facebook. Além disso, este site NÃO é endossado pelo Google ou Facebook de nenhuma maneira.</p>
          <p className="max-w-2xl mx-auto">AVISO LEGAL: Os resultados podem variar de pessoa para pessoa. As informações contidas neste guia não substituem o aconselhamento médico profissional.</p>
          <div className="flex justify-center gap-4 underline">
            <a href="#">Termos de Uso</a>
            <a href="#">Privacidade</a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button (Social Proof/Support) */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="bg-green-500 text-white p-4 rounded-full shadow-2xl flex items-center gap-2 font-bold"
        >
          <MessageCircle size={24} fill="white" />
          <span className="hidden md:inline">Falar com Suporte</span>
        </motion.button>
      </div>

    </div>
  );
}
