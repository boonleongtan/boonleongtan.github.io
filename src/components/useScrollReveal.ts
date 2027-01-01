import { useEffect, useRef, useState } from "react";

export default function useScrollReveal() {
    const ref = useRef<HTMLAnchorElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (!window.matchMedia("(hover: none)").matches || !ref.current) return;

        const observer = new IntersectionObserver(
            ([entry]) => setVisible(entry.isIntersecting),
            { rootMargin: "-40% 0px -40% 0px" },
        );
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return { ref, visible };
}
