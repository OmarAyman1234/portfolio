import { useContext } from "react";
import { ScrollContext } from "../../App";
import { about } from "../../Data/about";

function About() {
  const { aboutRef } = useContext(ScrollContext);
  return (
    <section id="about" ref={aboutRef} className="section-container">
      <h1 className="section-title">ABOUT ME</h1>
      <div className="w-3/4">
        <p className="mb-5 text-left font-semibold">
          {about.text}        
        </p>
      </div>
    </section>
  );
}

export default About;
