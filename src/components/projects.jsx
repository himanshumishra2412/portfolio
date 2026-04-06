import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="projects">
        <motion.div whileHover={{scale:1.1}} className="card">
          <h3>restaurent Management System</h3>
          <p>java  program</p>
        </motion.div>

        <motion.div whileHover={{scale:1.1}} className="card">
          <h3>Student Exam System</h3>
          <p>Online exam portal</p>
        </motion.div>
      </div>
    </section>
  );
}
