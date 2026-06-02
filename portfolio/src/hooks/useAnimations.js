import { useState, useEffect, useRef } from "react";

export function useInView(ref, threshold = 0.15) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref]);

  return inView;
}

export function useTypewriter(roles) {
  const [typedText, setTypedText] = useState("");
  const roleRef = useRef(0);
  const charRef = useRef(0);
  const deletingRef = useRef(false);

  useEffect(() => {
    const tick = () => {
      const current = roles[roleRef.current];
      if (!deletingRef.current) {
        setTypedText(current.slice(0, charRef.current + 1));
        charRef.current++;
        if (charRef.current === current.length) {
          deletingRef.current = true;
          setTimeout(tick, 1600);
          return;
        }
      } else {
        setTypedText(current.slice(0, charRef.current - 1));
        charRef.current--;
        if (charRef.current === 0) {
          deletingRef.current = false;
          roleRef.current = (roleRef.current + 1) % roles.length;
        }
      }
      setTimeout(tick, deletingRef.current ? 45 : 80);
    };
    const t = setTimeout(tick, 400);
    return () => clearTimeout(t);
  }, []);

  return typedText;
}
