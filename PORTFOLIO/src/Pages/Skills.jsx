import { useState, useEffect } from "react";
import "./Skills.css";

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);

  useEffect(() => {
    fetch("/data/skills.json")
      .then((res) => res.json())
      .then((data) => setSkills(data))
      .catch((err) => console.error("Error loading skills:", err));

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoadingUsers(false);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
        setLoadingUsers(false);
      });
  }, []);

  return (
    <div className="skills-container">
      <h1 className="title">My Skills</h1>

      {/* Skills Section */}
      <div className="skills-grid">
        {["C++", "Python", "Java", "JavaScript", "React"].map((skill, index) => (
          <div key={index} className="skill-box">
            {skill}
          </div>
        ))}
      </div>

      {/* Dynamic Skills */}
      <h2 className="subtitle">Additional Skills</h2>
      <div className="skills-grid">
        {skills.map((s, idx) => (
          <div key={idx} className="skill-box secondary">
            {s}
          </div>
        ))}
      </div>

      {/* Users API Section */}
      <h1 className="uapi">Developers (From API)</h1>

      {loadingUsers ? (
        <p>Loading users...</p>
      ) : (
        <div className="users-grid">
          {users.map((user) => (
            <div className="user-card" key={user.id}>
              <h3>{user.name}</h3>
              <p>@{user.username}</p>
              <p>{user.email}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}