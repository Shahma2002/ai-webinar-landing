import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import CourseDetails from "./components/CourseDetails";
import Features from "./components/Features";
import Instructor from "./components/Instructor";
import Testimonials from "./components/Testimonials";
import RegistrationForm from "./components/RegistrationForm";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <About />

        <CourseDetails />

        <Features />

        <Instructor />

        <Testimonials />

        <RegistrationForm />

        <FAQ />

        <section className="final-cta">
          <p>READY TO START LEARNING?</p>

          <h2>
            Start Your AI Journey Today
          </h2>

          <p>
            Join our live webinar and discover the
            exciting world of Artificial Intelligence.
          </p>

          <a
            href="#register"
            className="primary-button"
          >
            Register Now
          </a>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;