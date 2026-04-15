import { useState } from "react";
import Profile from "../assets/Profile.jpeg";

function Home() {
  const [count, setCount] = useState(0);

  return (
    <div className="page">
      <div className="card">
        <h1>SANTADEEPA CHAKRABARTY</h1>
        <h3>B.Tech Computer Science Student</h3>

        <img src={Profile} alt="Profile" className="profile-img" />

        <div className="about">
          <p>
            Hello! I am <b>Santadeepa Chakrabarty</b>, a Computer Science student 
            with an interest in web development.
          </p>

          <p>
            I have knowledge of <b>HTML, CSS, JavaScript, and React</b> and enjoy 
            building simple and user-friendly websites.
          </p>

          <p>
            My goal is to improve my coding skills and become a successful 
            software developer in the future.
          </p>
        </div>

        <button className="counter" onClick={() => setCount(count + 1)}>
          Click Me ({count})
        </button>
      </div>
    </div>
  );
}

export default Home;