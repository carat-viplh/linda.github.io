import Galaxy from "../components/galaxy.jsx";
import Shuffle from "../components/Shuffle.jsx";
import { site } from "../data/site.js";
import Button from "../components/ui/Button.jsx";

export default function HomePage() {
  return (
    <section className="home-page">
      <div className="home-galaxy" aria-hidden="true">
        <Galaxy
          mouseRepulsion
          mouseInteraction
          density={1.2}
          glowIntensity={0.35}
          saturation={0.15}
          hueShift={180}
          twinkleIntensity={0.35}
          rotationSpeed={0.08}
          repulsionStrength={2}
          autoCenterRepulsion={0}
          starSpeed={0.5}
          speed={1}
          transparent
        />
      </div>

      <div className="home-content">
        <div className="status-strip">
          <span className="status-dot" />
          <span className="code-sm" style={{ color: "var(--primary-container)", letterSpacing: "0.12em" }}>
            SYSTEM ONLINE · PORTFOLIO v0.1
          </span>
        </div>

        <div className="hero">
          <div className="role-chip label-caps">{site.title}</div>
          <Shuffle
            text={site.headline}
            tag="h1"
            className="display-xl"
            shuffleDirection="right"
            duration={0.35}
            animationMode="evenodd"
            shuffleTimes={1}
            ease="power3.out"
            stagger={0.03}
            threshold={0.1}
            triggerOnce={true}
            triggerOnHover
            respectReducedMotion={true}
            loop={false}
            loopDelay={0}
            textAlign="center"
          />
          <p className="body-lg hero-copy">{site.tagline}</p>
          <div className="hero-actions">
            <Button to="/projects">VIEW_PROJECTS</Button>
            <Button to="/contact" variant="ghost">
              CONTACT_UPLINK
            </Button>
          </div>
        </div>

        <aside className="diagnostics" aria-label="Diagnostics">
          <div className="diagnostics-head">
            <span className="code-sm">DIAGNOSTICS</span>
            <span className="code-sm" style={{ color: "var(--primary-container)" }}>
              ◈
            </span>
          </div>
          <div className="diagnostics-rows code-sm">
            <div>
              <span>MEM_USAGE</span>
              <span>42%</span>
            </div>
            <div>
              <span>CPU_TEMP</span>
              <span>48°C</span>
            </div>
            <div>
              <span>NETWORK</span>
              <span>STABLE</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
