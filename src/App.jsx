import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./app/Hero/page";
import Skills from "./app/skills/page";
import Projects from "./app/projects/page";
function App() {
  return (
    <>
      <Navbar />
      <main className="pt-22">
        <Hero />
        <Skills />
        <Projects />
      </main>
    </>
  );
}

export default App;
