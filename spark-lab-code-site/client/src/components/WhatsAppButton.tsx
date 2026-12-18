import { motion } from "framer-motion";

const WHATSAPP_URL =
  "https://wa.me/5518996653079?text=" +
  encodeURIComponent("Olá! Vim pelo site da SparkLab e quero conversar sobre um projeto.");

/** Botão flutuante de WhatsApp, fixo no canto inferior direito. */
export default function WhatsAppButton() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed bottom-5 right-5 md:bottom-8 md:right-8 z-50 flex items-center gap-2 rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.4)] p-3.5 md:pr-5"
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7 fill-white flex-shrink-0" aria-hidden>
        <path d="M16.004 3C8.82 3 3 8.82 3 16c0 2.296.6 4.537 1.74 6.51L3 29l6.68-1.71A12.94 12.94 0 0 0 16.004 29C23.18 29 29 23.18 29 16S23.18 3 16.004 3Zm0 23.64c-1.98 0-3.92-.53-5.61-1.54l-.4-.24-3.97 1.02 1.06-3.86-.26-.41A10.6 10.6 0 0 1 5.36 16c0-5.87 4.77-10.64 10.64-10.64S26.64 10.13 26.64 16 21.87 26.64 16.004 26.64Zm5.84-7.97c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.45 4.81.76.33 1.36.53 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
      </svg>
      <span className="hidden md:inline text-sm font-semibold">Fale com a gente</span>
    </motion.a>
  );
}
