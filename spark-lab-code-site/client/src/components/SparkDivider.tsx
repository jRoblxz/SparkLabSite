import { motion } from "framer-motion";

interface SparkDividerProps {
  /** "dark" = sits on the #1e1c1c background, "light" = sits on the #e4e0d7 background */
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Signature brand element for SparkLab: a thin oscilloscope-style voltage
 * trace that runs the width of the section. Used as a structural divider
 * between major blocks instead of a plain hairline — it's literally a
 * "spark" (the brand's namesake), and doubles as a place to encode a
 * one-line eyebrow/label.
 */
export default function SparkDivider({ tone = "dark", className = "" }: SparkDividerProps) {
  const line = tone === "dark" ? "#7c3aed" : "#1e1c1c";
  const fade = tone === "dark" ? "#1e1c1c" : "#e4e0d7";

  return (
    <div className={`relative w-full h-16 md:h-20 overflow-hidden pointer-events-none select-none ${className}`}>
      <svg
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <motion.polyline
          points="0,40 140,40 165,10 190,70 215,40 340,40 365,18 390,62 415,40 600,40 625,8 650,72 675,40 860,40 885,15 910,65 935,40 1060,40 1085,20 1110,60 1135,40 1200,40"
          fill="none"
          stroke={line}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.5}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.5 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
          viewport={{ once: true }}
        />
      </svg>
      {/* soft fade at the edges so the trace reads as ambient, not a hard rule */}
      <div
        className="absolute inset-y-0 left-0 w-24"
        style={{ background: `linear-gradient(to right, ${fade}, transparent)` }}
      />
      <div
        className="absolute inset-y-0 right-0 w-24"
        style={{ background: `linear-gradient(to left, ${fade}, transparent)` }}
      />
    </div>
  );
}
