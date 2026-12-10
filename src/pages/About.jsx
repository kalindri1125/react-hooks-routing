import { useEffect, useState } from "react";

function About() {
  const [message, setMessage] = useState("Loading page...");

  useEffect(() => {
    document.title = "About | React Website";

    const timer = setTimeout(() => {
      setMessage("Welcome! This website is built using React.");
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="page">
      <h1>About Us</h1>

      <p>
        This project is created to learn React Hooks
        and React Router.
      </p>

      <div className="info-box">
        <h2>What I Learned</h2>
        <ul>
          <li>React components</li>
          <li>useState Hook</li>
          <li>useEffect Hook</li>
          <li>React Router</li>
        </ul>

        <p>{message}</p>
      </div>
    </div>
  );
}

export default About;