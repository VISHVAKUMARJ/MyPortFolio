import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import About from "./components/About";
import Projects from "./components/Project";
import Contact from "./components/Contact";

function App() {
  const [dark, setDark] = useState(true); // default dark

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <div className="transition duration-300">
      <Navbar dark={dark} setDark={setDark} />
      <Profile />
      <About />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;