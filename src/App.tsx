import { ThemeProvider } from './hooks/useTheme';
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import Skills from './components/Skills';
import Footer from './components/Footer';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Testimonials from './components/Testimonials';
import headshotImage from './assets/logos/my-headshot.jpeg';

function MainContent() {

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark pt-[70px] flex flex-col">
      <Navbar />
      
      <section 
        id="home" 
        className="flex flex-col md:flex-row items-center p-6 md:p-16 min-h-[80vh] max-w-7xl mx-auto bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg mt-16 mb-20"
      >
        <div className="w-full md:flex-1 md:pr-8 text-center md:text-left mb-8 md:mb-0">
          <h1 className="text-3xl md:text-4xl mb-4 text-text-light dark:text-text-dark font-bold">
            Welcome to my page!
          </h1>
          <p className="text-lg md:text-xl text-textSecondary-light dark:text-textSecondary-dark">
            I'm <b>Jason Thao</b>, a software engineer focused on building AI solutions currently at Emplify Health.
          </p>
        </div>
        <div className="w-full md:flex-1 flex justify-center">
          <img 
            src={headshotImage} 
            alt="Profile headshot"
            className="w-[250px] h-[250px] md:w-[400px] md:h-[400px] object-cover rounded-full object-top"
          />
        </div>
      </section>

      <main>
        <Projects />
        <About />
        <Skills />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <ThemeProvider>
        <MainContent />
      </ThemeProvider>
    </Router>
  );
}

export default App;
