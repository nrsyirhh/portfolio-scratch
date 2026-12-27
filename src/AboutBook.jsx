const stickers = [
  { img: "/media/star.png", link: "", x: -2, y: -5, w: 9 },  // 1 top left
  { img: "/media/receiptify.png", link: "", x: 14, y: -6, w: 7 },  // 2 top
  { img: "", link: "", x: 45, y: -5, w: 6 },  // 3 top middle
  { img: "", link: "", x: 61, y: 3,  w: 8 },  // 4 near lanyard
  { img: "", link: "", x: -3, y: 30, w: 7 },  // 5 left
  { img: "", link: "", x: -3, y: 62, w: 7 },  // 6 left lower
  { img: "", link: "", x: 1,  y: 86, w: 8 },  // 7 bottom left
  { img: "", link: "", x: 19, y: 91, w: 6 },  // 8 bottom
  { img: "", link: "", x: 40, y: 89, w: 7 },  // 9 bottom middle
  { img: "", link: "", x: 56, y: 90, w: 6 },  // 10 bottom
  { img: "/media/logo.svg", link: "", x: 93, y: 62, w: 8 },  // 11 right
  { img: "", link: "", x: 90, y: 87, w: 9 },  // 12 bottom right
];

export default function AboutBook({ children }) {
  return (
    <section id="about" className="ab-section">
      <div className="ab-board">
        <div className="ab-paper">
          <h2 className="ab-title">About Me</h2>
          <div className="ab-cols">
            <div>
              <h3>Experience ▾</h3>
              <p><b>Date · Role</b><br />What you did, in two lines.</p>
              <p><b>Date · Role</b><br />What you did, in two lines.</p>
              <p><b>Date · Role</b><br />What you did, in two lines.</p>
            </div>
            <div>
              <h3>Who am I ▾</h3>
              <p>Computer Science student at UTP. Add two or three lines about yourself.</p>
              <h3>Skills ▾</h3>
              <div className="ab-tags">
                <span>HTML</span><span>CSS</span><span>JS</span><span>React</span><span>MongoDB</span>
              </div>
              <a className="info-btn" href="/cv.pdf" download>Download CV</a>
            </div>
          </div>
        </div>

        <div className="ab-lanyard">{children}</div>

        {stickers.map((s, i) => (
          <a
            key={i}
            className="ab-sticker"
            href={s.link || undefined}
            target="_blank"
            rel="noreferrer"
            style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.w}%`, animationDelay: `${i * 0.2}s` }}
          >
            {s.img ? <img src={s.img} alt="" /> : <span>{i + 1}</span>}
          </a>
        ))}
      </div>
    </section>
  );
}