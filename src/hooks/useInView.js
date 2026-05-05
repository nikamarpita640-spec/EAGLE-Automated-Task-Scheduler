import { useState, useEffect, useRef } from "react";

/**
 * useInView — triggers when an element enters the viewport.
 * @param {number} threshold - IntersectionObserver threshold (0–1)
 * @returns {[React.RefObject, boolean]} [ref, isVisible]
 */
export function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}
