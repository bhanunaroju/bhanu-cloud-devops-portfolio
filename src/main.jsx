import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, Github, Linkedin, Mail, Download, Cloud, ShieldCheck,
  Workflow, Activity, Database, Menu, X, ExternalLink, ArrowDown, CheckCircle2, Globe, Award, GraduationCap, GitMerge,
} from 'lucide-react';
import './styles.css';

const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
const PHOTO = asset('bhanu-prakash.jpg');
const RESUME = asset('Bhanuprakash_Cloud_DevOps_Engineer.pdf');

const skills = [
  { group: 'Cloud & Infrastructure', items: ['AWS', 'EC2', 'VPC', 'ALB', 'S3', 'Aurora / RDS', 'IAM', 'WAF', 'KMS', 'Route 53', 'SSM', 'CloudFormation'] },
  { group: 'DevOps & Automation', items: ['GitLab CI/CD', 'Docker', 'ECR', 'CodeDeploy', 'Bash', 'Python', 'Linux', 'Terraform (basics)'] },
  { group: 'Monitoring & Security', items: ['SigNoz', 'OpenTelemetry', 'CloudWatch', 'Wazuh', 'Zabbix', 'pgAudit', 'Secrets Manager', 'Access Analyzer'] },
  { group: 'Databases & Platforms', items: ['Aurora PostgreSQL', 'PostgreSQL', 'Nginx', 'Gunicorn', 'Celery', 'Django', 'React', 'WordPress'] },
];

const projects = [
  {
    n: '01', icon: Cloud, title: 'AWS production infrastructure', tag: 'CLOUD ARCHITECTURE',
    desc: 'Owned end-to-end production AWS infrastructure for a regulated agri-fintech platform across DEV, UAT and production — compute, networking, storage, databases, identity and edge controls.',
    stack: ['EC2', 'VPC', 'ALB', 'S3', 'IAM', 'WAF'],
    points: [
      'Single point of contact for cloud architecture decisions and production deployments',
      'Designed secure VPC layouts with bastion access, peering and OpenVPN PoC',
      'Hardened IAM, Secrets Manager rotation, WAF and certificate operations',
    ],
  },
  {
    n: '02', icon: Database, title: 'Cross-region Aurora DR', tag: 'RESILIENCE & DATABASES',
    desc: 'Designed and delivered Aurora Global Database disaster recovery across two AWS regions, including VPC connectivity and Secrets Manager endpoint cutover.',
    stack: ['Aurora Global Database', 'VPC peering', 'Secrets Manager'],
    points: [
      'Completed implementation and endpoint transition with zero application downtime',
      'Ran periodic BCP/DR drills with zero data loss and audit documentation',
      'Tuned PostgreSQL with Performance Insights, indexing and connection management',
    ],
  },
  {
    n: '03', icon: ShieldCheck, title: 'AWS cost optimisation', tag: 'FINOPS',
    desc: 'Led an infrastructure-wide cost programme across EC2, Aurora/RDS, EBS, snapshots and backups — cutting monthly AWS spend by approximately 30% within three months without touching production capacity.',
    stack: ['Cost Explorer', 'AWS Organizations', 'EC2', 'RDS'],
    points: [
      '~30% reduction in monthly AWS spend within three months',
      'Rightsizing, scheduled DEV/UAT shutdowns and storage/AMI cleanup',
      'Tag-based cost governance through AWS Organizations',
    ],
  },
  {
    n: '04', icon: Activity, title: 'Observability with SigNoz', tag: 'SRE & OPERATIONS',
    desc: 'Deployed self-hosted SigNoz with ClickHouse as the organisation APM platform, instrumenting Django and React services with OpenTelemetry for traces, metrics and logs.',
    stack: ['SigNoz', 'OpenTelemetry', 'ClickHouse', 'Docker'],
    points: [
      'Replaced commercial SaaS APM with a hardened self-hosted stack',
      'Dashboards and alerts for latency, error rate, throughput and saturation',
      'Moved the team from user-reported incidents toward proactive detection',
    ],
  },
  {
    n: '05', icon: Workflow, title: 'AI production support agent', tag: 'AI-ASSISTED OPS',
    desc: 'Built and shipped an AI support agent that turns live incidents into evidence-backed root-cause analysis and draft GitLab merge requests — never touching production without human approval.',
    stack: ['Python', 'Flask', 'Cursor Agent SDK', 'GitLab'],
    points: [
      'SSH log collection scoped to incident windows for focused model input',
      'Guardrails: blocked secrets, change limits, mandatory tests, draft-only MRs',
      'Closed the loop with GitLab webhooks and Office 365 email notifications',
    ],
  },
  {
    n: '06', icon: Globe, title: 'WordPress hosting migration', tag: 'WEB MIGRATION',
    desc: 'Migrated a live WordPress site, osTicket help desk and databases from cPanel shared hosting to new hosting, at a significantly lower hosting cost.',
    stack: ['WordPress', 'osTicket', 'cPanel', 'DNS'],
    points: [
      'Took full file and database backups before any change',
      'Tested and fixed the site on a temporary URL before go-live',
      'Cut over DNS last, with a fallback in place',
    ],
  },
  {
    n: '07', icon: GitMerge, title: 'AI code review in GitLab CI', tag: 'CI / CD',
    desc: 'Developed a CI job that generates automated AI code review reports on pushes and merge requests across repositories on self-hosted GitLab.',
    stack: ['Python', 'GitLab CI/CD', 'LLM APIs'],
    points: [
      'Different trigger behaviour for pushes and merge requests',
      'Empty-response handling and output tuning to keep feedback actionable',
    ],
  },
];

const highlights = [
  '~30% AWS cost cut in 3 months',
  'Zero-downtime Aurora DR',
  'Trail Blazer Award · Dvara',
  'AWS Cloud Practitioner',
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="noise" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">BP</span>
          <span>BHANU<span className="muted">.DEV</span></span>
        </a>
        <nav className="desktop-nav">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#work">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="topbar-actions">
          <a className="nav-cta" href="mailto:narojubhanuprakash@gmail.com">Let's talk <ArrowUpRight size={15} /></a>
          <button type="button" className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
      {menuOpen && (
        <div className="mobile-nav" role="dialog" aria-label="Site navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#work" onClick={closeMenu}>Projects</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a href={RESUME} download onClick={closeMenu}><Download size={16} /> Resume</a>
        </div>
      )}

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse" /> AVAILABLE FOR CLOUD & DEVOPS OPPORTUNITIES</div>
            <h1>Building cloud<br /><span className="gradient-text">foundations</span><br />that scale.</h1>
            <p className="hero-lead">
              I'm <strong>BhanuPrakash</strong>, a Cloud & DevOps Engineer who owned production AWS infrastructure for a regulated agri-fintech platform — automation, reliability, observability and cost-aware operations.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#work">Explore my work <ArrowUpRight size={17} /></a>
              <a className="btn btn-ghost" href={RESUME} download><Download size={17} /> Resume</a>
            </div>
            <div className="hero-meta">
              <span><i className="meta-dot" /> Hyderabad, India</span>
              <span>Jul 2023 — Dec 2026 · ~3.5 years</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="terminal-card">
              <div className="terminal-head">
                <div className="traffic"><i /><i /><i /></div>
                <span>bhanu@cloud: ~/portfolio</span>
                <span className="terminal-live">● LIVE</span>
              </div>
              <div className="terminal-body">
                <div className="code-line"><span className="line-no">01</span><span className="code-purple">const</span> engineer = {'{'}</div>
                <div className="code-line indent"><span className="line-no">02</span>name: <span className="code-green">'BhanuPrakash'</span>,</div>
                <div className="code-line indent"><span className="line-no">03</span>role: <span className="code-green">'Cloud & DevOps'</span>,</div>
                <div className="code-line indent"><span className="line-no">04</span>cloud: [<span className="code-green">'AWS'</span>],</div>
                <div className="code-line indent"><span className="line-no">05</span>focus: [</div>
                <div className="code-line indent2"><span className="line-no">06</span><span className="code-green">'Automation'</span>,</div>
                <div className="code-line indent2"><span className="line-no">07</span><span className="code-green">'Reliability'</span>,</div>
                <div className="code-line indent2"><span className="line-no">08</span><span className="code-green">'Observability'</span></div>
                <div className="code-line indent"><span className="line-no">09</span>]</div>
                <div className="code-line"><span className="line-no">10</span>{'}'};</div>
                <div className="code-line terminal-prompt"><span className="line-no">11</span><span className="prompt">$</span> ship --reliably <span className="cursor" /></div>
              </div>
            </div>
            <div className="float-chip chip-aws"><Cloud size={15} /> AWS CLOUD</div>
            <div className="float-chip chip-ci"><Workflow size={15} /> CI / CD</div>
            <div className="visual-caption">INFRASTRUCTURE · AUTOMATION · RELIABILITY</div>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="stats-strip">
          <div><strong>~3.5</strong><span>Years at Dvara</span></div>
          <div><strong>~30%</strong><span>AWS cost reduction</span></div>
          <div><strong>0</strong><span>Downtime on DR cutover</span></div>
          <div><strong>{String(projects.length).padStart(2, '0')}</strong><span>Featured projects</span></div>
        </section>

        <section className="section-wrap section-block" id="about">
          <div className="section-kicker">01 / ABOUT</div>
          <div className="about-grid">
            <div>
              <h2>Engineering with<br /><span className="gradient-text">ownership.</span></h2>
              <ul className="about-highlights">
                {highlights.map((h) => (
                  <li key={h}><Award size={14} />{h}</li>
                ))}
              </ul>
            </div>
            <div className="about-text">
              <p>
                Cloud & DevOps Engineer with ~3.5 years (10 Jul 2023 — 09 Dec 2026) owning production AWS for Dvara E-Registry — EC2, Aurora PostgreSQL, VPC, IAM, ALB, WAF, KMS and CloudWatch.
              </p>
              <p>
                I cut monthly AWS spend by ~30% in three months, delivered cross-region Aurora Global Database DR with zero application downtime, and built AI-assisted operations that triage incidents and raise guardrailed GitLab merge requests for human review.
              </p>
              <div className="about-links">
                <a href="https://github.com/bhanunaroju" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ExternalLink size={13} /></a>
                <a href="https://www.linkedin.com/in/bhanunaroju/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ExternalLink size={13} /></a>
                <a href="mailto:narojubhanuprakash@gmail.com"><Mail size={16} /> Email <ArrowUpRight size={13} /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <div className="section-kicker">02 / TOOLKIT</div>
          <div className="section-heading">
            <h2>Tools of the <span className="gradient-text">trade.</span></h2>
            <p>Technologies used across cloud infrastructure, security, delivery and production operations.</p>
          </div>
          <div className="skills-grid">
            {skills.map((s, i) => (
              <div className="skill-card" key={s.group}>
                <div className="skill-index">0{i + 1}</div>
                <h3>{s.group}</h3>
                <div className="skill-tags">{s.items.map((x) => <span key={x}>{x}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block" id="work">
          <div className="section-kicker">03 / SELECTED WORK</div>
          <div className="section-heading">
            <h2>Work that runs<br /><span className="gradient-text">in production.</span></h2>
            <p>Infrastructure, reliability, FinOps and migration work from professional experience.</p>
          </div>
          <div className="projects-grid">
            {projects.map((p) => (
              <article className="project-card" key={p.n}>
                <div className="project-top"><span>{p.n} / {String(projects.length).padStart(2, '0')}</span><p.icon size={21} /></div>
                <div className="project-tag">{p.tag}</div>
                <h3>{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
                <ul>{p.points.map((x) => <li key={x}><CheckCircle2 size={14} />{x}</li>)}</ul>
                <div className="project-stack">{p.stack.map((x) => <span key={x}>{x}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block" id="experience">
          <div className="section-kicker">04 / EXPERIENCE</div>
          <div className="experience-card">
            <div className="experience-date">
              <span>10 Jul 2023</span>
              <span className="date-sep">→</span>
              <span>09 Dec 2026</span>
              <span className="date-loc">Hyderabad, IN</span>
            </div>
            <div className="experience-main">
              <div className="experience-heading">
                <div>
                  <h3>Cloud & DevOps Engineer</h3>
                  <p>Dvara E-Registry</p>
                </div>
                <span className="experience-type">FULL-TIME · ~3.5 YEARS</span>
              </div>
              <p>
                Owned production AWS across DEV, UAT and production — provisioning, monitoring, backups, security and incident resolution. Partnered with engineering teams on deployments, DR, cost governance and audit-ready operations for a regulated agri-fintech platform.
              </p>
              <div className="experience-highlights">
                <span>Cloud infrastructure & networking</span>
                <span>Aurora DR & PostgreSQL</span>
                <span>GitLab CI/CD & Docker</span>
                <span>Observability & security</span>
                <span>~30% cost reduction</span>
                <span>AI-assisted ops</span>
              </div>
            </div>
          </div>

          <div className="certs-row">
            <div className="cert-card">
              <Award size={18} />
              <div>
                <strong>AWS Certified Cloud Practitioner</strong>
                <span>Amazon Web Services · Jul 2023</span>
              </div>
            </div>
            <div className="cert-card">
              <Award size={18} />
              <div>
                <strong>Trail Blazer Award</strong>
                <span>Dvara E-Registry · Q4 2025–26 & Q1 2026–27</span>
              </div>
            </div>
            <div className="cert-card">
              <Award size={18} />
              <div>
                <strong>Star Performer of the Month</strong>
                <span>Dvara E-Registry · Feb 2025</span>
              </div>
            </div>
          </div>

          <div className="cert-card education-card">
            <GraduationCap size={18} />
            <div>
              <strong>B.Tech in Computer Science & Engineering</strong>
              <span>Aurora's Engineering College, JNTU Hyderabad · 2018 – 2022</span>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <img className="contact-avatar" src={PHOTO} alt="BhanuPrakash Naroju" width={88} height={88} />
            <div className="section-kicker">05 / NEXT STEP</div>
            <h2>Let's build something<br /><span className="gradient-text">reliable.</span></h2>
            <p>Open to Cloud, DevOps and Platform Engineering opportunities.</p>
            <div className="contact-actions">
              <a className="btn btn-primary" href="mailto:narojubhanuprakash@gmail.com">Get in touch <ArrowUpRight size={17} /></a>
              <a className="btn btn-ghost" href={RESUME} download><Download size={17} /> Download resume</a>
            </div>
            <div className="social-row">
              <a href="https://github.com/bhanunaroju" target="_blank" rel="noreferrer"><Github size={17} /> github.com/bhanunaroju</a>
              <a href="https://www.linkedin.com/in/bhanunaroju/" target="_blank" rel="noreferrer"><Linkedin size={17} /> linkedin.com/in/bhanunaroju</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home">
          <img className="footer-avatar" src={PHOTO} alt="" width={28} height={28} />
          <span>BHANU<span className="muted">.DEV</span></span>
        </a>
        <span>Designed & built with purpose · © {new Date().getFullYear()} BhanuPrakash Naroju</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>,
);
