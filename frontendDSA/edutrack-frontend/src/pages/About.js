import { NavLink } from "react-router-dom";

const team = [
  {
    name: "John Doe",
    role: "CEO & Founder",
    bio: "Passionate about education and technology, John leads EduTrack with a vision to democratize learning. With over 15 years in edtech, he has transformed how millions access quality education.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face"
  },
  {
    name: "Jane Smith",
    role: "Head of Content",
    bio: "Jane ensures our courses are top-notch, bringing expertise from years in educational content creation. She oversees a team of subject matter experts to deliver engaging, comprehensive learning materials.",
    img: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face"
  },
  {
    name: "Alex Johnson",
    role: "Lead Developer",
    bio: "Alex builds the platform that powers EduTrack, focusing on user experience and scalability. A full-stack expert, he ensures our platform is secure, fast, and accessible to learners worldwide.",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face"
  },
  {
    name: "Sarah Chen",
    role: "UX Designer",
    bio: "Sarah creates intuitive interfaces that make learning enjoyable. Her designs focus on accessibility and user engagement, ensuring every learner has a seamless experience.",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face"
  },
  {
    name: "Michael Rodriguez",
    role: "Marketing Director",
    bio: "Michael drives our growth by connecting EduTrack with learners globally. He develops strategies that highlight our commitment to quality education and community building.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face"
  }
];

const stats = [
  { number: "10,000+", label: "Students Enrolled" },
  { number: "500+", label: "Courses Available" },
  { number: "200+", label: "Expert Instructors" },
  { number: "95%", label: "Satisfaction Rate" }
];

const About = () => {
  return (
    <>
      <section className="about-hero">
        <div className="container">
          <h1>About EduTrack</h1>
          <p>Empowering learners and educators worldwide through innovative online education.</p>
        </div>
      </section>

      <section className="mission-section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2>Our Mission</h2>
              <p>
                At EduTrack, we believe that quality education should be accessible to everyone, everywhere.
                Our mission is to bridge the gap between learners and expert instructors by providing a
                seamless, engaging, and effective online learning platform.
              </p>
              <p>
                We envision a world where geographical barriers, financial constraints, and time limitations
                no longer hinder the pursuit of knowledge. Through our innovative platform, we connect passionate
                educators with eager learners, fostering a global community of continuous learning and growth.
              </p>
            </div>
            <div className="mission-image">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop" alt="Students learning" />
            </div>
          </div>
        </div>
      </section>

      <section className="vision-section">
        <div className="container">
          <div className="vision-content">
            <div className="vision-image">
              <img src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&h=400&fit=crop" alt="Future of education" />
            </div>
            <div className="vision-text">
              <h2>Our Vision</h2>
              <p>
                To become the world's leading online education platform, recognized for excellence in learning
                experiences, technological innovation, and community impact. We aim to empower 100 million learners
                by 2030, creating opportunities for personal and professional growth across all industries and disciplines.
              </p>
              <p>
                Our vision extends beyond education – we want to build a sustainable ecosystem where knowledge
                flows freely, skills are continuously updated, and human potential is fully realized.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="history-section">
        <div className="container">
          <h2>Our Journey</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-content">
                <h3>2020: The Beginning</h3>
                <p>EduTrack was founded by a group of educators and technologists who saw the potential of online learning during the global pandemic.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-content">
                <h3>2021: First Milestone</h3>
                <p>Launched our platform with 50 courses and 1,000 enrolled students, receiving overwhelming positive feedback from our community.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-content">
                <h3>2022: Global Expansion</h3>
                <p>Expanded to serve learners in over 100 countries, partnering with universities and industry leaders to offer diverse course content.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-content">
                <h3>2023: Innovation & Growth</h3>
                <p>Introduced AI-powered learning recommendations, mobile app, and reached 10,000+ active learners with 500+ courses available.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-content">
                <h3>2024: Future Forward</h3>
                <p>Continuing to innovate with VR classrooms, personalized learning paths, and expanding our global impact in education.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, i) => (
              <div className="stat-card" key={i}>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="container">
          <h2>Meet Our Team</h2>
          <div className="team-grid">
            {team.map((member, i) => (
              <div className="team-member" key={i}>
                <img src={member.img} alt={member.name} className="member-img" />
                <h3>{member.name}</h3>
                <p className="member-role">{member.role}</p>
                <p className="member-bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🎯</div>
              <h3>Innovation</h3>
              <p>We constantly push boundaries to create cutting-edge learning experiences.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Collaboration</h3>
              <p>We foster a community where learners and instructors grow together.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🔒</div>
              <h3>Integrity</h3>
              <p>We maintain the highest standards of trust, security, and ethical practices.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌍</div>
              <h3>Inclusivity</h3>
              <p>Education for all, regardless of background, location, or circumstances.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Join Our Community</h2>
          <p>Ready to start your learning journey or share your expertise?</p>
          <NavLink to="/register" className="cta-btn">Get Started Today</NavLink>
        </div>
      </section>
    </>
  );
};

export default About;
