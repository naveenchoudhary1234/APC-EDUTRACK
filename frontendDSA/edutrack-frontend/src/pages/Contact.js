import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: "📧",
      title: "Email Us",
      details: "support@edutrack.com",
      desc: "Send us an email anytime!"
    },
    {
      icon: "📞",
      title: "Call Us",
      details: "+1 (555) 123-4567",
      desc: "Mon-Fri from 8am to 5pm."
    },
    {
      icon: "📍",
      title: "Visit Us",
      details: "123 Learning St, Education City",
      desc: "Come say hello at our office."
    },
    {
      icon: "💬",
      title: "Live Chat",
      details: "Available 24/7",
      desc: "Chat with our support team."
    }
  ];

  const faqs = [
    {
      question: "How do I enroll in a course?",
      answer: "Simply browse our courses, select the one you're interested in, and click 'Enroll'. You'll need to create an account if you haven't already."
    },
    {
      question: "Can I access courses on mobile devices?",
      answer: "Yes! Our platform is fully responsive and works great on smartphones and tablets. We also have a mobile app for iOS and Android."
    },
    {
      question: "Do you offer certificates?",
      answer: "Yes, upon successful completion of a course, you'll receive a certificate that you can download and share on your professional profiles."
    },
    {
      question: "What if I need help with a course?",
      answer: "You can reach out to our support team through email, live chat, or phone. Instructors are also available to answer questions in course discussions."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Software Developer",
      message: "EduTrack helped me transition into tech. The courses are comprehensive and the support is amazing!",
      img: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Michael Chen",
      role: "Marketing Manager",
      message: "The quality of instruction and the community support made all the difference in my learning journey.",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Emily Rodriguez",
      role: "Data Analyst",
      message: "EduTrack's platform is intuitive and the courses are engaging. Highly recommend for career advancement!",
      img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
    }
  ];

  return (
    <>
      <section className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Get In Touch</h2>
              <p>Have a question or need support? We're here to help!</p>
              <div className="info-cards">
                {contactInfo.map((info, i) => (
                  <div className="info-card" key={i}>
                    <div className="info-icon">{info.icon}</div>
                    <h3>{info.title}</h3>
                    <p className="info-details">{info.details}</p>
                    <p className="info-desc">{info.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="contact-form">
              <h2>Send Message</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    required
                  ></textarea>
                </div>
                <button type="submit" className="submit-btn">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            {faqs.map((faq, i) => (
              <div className="faq-item" key={i}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="container">
          <h2>What Our Learners Say</h2>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, i) => (
              <div className="testimonial-card" key={i}>
                <img src={testimonial.img} alt={testimonial.name} className="testimonial-img" />
                <div className="testimonial-content">
                  <p className="testimonial-message">"{testimonial.message}"</p>
                  <div className="testimonial-author">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="social-section">
        <div className="container">
          <h2>Follow Us</h2>
          <p>Stay connected and get the latest updates from EduTrack</p>
          <div className="social-links">
            <a href="#" className="social-link">📘 Facebook</a>
            <a href="#" className="social-link">🐦 Twitter</a>
            <a href="#" className="social-link">📷 Instagram</a>
            <a href="#" className="social-link">💼 LinkedIn</a>
            <a href="#" className="social-link">▶️ YouTube</a>
          </div>
        </div>
      </section>

      <section className="map-section">
        <div className="container">
          <h2>Find Us</h2>
          <div className="map-content">
            <div className="map-placeholder">
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop" alt="Office location" />
              <div className="map-overlay">
                <p>📍 123 Learning St, Education City</p>
                <p>🏢 Modern Office Building, Floor 15</p>
                <p>🕒 Business Hours: Mon-Fri 8AM-6PM</p>
              </div>
            </div>
            <div className="office-info">
              <h3>Visit Our Office</h3>
              <p>Located in the heart of Education City, our office features modern workspaces, collaborative areas, and a welcoming environment for visitors. We love meeting our community in person!</p>
              <div className="office-features">
                <div className="feature">
                  <span>🏢</span>
                  <p>Modern Facilities</p>
                </div>
                <div className="feature">
                  <span>☕</span>
                  <p>Free Coffee</p>
                </div>
                <div className="feature">
                  <span>🚗</span>
                  <p>Parking Available</p>
                </div>
                <div className="feature">
                  <span>♿</span>
                  <p>Wheelchair Accessible</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="newsletter-section">
        <div className="container">
          <h2>Stay Updated</h2>
          <p>Subscribe to our newsletter for the latest courses, tips, and educational insights.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button type="submit">Subscribe</button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
