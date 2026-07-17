// src/components/LanguageSwitcher.tsx
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

// Trocamos os Emojis por links de imagens SVG em alta qualidade
const LANGUAGES = [
  { code: "pt", label: "Português", sub: "pt-BR", flagUrl: "https://flagcdn.com/br.svg" },
  { code: "en", label: "English", sub: "en-US", flagUrl: "https://flagcdn.com/us.svg" },
  { code: "es", label: "Español", sub: "es-ES", flagUrl: "https://flagcdn.com/es.svg" },
];

export default function LanguageSwitcher() {
  const [language, setLanguage] = useState("pt");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Configura o GTranslate
    (window as any).gtranslateSettings = {
      default_language: "pt",
      detect_browser_language: true,
      languages: ["pt", "en", "es"],
      wrapper_selector: ".hidden_gtranslate",
    };

    // 2. Injeta o script de tradução
    if (!document.getElementById("gt-script")) {
      const script = document.createElement("script");
      script.id = "gt-script";
      script.src = "https://cdn.gtranslate.net/widgets/latest/float.js";
      script.defer = true;
      document.body.appendChild(script);
    }

    // 3. Lê o cookie do GTranslate
    const match = document.cookie.match(/(^|;) ?googtrans=([^;]*)(;|$)/);
    if (match) {
      const lang = match[2].split("/").pop();
      if (lang && LANGUAGES.some((l) => l.code === lang)) {
        setLanguage(lang);
      }
    }

    // Fecha o menu ao clicar fora
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleTranslate = (code: string) => {
    setLanguage(code);
    setOpen(false);

    // Força o idioma no cookie oficial
    const domain = window.location.hostname;
    document.cookie = `googtrans=/pt/${code}; path=/;`;
    document.cookie = `googtrans=/pt/${code}; path=/; domain=.${domain};`;

    // Recarrega para aplicar a tradução
    window.location.reload();
  };

  const current = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];

  return (
    <div ref={ref} className="relative z-[100] flex items-center">
      {/* Container invisível do GTranslate */}
      <div className="hidden_gtranslate" style={{ display: "none" }}></div>

      {/* Botão Principal (Trigger) */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center gap-2 pl-3 pr-2 py-2 rounded-full border border-white/10 bg-[#1e1c1c] text-[#e4e0d7] hover:border-[#7c3aed]/50 hover:bg-[#2a2828] transition-all cursor-pointer shadow-sm"
      >
        {/* Bandeira Imagem no Botão Fechado */}
        <img 
          src={current.flagUrl} 
          alt={current.label} 
          className="w-4 h-3 object-cover rounded-sm shadow-[0_0_2px_rgba(0,0,0,0.5)]" 
        />
        <span className="text-sm font-semibold tracking-wide">{current.code.toUpperCase()}</span>
        <ChevronDown
          size={14}
          className={`text-white/50 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown com os idiomas */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            role="listbox"
            className="absolute right-0 top-[calc(100%+0.5rem)] w-52 p-2 rounded-2xl border border-white/10 bg-[#151414] shadow-[0_10px_40px_rgba(0,0,0,0.5)] overflow-hidden z-[100]"
          >
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                role="option"
                aria-selected={lang.code === language}
                onClick={() => handleTranslate(lang.code)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all cursor-pointer ${
                  lang.code === language
                    ? "bg-[#7c3aed]/10 border border-[#7c3aed]/20" 
                    : "border border-transparent hover:bg-white/5"
                }`}
              >
                {/* Bandeira Imagem no Dropdown */}
                <div className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full overflow-hidden border border-white/10">
                  <img 
                    src={lang.flagUrl} 
                    alt={lang.label} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                
                {/* Textos em coluna (Nome + Sigla) */}
                <div className="flex-1 flex flex-col">
                  <span
                    className={`text-sm font-semibold ${
                      lang.code === language ? "text-white" : "text-[#d4d0c8]"
                    }`}
                  >
                    {lang.label}
                  </span>
                  <span className="text-xs text-[#5a5753] font-mono mt-0.5">
                    {lang.sub}
                  </span>
                </div>

                {/* Pontinho de seleção */}
                {lang.code === language && (
                  <div className="w-1.5 h-1.5 rounded-full bg-[#7c3aed] shadow-[0_0_8px_#7c3aed]"></div>
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}