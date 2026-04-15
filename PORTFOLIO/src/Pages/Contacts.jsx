import React from "react";

function Contact() {
  return (
    <div className="contact">
      <h1>Contact Me</h1>
      <h3>Feel free to connect with me through the platforms below</h3>

      <div className="contact-card">
        <p><strong>Email:</strong> santadeepa@example.com</p>

        <p>
          <strong>Facebook:</strong>{" "}
          <a href="https://facebook.com/username123" target="_blank" rel="noreferrer">
            facebook.com/username123
          </a>
        </p>

        <p>
          <strong>Instagram:</strong>{" "}
          <a href="https://instagram.com/santadeepa" target="_blank" rel="noreferrer">
            instagram.com/dev_santadeepa
          </a>
        </p>

        <p>
          <strong>LinkedIn:</strong>{" "}
          <a href="https://linkedin.com/in/santadeepa" target="_blank" rel="noreferrer">
            linkedin.com/in/santadeepa-dev
          </a>
        </p>

        <p>
          <strong>GitHub:</strong>{" "}
          <a href="https://github.com/santadeepa" target="_blank" rel="noreferrer">
            github.com/santadeepa-dev
          </a>
        </p>
      </div>
    </div>
  );
}

export default Contact;