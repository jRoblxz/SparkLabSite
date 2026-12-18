import { motion } from 'framer-motion';
import SparkDivider from '@/components/SparkDivider';
import "@fontsource/league-spartan/700.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Navegação',
      links: [
        { name: 'Especialidades', href: '/#services' },
        { name: 'Cases', href: '/#portfolio' },
        { name: 'Sobre', href: '/#about' },
        { name: 'Contato', href: '/#contact' },
      ],
    },
    {
      title: 'Especialidades',
      links: [
        { name: 'Sistemas de Gestão & Estoque', href: '/#services' },
        { name: 'Presença Digital & E-commerce', href: '/#services' },
        { name: 'Aplicativos Exclusivos', href: '/#services' },
        { name: 'Câmeras Inteligentes (IA)', href: '/#services' },
      ],
    },
    {
      title: 'Contato',
      links: [
        { name: 'WhatsApp: (18) 99665-3079', href: 'https://wa.me/5518996653079' },
        { name: 'contato@sparklab.dev.br', href: 'mailto:contato@sparklab.dev.br' },
        { name: 'Instagram', href: 'https://www.instagram.com/joaoroblxz' },
        { name: 'LinkedIn', href: 'https://linkedin.com/in/joaoroblez' },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <footer className="bg-[#1e1c1c] text-[#e4e0d7] pt-4 pb-28 md:pb-16 relative overflow-hidden font-spartan">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <motion.div
          className="absolute bottom-0 left-0 w-96 h-96 bg-[#7c3aed] rounded-full mix-blend-multiply filter blur-3xl"
          animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
          transition={{ duration: 12, repeat: Infinity as any }}
        />
      </div>

      <SparkDivider tone="dark" className="mb-6" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-8 mb-12"
        >
          {/* Brand */}
          <motion.div variants={itemVariants} className="space-y-4">
            {/* o PNG tem margem transparente em cima e embaixo; a altura maior compensa (igual à Navigation) */}
            <a href="/" className="flex items-center h-12 -ml-1 overflow-visible">
              <img src="/logo_branca.png" alt="SparkLab" className="h-32 w-auto object-contain" />
            </a>
            <p className="text-[#d4d0c8] font-sans">
              Sistemas de gestão, sites e aplicativos sob medida para tirar o seu negócio das planilhas.
            </p>
            <p className="text-sm text-[#a39d92] font-sans">Presidente Prudente, SP</p>
          </motion.div>

          {/* Links */}
          {footerLinks.map((section, index) => (
            <motion.div key={index} variants={itemVariants} className="space-y-4">
              <h4 className="font-semibold text-white">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <motion.a
                      href={link.href}
                      {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      whileHover={{ x: 5 }}
                      className="text-[#d4d0c8] hover:text-[#7c3aed] transition-colors duration-300 font-sans"
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="h-px bg-gradient-to-r from-transparent via-[#7c3aed] to-transparent mb-8 origin-left"
        />

        {/* Bottom */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center"
        >
          <motion.p variants={itemVariants} className="text-[#d4d0c8] font-sans">
            © {currentYear} SparkLab. Todos os direitos reservados.
          </motion.p>

          <motion.p variants={itemVariants} className="text-sm text-[#a39d92] font-mono mt-4 md:mt-0 md:mr-48">
            Feito com ⚡ pela própria SparkLab
          </motion.p>
        </motion.div>
      </div>
    </footer>
    );
}
