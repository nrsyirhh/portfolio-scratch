import './style.css';
import Hero from './Hero';
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    // 1) Update CSS variable for the checkerboard parallax
    let rafId = null;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        document.documentElement.style.setProperty(
          "--scroll-y",
          `${window.scrollY}px`
        );
        rafId = null;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // 2) Animate sections as they scroll into view
    const sections = document.querySelectorAll(".section-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target); // animate once
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);
  
  return (
    <>
    <header className="header">
    <ul className="nav-links">
    <li><a href="#home">Home</a></li>
    <li><a href="#about">About</a></li>
    <li><a href="#education">Education</a></li>
    <li><a href="#projects">Projects</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
    </header>


      <Hero />

      <section id="about" className="about">
        <div className="frame">
          <div className="about-container">
            <div className="info-box">
              <div className="text">
                <h2>Hi, I am</h2>
                <h1>Insyirah Zaini</h1>
                <p>
                  Lorem Ipsum is simply dummy text of essentially unchanged. It
                  was popularised thanks to these sheets and more recently with
                  desktop publishing software like Aldus PageMaker and Microsoft
                  Word including versions of Lorem Ipsum.
                </p>
              </div>

              <div className="actions">
                <div className="socials">
                  <i className="fa-brands fa-github-alt"></i>
                  <i className="fa-brands fa-linkedin-in"></i>
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div className="btn-group">
                  <div className="info-btn">Download CV</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="education" className="Education">
        <h2 className="section-title">Education</h2>

        <div className="education-info">
          <div className="grid">
            <div className="grid-card">
              <h2>Universiti Teknologi PETRONAS</h2>
              <h3>Bachelor in Computer Science</h3>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eaque
                animi ducimus provident sint, mollitia, tenetur quisquam
                accusantium incidunt odio necessitatibus maxime a asperiores
                ipsum molestiae? Blanditiis dolorem unde doloribus tenetur?
              </p>
            </div>

            <div className="grid-card">
              <h2>Universiti Teknologi PETRONAS</h2>
              <h3>Foundation in Computer Science</h3>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eaque
                animi ducimus provident sint, mollitia, tenetur quisquam
                accusantium incidunt odio necessitatibus maxime a asperiores
                ipsum molestiae? Blanditiis dolorem unde doloribus tenetur?
              </p>
            </div>

            <div className="grid-card">
              <h2>Universiti Teknologi PETRONAS</h2>
              <h3>Bachelor in Computer Science</h3>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eaque
                animi ducimus provident sint, mollitia, tenetur quisquam
                accusantium incidunt odio necessitatibus maxime a asperiores
                ipsum molestiae? Blanditiis dolorem unde doloribus tenetur?
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="Projects">
        <h2 className="section-title">Recent Projects</h2>

        <div className="projects-grid">
          <div className="projects-card">
            <div className="proj-photo">
              <div className="proj-photo-num">01</div>
              <div className="proj-status-badge">● LIVE</div>
            </div>
            <div className="proj-body">
              <div className="proj-handle">Next.js · MongoDB</div>
              <div className="proj-name">MOH<br />SISWA!</div>
              <div className="proj-bio">
                Mobile app for IPT students in Perak: volunteering, gigs and carpool.
              </div>
            </div>
            <div className="proj-stats">
              <div className="pstat"><span className="psv">3</span><span className="psl">Members</span></div>
              <div className="pstat"><span className="psv">4</span><span className="psl">Features</span></div>
              <div className="pstat"><span className="psv">2026</span><span className="psl">Year</span></div>
            </div>
            <a className="proj-btn" href="https://your-link.com" target="_blank" rel="noopener noreferrer">VIEW PROJECT</a>
          </div>

          <div className="projects-card">
            <div className="proj-photo">
              <div className="proj-photo-num">02</div>
              <div className="proj-status-badge"> ● COMPLETED </div>
            </div>
            <div className="proj-body">
              <div className="proj-handle">Next.js · MongoDB</div>
              <div className="proj-name">MOH<br />SISWA!</div>
              <div className="proj-bio">
                Mobile app for IPT students in Perak: volunteering, gigs and carpool.
              </div>
            </div>
            <div className="proj-stats">
              <div className="pstat"><span className="psv">3</span><span className="psl">Members</span></div>
              <div className="pstat"><span className="psv">4</span><span className="psl">Features</span></div>
              <div className="pstat"><span className="psv">2026</span><span className="psl">Year</span></div>
            </div>
            <a className="proj-btn" href="https://your-link.com" target="_blank" rel="noopener noreferrer">VIEW PROJECT</a>
          </div>

          <div className="projects-card">
            <div className="proj-photo">
              <div className="proj-photo-num">03</div>
              <div className="proj-status-badge">● LIVE</div>
            </div>
            <div className="proj-body">
              <div className="proj-handle">Next.js · MongoDB</div>
              <div className="proj-name">MOH<br />SISWA!</div>
              <div className="proj-bio">
                Mobile app for IPT students in Perak: volunteering, gigs and carpool.
              </div>
            </div>
            <div className="proj-stats">
              <div className="pstat"><span className="psv">3</span><span className="psl">Members</span></div>
              <div className="pstat"><span className="psv">4</span><span className="psl">Features</span></div>
              <div className="pstat"><span className="psv">2026</span><span className="psl">Year</span></div>
            </div>
            <a className="proj-btn" href="https://your-link.com" target="_blank" rel="noopener noreferrer">VIEW PROJECT</a>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="contact-intro">
          <h2 className="contact-title">Get in Touch</h2>
        </div>

        <form
          className="contact-form"
          action="https://api.web3forms.com/submit"
          method="POST"
        >
          <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE" />
          <input type="hidden" name="subject" value="New Contact Form Submission from Web3Forms" />
          <input type="hidden" name="from_name" value="My Website" />

          <div className="form-group-container">
            <div className="form-group">
              <label htmlFor="name" className="form-label">Name</label>
              <input id="name" name="name" className="form-input" placeholder="Your name" type="text" />
            </div>
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
              <input id="email" name="email" className="form-input" placeholder="Your email" type="email" />
            </div>
            <div className="form-group">
              <label htmlFor="phone" className="form-label">Phone</label>
              <input id="phone" name="phone" className="form-input" placeholder="+1 (234) 56789" type="text" />
            </div>
            <div className="form-group">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea className="form-textarea" id="message" name="message" placeholder="Your message"></textarea>
            </div>
          </div>

          <div className="submit-button">
            <button className="btn" type="submit">Send Message</button>
          </div>
        </form>
      </section>
    </>
  );
}