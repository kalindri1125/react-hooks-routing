import { useState, useEffect } from "react";

function Home() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = "Home | React Website";
  }, []);

  return (
    <div className="page">
      <h1>Welcome to My React Website!</h1>
      <p>
        This is my first React project using React Hooks
        and React Router.
      </p>

      <div className="counter-box">
        <h2>React State Counter</h2>
        <h3>{count}</h3>

        <button onClick={() => setCount(count + 1)}>
          Increase
        </button>

        <button onClick={() => setCount(count - 1)}>
          Decrease
        </button>

        <button onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default Home;