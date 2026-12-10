import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { UNLOCK_AT } from "../config";

const timeLeft = () => new Date(UNLOCK_AT).getTime() - Date.now();

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.25, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const boxesWrap = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const pop = {
  hidden: { opacity: 0, scale: 0.5 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 120, damping: 12 },
  },
};

const HEARTS = [
  { left: "6%", delay: 0, size: 18 },
  { left: "18%", delay: 3, size: 24 },
  { left: "30%", delay: 6, size: 16 },
  { left: "44%", delay: 1.5, size: 22 },
  { left: "58%", delay: 4.5, size: 18 },
  { left: "70%", delay: 7.5, size: 26 },
  { left: "82%", delay: 2, size: 20 },
  { left: "92%", delay: 5, size: 16 },
];

export default function Countdown({ onUnlock }) {
  const [left, setLeft] = useState(timeLeft);

  useEffect(() => {
    const id = setInterval(() => {
      const l = timeLeft();
      if (l <= 0) {
        clearInterval(id);
        onUnlock();
      } else {
        setLeft(l);
      }
    }, 250);
    return () => clearInterval(id);
  }, [onUnlock]);

  const total = Math.max(0, Math.floor(left / 1000));
  const hurry = total <= 10;

  const parts = [
    { label: "Days", value: Math.floor(total / 86400) },
    { label: "Hours", value: Math.floor((total % 86400) / 3600) },
    { label: "Minutes", value: Math.floor((total % 3600) / 60) },
    { label: "Seconds", value: total % 60, live: true },
  ];

  return (
    <section className="countdown-screen">
      <div className="countdown-hearts" aria-hidden="true">
        {HEARTS.map((h, i) => (
          <span
            key={i}
            style={{
              left: h.left,
              fontSize: h.size,
              animationDelay: `${h.delay}s`,
            }}
          >
            💗
          </span>
        ))}
      </div>

      <motion.div
        className="countdown-content"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={item}>
          <motion.span
            style={{ display: "inline-block" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles size={34} className="countdown-icon" />
          </motion.span>
        </motion.div>

        <motion.p className="countdown-small" variants={item}>
          SOMETHING SPECIAL IS WAITING
        </motion.p>

        <motion.h1 variants={item}>
          Your Surprise Is{" "}
          <span>
            Getting Ready{" "}
            <motion.span
              style={{ display: "inline-block" }}
              animate={{ y: [0, -10, 0], rotate: [0, -8, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            >
              🎁
            </motion.span>
          </span>
        </motion.h1>

        <motion.p className="countdown-text" variants={item}>
          Your surprise unlocks at 12:00 AM on 12 December.
          Come back at midnight.
        </motion.p>

        <motion.div className="countdown-boxes" variants={boxesWrap}>
          {parts.map((p) => (
            <motion.div
              key={p.label}
              variants={pop}
              className={`countdown-box ${p.live ? "live" : ""} ${
                hurry ? "hurry" : ""
              }`}
            >
              <motion.strong
                key={p.value}
                initial={{ y: -16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {String(p.value).padStart(2, "0")}
              </motion.strong>
              <span>{p.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}