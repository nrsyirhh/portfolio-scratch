import './style.css';
import Hero from './Hero';
import { useEffect, useState, useRef } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import CloudDivider from './cloudDivider';
import Lanyard from './Lanyard';
import AboutBook from './AboutBook';
import MusicPlayer from './MusicPlayer';
import projects from "./data/projects.json";
import education from "./data/education.json";
import gallery from "./data/gallery.json";
import FlowGallery from './FlowGallery';
import PixelSnow from "./PixelSnow";


function ScrollTitle({ text }) {
  const box = useRef(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const measure = () => {
      const el = box.current;
      if (!el) return;
      const style = getComputedStyle(el);
      const space = el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      setDistance(Math.max(0, el.firstChild.offsetWidth - space));
    };
    document.fonts.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [text]);

  return (
    <div className="proj-name" ref={box}>
      <span className={distance ? "title-move" : "title-still"} style={{ "--dist": `${distance}px` }}>
        {text}
      </span>
    </div>
  );
}

function ProjectModal({ project: p, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-dots">
          <button type="button" onClick={onClose} aria-label="Close">✕</button>
          <span /><span />
        </div>
        <div className="modal-main">
          <p className="modal-year">{p.year} · {p.status}</p>
          <h2 className="modal-title">{p.title}</h2>
          <div className="modal-pill">&gt; {p.stack}</div>
          <div className="modal-text">
            <Markdown remarkPlugins={[remarkGfm]}>{p.details || p.description}</Markdown>
            </div>
          {p.link && (
            <a className="modal-btn" href={p.link} target="_blank" rel="noopener noreferrer">View Project ↗</a>
          )}
        </div>
        <div className="modal-side">
          <p>{p.members} Members</p>
          <p>{p.features} Features</p>
          <p>{p.year}</p>
        </div>
      </div>
    </div>
  );
}
const stickers = [
  { img: "/media/logo.svg", link: "", x: 93, y: 5, w: 15 },
];


//this is the starting
export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [selected, setSelected] = useState(null);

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

        const ids = ["home", "about", "education", "projects", "volunteer","contact"];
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
          <li><a href="#volunteer" className={activeSection === "volunteer" ? "active" : ""}>Leadership</a></li>
          <li><a href="#contact" className={activeSection === "contact" ? "active" : ""}>Contact</a></li>
        </ul>
        
      </header>

<div id="home">
  <Hero />
  <div className="home-snow">
  <PixelSnow
    color="#ffffff"
    variant="snowflake"
    density={0.3}
    speed={0.8}
    pixelSize={3}
  />
</div>
  {stickers.map((s, i) => {
    const Tag = s.link ? "a" : "div";
    return (
      <Tag
        key={i}
        className="sticker"
        href={s.link || undefined}
        target={s.link ? "_blank" : undefined}
        rel={s.link ? "noopener noreferrer" : undefined}
        style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.w}%` }}
      >
        <img src={s.img} alt="" />
      </Tag>
    );
  })}
</div>

<AboutBook>
  <Lanyard
    frontImage="/media/front-lanyard.svg"
    backImage="/media/card-back.png"
    strapImage="/media/pink-paper.avif"
    cornerRadius={0.15}
    finish="matte"
    anchor="center"
    strapLength={0.45}
    size={0.62}
  />
</AboutBook>
<CloudDivider />

           <section id="education" className="Education section-reveal">
        <h2 className="section-title">Education</h2>

        <div className="education-info">
          <div className="grid">
            {education.items.map((e, i) => (
               <div className="grid-card edu-card" key={i}>
                {e.logo && <img className="edu-logo" src={e.logo} alt={`${e.school} logo`} />}
                <div>
                   <h2>{e.school}</h2>
                   <h3>{e.course}</h3>
                   <p>{e.description}</p>
                   </div>
                   </div>
                  ))}
          </div>
        </div>
      </section>
      <CloudDivider />

      <section id="projects" className="Projects section-reveal">
        <h2 className="section-title">Recent Projects</h2>

        <div className="projects-grid">
          {projects.items.map((p, i) => (
            <div className="projects-card" key={i}>
              <div className="proj-photo">
                {p.image && <img className="proj-img" src={p.image} alt={p.title} />}
                <div className="proj-photo-num">{String(i + 1).padStart(2, "0")}</div>
                <div className="proj-status-badge">● {p.status}</div>
              </div>
              <div className="proj-body">
                <div className="proj-handle">{p.stack}</div>
                <ScrollTitle text={p.title} />
                <div className="proj-bio">{p.description}</div>
              </div>
              <div className="proj-stats">
                <div className="pstat"><span className="psv">{p.members}</span><span className="psl">Members</span></div>
                <div className="pstat"><span className="psv">{p.features}</span><span className="psl">Features</span></div>
                <div className="pstat"><span className="psv">{p.year}</span><span className="psl">Year</span></div>
              </div>
              <button type="button" className="proj-btn" onClick={() => setSelected(p)}>View Details</button>
            </div>
          ))}
        </div>
      </section>
      <CloudDivider />

       <section id="volunteer" className="volunteer section-reveal">
        <h2 className="section-title">Leadership & Volunteering</h2>
        <FlowGallery items={gallery.items} />
      </section>
      <CloudDivider />

      <section id="contact" className="contact section-reveal">
        <div className="contact-intro">
          <h1 className="contact-title">Get in Touch</h1>
        </div>

        <form
          className="contact-form"
          action="https://api.web3forms.com/submit"
          method="POST"
        >
          <input type="hidden" name="access_key" value="7b2cd343-8418-4dad-88e6-598dbdce70fa" />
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
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
       <MusicPlayer src="/media/bgm.mp3" />
    </>
  );
}
