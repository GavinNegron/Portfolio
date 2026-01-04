'use client'
import './styles.sass'
import Link from 'next/link'

const projects = [
  {
    title: "Placeholder Painters",
    description: "A modern, responsive website for a professional painting service featuring custom designs and easy contact options.",
    image: "/assets/project-1.png",
    tags: ["HTML", "CSS", "SASS"],
    link: "https://gavinnegron.github.io/PlaceholderPainters/"
  },
  {
    title: "Placeholder Landscapers",
    description: "A professional landscaping service offering custom designs, lawn care, hardscaping, and easy contact options.",
    image: "/assets/project-2.jpg",
    tags: ["HTML", "CSS", "SASS"],
    link: "https://gavinnegron.github.io/PlaceholderLandscapers/"
  },
  {
    title: "Modern Restaurant",
    description: "A sophisticated, mobile-friendly restaurant website featuring contemporary design, smooth motion effects, animated menus, and online reservation functionality.",
    image: "/assets/project-3.png",
    tags: ["HTML", "CSS", "SASS", "JavaScript"],
    link: "https://gavinnegron.github.io/ModernRestaurant/"
  }
]

export default function ProjectsSection() {
  return (
    <section id='projects' className='section-projects'>
      <div className='section__header'>
        <span>Projects</span>
        <div className='section__header-decoration' />
      </div>
      <div className="section-projects__inner">
        {projects.map((project, i) => (
          <Link 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="section-projects__card" 
            key={i}
          >
            <div className="section-projects__card-img-wrapper">
              <div className="section-projects__card-img">
                <img src={project.image} alt={project.title} />
              </div>
            </div>
            <div className="section-projects__card-content">
              <div className="section-projects__card-header">
                <h3>{project.title}</h3>
              </div>
              <div className="section-projects__card-description">
                <p>{project.description}</p>
              </div>
              <div className="section-projects__card-tags">
                {project.tags.map(tag => (
                  <span className="section-projects__card-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className="section-projects__card-actions">
                <span className="section-projects__card-button">
                  View Project
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}