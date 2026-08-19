import { useState } from "react";

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Who can attend this webinar?",
      answer:
        "Anyone interested in Artificial Intelligence can attend. No advanced technical knowledge is required.",
    },
    {
      question: "Do I need programming experience?",
      answer:
        "No. The webinar is designed for beginners and explains concepts from the basics.",
    },
    {
      question: "Is the webinar conducted online?",
      answer:
        "Yes. The webinar is completely online and will be conducted as a live interactive session.",
    },
    {
      question: "How long is the webinar?",
      answer:
        "The live webinar will be approximately two hours long.",
    },
    {
      question: "What will I receive after registration?",
      answer:
        "You will receive webinar joining information and session details after registration.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(
      openIndex === index ? null : index
    );
  };

  return (
    <section className="faq section">
      <div className="section-heading">
        <p>FAQ</p>

        <h2>Frequently Asked Questions</h2>
      </div>

      <div className="faq-container">
        {faqs.map((faq, index) => (
          <div className="faq-item" key={index}>
            <button
              onClick={() => toggleFAQ(index)}
            >
              <span>{faq.question}</span>

              <span>
                {openIndex === index ? "−" : "+"}
              </span>
            </button>

            {openIndex === index && (
              <p className="faq-answer">
                {faq.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;