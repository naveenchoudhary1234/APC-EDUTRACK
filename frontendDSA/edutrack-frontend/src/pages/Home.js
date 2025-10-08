
import logo from "../assets/logo.png";
import { NavLink } from "react-router-dom";

const testimonials = [
  {
    quote: "This platform made learning so easy and fun! The video classes and interactive content are top-notch.",
    author: "Priya S., Student",
  },
  {
    quote: "As an instructor, I love how simple it is to create and publish my own courses. Highly recommended!",
    author: "Rahul M., Instructor",
  },
  {
    quote: "The best online learning experience I've had. The UI is beautiful and the content is world-class.",
    author: "Amit K., Learner",
  },
]

const features = [
  {
    icon: "📚",
    title: "Diverse Courses",
    desc: "Choose from hundreds of courses in tech, business, design, and more.",
  },
  {
    icon: "🎥",
    title: "Interactive Video Classes",
    desc: "Engage with high-quality video lessons and hands-on projects.",
  },
  {
    icon: "🧑‍🏫",
    title: "Expert Instructors",
    desc: "Learn from industry leaders and passionate educators.",
  },
  {
    icon: "📈",
    title: "Track Your Progress",
    desc: "Monitor your learning journey and earn certificates.",
  },
  {
    icon: "💬",
    title: "Community Support",
    desc: "Join a vibrant community of learners and mentors.",
  },
  {
    icon: "🔒",
    title: "Secure & Private",
    desc: "Your data and progress are always safe with us.",
  },
]

const partners = [
  { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
  { name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" },
  { name: "Amazon", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
  { name: "Coursera", logo: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Coursera_logo.svg" },
]

const faqs = [
  {
    q: "Is EduTrack free to use?",
    a: "Many courses are free! Some premium content may require enrollment.",
  },
  {
    q: "How do I become an instructor?",
    a: "Sign up and apply as an instructor. You can start creating courses right away.",
  },
  {
    q: "Can I access courses on mobile?",
    a: "Yes, EduTrack is fully responsive and works on all devices.",
  },
  {
    q: "Do I get a certificate?",
    a: "Yes! Complete a course to earn a shareable certificate.",
  },
]

const Home = () => {
  return (
    <>
      <section className="home-hero">
        <h1>
          Unlock Your Potential with <span style={{ color: "#ffc107" }}>EduTrack</span>
        </h1>
        <p>
          India's most modern platform to <b>learn</b>, <b>teach</b>, and <b>grow</b>.<br />
          Join thousands of students and instructors today!
        </p>
        <img src={logo || "/placeholder.svg"} alt="EduTrack Logo" />
      </section>

      <section className="features-section">
        <h2>Why Choose EduTrack?</h2>
        <div className="features-list">
          {features.map((f, i) => (
            <div className="feature" key={i}>
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2>Start Your Learning Journey Today!</h2>
        <p>Sign up now and get access to exclusive courses, expert instructors, and a vibrant community.</p>
        <NavLink to="/register" className="cta-btn">
          Get Started
        </NavLink>
      </section>

      <section className="partners-section">
        <h2>Trusted by Learners & Instructors from</h2>
        <div className="partners-list">
          {partners.map((p, i) => (
            <img src={p.logo || "/placeholder.svg"} alt={p.name} key={i} className="partner-logo" />
          ))}
        </div>
      </section>

      <section className="testimonials-section">
        <h2>What Our Users Say</h2>
        <div className="testimonials-list">
          {testimonials.map((t, i) => (
            <div className="testimonial" key={i}>
              <div className="quote">“{t.quote}”</div>
              <div className="author">- {t.author}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div className="faq" key={i}>
              <div className="faq-q">Q: {f.q}</div>
              <div className="faq-a">A: {f.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div className="footer-links">
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/courses" className="nav-link">Courses</NavLink>
          <NavLink to="/about" className="nav-link">About</NavLink>
          <NavLink to="/contact" className="nav-link">Contact</NavLink>
        </div>
        <div className="copyright">&copy; {new Date().getFullYear()} EduTrack. All rights reserved.</div>
      </footer>
    </>
  )
}

export default Home
