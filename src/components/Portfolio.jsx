import React from "react";
import { ExternalLink, Github } from "lucide-react";
import kaffaHouseImg from "../assets/photo_2026-09-05_12-13-30.jpg";
import menu from "../assets/photo_2026-09-05_12-13-50.jpg";
import amazon from "../assets/photo_2026-09-05_12-14-00.jpg"
import hahu from "../assets/photo_2026-09-05_12-13-55.jpg"

// Add / edit your projects here. For each project:
// - image: import a screenshot from ../assets/portfolio/
// - siteUrl: the live website (clicking the image opens this)
// - githubUrl: the repo link (shown as the GitHub icon at the bottom)
const projects = [
  {
    title: "Coffee Land Hotel webisite with full menu",
    image: kaffaHouseImg,
    stack: ["", ""],
    siteUrl: "https://coffee-land-full.vercel.app/", // TODO: replace with live URL
    githubUrl: "https://github.com/your-username/kaffa-house", // TODO: replace with repo URL
  },
  {
    title: "Hahu restaurant website with menu",
    image: hahu,
    stack: ["", "", "", ""],
    siteUrl: "https://hahurestaurant.vercel.app/", // TODO: replace with live URL
    githubUrl: "https://github.com/your-username/coffee-land-hotel", // TODO: replace with repo URL
  },
  {
    title: "Digital menu with admin control system",
    image: menu,
    stack: ["", "", "", ""],
    siteUrl: "https://coffee-land-full.vercel.app/menu", // TODO: replace with live URL
    githubUrl: "https://github.com/your-username/coffee-land-hotel", // TODO: replace with repo URL
  },
  {
    title: "Amazon full website with payment system",
    image: amazon,
    stack: ["", "", "", ""],
    siteUrl: "https://amazon-clone-kappa-black.vercel.app/", // TODO: replace with live URL
    githubUrl: "https://github.com/your-username/coffee-land-hotel", // TODO: replace with repo URL
  },
];

export default function Portfolio() {
  return (
    <div className="portfolio-grid">
      {projects.map((project, index) => (
        <div key={index} className="portfolio-card">
          <a
            href={project.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="portfolio-image-link"
          >
            <img
              src={project.image}
              alt={project.title}
              className="portfolio-image"
            />
            <div className="portfolio-hover-overlay">
              <ExternalLink size={20} />
              <span>Visit Website</span>
            </div>
          </a>

          <div className="portfolio-card-body">
            <h3 className="portfolio-title">{project.title}</h3>

            <div className="portfolio-stack">
              {project.stack.map((tech, i) => (
                <span key={i} className="portfolio-stack-badge">
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-github-link"
              aria-label={`View ${project.title} on GitHub`}
            >
              <Github size={20} />
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
