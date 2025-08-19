import React from 'react';
import { motion } from 'framer-motion';
import './Timeline.scss';

const Timeline = () => {
  const experiences = [
    {
      title: "The Graph India Community Growth",
      role: "Community Lead",
      date: "2024 - Present",
      location: "Remote",
      description: "Leading The Graph Protocol's community initiatives across India, organizing events, and creating educational content.",
      achievements: [
        "Expanded community reach to 50,000+ developers",
        "Organized multiple hackathons and workshops",
        "Created technical content and tutorials"
      ],
      images: [
        {
          url: "/path_to_event_image1.jpg",
          caption: "The Graph India Hackathon 2024"
        },
        {
          url: "/path_to_event_image2.jpg",
          caption: "Community Workshop"
        }
      ],
      tags: ["Community", "Web3", "Education"]
    },
    {
      title: "MIT World Peace University",
      role: "Technical Workshop Lead",
      date: "2023 - 2024",
      location: "Pune, India",
      description: "Conducted Web3 and blockchain development workshops for student developers.",
      achievements: [
        "Led hands-on Solidity programming workshops",
        "Mentored students in blockchain projects",
        "Organized technical bootcamps"
      ],
      images: [
        {
          url: "/path_to_workshop_image1.jpg",
          caption: "Solidity Workshop at MIT-WPU"
        },
        {
          url: "/path_to_workshop_image2.jpg",
          caption: "Student Mentoring Session"
        }
      ],
      tags: ["Education", "Blockchain", "Mentoring"]
    },
    {
      title: "DappLooker",
      role: "Ecosystem Growth Lead",
      date: "Sep 2024 - Mar 2025",
      location: "Remote",
      description: "Led ecosystem growth initiatives and developer education programs.",
      achievements: [
        "Created 15+ technical blogs and tutorials",
        "Hosted workshops across India",
        "Engaged 20,000+ developers"
      ],
      images: [
        {
          url: "/path_to_dapplooker_image1.jpg",
          caption: "DappLooker Workshop"
        },
        {
          url: "/path_to_dapplooker_image2.jpg",
          caption: "Community Event"
        }
      ],
      tags: ["Growth", "Content Creation", "Community"]
    }
  ];

  return (
    <section className="timeline" id="timeline">
      <div className="timeline-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>My Journey</h2>
          <p>A timeline of my work and contributions to the Web3 community</p>
        </motion.div>

        <div className="timeline-content">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="timeline-marker"></div>
              <div className="timeline-content-wrapper">
                <div className="timeline-header">
                  <h3>{exp.title}</h3>
                  <span className="role">{exp.role}</span>
                  <span className="date">{exp.date}</span>
                  <span className="location">{exp.location}</span>
                </div>

                <p className="description">{exp.description}</p>

                <div className="achievements">
                  {exp.achievements.map((achievement, i) => (
                    <motion.div
                      key={i}
                      className="achievement"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      viewport={{ once: true }}
                    >
                      • {achievement}
                    </motion.div>
                  ))}
                </div>

                <div className="image-gallery">
                  {exp.images.map((image, i) => (
                    <motion.div
                      key={i}
                      className="image-container"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.2 }}
                      viewport={{ once: true }}
                    >
                      <img src={image.url} alt={image.caption} />
                      <div className="image-caption">{image.caption}</div>
                    </motion.div>
                  ))}
                </div>

                <div className="tags">
                  {exp.tags.map((tag, i) => (
                    <span key={i} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;



