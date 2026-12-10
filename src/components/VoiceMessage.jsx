import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mic, Pause } from "lucide-react";
import { VOICE } from "../config";

export default function VoiceMessage() {
  const voiceRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  // the background song is the only <audio> tag on the page
  const getSong = () => document.querySelector("audio");

  const toggle = async () => {
    if (!voiceRef.current) voiceRef.current = new Audio(VOICE);
    const voice = voiceRef.current;
    const song = getSong();

    if (playing) {
      voice.pause();
      setPlaying(false);
      if (song) song.volume = 1;
      return;
    }

    try {
      if (song) song.volume = 0.1; // lower the song so she hears you
      voice.onended = () => {
        setPlaying(false);
        const s = getSong();
        if (s) s.volume = 1;
      };
      await voice.play();
      setPlaying(true);
    } catch (e) {
      console.error("Voice message failed:", e);
      if (song) song.volume = 1;
    }
  };

  useEffect(() => {
    return () => {
      voiceRef.current?.pause();
      const s = getSong();
      if (s) s.volume = 1;
    };
  }, []);

  return (
    <motion.button
      className="voice-button"
      onClick={toggle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={playing ? {} : { scale: [1, 1.05, 1] }}
      transition={playing ? {} : { duration: 1.8, repeat: Infinity }}
    >
      {playing ? <Pause size={18} /> : <Mic size={18} />}
      {playing ? "Click again to Pause" : "Press to hear me 💗"}
    </motion.button>
  );
}