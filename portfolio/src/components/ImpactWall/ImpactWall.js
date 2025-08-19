import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ImpactWall.scss';

const ImpactWall = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filter, setFilter] = useState('all');

  const events = [
    {
      id: 1,
      title: "The Graph Protocol Workshop - DY Patil College",
      type: "workshop",
      date: "March 2024",
      location: "DY Patil College of Engineering, Pune",
      image: "/images/DY Patil/GV0JQAXWIAABuQV copy.jpeg", // Team photo
      description: "Led an intensive workshop teaching students the fundamentals of Blockchain, Smart Contracts, and Subgraph deployment. The hands-on session focused on practical implementation and real-world applications.",
      stats: {
        attendees: "50+",
        deployments: "40+ Subgraphs",
        duration: "3 Hours Workshop"
      },
      gallery: [
        "/images/DY Patil/GV0JQAXWIAABuQV copy.jpeg", // Team photo
        "/images/DY Patil/GV0JToVbcAEJb8p copy.jpeg"  // Group photo with students
      ],
      impact: "Successfully introduced blockchain development concepts to engineering students, with over 40 students deploying their first subgraph during the workshop.",
      tags: ["The Graph", "Blockchain", "Smart Contracts", "Subgraphs", "Education"],
      highlights: [
        "Comprehensive introduction to blockchain technology",
        "Hands-on experience with smart contract development",
        "Practical subgraph deployment session",
        "Interactive Q&A and problem-solving",
        "Department of Information Technology collaboration"
      ]
    },
    {
      id: 2,
      title: "The Graph Protocol Workshop - Modern College",
      type: "workshop",
      date: "March 2024",
      location: "Modern College of Engineering, Pune",
      image: "/images/DY Patil/Morden/GWDJm1JW4AA9rL1 copy.jpeg",
      description: "Conducted an engaging workshop on blockchain fundamentals and The Graph Protocol, featuring hands-on experience with building and deploying subgraphs. Students gained practical insights into Web3 development.",
      stats: {
        attendees: "45+",
        deployments: "37+ Subgraphs",
        duration: "3 Hours Workshop"
      },
      gallery: [
        "/images/DY Patil/Morden/GWDJm1JW4AA9rL1 copy.jpeg",
        "/images/DY Patil/Morden/GWDKRUqWUAAeoCj copy.jpeg"
      ],
      impact: "Empowered engineering students with practical blockchain development skills, resulting in successful deployment of 37+ subgraphs and fostering a deeper understanding of Web3 technologies.",
      tags: ["The Graph", "Blockchain", "Smart Contracts", "Subgraphs", "Education"],
      highlights: [
        "Introduction to Blockchain & Smart Contracts",
        "Deep dive into The Graph Protocol",
        "Hands-on subgraph building workshop",
        "Interactive learning sessions",
        "Real-world implementation examples"
      ]
    },
    {
      id: 3,
      title: "The Graph & DappLooker Workshop - IGDTUW Delhi",
      type: "workshop",
      date: "March 2024",
      location: "Indira Gandhi Delhi Technical University for Women, Delhi",
      image: "/images/DY Patil/IGDTUW/GXW-hXCXIAIO8ex copy.jpeg",
      description: "Hosted an intensive workshop focusing on decentralized data indexing, The Graph Protocol, and DappLooker integration. The session provided comprehensive insights into blockchain data analytics and subgraph development.",
      stats: {
        attendees: "180+",
        deployments: "150+ Subgraphs",
        duration: "3 Hours Workshop"
      },
      gallery: [
        "/images/DY Patil/IGDTUW/GXW-hXCXIAIO8ex copy.jpeg",
        "/images/DY Patil/IGDTUW/GXW6F8VXkAA1PLD copy.jpeg"
      ],
      impact: "Successfully hosted one of the largest blockchain workshops at IGDTUW, enabling over 150 participants to deploy their first subgraphs and understand decentralized data indexing.",
      tags: ["The Graph", "DappLooker", "Blockchain", "Data Analytics", "Education"],
      highlights: [
        "In-depth exploration of The Graph Protocol",
        "DappLooker integration and use cases",
        "Decentralized data indexing deep dive",
        "Hands-on subgraph development session",
        "Large-scale interactive workshop management"
      ]
    },
    {
      id: 4,
      title: "The Graph GOC Bootcamp & Hackathon - IIT Bombay",
      type: "hackathon",
      date: "March 2024",
      location: "Indian Institute of Technology Bombay",
      image: "/images/DY Patil/IITBombay/GYz8N6qWAAEgCM2 copy.jpeg",
      description: "Hosted a groundbreaking Web3 bootcamp and hackathon at one of India's premier technical institutions. The event combined intensive learning with hands-on development, transforming IIT Bombay into a hub of Web3 innovation.",
      stats: {
        attendees: "120+ Students",
        projects: "20+ Projects",
        duration: "Bootcamp + Hackathon"
      },
      gallery: [
        "/images/DY Patil/IITBombay/GYz8N6qWAAEgCM2 copy.jpeg"
      ],
      impact: "Successfully organized and hosted a transformative Web3 event at IIT Bombay, one of India's top 3 engineering institutions, resulting in 20+ innovative project submissions and empowering 120+ brilliant minds with advanced blockchain development skills.",
      tags: ["The Graph", "Hackathon", "Web3", "Smart Contracts", "Full-stack Dapps"],
      highlights: [
        "Professional smart contract development",
        "Full-stack dApp development mastery",
        "Advanced subgraph implementation",
        "Innovative project submissions",
        "Premier institution collaboration"
      ]
    }
    // Add more events here as we get them
  ];

  const filters = [
    { id: 'all', label: 'All Events' },
    { id: 'workshop', label: 'Workshops' },
    { id: 'hackathon', label: 'Hackathons' }
  ];

  const filteredEvents = filter === 'all' 
    ? events 
    : events.filter(event => event.type === filter);

  return (
    <section className="impact-wall" id="impact">
      <div className="impact-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Developer Events</h2>
          <p>Workshops and Hackathons empowering the next generation of Web3 developers</p>
        </motion.div>

        <div className="filters">
          {filters.map(filterItem => (
            <motion.button
              key={filterItem.id}
              className={filter === filterItem.id ? 'active' : ''}
              onClick={() => setFilter(filterItem.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {filterItem.label}
            </motion.button>
          ))}
        </div>

        <motion.div 
          className="events-grid"
          layout
        >
          <AnimatePresence>
            {filteredEvents.map(event => (
              <motion.div
                key={event.id}
                className="event-card"
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedEvent(event)}
              >
                <div className="event-image">
                  <img src={event.image} alt={event.title} />
                  <div className="event-type">{event.type}</div>
                </div>
                <div className="event-info">
                  <h3>{event.title}</h3>
                  <p className="date">{event.date}</p>
                  <div className="tags">
                    {event.tags.slice(0, 3).map((tag, index) => (
                      <span key={index} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {selectedEvent && (
            <motion.div
              className="modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedEvent(null)}
            >
              <motion.div
                className="modal-content"
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 50 }}
                onClick={e => e.stopPropagation()}
              >
                <button 
                  className="close-button"
                  onClick={() => setSelectedEvent(null)}
                >
                  ×
                </button>

                <div className="modal-gallery">
                  {selectedEvent.gallery.map((image, index) => (
                    <div key={index} className="gallery-image">
                      <img src={image} alt={`${selectedEvent.title} - ${index + 1}`} />
                    </div>
                  ))}
                </div>

                <div className="modal-details">
                  <h2>{selectedEvent.title}</h2>
                  <p className="event-meta">
                    <span>{selectedEvent.date}</span>
                    <span>{selectedEvent.location}</span>
                  </p>
                  
                  <div className="event-description">
                    <p>{selectedEvent.description}</p>
                  </div>

                  <div className="event-stats">
                    {Object.entries(selectedEvent.stats).map(([key, value]) => (
                      <div key={key} className="stat">
                        <span className="stat-value">{value}</span>
                        <span className="stat-label">{key}</span>
                      </div>
                    ))}
                  </div>

                  <div className="event-highlights">
                    <h3>Highlights</h3>
                    <ul>
                      {selectedEvent.highlights.map((highlight, index) => (
                        <li key={index}>{highlight}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="event-impact">
                    <h3>Impact</h3>
                    <p>{selectedEvent.impact}</p>
                  </div>

                  <div className="modal-tags">
                    {selectedEvent.tags.map((tag, index) => (
                      <span key={index} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ImpactWall;