import React from 'react';
import { motion } from 'framer-motion';
import './Skills.scss';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: [
        "JavaScript",
        "Python",
        "Solidity",
        "TypeScript",
        "HTML/CSS"
      ]
    },
    {
      title: "Frameworks/Tools",
      skills: [
        "React",
        "Node.js",
        "MongoDB",
        "Hardhat",
        "Remix",
        "Git",
        "Postman",
        "VS Code"
      ]
    },
    {
      title: "Blockchain",
      skills: [
        "Smart Contracts",
        "Subgraphs",
        "Gelato Web3 Functions",
        "Relayers",
        "VRF",
        "Cross-Chain Protocols",
        "EVM",
        "Solana"
      ]
    },
    {
      title: "Soft Skills",
      skills: [
        "Public Speaking",
        "Technical Writing",
        "Event Facilitation"
      ]
    }
  ];

  return (
    <section className="skills" id="skills">
      <motion.div
        className="skills-content"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2>Skills</h2>
      </motion.div>

      <motion.div
        className="skills-container"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            className="skill-category"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <h3>{category.title}</h3>
            <div className="skills-list">
              {category.skills.join(', ')}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;