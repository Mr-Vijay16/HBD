
import { useState, useRef, useEffect } from "react";
import { BIRTH_DATE } from "../config";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Gift, PartyPopper } from "lucide-react";
import VoiceMessage from "./VoiceMessage";

import ReplyButton from "./ReplyButton";

const BURST = ["💗", "💕", "✨", "🌸", "💖", "🎉", "🎈", "🦋"];

export default function FinalSurprise() {
  const [wishMade, setWishMade] = useState(false);
  const [candlesOut, setCandlesOut] = useState(false);
  const [micState, setMicState] = useState("idle"); // idle | listening | denied
  const micRef = useRef({ stream: null, ctx: null, raf: 0 });

  // random burst particles, created once
  const [burst] = useState(() =>
    Array.from({ length: 44 }, (_, i) => {
      const angle = (i / 44) * Math.PI * 2 + Math.random() * 0.4;
      const dist = 140 + Math.random() * 260;
      return {
        id: i,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        size: 18 + Math.random() * 18,
        emoji: BURST[i % BURST.length],
      };
    })
  );

  const daysSince = BIRTH_DATE
    ? Math.floor((Date.now() - new Date(BIRTH_DATE).getTime()) / 86400000)
    : null;

  const stopMic = () => {
    const m = micRef.current;
    cancelAnimationFrame(m.raf);
    m.stream?.getTracks().forEach((t) => t.stop());
    m.ctx?.close().catch(() => {});
    micRef.current = { stream: null, ctx: null, raf: 0 };
  };

  useEffect(() => stopMic, []);

  const blowCandles = () => {
    if (candlesOut) return;
    stopMic();
    setCandlesOut(true);
    setTimeout(() => setWishMade(true), 1400);
  };

  // Optional: blow into the phone/laptop microphone to put the candles out.
  const listenForBlow = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      ctx.createMediaStreamSource(stream).connect(analyser);
      micRef.current = { stream, ctx, raf: 0 };
      setMicState("listening");

      const data = new Uint8Array(analyser.fftSize);
      let loud = 0;
      const tick = () => {
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (const v of data) sum += ((v - 128) / 128) ** 2;
        const rms = Math.sqrt(sum / data.length);
        loud = rms > 0.12 ? loud + 1 : 0;
        if (loud > 8) return blowCandles();
        micRef.current.raf = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      setMicState("denied");
    }
  };

  return (
    <section className="final-surprise">

      <div className="final-glow final-glow-one" />
      <div className="final-glow final-glow-two" />

      {!wishMade ? (
        <>
          <motion.div
            className="final-heading"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            <Sparkles size={30} />

            <p>ONE LAST LITTLE SURPRISE</p>

            <h1>
              Make a Wish,
              <span> Maha! 💗</span>
            </h1>

            <p>
              Close your eyes, make a beautiful wish
              and let your birthday magic begin.
            </p>
          </motion.div>

          <motion.div
            className="birthday-cake-container"
            initial={{ opacity: 0, scale: 0.5, y: 60 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 70, delay: 0.9 }}
          >
            <motion.div
              className="cake-sparkle"
              animate={{
                rotate: [0, 15, -15, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              ✨
            </motion.div>

            <div className="birthday-candles">
              {[1, 2, 3].map((candle) => (
                <div className="candle" key={candle}>
                  {!candlesOut ? (
                    <motion.div
                      className="candle-flame"
                      animate={{
                        scaleY: [1, 0.8, 1.1, 1],
                        scaleX: [1, 0.9, 1.05, 1],
                      }}
                      transition={{
                        duration: 0.7,
                        repeat: Infinity,
                      }}
                    />
                  ) : (
                    <motion.span
                      className="candle-smoke"
                      initial={{ opacity: 0.9, y: 0, scale: 0.6 }}
                      animate={{ opacity: 0, y: -50, scale: 1.8 }}
                      transition={{ duration: 1.3 }}
                    >
                      💨
                    </motion.span>
                  )}
                </div>
              ))}
            </div>

            <div className="cake-top">
              <span>💗</span>
              <span>Happy Birthday</span>
              <span>💗</span>
            </div>

            <div className="cake-middle" />
            <div className="cake-bottom" />
            <div className="cake-plate" />
          </motion.div>

          <motion.div
            className="wish-instruction"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
          >
            <Heart fill="#e879aa" color="#e879aa" size={18} />
            Make a wish from your heart
            <Heart fill="#e879aa" color="#e879aa" size={18} />
          </motion.div>

          <motion.button
  className="make-wish-button"
  onClick={blowCandles}
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 2.6, duration: 0.7 }}
  whileHover={{ scale: 1.08 }}
  whileTap={{ scale: 0.93 }}
>
            <Sparkles size={19} />
            Blow the Candles
          </motion.button>

          {micState === "idle" && (
            <button className="mic-blow-button" onClick={listenForBlow}>
              🎤 Or really blow into your phone
            </button>
          )}
          {micState === "listening" && (
            <p className="mic-hint">Listening… take a deep breath and blow! 💨</p>
          )}
          {micState === "denied" && (
            <p className="mic-hint">No problem – just tap the button above 💗</p>
          )}
        </>
      ) : (
        <AnimatePresence>
          <motion.div
            className="final-message"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            style={{ position: "relative", zIndex: 2 }}
          >
            <motion.div
              className="celebration-icon"
              initial={{ rotate: -30, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
            >
              <PartyPopper size={55} />
            </motion.div>

            <motion.div
              className="final-hearts"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              💗 ✨ 💕 ✨ 💗
            </motion.div>

            <p className="final-small-heading">
  ONE LAST WISH FOR YOU
</p>

<h1>
  Happy Birthday,
  <span> My Favourite One 💗</span>
</h1>

            <p className="final-love-message">
              I wish I could make every moment of your life
              as beautiful as your smile.

              <br /><br />

              May you always find happiness in little things,
              strength in difficult moments and love in
              everything around you.

              <br /><br />

              Keep smiling, keep shining and never stop
              being the wonderful person you are.

              <br /><br />

              I hope this year brings you everything you wish for,
              and a few surprises you didn't expect.
            </p>

                        <p className="final-love-message">
              
            </p>

            

            <motion.div
              className="final-love"
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart fill="#ed70aa" color="#ed70aa" size={42} />
            </motion.div>

            {daysSince !== null && daysSince > 0 && (
              <p className="days-counter">
                {daysSince.toLocaleString()} days of you being wonderful 🌸
              </p>
            )}

            <h2>With all my love, always. 💌</h2>

            <VoiceMessage />

            <ReplyButton />

            <div className="final-footer">
              <Gift size={17} />
              The most beautiful chapter of my life is you. 🦋
              No words, just endless love for you. 💕
            </div>

            <button
              className="replay-button"
              onClick={() => window.location.reload()}
            >
              Relive the Surprise ↻
            </button>
          </motion.div>
        </AnimatePresence>
      )}

      {/* FLOATING DECORATIONS - LEFT AND RIGHT EDGES */}

      {wishMade && (
        <div className="burst-layer" aria-hidden="true">
          {burst.map((b) => (
            <motion.span
              key={b.id}
              className="burst-piece"
              style={{ fontSize: b.size }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 0.3 }}
              animate={{ x: b.x, y: b.y, opacity: 0, scale: 1.4, rotate: 360 }}
              transition={{ duration: 2.2, ease: "easeOut" }}
            >
              {b.emoji}
            </motion.span>
          ))}
        </div>
      )}

      {wishMade && (
        <div
          className="final-confetti"
          style={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
            pointerEvents: "none",
            zIndex: 1,
          }}
        >
          {Array.from({ length: 36 }, (_, i) => {
            const isLeft = i % 2 === 0;

            const leftPosition = isLeft
              ? 2 + ((i * 13) % 7)
              : 91 + ((i * 11) % 7);

            return (
              <motion.span
                key={i}
                style={{
                  position: "absolute",
                  left: `${leftPosition}%`,
                  top: 0,
                  fontSize: `${14 + (i % 3) * 5}px`,
                  opacity: 0,
                }}
                initial={{
                  y: "-8vh",
                  rotate: 0,
                  opacity: 0,
                }}
                animate={{
                  y: "105vh",
                  rotate: isLeft ? 360 : -360,
                  opacity: [0, 0.8, 0.8, 0],
                }}
                transition={{
                  duration: 6 + (i % 4),
                  delay: (i % 9) * 0.7,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {["💗", "💕", "✨", "🌸", "💖"][i % 5]}
              </motion.span>
            );
          })}
        </div>
      )}

    </section>
  );
}
