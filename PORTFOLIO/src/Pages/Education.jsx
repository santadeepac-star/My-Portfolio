import React from "react";
import "../index.css";

const Education = () => {
  const educationData = [
    {
      degree: "Bachelor of Technology (Computer Science & Engineering)",
      institute: "Dhemaji Engineering College",
      duration: "2024 - Present",
      description:
        "Currently exploring the world of computer science with a focus on coding, web development, and building practical projects. Actively learning modern technologies and improving problem-solving skills.",
    },
    {
      degree: "Senior Secondary Education (Science Stream)",
      institute: "Bongaigaon Higher Secondary School (English Medium)",
      duration: "2022 - 2024",
      description:
        "Completed senior secondary education with a science background, developing a strong base in mathematics, logical reasoning, and analytical thinking.",
    },
    {
      degree: "Secondary Education",
      institute: "Bongaigaon Higher Secondary School (English Medium)",
      duration: "2010 - 2022",
      description:
        "Built a solid academic foundation while actively participating in school activities and consistently maintaining good performance.",
    },
  ];

  return (
    <div className="education-container">
      <h1 className="education-title">Academic Journey</h1>

      <div className="timeline">
        {educationData.map((edu, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-dot"></div>

            <div className="education-card">
              <span className="duration">{edu.duration}</span>
              <h2 className="degree">{edu.degree}</h2>
              <h3 className="institute">{edu.institute}</h3>
              <p className="description">{edu.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;