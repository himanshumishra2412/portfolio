import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section id="about" className="glass"
      initial={{opacity:0,y:50}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:0.8}}
    >
      <h2>About Me</h2>
      <p>I’m a B.Tech student passionate about becoming a software devloper.</p>
    </motion.section>
  );
}