"use client";
import { useReveal } from "../hooks/useReveal";

export default function Projects() {
  const { ref, isVisible } = useReveal();

  return (
    <section ref={ref} className={`projects section-padding hidden ${isVisible ? "show" : ""}`} id="projects">
      <div className="section-title">
        <h2>Projects & Education</h2>
        <div className="line"></div>
      </div>

      <div className="projects-grid">
        {/* Project Card */}
        <div className="project-card">
          <div className="project-top">
            <svg className="folder-icon" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
            <a href="https://github.com/Sanjoy23/QRCodeGenerator" target="_blank" rel="noopener noreferrer" className="github-icon">
              <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><title>GitHub</title><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            </a>
          </div>
          <h3>QR Code Generator</h3>
          <p>Raw implementation of ISO/IEC 18004:2015 QR codes with L/M/Q/H correction, Alphanumeric mode, and Version 4 structure.</p>
          <div className="project-tech">
            <span>C#</span>
            <span>.NET 8</span>
            <span>SkiaSharp</span>
          </div>
        </div>

        {/* Education Card */}
        <div className="project-card edu-card">
          <div className="project-top">
            <svg className="folder-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
          </div>
          <h3>Education</h3>
          <p><strong>Bachelor of Science in Computer Science and Engineering</strong></p>
          <p>University of Dhaka</p>
          <p className="date-text">2017 - 2022</p>
          <div className="project-tech">
            <span>CS Fundamentals</span>
            <span>Algorithm Design</span>
          </div>
        </div>
      </div>
    </section>
  );
}
