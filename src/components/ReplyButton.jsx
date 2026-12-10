import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { REPLY_NUMBER, REPLY_TEXT } from "../config";

export default function ReplyButton() {
  const base = REPLY_NUMBER
    ? `https://wa.me/${REPLY_NUMBER}`
    : "https://wa.me/";
  const url = `${base}?text=${encodeURIComponent(REPLY_TEXT)}`;

  return (
    <motion.a
      className="voice-button"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <MessageCircle size={18} />
      Reply to me 💬
    </motion.a>
  );
}