import { motion } from "framer-motion";
import { fadeIn } from "./motionPresets";

export default function Page({ children }) {
  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      animate="show"
      className="min-h-[60vh]"
    >
      {children}
    </motion.div>
  );
}
