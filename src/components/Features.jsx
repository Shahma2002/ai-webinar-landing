function Features() {
  const topics = [
    "What is Artificial Intelligence?",
    "Machine Learning Basics",
    "Generative AI",
    "Python for AI",
    "Real-World AI Applications",
    "Career Opportunities in AI",
  ];

  return (
    <section className="features section">
      <div className="section-heading">
        <p>WHAT YOU WILL LEARN</p>
        <h2>Explore the World of AI</h2>
      </div>

      <div className="features-grid">
        {topics.map((topic, index) => (
          <div className="feature-card" key={index}>
            <div className="check">✓</div>

            <h3>{topic}</h3>

            <p>
              Understand the fundamentals and practical applications
              of this important AI concept.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;