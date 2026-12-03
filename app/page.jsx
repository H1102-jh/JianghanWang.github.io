import { papers, research } from "./content";

const sections = [
  ["publications", "Papers"],
  ["education", "Education"],
  ["research", "Research"],
  ["industry", "Internship"],
  ["projects", "Projects"],
  ["awards", "Awards"],
];

function Entry({ date, title, role, children }) {
  return (
    <article className="timeline-row cv-row">
      <div className="timeline-date">{date}</div>
      <div className="timeline-content">
        <h3>{title}</h3>
        {role && <p className="timeline-role">{role}</p>}
        {children && <p>{children}</p>}
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
          <a className="home-link" href="#about">Jianghan Wang</a>
          <div className="nav-links">
            {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </div>
        </nav>
      </header>
      <main id="main" className="page-shell">
        <aside className="profile-sidebar">
          <div className="profile-heading">
            <h1>Jianghan Wang</h1>
            <p>Southern University of Science and Technology</p>
          </div>
          <p className="profile-bio">Microelectronics Science and Engineering</p>
          <ul className="profile-links">
            <li className="profile-location">Shenzhen, China</li>
            <li><a href="mailto:felixwang1102@163.com">felixwang1102@163.com</a></li>
          </ul>
        </aside>
        <article className="content-column">
          <section className="content-section about-section" id="about">
            <h2>About Me</h2>
            <p>I’m Jianghan Wang, an undergraduate studying Microelectronics Science and Engineering at the Southern University of Science and Technology (SUSTech). My research spans robot learning and electronic design automation.</p>
            <p>At The Chinese University of Hong Kong, I work with Prof. James Cheng on how robots decide when to act autonomously and when to hand control back to a learned policy. At Shenzhen Knowin Intelligence, I develop and test methods for robotic grasping and placement. My circuit research explores what language models can reliably edit in a SPICE netlist and how learning algorithms can size analog circuits.</p>
          </section>
          <section className="content-section" id="publications">
            <h2>Publications &amp; Manuscripts</h2>
            <p className="cv-note">* Equal contribution.</p>
            {papers.map(paper => (
              <article className="publication-card publication-card-text-only" key={paper.title}>
                <div>
                  <span className="venue">{paper.status}</span>
                  <h3>{paper.url ? <a href={paper.url}>{paper.title}</a> : paper.title}</h3>
                  <p className="authors">{paper.authors}</p>
                </div>
              </article>
            ))}
          </section>
          <section className="content-section" id="education">
            <h2>Education</h2>
            <div className="section-card">
              <Entry date="Aug. 2023 – Jun. 2027 (expected)" title="Southern University of Science and Technology" role="B.Eng. in Microelectronics Science and Engineering">
                Coursework includes analog and digital IC design, VLSI technology, semiconductor device physics, and IC layout design.
              </Entry>
            </div>
          </section>
          <section className="content-section" id="research">
            <h2>Research Experience</h2>
            <div className="section-card">
              {research.map(item => <Entry key={item.title} {...item}>{item.summary}</Entry>)}
            </div>
          </section>
          <section className="content-section" id="industry">
            <h2>Internship</h2>
            <div className="section-card">
              <Entry date="May 2026 – present" title="Shenzhen Knowin Intelligence Co., Ltd." role="Artificial Intelligence Researcher (Algorithm Intern)">
                I developed methods for generating grasps that cover more executable robot configurations and for planning temporary moves during object rearrangement. I also tested grasping and placement on physical robots and investigated how answer choices affect spatial reasoning in vision-language models.
              </Entry>
            </div>
          </section>
          <section className="content-section" id="projects">
            <h2>Course Projects</h2>
            <div className="section-card">
              <Entry date="Spring 2026" title="6×6-bit unsigned array multiplier" role="Team Leader · 180 nm CMOS">
                I designed pass-transistor adder cells and their layouts and routed part of the array. The multiplier had a mean post-layout delay of 1.994 ns across four test vectors.
              </Entry>
              <Entry date="Fall 2025" title="Two-stage operational amplifier" role="Team Leader · 180 nm CMOS">
                I designed a Miller-compensated amplifier using gm/Id sizing. Simulations at 1.8 V with a 1 pF load yielded 61.78 dB open-loop gain and a 61.85° phase margin.
              </Entry>
            </div>
          </section>
          <section className="content-section" id="awards">
            <h2>Honors &amp; Awards</h2>
            <div className="section-card">
              <Entry date="2024, 2026" title="First-Class Scholarship" role="SUSTech" />
              <Entry date="2025" title="Second-Class Scholarship" role="SUSTech" />
              <Entry date="2024, 2025, 2026" title="Outstanding Student" role="SUSTech" />
            </div>
          </section>
        </article>
      </main>
      <footer className="site-footer">© Jianghan Wang</footer>
    </>
  );
}
