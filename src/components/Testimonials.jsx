function TestimonialCard({ name, role, message }) {
  return (
    <div className="testimonial-card">
      <div className="stars">★★★★★</div>

      <p>"{message}"</p>

      <h3>{name}</h3>

      <span>{role}</span>
    </div>
  );
}

function Testimonials() {
  const testimonials = [
    {
      name: "Anjali",
      role: "Computer Science Student",
      message:
        "The webinar made AI very easy to understand. The explanations were simple and practical.",
    },
    {
      name: "Rahul",
      role: "Software Developer",
      message:
        "A great introduction to AI and Generative AI. I really enjoyed the live session.",
    },
    {
      name: "Fathima",
      role: "AI Enthusiast",
      message:
        "The webinar gave me a clear idea about how to start my career in Artificial Intelligence.",
    },
  ];

  return (
    <section className="testimonials section">
      <div className="section-heading">
        <p>STUDENT REVIEWS</p>

        <h2>What Our Participants Say</h2>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard
            key={index}
            name={testimonial.name}
            role={testimonial.role}
            message={testimonial.message}
          />
        ))}
      </div>
    </section>
  );
}

export default Testimonials;