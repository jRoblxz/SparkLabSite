import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, Zap } from "lucide-react";
import { useLocation } from "wouter";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import "@fontsource/league-spartan/500.css";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [, navigate] = useLocation();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Início", href: "#home" },
    { label: "Serviços", href: "#services" },
    { label: "Portfólio", href: "#portfolio" },
    { label: "Sobre", href: "#about" },
  ];

  // NOVA FUNÇÃO: Intercepta o clique e faz o scroll suave
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false); // Fecha o menu mobile se estiver aberto

    const targetId = href.replace("#", "");
    const elem = document.getElementById(targetId);
    
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    } else if (href === "#home") {
      // Fallback para o Início caso a div #home não exista
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleHomeClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsOpen(false);
  };

  const handleContactClick = () => {
    setIsOpen(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed top-0 inset-x-0 z-50 font-spartan">
      <motion.div
        style={{ scaleX }}
        className="h-[2px] bg-[#7c3aed] origin-left shadow-[0_0_8px_#7c3aed]"
      />

      <nav
        className={`mx-auto transition-all duration-500 ease-in-out ${
          scrolled
            ? "mt-3 max-w-5xl rounded-2xl border border-white/10 bg-[#1e1c1c]/85 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.4)] px-3"
            : "mt-0 max-w-full rounded-none border-b border-transparent bg-transparent px-4 sm:px-6 lg:px-8"
        }`}
      >
        <div className="flex justify-between items-center h-16 md:h-[4.5rem]">
          {/* Logo */}
          <motion.span
            onClick={handleHomeClick}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="cursor-pointer h-10 md:h-12 flex items-center group flex-shrink-0"
          >
            <img
              src="/logo_branca.png"
              alt="SparkLab"
              className="h-32 md:h-36 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </motion.span>

          {/* Desktop Navigation */}
          <div
            className="hidden md:flex items-center gap-1 mx-4 px-1.5 py-1.5 rounded-full border border-white/5 bg-black/20"
            onMouseLeave={() => setHovered(null)}
          >
            {navItems.map((item, i) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                onMouseEnter={() => setHovered(i)}
                className="relative px-4 py-2 rounded-full text-sm font-mono text-[#d4d0c8] hover:text-white transition-colors"
              >
                {hovered === i && (
                  <motion.span
                    layoutId="navHoverPill"
                    className="absolute inset-0 rounded-full bg-white/10 border border-[#7c3aed]/30"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-colors ${
                      hovered === i ? "bg-[#7c3aed]" : "bg-white/20"
                    }`}
                  />
                  {item.label}
                </span>
              </a>
            ))}
          </div>

          {/* Controles Direitos */}
          <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
            <LanguageSwitcher />

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(124, 58, 237, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              onClick={handleContactClick}
              className="hidden md:flex px-5 py-2.5 bg-[#7c3aed] text-white text-sm font-medium rounded-xl hover:bg-[#6d28d9] transition-all items-center gap-2 shadow-[0_0_15px_rgba(124,58,237,0.2)] whitespace-nowrap"
            >
              Começar Projeto <Zap size={15} className="fill-white" />
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-[#e4e0d7] hover:text-[#7c3aed] transition-colors focus:outline-none p-1"
              aria-label="Menu"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="md:hidden overflow-hidden"
            >
              <div className="flex flex-col gap-1 py-4 border-t border-white/10 mt-2">
                {navItems.map(item => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="flex items-center gap-2 text-[#e4e0d7] text-base font-mono hover:text-[#7c3aed] px-3 py-3 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7c3aed]" />
                    {item.label}
                  </a>
                ))}

                <motion.button
                  onClick={handleContactClick}
                  className="mt-3 px-6 py-4 mx-2 bg-[#7c3aed] text-white font-bold rounded-xl hover:bg-[#6d28d9] transition-colors text-center flex items-center justify-center gap-2"
                >
                  Começar Projeto <Zap size={18} className="fill-white" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
}