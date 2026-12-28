const stickers = [
  { img: "/media/star.png", link: "", x: -10, y: -15, w: 20 },  
  { img: "/media/receiptify.png", link: "", x: -8, y: 25, w: 15 },  
  { img: "/media/bunga.png", link: "", x: 92, y: 1, w: 15 }, 
  { img: "/media/letter.png", link: "", x: 88, y: -15,  w: 15},  
  { img: "/media/holostars.png", link: "", x: 10, y: -5, w: 8 },
  { img: "/media/smiski.png", link: "", x: 15, y: 77, w: 8 },  
  { img: "/media/earphone.png", link: "", x: -12,  y: 75, w: 20 },  
  { img: "/media/floral.png", link: "", x: 88, y: 76, w: 18 },  
  { img: "/media/filepin.png", link: "", x: 45, y: -15, w: 11},  
];

export default function AboutBook({ children }) {
  return (
    <section id="about" className="ab-section">
      <div className="ab-board">
        <div className="ab-paper">
          <h2 className="ab-title">About Me</h2>
          <div className="ab-cols">
            <div>
              <h3> Nur Insyirah Zaini </h3>
              <p>I'm someone who enjoys learning new things, figuring out how things work, and turning ideas into something meaningful. I believe some of the best lessons come from experiences outside the classroom, too. I'm  always looking for opportunities to grow. XOXO </p>
               <a className="info-btn" href="/cv.pdf" download>Download CV</a>
              </div>
              <div><h3>Technical Skills </h3>
              
              <div className="ab-tags">
                <span>HTML</span><span>CSS</span><span>JS</span><span>React</span><span>Canva</span><span>C#</span><span>C++</span><span>Python</span><span>PowerBI</span><span>Excel</span>
                
              </div> </div>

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