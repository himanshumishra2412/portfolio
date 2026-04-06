export default function Skills() {
  const skills = ["Java","JavaScript","React","HTML","CSS","Git"];

  return (
    <section id="skills">
      <h2>Skills</h2>
      <div className="skills">
        {skills.map(skill => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </section>
  );
}