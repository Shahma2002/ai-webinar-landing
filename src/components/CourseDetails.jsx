function DetailCard({ icon, title, value }) {
  return (
    <div className="detail-card">
      <div className="detail-icon">{icon}</div>

      <div>
        <p>{title}</p>
        <h3>{value}</h3>
      </div>
    </div>
  );
}

function CourseDetails() {
  const details = [
    {
      icon: "⏱️",
      title: "Duration",
      value: "2 Hours",
    },
    {
      icon: "📅",
      title: "Date",
      value: "September 15, 2026",
    },
    {
      icon: "🕐",
      title: "Time",
      value: "7:00 PM – 9:00 PM",
    },
    {
      icon: "💻",
      title: "Mode",
      value: "Online Live",
    },
    {
      icon: "👨‍🏫",
      title: "Instructor",
      value: "Dr. Arjun Menon",
    },
    {
      icon: "💰",
      title: "Price",
      value: "₹499",
    },
  ];

  return (
    <section className="details section" id="webinar">
      <div className="section-heading">
        <p>WEBINAR DETAILS</p>
        <h2>Everything You Need to Know</h2>
      </div>

      <div className="details-grid">
        {details.map((detail, index) => (
          <DetailCard
            key={index}
            icon={detail.icon}
            title={detail.title}
            value={detail.value}
          />
        ))}
      </div>
    </section>
  );
}

export default CourseDetails;