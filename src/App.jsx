import { useLayoutEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

function App() {
  const { pathname } = useLocation();
  const contentRef = useRef(null);
  const navigationOrigin = useRef(null);
  const previousPath = useRef(pathname);

  function captureNavigation(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = event.target.closest("a[href]");
    if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;

    const destination = new URL(link.href, window.location.href);
    const current = new URL(window.location.href);
    if (
      destination.origin !== current.origin ||
      destination.pathname !== current.pathname ||
      destination.search !== current.search ||
      !destination.hash.startsWith("#/") ||
      destination.hash.slice(1).split(/[?#]/)[0] === pathname ||
      destination.hash === current.hash
    ) return;

    const bounds = link.getBoundingClientRect();
    navigationOrigin.current = {
      x: bounds.left + bounds.width / 2,
      y: bounds.top + bounds.height / 2,
    };
  }

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    const origin = navigationOrigin.current;
    navigationOrigin.current = null;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const content = contentRef.current;
    if (!content || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !content.animate) return;

    const bounds = content.getBoundingClientRect();
    // Link coordinates are captured before navigation; keep the origin on screen
    // when a link was clicked near the bottom of a long page.
    const x = origin ? Math.max(0, Math.min(window.innerWidth, origin.x)) - bounds.left : bounds.width / 2;
    const y = origin ? Math.max(0, Math.min(window.innerHeight, origin.y)) - bounds.top : 0;
    const animation = content.animate(
      [
        { opacity: 0, transform: origin ? "scale(0.08, 0.04)" : "translateY(12px) scale(0.98)", transformOrigin: `${x}px ${y}px` },
        { opacity: 1, transform: "none", transformOrigin: `${x}px ${y}px` },
      ],
      { duration: origin ? 440 : 240, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    );

    return () => animation.cancel();
  }, [pathname]);

  return (
    <div className="page" onClickCapture={captureNavigation}>
      <Navbar />
      <main>
        <div ref={contentRef} className="route-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />
          </Routes>
        </div>
      </main>
      <footer className="site-footer">
        <p>Brendan Moore · Loyola University Maryland</p>
        <div>
          <a href="mailto:BrendanSMoore04@gmail.com">Email</a>
          <a href="https://www.linkedin.com/in/brendansmoore" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="/Brendan_Moore_Resume.pdf" target="_blank" rel="noopener noreferrer">Résumé</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
