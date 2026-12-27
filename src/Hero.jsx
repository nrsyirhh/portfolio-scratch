import { useLayoutEffect,useRef, useState } from "react";

export default function Hero() {
  const heroRef = useRef(null);
  const dragged = useRef(false);
  const [size, setSize] = useState(null);

  useLayoutEffect(() => {
    setSize({ w: heroRef.current.clientWidth, h: heroRef.current.clientHeight });
  }, []);

  const goTo = (id) => {
    if (dragged.current) return;   // it was a drag, not a click
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

 return (
    <section id="home" className="home" ref={heroRef}>
           
    </section>
  );
}