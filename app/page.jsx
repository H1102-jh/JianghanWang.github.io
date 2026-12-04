import { awards, football, internship, logos, papers, research } from "./content";

const sections = [
  ["publications", "Publications"],
  ["education", "Education"],
  ["research", "Research"],
  ["industry", "Internship"],
  ["awards", "Awards"],
  ["football", "Football"],
];

function Entry({ date, title, role, logos, detailLink, children }) {
  return (
    <article className="timeline-row">
      <div className={logos.length > 1 ? "institution-logo logo-pair" : "institution-logo"}>
        {logos.map(src => <img key={src} src={src} alt="" loading="lazy" />)}
      </div>
      <div className="timeline-date">{date}</div>
      <div className="timeline-content">
        <h3>{title}</h3>
        {role && <p className="timeline-role">{role}</p>}
        {children && <p>{children}</p>}
        {detailLink && (
          <a className="detail-link" href={detailLink.url} target="_blank" rel="noreferrer">
            {detailLink.name} <span aria-hidden="true">↗</span>
          </a>
        )}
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
          </div>
          <p className="profile-bio">SUSTech undergraduate<br />KNOWIN AI intern</p>
          <ul className="profile-links">
            <li className="profile-location">Shenzhen, China</li>
            <li><a href="mailto:felixwang1102@163.com">felixwang1102@163.com</a></li>
            <li>
              <a href="https://github.com/H1102-jh" target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li className="profile-placeholder">Google Scholar</li>
          </ul>
        </aside>
        <article className="content-column">
          <section className="content-section about-section" id="about">
            <h2>About Me</h2>
            <p>
              I am <strong>Jianghan Wang (汪江瀚)</strong>, an undergraduate majoring in Microelectronics Science and Engineering at the{" "}
              <a href="https://www.sustech.edu.cn/en/" target="_blank" rel="noreferrer">Southern University of Science and Technology (SUSTech)</a>,
              with a GPA of <strong>3.89/4.00</strong> (rank: <strong>5/151</strong>).
            </p>
            <p>
              I am currently an algorithm intern at <a href="https://knowinai.com/" target="_blank" rel="noreferrer">KNOWIN AI</a>, where I work with <a href="https://sjtubrian.github.io/index.html" target="_blank" rel="noreferrer">Dr. Ruize Gao</a> on skill-based grasp planning for robotic manipulation.
              I am also a research assistant at <a href="https://www.cuhk.edu.hk/" target="_blank" rel="noreferrer">The Chinese University of Hong Kong (CUHK)</a>,
              where I work with <a href="https://www.cse.cuhk.edu.hk/~jcheng/" target="_blank" rel="noreferrer">Prof. James Cheng</a> on the efficient execution of vision-language-action (VLA) policies.
              Previously, I worked with <a href="https://www.sustech.edu.cn/en/faculties/liuxiaoguang.html" target="_blank" rel="noreferrer">Prof. Xiaoguang Liu</a> at <a href="https://www.sustech.edu.cn/en/" target="_blank" rel="noreferrer">SUSTech</a> on SPICE netlist analysis and automated analog and RF circuit design.
            </p>
            <p>
              My research interests include <strong>embodied AI and robot learning</strong>. I am also interested in how circuit knowledge can guide <strong>AI-assisted analog circuit design</strong>.
            </p>
            <div className="overview-grid">
              <article className="overview-card">
                <h3>AI Researcher</h3>
                <ul>
                  <li>Embodied AI and robot learning</li>
                  <li>Efficient VLA policy execution and skill-based grasp planning</li>
                  <li>AI-assisted analog and RF circuit design</li>
                </ul>
              </article>
              <article className="overview-card">
                <h3>Football Player</h3>
                <ul>
                  <li>Captain of the SUSTech and Zhicheng College teams</li>
                  <li>Centre-back and right-back</li>
                  <li>47 appearances and 7 titles across both teams</li>
                </ul>
              </article>
            </div>
          </section>
          <section className="content-section" id="publications">
            <h2>Publications</h2>
            {papers.map(paper => (
              <article className={paper.previewType === "figure" ? "publication-card figure-card" : "publication-card"} key={paper.title}>
                <a className="publication-image" href={paper.url} target="_blank" rel="noreferrer">
                  <img src={paper.preview} alt={paper.previewAlt} loading="lazy" />
                </a>
                <div>
                  <span className="venue">{paper.status}</span>
                  <h3><a href={paper.url} target="_blank" rel="noreferrer">{paper.title}</a></h3>
                  <p className="authors">
                    {paper.authors.split(/(\bJianghan Wang\b)/).map((part, index) =>
                      part === "Jianghan Wang" ? <strong key={index}>{part}</strong> : part
                    )}
                  </p>
                  <a className="paper-link" href={paper.url} target="_blank" rel="noreferrer">
                    {paper.source} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </section>
          <section className="content-section" id="education">
            <h2>Education</h2>
            <div className="section-card">
              <Entry logos={[logos.sustech]} date="Aug. 2023 – Jun. 2027 (expected)" title="Southern University of Science and Technology" role="B.Eng. in Microelectronics Science and Engineering">
                School of Microelectronics
              </Entry>
            </div>
          </section>
          <section className="content-section" id="research">
            <h2>Research Experience</h2>
            <div className="section-card">
              {research.map(item => <Entry key={item.date} {...item}>{item.summary}</Entry>)}
            </div>
          </section>
          <section className="content-section" id="industry">
            <h2>Internship Experience</h2>
            <div className="section-card">
              <Entry {...internship}>
                {internship.summary} I co-authored{" "}
                <a href="https://zenodo.org/records/24534276">From Visual Answers to Executable Actions: A Survey of VLM Grounding Interfaces</a>,
                a preprint on how robots turn visual predictions into actions and update their targets as a scene changes.
              </Entry>
            </div>
          </section>
          <section className="content-section" id="awards">
            <h2>Awards</h2>
            <div className="section-card award-list">
              {awards.map(award => (
                <article className="award-row" key={award.title}>
                  <span>{award.years}</span>
                  <div>
                    <h3>{award.title}</h3>
                    <p>SUSTech</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className="content-section" id="football">
            <h2>Football</h2>
            <div className="football-grid">
              {football.teams.map(team => (
                <article className="team-card" key={team.name}>
                  <div className="team-card-content">
                    <h3>{team.name}</h3>
                    {team.role && <p className="team-role">{team.role}</p>}
                    {team.summary && <p className="team-summary">{team.summary}</p>}
                    {team.honors.length > 0 && <ul>{team.honors.map(honor => <li key={honor}>{honor}</li>)}</ul>}
                  </div>
                  <div className="team-identity">
                    {team.logo && <div className="team-logo"><img src={team.logo} alt="" loading="lazy" /></div>}
                    {team.number && <span className="shirt-number">No. {team.number}</span>}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </article>
      </main>
      <footer className="site-footer">© Jianghan Wang</footer>
    </>
  );
}
