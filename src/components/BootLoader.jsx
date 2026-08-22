import { useEffect, useState } from "react";

export default function BootLoader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDone(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={`boot-screen ${done ? "is-done" : ""}`} aria-hidden={done}>
      <div className="boot-ring" />
      <p className="boot-text">NEURAL_LINK_OS // BOOTING</p>
    </div>
  );
}
