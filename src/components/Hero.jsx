"use client";
import { useReveal } from "../hooks/useReveal";

export default function Hero() {
  const { ref, isVisible } = useReveal();

  return (
    <section ref={ref} className={`hero hidden ${isVisible ? "show" : ""}`} id="hero">
      <div className="hero-content">
        <h2 className="subtitle">Hi, my name is</h2>
        <h1 className="title">Sanjoy Kumar Mahato.</h1>
        <h1 className="title animate-text">I build scalable software solutions.</h1>
        <p className="description">
          I'm a Software Engineer specializing in backend architecture, robust systems, and modern web applications. Currently building impactful products at Dohatec New Media using .NET Core, SQL Server, and cutting edge web technologies.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn-primary btn-large">Check out my work!</a>
          <a href="https://github.com/Sanjoy23" target="_blank" rel="noopener noreferrer" className="btn-secondary btn-large">GitHub</a>
        </div>
      </div>
    </section>
  );
}
