import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import ImpactWall from './components/ImpactWall/ImpactWall';
import Blogs from './components/Blogs/Blogs';
import Contact from './components/Contact/Contact';
import './App.scss';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <ImpactWall />
      <Blogs />
      <Contact />
    </div>
  );
}

export default App;