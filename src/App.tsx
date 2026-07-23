import { useEffect, useState } from "react";
import {
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandMedium,
  IconBrandTwitter,
  IconBriefcase,
  IconMail,
  IconMapPin,
  IconMoonStars,
  IconMountain,
  IconSun,
} from "@tabler/icons";
import "./index.css";

const timeline = [
  {
    year: "2018",
    title: "Google Summer of Code",
    copy: "Worked with CERN-HSF on large-scale batch computing orchestration and visualization through Jupyter Notebook.",
    href: "https://summerofcode.withgoogle.com/archive/2018/projects/4671150864990208",
  },
  {
    year: "College",
    title: "Built, competed, won",
    copy: "Won first prize at Smart India Hackathon and third prize at the Inter IIT Tech Meet with my team.",
    href: "https://twitter.com/apsknight_/status/1102099261716520960?s=20",
  },
  {
    year: "2020",
    title: "IIT Bhubaneswar → Amazon",
    copy: "Graduated with a B.Tech in Computer Science and Engineering, then joined Amazon as an SDE-1.",
    href: "https://www.iitbbs.ac.in",
  },
  {
    year: "Next",
    title: "Growing as an engineer",
    copy: "Promoted to SDE-2 while building and operating distributed, serverless systems at Amazon.",
  },
  {
    year: "Nov 2024",
    title: "A new home in the Pacific Northwest",
    copy: "Moved from Bangalore to Bellevue, Washington—and traded city weekends for PNW trailheads.",
  },
  {
    year: "Now",
    title: "Building resilient AI infrastructure",
    copy: "Working on SageMaker HyperPod, helping make large-scale LLM training and inference clusters resilient.",
  },
];

const socialLinks = [
  {
    label: "X",
    href: "https://twitter.com/apsknight_",
    icon: <IconBrandTwitter size={19} />,
  },
  {
    label: "GitHub",
    href: "https://github.com/apsknight",
    icon: <IconBrandGithub size={19} />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/amanprsingh/",
    icon: <IconBrandLinkedin size={19} />,
  },
  {
    label: "Medium",
    href: "https://medium.com/@amanpratapsingh",
    icon: <IconBrandMedium size={19} />,
  },
  {
    label: "Email",
    href: "mailto:amanpratapsingh@outlook.com",
    icon: <IconMail size={19} />,
  },
];

function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="site-shell">
      <header className="nav wrap">
        <a className="monogram" href="#top" aria-label="Back to top">
          APS
        </a>
        <nav aria-label="Main navigation">
          <a href="#now">Now</a>
          <a href="#timeline">Timeline</a>
          <button
            className="theme-toggle"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <IconSun size={18} />
            ) : (
              <IconMoonStars size={18} />
            )}
          </button>
        </nav>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div className="eyebrow">
            <span className="status-dot" />
            Building systems for AI at scale
          </div>
          <h1>
            Aman Pratap Singh
            <span>Software engineer, systems thinker, PNW wanderer.</span>
          </h1>
          <p className="hero-copy">
            I’m an SDE-2 at Amazon SageMaker AI, working on{" "}
            <a
              href="https://aws.amazon.com/sagemaker/hyperpod/"
              target="_blank"
              rel="noreferrer"
            >
              SageMaker HyperPod
            </a>
            . I help build resilient infrastructure for training and serving
            large language models—because the most exciting AI ideas still need
            dependable systems underneath them.
          </p>
          <div className="hero-meta">
            <span>
              <IconMapPin size={17} />
              Bellevue, Washington
            </span>
            <a href="mailto:amanpratapsingh@outlook.com">
              Let’s talk <IconArrowUpRight size={17} />
            </a>
          </div>
        </section>

        <section className="now-section wrap" id="now">
          <div className="section-heading">
            <p className="section-kicker">Right now</p>
            <h2>What occupies my tabs—and my time.</h2>
          </div>

          <div className="cards">
            <article className="card work-card">
              <div className="card-icon">
                <IconBriefcase size={21} />
              </div>
              <p className="card-label">At work</p>
              <h3>Making AI clusters more resilient.</h3>
              <p>
                I work on the distributed systems behind large-scale LLM
                training and inference. My focus is SageMaker HyperPod:
                infrastructure designed to keep ambitious AI workloads moving
                even when hardware fails.
              </p>
            </article>

            <article className="card life-card">
              <div className="card-icon">
                <IconMountain size={21} />
              </div>
              <p className="card-label">Away from the keyboard</p>
              <h3>Exploring the PNW, one trail at a time.</h3>
              <p>
                Since moving to Bellevue in November 2024, I’ve been hiking my
                way around the Pacific Northwest. Between trail days, I’m
                happily getting lost in the AI discourse rabbit hole on X and
                YouTube.
              </p>
            </article>
          </div>
        </section>

        <section className="timeline-section wrap" id="timeline">
          <div className="section-heading timeline-heading">
            <p className="section-kicker">The path here</p>
            <h2>A few waypoints.</h2>
            <p>
              From tinkering in college to building infrastructure for frontier
              AI workloads.
            </p>
          </div>

          <div className="timeline">
            {timeline.map((item) => (
              <article className="timeline-item" key={`${item.year}-${item.title}`}>
                <div className="timeline-marker" aria-hidden="true">
                  <span />
                </div>
                <p className="timeline-year">{item.year}</p>
                <div className="timeline-content">
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  {item.href && (
                    <a href={item.href} target="_blank" rel="noreferrer">
                      Read more <IconArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <div>
          <p className="footer-title">Find me elsewhere</p>
          <p>For code, half-formed thoughts, and everything in between.</p>
        </div>
        <div className="socials">
          {socialLinks.map((link) => (
            <a
              href={link.href}
              key={link.label}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={link.label}
            >
              {link.icon}
              <span>{link.label}</span>
            </a>
          ))}
        </div>
        <p className="copyright">
          © {new Date().getFullYear()} Aman Pratap Singh
        </p>
      </footer>
    </div>
  );
}

export default App;
