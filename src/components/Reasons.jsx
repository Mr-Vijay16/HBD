import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, ArrowRight } from "lucide-react";
import { REASONS } from "../config";

export default function Reasons({ onContinue }) {
  const [revealed, setRevealed] = useState([]);

  const reveal = (i) =>
    setRevealed((prev) => (prev.includes(i) ? prev : [...prev, i]));

  const allDone = revealed.length === REASONS.length;

  return (
    <section className="reasons-screen">
      <div className="letter-glow letter-glow-one" />
      <div className="letter-glow letter-glow-two" />

      <motion.div
        className="reasons-heading"
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
      >
        <Sparkles size={28} />
        <p>TAP EACH HEART</p>
          <h1>
            Things I Love <span>About You 💗</span>
          </h1>
      </motion.div>

      <div className="reasons-grid">
        {REASONS.map((reason, i) => {
          const open = revealed.includes(i);
          return (
            <motion.button
    key={i}
    className={`reason-card ${open ? "open" : ""}`}
    onClick={() => reveal(i)}
    initial={{ opacity: 0, scale: 0.6, y: 40 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.8 + i * 0.2 }}
    whileTap={{ scale: 0.96 }}
  >
    <div className="reason-inner">

      <div className="reason-face reason-front">
        <motion.span
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.15 }}
        >
          <Heart fill="#e879aa" color="#e879aa" size={34} />
        </motion.span>
        <small>#{i + 1}</small>
      </div>

      <div className="reason-face reason-back">
        <span>{reason}</span>
      </div>

    </div>
  </motion.button>
          );
        })}
      </div>

      <motion.button
        className="letter-next-button reasons-next"
        onClick={onContinue}
        initial={{ opacity: 0 }}
        animate={{ opacity: allDone ? 1 : 0.35 }}
        disabled={!allDone}
        whileHover={allDone ? { scale: 1.05 } : {}}
      >
        {allDone ? "One Last Surprise" : `${revealed.length}/${REASONS.length} opened`}
        <ArrowRight size={19} />
      </motion.button>
    </section>
  );
}
