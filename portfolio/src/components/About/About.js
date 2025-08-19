import React from 'react';
import { motion } from 'framer-motion';
import './About.scss';

const About = () => {
  const cards = [
    {
      title: 'Blockchain Development',
      description: 'Developing secure, scalable EVM-compatible smart contracts and cross-chain solutions.',
      icon: '⛓️'
    },
    {
      title: 'Developer Relations',
      description: 'Leading community growth, organizing hackathons, and creating educational content.',
      icon: '🤝'
    },
    {
      title: 'Full-Stack Development',
      description: 'Building responsive web applications with React, Node.js, and MongoDB.',
      icon: '💻'
    }
  ];

  return (
    <section className="about" id="about">
      <div className="about-container">
        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>About Me</h2>
          <p>
            MSc Computer Science student at MIT World Peace University with extensive experience in blockchain development
            and developer relations. Currently working as a Full-Stack Blockchain Developer at Revive The World (RTW),
            while also contributing to The Graph India's community growth. Passionate about Web3 infrastructure,
            cross-chain solutions, and developer education.
          </p>
        </motion.div>

        <div className="cards-container">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              className="card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="card-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
