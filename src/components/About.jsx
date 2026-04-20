"use client";
import { useReveal } from "../hooks/useReveal";

export default function About() {
  const { ref, isVisible } = useReveal();

  return (
    <section ref={ref} className={`about section-padding hidden ${isVisible ? "show" : ""}`} id="about">
      <div className="section-title">
        <h2>About Me</h2>
        <div className="line"></div>
      </div>
      <div className="about-content">
        <div className="about-text">
          <p>Hello! I'm Sanjoy, an enthusiastic Software Engineer based in Dhaka. I hold a Bachelor of Science in Computer Science and Engineering from the University of Dhaka.</p>
          <p>I have a strong foundation in Data Structures, Algorithms, and Object-Oriented Programming, and have honed my problem-solving skills through competitive programming (solving over 400 problems on Codeforces, HackerRank, and UVA).</p>
          <p>From complex government permitting systems to real-time mobile backend synchronizations, my work revolves around building robust, reliable, and high-performance applications.</p>
        </div>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>3+</h3>
            <p>Years Experience</p>
          </div>
          <div className="stat-card">
            <h3>400+</h3>
            <p>CP Problems Solved</p>
          </div>
          <div className="stat-card">
            <h3>1</h3>
            <p>IEEE Conference Publication</p>
          </div>
        </div>
      </div>
    </section>
  );
}
