import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero">
      <motion.h1 initial={{opacity:0,y:50}} animate={{opacity:1,y:0}}>
        Hi, I'm Himanshu
      </motion.h1>

      <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.5}}>
        c basic knowledge | Future Software devloper
      </motion.p>

      <motion.button whileHover={{scale:1.2}}>
        View Projects
      </motion.button>
    </section>
  );
}

