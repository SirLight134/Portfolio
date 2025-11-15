import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./app/Hero/page";
function App() {
  return (
    <>
      <Navbar />
      <main className="pt-22">
        <Hero />
      </main>
    </>
  );
}

export default App;
