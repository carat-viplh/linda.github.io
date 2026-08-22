import { aboutIntro, experiences, skills } from "../data/experience.js";

export default function AboutPage() {
  return (
    <section>
      <header className="about-header">
        <div className="access-strip code-sm">ACCESS_LEVEL: OMNI</div>
        <h1 className="headline-lg">IDENT: BLADE_RUNNER_LINDA</h1>
        <p className="body-lg about-lead">{aboutIntro}</p>
      </header>

      <div className="bento">
        <div className="hud-panel bento-skills">
          <div className="module-label label-caps">MODULE: CAPABILITIES</div>
          <div className="module-title">
            <span aria-hidden="true" style={{ color: "var(--primary-container)" }}>
              ⌨
            </span>
            <h2>TECH_STACK</h2>
          </div>
          <ul className="chip-list">
            {skills.map((skill) => (
              <li
                key={skill.label}
                className={`chip ${skill.tone === "magenta" ? "is-magenta" : ""}`}
              >
                {skill.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="hud-hologram bento-exp">
          <div className="hud-hologram-inner">
            <div style={{ position: "absolute", top: 8, right: 8, display: "flex", gap: 4 }}>
              <span className="status-dot" />
              <span
                className="status-dot"
                style={{ background: "var(--secondary-container)", animation: "none" }}
              />
            </div>
            <div className="module-title" style={{ borderColor: "rgba(0,240,255,0.5)" }}>
              <span aria-hidden="true" style={{ color: "var(--secondary-container)" }}>
                ⏱
              </span>
              <h2>OPERATIONAL_HISTORY</h2>
            </div>
            {experiences.map((item) => (
              <div key={item.id} className="exp-row">
                <div className="exp-meta">
                  <span className="period">{item.period}</span>
                  <span className="org">{item.org}</span>
                  <span className="role">{item.role}</span>
                </div>
                <div className="exp-body">
                  <p>{item.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hud-panel viz-panel bento-viz" style={{ padding: 4 }}>
          <div className="viz-inner">
            <div className="viz-label label-caps">DATA_VISUALIZATION</div>
            <div className="viz-grid" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
