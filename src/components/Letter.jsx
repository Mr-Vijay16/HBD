
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Sparkles,
  Mail,
  ArrowRight,
  Flower2,
} from "lucide-react";

export default function Letter({ onContinue }) {
  const [isOpen, setIsOpen] = useState(false);

  const wishes = [
    "Happy Birthday, my dear Maha! ❤️",
    "Today is a very special day because someone as beautiful as you came into this world.",
    "I may not always have the perfect words to express what you mean to me, but I want you to know how special you are.",
    "Your smile makes ordinary moments beautiful. Your happiness means more than words can explain.",
    "I wish you endless happiness, good health, success and all the beautiful things your heart dreams of.",
    "May every new day bring you reasons to smile, and may all your dreams come true.",
    "No matter how many birthdays come and go, I hope you always keep that beautiful smile.",
  ];

  return (
    <section className="letter-screen">

      <div className="letter-glow letter-glow-one" />
      <div className="letter-glow letter-glow-two" />

      <motion.div
        className="letter-heading"
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Sparkles size={28} />

        <p>A LITTLE MESSAGE FROM MY HEART</p>

        <h1>
          A Letter For
          <span> My Maha 💗</span>
        </h1>

        <p className="letter-subtitle">
          Some feelings are too special to express in words...
          but I still wanted to try.
        </p>
      </motion.div>

      <div className="envelope-area">

        {/* Decorative hearts */}
        {[1, 2, 3, 4, 5].map((heart) => (
          <motion.div
            key={heart}
            className={`floating-letter-heart heart-${heart}`}
            animate={{
              y: [0, -25, 0],
              opacity: [0.5, 1, 0.5],
              rotate: [0, 15, -15, 0],
            }}
            transition={{
              duration: 3 + heart * 0.4,
              repeat: Infinity,
            }}
          >
            <Heart fill="#e879aa" color="#e879aa" size={18} />
          </motion.div>
        ))}

        <AnimatePresence mode="wait">

          {!isOpen ? (
            <motion.div
              key="closed-envelope"
              className="envelope-wrapper"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: "spring", stiffness: 100 }}
              onClick={() => setIsOpen(true)}
            >
              <motion.div
                className="envelope"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                <div className="envelope-back" />

                <div className="envelope-front" />

                <div className="envelope-flap" />

                <div className="envelope-seal">
                  <Heart fill="white" color="white" size={30} />
                </div>

                <div className="envelope-name">
                  <span>For My</span>
                  <strong>Maha ❤️</strong>
                </div>
              </motion.div>

              <motion.button
                className="open-letter-button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail size={19} />
                Open Your Letter
              </motion.button>

              <p className="envelope-hint">
                Tap the envelope to open your surprise 💌
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="opened-letter"
              className="love-letter-paper"
              initial={{ opacity: 0, y: 100, rotateX: 25, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 75,
                damping: 14,
              }}
            >
              <div className="letter-paper-decoration">
                <Flower2 size={25} />
                <Heart fill="#e879aa" color="#e879aa" size={19} />
                <Flower2 size={25} />
              </div>

              <p className="letter-date">
                A SPECIAL DAY · JUST FOR YOU
              </p>

              <h2>My Dear Maha,</h2>

              <div className="letter-message">
                {wishes.map((wish, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.4 + index * 0.65,
                      duration: 0.7,
                    }}
                  >
                    {wish}
                  </motion.p>
                ))}
              </div>

              <motion.div
                className="letter-signature"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 5 }}
              >
                <p>With lots of love,</p>
                <h3>Someone who wishes you endless happiness ❤️</h3>
              </motion.div>

              <div className="letter-bottom-decoration">
                <Heart fill="#e879aa" color="#e879aa" size={20} />
                <span>Made with love, especially for you</span>
                <Heart fill="#e879aa" color="#e879aa" size={20} />
              </div>

              <motion.button
                className="letter-next-button"
                onClick={onContinue}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 5.5 }}
                whileHover={{ scale: 1.05 }}
              >
                One More Surprise
                <ArrowRight size={19} />
              </motion.button>

            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </section>
  );
}
