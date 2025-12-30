import { useEffect, useRef, useState } from "react";

export default function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node); // safer than disconnect
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);

    return () => observer.unobserve(node);
  }, []);

  return [ref, visible];
}
