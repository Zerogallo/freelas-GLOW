import React from 'react'


const ProjectCard = ({ title, description, image, }) => {
  return (
    <div className="project-card">
      <div className="project-image">
        <img src={image} alt={title} />
      </div>
      <div className="project-content">
        <h3>{title}</h3>
        <p>{description}</p>
       
        
      </div>
    </div>
  )
}

export default ProjectCard
