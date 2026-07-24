function SkillList() {
  const skills = ["Dancing", "Time Management", "Sing"];

  return (
    <div>
      <h2>My Skills</h2>

      <p>I know {skills.length} skills.</p>

      <ul>
        <li>{skills[0]}</li>
        <li>{skills[1]}</li>
        <li>{skills[2]}</li>
      </ul>
    </div>
  );
}

export default SkillList;