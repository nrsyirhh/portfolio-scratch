import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

function GalleryModal({ album, onClose }) {
  const [index, setIndex] = useState(0);
  const count = album.photos.length;

  useEffect(() => {
    if (count < 2) return;
    const timer = setTimeout(() => setIndex((index + 1) % count), 3000);
    return () => clearTimeout(timer);
  }, [index, count]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return createPortal(
    <div className="modal-bg" onClick={onClose}>
      <div className="modal gallery-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="gallery-close" onClick={onClose} aria-label="Close">✕</button>
        <div className="carousel">
          <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
            {album.photos.map((src) => <img key={src} src={src} alt={album.title} />)}
          </div>
          <div className="carousel-dots">
            {count > 1 && album.photos.map((src, i) => (
              <button type="button" key={src} className={i === index ? "on" : ""} onClick={() => setIndex(i)} aria-label={`Photo ${i + 1}`} />
            ))}
          </div>
        </div>
        <div className="gallery-body">
          <h2 className="modal-title">{album.title}</h2>
          <div className="modal-text">
            <Markdown remarkPlugins={[remarkGfm]}>{album.details || ""}</Markdown>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function FlowGallery({ items }) {
  const [selected, setSelected] = useState(null);
  const albums = items.filter((a) => a.photos?.length);
  if (!albums.length) return null;

  return (
    <div className="flow">
      {[0, 1, 2].map((row) => {
        const length = Math.max(10, albums.length);
        const set = Array.from({ length }, (_, i) => albums[(i + row * 2) % albums.length]);
        return (
          <div className="flow-row" key={row}>
            <div className={`flow-track ${row % 2 ? "reverse" : ""}`}>
              {[...set, ...set].map((album, i) => (
                <button type="button" className="flow-card" key={i} onClick={() => setSelected(album)}>
                  <span className="stamp">
                    <img src={album.photos[0]} alt={album.title || ""} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        );
      })}
      {selected && <GalleryModal album={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}