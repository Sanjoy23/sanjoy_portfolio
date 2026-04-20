"use client";
import { useReveal } from "../hooks/useReveal";

export default function Skills() {
  const { ref, isVisible } = useReveal();

  return (
    <section ref={ref} className={`skills section-padding hidden ${isVisible ? "show" : ""}`} id="skills">
      <div className="section-title">
        <h2>Technical Strengths</h2>
        <div className="line"></div>
      </div>
      <div className="skills-grid">
        <div className="skill-category">
          <h3>Backend & Languages</h3>
          <ul>
            <li>C# / .NET 7/8</li>
            <li>ASP.NET Core & MVC</li>
            <li>WebApi</li>
            <li>RESTful APIs</li>
            <li>LINQ</li>
            <li>C++</li>
          </ul>
        </div>
        <div className="skill-category">
          <h3>Frontend</h3>
          <ul>
            <li>HTML / CSS</li>
            <li>JavaScript / TypeScript</li>
            <li>Angular & React (Basic)</li>
          </ul>
        </div>
        <div className="skill-category">
          <h3>Databases & ORM</h3>
          <ul>
            <li>SQL Server (T-SQL)</li>
            <li>Redis / Caching</li>
            <li>Entity Framework Core</li>
            <li>TypeORM</li>
          </ul>
        </div>
        <div className="skill-category">
          <h3>Tools & Infrastructure</h3>
          <ul>
            <li>Docker</li>
            <li>Azure CI/CD & DevOps</li>
            <li>SignalR / WebSockets</li>
            <li>Git, JIRA, Postman</li>
            <li>Unit Testing</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
