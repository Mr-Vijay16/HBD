import { useState } from "react";
import { PHOTOS, asset } from "../config";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Music2,
  Music,
  Sparkles,
  ArrowRight,
  Camera,
  PartyPopper,
  Play,
} from "lucide-react";

const balloons = [
  { id: 1, color: "#ff80b5", x: "5%", delay: 0 },
  { id: 2, color: "#b99aff", x: "17%", delay: 0.2 },
  { id: 3, color: "#ffcfdf", x: "29%", delay: 0.4 },
  { id: 4, color: "#a6d9f5", x: "41%", delay: 0.1 },
  { id: 5, color: "#ffc5a1", x: "53%", delay: 0.5 },
  { id: 6, color: "#d8a6f5", x: "65%", delay: 0.3 },
  { id: 7, color: "#ff91c8", x: "77%", delay: 0.6 },
  { id: 8, color: "#f6d28b", x: "89%", delay: 0.2 },
];

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.8 },
});

const BURST = [0, 60, 120, 180, 240, 300].map((deg) => ({
  x: Math.cos((deg * Math.PI) / 180) * 55,
  y: Math.sin((deg * Math.PI) / 180) * 55,
}));

function PhotoCard({ photo, index, onOpen }) {
  const [imageError, setImageError] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const handleClick = () => {
    if (!revealed) setRevealed(true);
    else onOpen(photo);
  };

  return (
    <motion.div
      className="polaroid-card"
      initial={{ opacity: 0, y: 100, scale: 0.3, rotate: 0 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotate: photo.rotation }}
      transition={{
        type: "spring",
        stiffness: 85,
        damping: 12,
        delay: index * 0.15,
      }}
      onClick={handleClick}
      style={{ cursor: "pointer" }}
      whileHover={{ scale: 1.05, rotate: 0, y: -6, zIndex: 5 }}
      whileTap={{ scale: 0.96 }}
    >
      <div className={`photo-frame ${revealed ? "" : "photo-hidden"}`}>
        {!imageError ? (
          <img
            src={asset(photo.file)}
            alt={`Maha memory ${index + 1}`}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="empty-photo">
            <Camera size={35} />
            <span>Add Maha's Photo</span>
            <small>{`maha${index + 1}.jpg`}</small>
          </div>
        )}

        <div className="reveal-cover">
          <Heart size={30} fill="#e879aa" color="#e879aa" />
          <span>TAP TO REVEAL</span>
        </div>
      </div>

      {revealed &&
        BURST.map((b, i) => (
          <motion.span
            key={i}
            className="photo-burst"
            initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
            animate={{ x: b.x, y: b.y, opacity: 0, scale: 1.3 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            💗
          </motion.span>
        ))}

      <div className="polaroid-caption">
        {revealed ? photo.caption : "A little surprise"}
        <Heart size={14} fill="#e879aa" color="#e879aa" />
      </div>
    </motion.div>
  );
}

export default function Gallery({ onContinue, onStartMusic }) {
  const [stage, setStage] = useState("music");
  const [openPhoto, setOpenPhoto] = useState(null);

  const startMusic = async () => {
    // Never get stuck here: move on whether or not the audio started.
    await onStartMusic();
    setStage("balloons");
  };

  const popBalloons = () => {
    if (stage !== "balloons") return;

    setStage("explosion");

    setTimeout(() => {
      setStage("photos");
    }, 1300);
  };

  return (
    <section className="gallery-screen">


      <div className="gallery-glow gallery-glow-one" />
      <div className="gallery-glow gallery-glow-two" />

      <AnimatePresence mode="wait">

        {/* STAGE 1: MUSIC FIRST */}

        {stage === "music" && (
          <motion.div
            key="music"
            className="music-intro"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="music-heart"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart size={65} fill="#ed78b4" color="#ed78b4" />
            </motion.div>

            <Sparkles size={28} className="music-sparkle" />

            <motion.p className="gallery-subtitle" {...fadeUp(0.5)}>
  PRESS PLAY, THIS ONE IS FOR YOU
</motion.p>

<motion.h1 {...fadeUp(0.9)}>
  A Little Song
  <br />
  <span>Made Of My Wishes 💗</span>
</motion.h1>

<motion.p className="music-intro-description" {...fadeUp(1.3)}>
  Before the memories begin, I want you to hear
  something. I know you don't like music, but this
  time, listen for me 😁
</motion.p>

            <motion.button
              className="music-start-button"
              onClick={startMusic}
              {...fadeUp(1.7)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play size={21} fill="white" />
              Play Special Song
              <Music2 size={20} />
            </motion.button>

            <motion.p className="music-intro-footer" {...fadeUp(2.2)}>
  Put your worries aside, just listen 💗
</motion.p>
          </motion.div>
        )}

        {/* STAGE 2: BALLOONS */}

        {stage === "balloons" && (
          <motion.div
            key="balloons"
            className="balloon-intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
          >
            <div className="balloon-heading">
              <Sparkles size={30} />

              <p>A LITTLE SURPRISE FOR YOU</p>

              <h1>
                Are you ready for the
                <span> Magic?</span>
              </h1>

              <p className="balloon-description">
  Pop the balloons and let the celebration begin! 🎈
</p>
            </div>

            <div className="balloon-stage">
              {balloons.map((balloon) => (
                <motion.div
                  key={balloon.id}
                  className="balloon-position"
                  style={{ left: balloon.x }}
                  initial={{ y: 450, opacity: 0 }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: 1,
                    rotate: [0, 8, -8, 0],
                  }}
                  transition={{
                    y: {
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: balloon.delay,
                    },
                    rotate: {
                      duration: 3,
                      repeat: Infinity,
                      delay: balloon.delay,
                    },
                    opacity: { duration: 0.7, delay: balloon.delay },
                  }}
                >
                  <div
                    className="balloon-shape"
                    style={{
                      background: `radial-gradient(circle at 30% 25%, white, ${balloon.color} 35%, ${balloon.color})`,
                    }}
                  />
                  <div className="balloon-string" />
                </motion.div>
              ))}
            </div>

            <motion.button
              className="pop-button"
              onClick={popBalloons}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
            >
              <PartyPopper size={20} />
              Pop the Balloons!
              <Heart size={18} fill="white" />
            </motion.button>
          </motion.div>
        )}

        {/* STAGE 3: EXPLOSION */}

        {stage === "explosion" && (
          <motion.div
            key="explosion"
            className="explosion-screen"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <motion.div
              animate={{
                scale: [0.5, 1.5, 1],
                rotate: [0, 15, -15, 0],
              }}
              transition={{ duration: 1 }}
            >
              <PartyPopper size={90} color="#e879aa" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Surprise, Maha! 💗
            </motion.h1>

            <p>Your beautiful memories are waiting...</p>

            <div className="explosion-sparkles">✨ 💖 ✨ 🎉 ✨</div>
          </motion.div>
        )}

        {/* STAGE 4: EIGHT PHOTOS */}

        {stage === "photos" && (
          <motion.div
            key="photos"
            className="gallery-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="gallery-heading-icon">
              <Sparkles size={30} />
            </div>

            <p className="gallery-subtitle">
              A COLLECTION OF BEAUTIFUL MOMENTS
            </p>

            <h1>
              Some beautiful memories
              <br />
              <span>made just for you 💗</span>
            </h1>

            <p className="gallery-description">
  Every picture of you makes me smile.
  Here are some of my favourites.
</p>

            <div className="gallery-decoration">
              <Heart fill="#e879aa" color="#e879aa" size={18} />
              <span>Memories I keep close</span>
              <Heart fill="#c28be8" color="#c28be8" size={18} />
            </div>

            <div className="polaroid-grid eight-photos">
              {PHOTOS.map((photo, index) => (
                <PhotoCard
                  key={photo.id}
                  photo={photo}
                  index={index}
                  onOpen={setOpenPhoto}
                />
              ))}
            </div>

            <motion.button
              className="gallery-continue"
              onClick={onContinue}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.8 }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
            >
              Next Surprise
              <ArrowRight size={19} />
            </motion.button>

            <p className="gallery-footer">
              Little moments, kept forever 💗
            </p>
          </motion.div>
        )}

      </AnimatePresence>

      {/* PHOTO LIGHTBOX */}

      <AnimatePresence>
        {openPhoto && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenPhoto(null)}
          >
            <motion.figure
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={asset(openPhoto.file)} alt={openPhoto.caption} />
              <figcaption>{openPhoto.caption} 💗</figcaption>
              <button onClick={() => setOpenPhoto(null)}>Close ✕</button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MUSIC CONTROL AFTER MUSIC STARTS */}

      

      

    </section>
  );
}
