
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music, Music2 } from "lucide-react";

import Welcome from "./components/Welcome";
import Gallery from "./components/Gallery";
import Letter from "./components/Letter";
import FinalSurprise from "./components/FinalSurprise";
import Reasons from "./components/Reasons";
import Countdown from "./components/Countdown";
import { SONG, UNLOCK_AT } from "./config";

import "./App.css";

function BirthdayReveal({ onContinue }) {
  const confetti = Array.from({ length: 35 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 4,
    duration: 3 + Math.random() * 4,
    color: ["#ff79b7", "#c99cff", "#ffd166", "#ffffff"][i % 4],
  }));

  return (
    <section className="birthday-screen">
      <div className="birthday-glow glow-one" />
      <div className="birthday-glow glow-two" />

      <div className="confetti-container">
        {confetti.map((piece) => (
          <motion.span
            key={piece.id}
            className="confetti-piece"
            style={{
              left: piece.left,
              backgroundColor: piece.color,
            }}
            initial={{ y: "-10vh", rotate: 0, opacity: 0 }}
            animate={{
              y: "110vh",
              rotate: 720,
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: piece.duration,
              delay: piece.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <motion.div
        className="birthday-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <motion.div
          className="birthday-top-icon"
          animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          🎁
        </motion.div>

        <p className="birthday-label">
          TODAY IS YOUR SPECIAL DAY
        </p>

        <h1>
          Happy Birthday,
          <span> Maha!</span>
        </h1>

        <motion.div
          className="birthday-cake"
          initial={{ opacity: 0, y: 40, scale: 0.5 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <motion.div
            className="cake-emoji"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🎂
          </motion.div>

          <div className="cake-sparkles">
            ✨　💗　✨
          </div>
        </motion.div>

        <h2>A day as beautiful as you...</h2>

        <p className="birthday-description">
          May your life always be filled with happiness,
          beautiful moments, endless smiles and all the
          love your heart deserves.
        </p>

        <div className="birthday-hearts">
          💗　💕　💗
        </div>

        <motion.button
          className="continue-button"
          onClick={onContinue}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
        >
          ✨ Continue the Surprise ✨
        </motion.button>

        <p className="birthday-footer">
          A little world, endless love. ❤️
        </p>
      </motion.div>
    </section>
  );
}


const isLocked = () => {
  if (!UNLOCK_AT) return false;
  if (new URLSearchParams(window.location.search).has("preview")) return false;
  return Date.now() < new Date(UNLOCK_AT).getTime();
};

function App() {
  const [currentScreen, setCurrentScreen] = useState(() =>
  isLocked() ? "countdown" : "welcome"
);
  const [isPlaying, setIsPlaying] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);

  const audioRef = useRef(null);

  // Start the song when Maha clicks Play Our Special Song.
  // The story ALWAYS continues, even if the browser blocks / fails to load
  // the audio – the floating "Play Our Song" button lets her retry any time.
  const startMusic = async () => {
    const audio = audioRef.current;
    setMusicStarted(true);
    if (!audio) return false;

    try {
      audio.volume = 0;
      await audio.play();
      setIsPlaying(true);

      // gentle fade-in
      let v = 0;
      const fade = setInterval(() => {
        v = Math.min(1, v + 0.05);
        audio.volume = v;
        if (v >= 1) clearInterval(fade);
      }, 120);
      return true;
    } catch (error) {
      audio.volume = 1;
      console.error("Music playback failed:", error);
      return false;
    }
  };

  // Global play/pause control
  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Music playback failed:", error);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const showGallery = ["gallery", "letter", "reasons", "final"].includes(
    currentScreen
  );

  return (
    <main className="app-container">

      {/* ONE AUDIO PLAYER FOR THE ENTIRE WEBSITE */}

      <audio
        ref={audioRef}
        onError={() => console.error("Song failed to load:", SONG)}
        src={SONG}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* WELCOME AND BIRTHDAY SCREENS */}

      <AnimatePresence mode="wait">

        {currentScreen === "countdown" && (
  <motion.div
    key="countdown"
    className="screen-wrapper"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.8 }}
  >
    <Countdown onUnlock={() => setCurrentScreen("welcome")} />
  </motion.div>
)}

        {currentScreen === "welcome" && (
          <motion.div
            key="welcome"
            className="screen-wrapper"
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.7 }}
          >
            <Welcome
              onContinue={() => setCurrentScreen("birthday")}
            />
          </motion.div>
        )}

        {currentScreen === "birthday" && (
          <motion.div
            key="birthday"
            className="screen-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <BirthdayReveal
              onContinue={() => setCurrentScreen("gallery")}
            />
          </motion.div>
        )}

      </AnimatePresence>

      {/* KEEP GALLERY MOUNTED TO PRESERVE ITS ANIMATIONS */}

      {showGallery && (
        <div
          className="screen-wrapper"
          style={{
            display: currentScreen === "gallery" ? "block" : "none",
          }}
        >
          <Gallery
            onContinue={() => setCurrentScreen("letter")}
            onStartMusic={startMusic}
          />
        </div>
      )}

      {/* LOVE LETTER */}

      <AnimatePresence mode="wait">

        {currentScreen === "letter" && (
          <motion.div
            key="letter"
            className="screen-wrapper"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
          >
            <Letter
              onContinue={() => setCurrentScreen("reasons")}
            />
          </motion.div>
        )}

      </AnimatePresence>

      {/* REASONS SHE IS SPECIAL */}

      <AnimatePresence mode="wait">

        {currentScreen === "reasons" && (
          <motion.div
            key="reasons"
            className="screen-wrapper"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Reasons onContinue={() => setCurrentScreen("final")} />
          </motion.div>
        )}

      </AnimatePresence>

      {/* FINAL BIRTHDAY SURPRISE */}

      <AnimatePresence mode="wait">

        {currentScreen === "final" && (
          <motion.div
            key="final"
            className="screen-wrapper"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <FinalSurprise />
          </motion.div>
        )}

      </AnimatePresence>

      {/* GLOBAL MUSIC PLAYER - VISIBLE ON ALL SCREENS AFTER START */}

      {musicStarted && (
        <motion.div
          className="global-music-control"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <button
            className="music-button"
            onClick={toggleMusic}
          >
            {isPlaying ? (
              <>
                <Music size={18} />
                Pause Song
                <span className="music-bars playing">
                  <i /><i /><i /><i />
                </span>
              </>
            ) : (
              <>
                <Music2 size={18} />
                Play Song
              </>
            )}
          </button>
        </motion.div>
      )}

    </main>
  );
}

export default App;
