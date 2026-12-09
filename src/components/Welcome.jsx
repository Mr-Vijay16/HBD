
import { motion } from "framer-motion";
import { Heart, Sparkles, Stars } from "lucide-react";

const floatingHearts = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: Math.random() * 5,
  duration: 5 + Math.random() * 5,
  size: 14 + Math.random() * 22,
}));

export default function Welcome({ onContinue }) {
  return (
    <section className="welcome">
      {/* Floating hearts */}
      <div className="floating-hearts">
        {floatingHearts.map((heart) => (
          <motion.div
            key={heart.id}
            className="floating-heart"
            style={{ left: heart.left }}
            initial={{ y: "110vh", opacity: 0 }}
            animate={{ y: "-10vh", opacity: [0, 0.8, 0] }}
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Heart size={heart.size} fill="#ff9acb" color="#ff9acb" />
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <motion.div
        className="welcome-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <motion.div
          className="sparkle-icon"
          animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Sparkles size={36} />
        </motion.div>

        <motion.p
          className="welcome-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          A LITTLE SURPRISE MADE WITH LOVE
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          Hey, <span>Maha!</span>
        </motion.h1>

        <motion.div
          className="heart-divider"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Heart fill="#ff78b7" color="#ff78b7" size={28} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
        >
          Something Special
          <br />
          <span>Awaits You...</span>
        </motion.h2>

        <motion.p
          className="welcome-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          A little world of happiness, beautiful memories
          and wishes created especially for you.
        </motion.p>

        <motion.button
          className="surprise-button"
          onClick={onContinue}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3 }}
        >
          <Stars size={19} />
          Open Your Surprise
          <Heart size={18} fill="white" />
        </motion.button>

        <motion.p
          className="welcome-footer"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Made with ❤️ just for you
        </motion.p>
      </motion.div>
    </section>
  );
}
