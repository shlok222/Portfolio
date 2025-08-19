import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Blogs.scss';

const Blogs = () => {
  const blogs = [
    {
      title: "Exploring Substreams: A Comprehensive Guide to Blockchain Indexing",
      date: "Feb 19, 2024",
      category: "Technical Guide",
      description: "A deep dive into Substreams, a powerful blockchain indexing technology developed for The Graph Network. Learn about installation, architecture, parallel execution, and more.",
      image: "https://via.placeholder.com/400x250",
      readTime: "7 min read",
      link: "https://medium.com/the-graph-indian/exploring-substreams-a-comprehensive-guide-to-blockchain-indexing-380eb5692d8e",
      tags: ["Substreams", "The Graph", "Blockchain", "Tutorial"]
    },
    {
      title: "The Graph Protocol Weekly Highlights #1",
      date: "March 11, 2024",
      category: "Protocol Updates",
      description: "Latest updates from The Graph ecosystem including GrapHER Club, Launchpad Office Hours, Indexer Office Hours, Core dev teams updates, and new network integrations.",
      image: "https://via.placeholder.com/400x250",
      readTime: "8 min read",
      link: "https://medium.com/the-graph-indian/the-graph-protocol-weekly-highlights-d3f4759d706f",
      tags: ["The Graph", "Web3", "Community", "Updates"]
    }
  ];

  return (
    <section className="blogs" id="blogs">
      <div className="blogs-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Technical Blogs</h2>
          <p>Sharing knowledge and insights about blockchain development and Web3</p>
        </motion.div>

        <motion.div
          className="blogs-grid"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <AnimatePresence>
            {blogs.map((blog, index) => (
              <motion.article
                key={index}
                className="blog-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="blog-content">
                  <div className="blog-header">
                    <div className="blog-category">{blog.category}</div>
                    <div className="blog-meta">
                      <span className="date">{blog.date}</span>
                      <span className="read-time">{blog.readTime}</span>
                    </div>
                  </div>
                  <h3>{blog.title}</h3>
                  <p>{blog.description}</p>
                  <div className="tags">
                    {blog.tags.map((tag, i) => (
                      <span key={i} className="tag">{tag}</span>
                    ))}
                  </div>
                  <a href={blog.link} className="read-more" target="_blank" rel="noopener noreferrer">
                    Read Article
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Blogs;
