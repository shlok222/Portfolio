import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Projects.scss';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      title: 'DeFi Lending Protocol',
      description: 'A decentralized lending platform built on Ethereum with smart contracts for lending and borrowing crypto assets',
      category: 'blockchain',
      image: 'https://via.placeholder.com/400x300',
      technologies: ['Solidity', 'The Graph', 'React', 'Web3.js'],
      link: '#'
    },
    {
      title: 'NFT Marketplace',
      description: 'A full-featured NFT marketplace for minting, buying, and selling digital assets',
      category: 'blockchain',
      image: 'https://via.placeholder.com/400x300',
      technologies: ['Solidity', 'IPFS', 'React', 'Ethers.js'],
      link: '#'
    },
    {
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website showcasing projects and skills',
      category: 'general',
      image: 'https://via.placeholder.com/400x300',
      technologies: ['React', 'SCSS', 'Framer Motion'],
      link: '#'
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <motion.div
          className="projects-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Projects</h2>
          <p>Check out some of my recent work</p>
        </motion.div>

        <div className="filter-buttons">
          {['all', 'blockchain', 'general'].map((category) => (
            <button
              key={category}
              className={filter === category ? 'active' : ''}
              onClick={() => setFilter(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="projects-grid"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                className="project-card"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
                layout
              >
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="overlay">
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      View Project
                    </a>
                  </div>
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="technologies">
                    {project.technologies.map((tech, i) => (
                      <span key={i}>{tech}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;



