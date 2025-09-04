import React from "react";
import "./FeaturedProjects.css";

const FeaturedProjects = () => {
  return (
    <section className="projects" id="projects">
      <h2>Featured Projects</h2>

      {/* Interior Design */}
      <div className="project-section">
        <h3>Interior Design</h3>
        <div className="project-grid">
          <img
            src="https://images.unsplash.com/photo-1604578762246-41134e37f9cc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDh8fGludGVyaW9yJTIwZGVzaWdufGVufDB8fDB8fHww"
            alt="Modern living room"
          />
          <img
            src="https://images.unsplash.com/photo-1662557499734-36c037676f19?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjAzfHxjb25zdHJ1Y3Rpb24lMjBkZXNpZ258ZW58MHx8MHx8fDA%3D"
            alt="Minimalist kitchen"
          />
          <img
            src="https://images.unsplash.com/photo-1502005097973-6a7082348e28?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGFyY2hpdGVjdHVyZSUyMGhvdXNlfGVufDB8fDB8fHww"
            alt="Stylish desk workspace"
          />
          <img
            src="https://images.unsplash.com/photo-1537726235470-8504e3beef77?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fGludGVyaW9yJTIwZGVzaWdufGVufDB8fDB8fHww"
            alt="Bright cozy corner"
          />
        </div>
      </div>

      {/* Exterior Design */}
      <div className="project-section">
        <h3>Exterior Design</h3>
        <div className="project-grid">
          <img
            src="https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGFyY2hpdGVjdHVyZSUyMGhvdXNlfGVufDB8fDB8fHww"
            alt="Modern house exterior"
          />
          <img
            src="https://images.unsplash.com/photo-1521574873411-508db8dbe55f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fGFyY2hpdGVjdHVyZSUyMGhvdXNlfGVufDB8fDB8fHww"
            alt="Facade with greenery"
          />
          <img
            src="https://images.unsplash.com/photo-1485996463739-9cb09adbe6c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDB8fGFyY2hpdGVjdHVyZSUyMGhvdXNlfGVufDB8fDB8fHww"
            alt="Contemporary exterior"
          />
          <img
            src="https://images.unsplash.com/photo-1663124343477-2cf4b9fa5529?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjB8fGFyY2hpdGVjdHVyZSUyMGhvdXNlfGVufDB8fDB8fHww"
            alt="Bright white facade"
          />
        </div>
      </div>

      {/* Construction Design */}
      <div className="project-section">
        <h3>Construction Design</h3>
        <div className="project-grid">
          <img
            src="https://images.unsplash.com/photo-1613058337944-2672bdd56ab4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTcxfHxjb25zdHJ1Y3Rpb24lMjBkZXNpZ258ZW58MHx8MHx8fDA%3D"
            alt="Workers with crane"
          />
          <img
            src="https://images.unsplash.com/photo-1658119050403-b6b1600e86fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTgzfHxjb25zdHJ1Y3Rpb24lMjBkZXNpZ258ZW58MHx8MHx8fDA%3D"
            alt="Building under construction"
          />
          <img
            src="https://images.unsplash.com/photo-1702736310587-348f77e51f5b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjY4fHxjb25zdHJ1Y3Rpb24lMjBkZXNpZ258ZW58MHx8MHx8fDA%3D"
            alt="Crane in construction"
          />
          <img
            src="https://images.unsplash.com/photo-1644411813513-ad77c1b77581?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fGNvbnN0cnVjdGlvbiUyMGRlc2lnbnxlbnwwfHwwfHx8MA%3D%3D"
            alt="Construction site overview"
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
