import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./app/Hero/page";
import Skills from "./app/skills/page";
function App() {
  return (
    <>
      <Navbar />
      <main className="pt-22">
        <Hero />
        <Skills />
      </main>
    </>
  );
}

export default App;
