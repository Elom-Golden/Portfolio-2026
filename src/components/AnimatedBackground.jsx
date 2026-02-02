import { motion, useScroll, useTransform } from "framer-motion";

export default function AnimatedBackground() {
  const { scrollY } = useScroll();

  // Parallax (léger, premium)
  const y1 = useTransform(scrollY, [0, 800], [0, 60]);
  const y2 = useTransform(scrollY, [0, 800], [0, 90]);
  const y3 = useTransform(scrollY, [0, 800], [0, 120]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <motion.div
        style={{ y: y1 }}
        className="absolute -top-28 -left-28 w-[520px] h-[520px] rounded-full"
        animate={{ x: [0, 25, 0], opacity: [0.9, 1, 0.9] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(0,102,255,0.30), transparent 60%)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ y: y2 }}
        className="absolute -top-36 right-[-160px] w-[560px] h-[560px] rounded-full"
        animate={{ x: [0, -20, 0], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(255,184,0,0.24), transparent 60%)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ y: y3 }}
        className="absolute bottom-[-220px] left-[30%] w-[680px] h-[680px] rounded-full"
        animate={{ x: [0, 18, 0], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(0,190,140,0.16), transparent 60%)",
          }}
        />
      </motion.div>
    </div>
  );
}
