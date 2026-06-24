import { AnimateJobCard } from './components/AnimateJobCard';

const aboutCards = [
  {
    icon: '🧪',
    title: 'Testing Expertise',
    description:
      'Expert in manual test design, exploratory validation, regression planning, and high-quality defect reporting across modern web products.',
  },
  {
    icon: '⚙️',
    title: 'Automation Toolbox',
    description:
      'Skilled in Java, Selenium, Playwright, JavaScript, and CI/CD pipelines to automate repetitive test flows and catch issues early.',
  },
  {
    icon: '🤝',
    title: 'Team Collaboration',
    description:
      'Strong communicator who works closely with developers, product managers, and stakeholders to deliver reliable software fast.',
  },
];

const skillGroups = [
  {
    title: 'Core Testing',
    items: ['Manual Testing', 'Exploratory Testing', 'Test Planning', 'Bug Triage'],
  },
  {
    title: 'Automation',
    items: ['Java', 'Selenium', 'Playwright', 'JavaScript', 'CI/CD'],
  },
  {
    title: 'Web Stack',
    items: ['HTML', 'CSS', 'JS', 'MySQL', 'API Testing'],
  },
  {
    title: 'Professional Strengths',
    items: ['Team Player', 'Attention to Detail', 'Problem Solving', 'Fast Learner'],
  },
];

const projects = [
  {
    title: 'Next-Gen Regression Framework',
    description:
      'Built a cross-browser Selenium and Playwright automation suite that reduced release testing time and improved stability metrics for web application deliveries.',
  },
  {
    title: 'Quality Improvement Program',
    description:
      'Led manual testing efforts and defect review cycles to drive cleaner bug records, faster fixes, and stronger QA handoffs with engineering teams.',
  },
  {
    title: 'Full Stack QA Support',
    description:
      'Validated UI, API, and MySQL-backed workflows with structured test coverage and data-driven verification to catch regressions early.',
  },
  {
    title: 'Release Confidence Booster',
    description:
      'Created repeatable test flows and automation checks that raised confidence for frequent releases and reduced production issues.',
  },
];

const contactDetails = [
  {
    icon: '✉️',
    label: 'Email',
    value: 'premfity@gmail.com',
    href: 'mailto:premfity@gmail.com',
  },
  {
    icon: '📞',
    label: 'Phone',
    value: '+91 87887 95502',
    href: 'tel:+918788795502',
  },
  {
    icon: '📍',
    label: 'Location',
    value: 'India',
  },
];

export default function Home() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand-mark">Prem Yadav</div>
        <nav className="topnav">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Case Studies</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero-section">
        <div className="hero-banner" />
        <div className="hero-card">
          <span className="hero-pill">Testing Engineer</span>
          <h1>Prem Yadav</h1>
          <p>
            QA specialist with strong skills in manual and automation testing, web technologies, and test process improvement.
            I help teams ship products that feel polished, stable, and dependable.
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="#contact">
              Hire Me
            </a>
            <a className="secondary-button" href="#projects">
              View Case Studies
            </a>
          </div>

          <div className="hero-meta-grid">
            <div>
              <span>5+ Years</span>
              <p>QA Experience</p>
            </div>
            <div>
              <span>100+</span>
              <p>Test Cases Delivered</p>
            </div>
            <div>
              <span>20+</span>
              <p>Automation Scenarios</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section-block about-block">
        <div className="section-header">
          <span>About Me</span>
          <h2>Test Leadership & Practical Expertise</h2>
        </div>

        <div className="about-cards-grid">
          {aboutCards.map((card) => (
            <article key={card.title} className="info-card">
              <div className="info-card-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="section-block skills-block accent-block">
        <div className="section-header white">
          <span>Capabilities</span>
          <h2>Skills & Strengths</h2>
        </div>

        <div className="skill-category-grid">
          {skillGroups.map((group) => (
            <article key={group.title} className="skill-summary-card">
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="section-block project-block">
        <div className="section-header">
          <span>Case Studies</span>
          <h2>Projects That Prove Impact</h2>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <AnimateJobCard key={project.title} title={project.title} description={project.description} />
          ))}
        </div>
      </section>

      <section id="contact" className="section-block contact-block">
        <div className="section-header white">
          <span>Contact</span>
          <h2>Let&apos;s Connect</h2>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card">
            <p>
              I&apos;m available for manual and automation testing roles, QA consulting, and collaboration on
              web test programs.
            </p>

            {contactDetails.map((contact) => (
              <a
                key={contact.label}
                className="contact-item"
                href={contact.href ?? '#contact'}
                target={contact.href ? '_blank' : undefined}
                rel={contact.href ? 'noreferrer' : undefined}
              >
                <span className="contact-icon">{contact.icon}</span>
                <div>
                  <p>{contact.label}</p>
                  <strong>{contact.value}</strong>
                </div>
              </a>
            ))}
          </div>

          <div className="contact-card">
            <h3>Get in touch for quality-driven deliveries.</h3>
            <p>Reach out by email or phone to discuss manual or automation testing requirements.</p>
            <a className="primary-button" href="mailto:premfity@gmail.com">
              Send Email
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
