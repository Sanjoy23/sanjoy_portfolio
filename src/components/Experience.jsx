"use client";
import { useReveal } from "../hooks/useReveal";

export default function Experience() {
  const { ref, isVisible } = useReveal();

  return (
    <section ref={ref} className={`experience section-padding hidden ${isVisible ? "show" : ""}`} id="experience">
      <div className="section-title">
        <h2>Experience</h2>
        <div className="line"></div>
      </div>
      <div className="experience-timeline">
        <div className="timeline-item">
          <div className="timeline-dot"></div>
          <div className="timeline-content">
            <div className="timeline-header">
              <h3>Software Engineer</h3>
              <span className="company">Dohatec New Media</span>
              <span className="date">Aug 2022 – Present</span>
            </div>
            
            <div className="project-details">
              <h4>Electronic Construction Permitting System (ECPS)</h4>
              <ul>
                <li>Developed and enhanced ASP.NET modules for thousands of daily users.</li>
                <li>Integrated NID verification APIs to automate applicant validation.</li>
                <li>Optimized SQL Server stored procedures and LINQ queries, reducing response time by 50%.</li>
                <li>Applied Redis/MemoryCache caching strategies, achieving up to 95% performance improvement.</li>
              </ul>
            </div>

            <div className="project-details">
              <h4>Fast Remote Construction Monitoring (FRCM) – RAJUK</h4>
              <ul>
                <li>Implemented RESTful APIs (.NET 8) for inspection data and media uploads.</li>
                <li>Implemented JWT-based authentication and ASP.NET Identity role-based authorization.</li>
              </ul>
            </div>

            <div className="project-details">
              <h4>ECPS Mobile Application (EMA)</h4>
              <ul>
                <li>Developed real-time APIs for application status tracking and file movement.</li>
                <li>Improved data synchronization between web and mobile platforms.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
