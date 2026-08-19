function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-tag">LIVE ONLINE WEBINAR</p>

        <h1>
          AI for Beginners
          <span>Start Your AI Journey</span>
        </h1>

        <p className="hero-description">
          Discover the fundamentals of Artificial Intelligence,
          Machine Learning, and Generative AI in this beginner-friendly
          live webinar.
        </p>

        <div className="hero-info">
          <div>
            <strong>September 15, 2026</strong>
            <small>7:00 PM – 9:00 PM</small>
          </div>

          <div>
            <strong>100% Online</strong>
            <small>Live Interactive Session</small>
          </div>
        </div>

        <a href="#register" className="primary-button">
          Register Now
        </a>
      </div>

      <div className="hero-image">
        <div className="ai-card">
          <div className="ai-icon">AI</div>
          <h3>Artificial Intelligence</h3>
          <p>Learn. Explore. Create.</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;