import "./style.css";
import Hero from "./Hero";
import CloudDivider from "./CloudDivider"; 
import { useEffect, useState } from "react";
import Lanyard from "./Lanyard";
import AboutBook from "./AboutBook";


export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  // 1) Parallax scroll variable + active nav highlight
  useEffect(() => {
    let rafId = null;

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        document.documentElement.style.setProperty(
          "--scroll-y",
          `${window.scrollY}px`
        );

        const ids = ["home", "about", "education", "projects", "contact"];
        const current = ids.find((id) => {
          const el = document.getElementById(id);
          if (!el) return false;
          const rect = el.getBoundingClientRect();
          return rect.top <= 180 && rect.bottom > 180;
        });
        if (current) setActiveSection(current);

        rafId = null;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

    // 2) Replayable section + staggered child reveal animations
  useEffect(() => {
    const sections = document.querySelectorAll(".section-reveal");
    const targets = document.querySelectorAll(
      "section .section-title, section .frame, section .grid-card, section .projects-card, section .contact-intro, section .form-group, section .submit-button"
    );

    targets.forEach((el, index) => {
      el.classList.add("reveal-item");
      const delay = (index % 3) * 90;
      el.style.setProperty("--reveal-delay", `${delay}ms`);
    });

       const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);


  return (
    <>
      <header className="header">
        <ul className="nav-links">
          <li><a href="#home" className={activeSection === "home" ? "active" : ""}>Home</a></li>
          <li><a href="#about" className={activeSection === "about" ? "active" : ""}>About</a></li>
          <li><a href="#education" className={activeSection === "education" ? "active" : ""}>Education</a></li>
          <li><a href="#projects" className={activeSection === "projects" ? "active" : ""}>Projects</a></li>
          <li><a href="#contact" className={activeSection === "contact" ? "active" : ""}>Contact</a></li>
        </ul>
      </header>

      <div id="home">
        <Hero />
      </div>

        <AboutBook>
             <div style={{ width: "100%", height: "540px", position: "relative" }}>
          <div className="about-lanyard-slot">
  <Lanyard
    frontImage="/media/front-lanyard.svg"
    backImage="/media/card-back.png"
    strapImage="/media/pink-paper.avif"
    cornerRadius={0.15}
    finish="matte"
    anchor="center"
    strapLength={1.0}
    size={0.5}
  />
</div>
          </div>
        </AboutBook>


      <section id="education" className="Education section-reveal">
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
      <CloudDivider />

      <section id="projects" className="Projects section-reveal">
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
      <CloudDivider />

      <section id="contact" className="contact section-reveal">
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
      <CloudDivider />
    </>
  );
}
