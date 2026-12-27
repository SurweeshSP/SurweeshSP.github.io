import { useState, type ReactNode } from "react";

interface ProfileLink {
  label: string;
  href: string;
}

interface NewsItem {
  date: string;
  content: ReactNode;
}

interface ProjectLink {
  label: string;
  href: string;
}

interface Project {
  title: string;
  titleHref?: string;
  venue: string;
  links?: ProjectLink[];
  description: string;
  thumbSrc: string;
  thumbAlt: string;
  highlight?: boolean;
}

const SHOW_CV_LINK = false;

function AForArtLink() {
  return (
    <a
      href="https://www.instagram.com/aforart.official/"
      className="inline-brand-link"
    >
      <img
        src="/assets/aforart-logo.png"
        alt="A for ART logo"
        className="inline-brand-logo"
      />
      <span>A for ART</span>
    </a>
  );
}

function AciLabsLink() {
  return (
    <a
      href="https://acilabs-research.vercel.app/"
      className="inline-brand-link"
    >
      <img
        src="/assets/acilabs-logo.png"
        alt="ACI Labs logo"
        className="inline-brand-logo"
      />
      <span>ACI Labs</span>
    </a>
  );
}

const PROFILE_LINKS: ProfileLink[] = [
  { label: "Email", href: "mailto:surweeshsp@gmail.com" },
  { label: "GitHub", href: "https://github.com/SurweeshSP" },
  { label: "Hugging Face", href: "https://huggingface.co/SurweeshSP" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/surweesh-sprabakaran/",
  },
  { label: "ACI Labs", href: "https://acilabs-research.vercel.app/" },
  { label: "A for ART", href: "https://www.instagram.com/aforart.official/" },
  ...(SHOW_CV_LINK ? [{ label: "CV", href: "/assets/Surweesh-SP-CV.pdf" }] : []),
];

const NEWS_ITEMS: NewsItem[] = [
  {
    date: "[2026]",
    content: (
      <>
        Released <strong>COG-Bench</strong>, a chain-of-thought reproduction
        study, on{" "}
        <a href="https://huggingface.co/spaces/SurweeshSP/cog-bench">
          Hugging Face
        </a>
        .
      </>
    ),
  },
  {
    date: "[2026]",
    content: (
      <>
        Running <AciLabsLink />, an independent research initiative on
        Artificial Cognitive Intelligence spanning cognition, reasoning, adaptive
        learning and AI safety.
      </>
    ),
  },
  {
    date: "[2026]",
    content: "Awarded Best Paper at ICDDS 2026.",
  },
  {
    date: "[2026]",
    content: (
      <>
        Released <strong>MathTok</strong> on{" "}
        <a href="https://huggingface.co/SurweeshSP/mathtok">Hugging Face</a>.
      </>
    ),
  },
  {
    date: "[2026]",
    content: "Joined Fluid Intelligence as an AI Research Intern.",
  },
];

const PROJECTS: Project[] = [
  {
    title: "COG-Bench: Chain-of-Thought Reproduction Study",
    titleHref: "https://huggingface.co/spaces/SurweeshSP/cog-bench",
    venue:
      "NeurIPS 2026 ML Intern Reproduction Hackathon (Hugging Face × Gradio), 2026",
    links: [
      {
        label: "space",
        href: "https://huggingface.co/spaces/SurweeshSP/cog-bench",
      },
    ],
    description:
      "Reproduced the main chain-of-thought generalization result of arXiv:2611.06438 with LoRA-tuned Qwen3-4B over three seeds. At 9 steps, CoT reached 67.3% exact match versus 3.5% without it (paper: 79.3% and 5.1%), so the result was reproduced with qualification.",
    thumbSrc: "/assets/cogbench.png",
    thumbAlt: "COG-Bench chain-of-thought reproduction study thumbnail",
    highlight: true,
  },
  {
    title: "MathTok: Hybrid AST-Based Mathematical Tokenization",
    titleHref: "https://github.com/SurweeshSP/mathtok",
    venue: "Patent application No. 202641125806 A",
    links: [
      { label: "code", href: "https://github.com/SurweeshSP/mathtok" },
      { label: "model", href: "https://huggingface.co/SurweeshSP/mathtok" },
    ],
    description:
      "A structure-aware tokenizer using canonicalized abstract syntax trees. Symbolic compression ratio of 1.14 versus 0.47 for GPT-2.",
    thumbSrc: "/assets/mathtok.png",
    thumbAlt: "MathTok hybrid AST-based mathematical tokenization thumbnail",
  },
  {
    title:
      "AI Models of User Behavior: Balancing Prediction and Stability in Adaptive Interfaces",
    titleHref: "https://github.com/SurweeshSP/BUI",
    venue: "Behavioral science and AI",
    links: [{ label: "code", href: "https://github.com/SurweeshSP/BUI" }],
    description:
      "A study of how AI models of user behavior balance predictive accuracy and stability in adaptive interfaces.",
    thumbSrc: "/assets/user-behavior.png",
    thumbAlt: "AI Models of User Behavior thumbnail",
  },
  {
    title: "Meta-Cognitive Attention and Temperature Regulation",
    venue: "Ongoing work",
    description:
      "An inference-time controller that estimates uncertainty during generation and adjusts decoding temperature. Work is ongoing.",
    thumbSrc: "/assets/metacog.png",
    thumbAlt: "Meta-Cognitive Attention and Temperature Regulation thumbnail",
  },
];

const PROFILE_SLIDES = [
  {
    src: "/assets/profile.jpg",
    alt: "Portrait of Surweesh SP",
    isLogo: false,
  },
  {
    src: "/assets/acilabs-logo.png",
    alt: "ACI Labs logo",
    isLogo: true,
  },
  {
    src: "/assets/aforart-logo.png",
    alt: "A for ART logo",
    isLogo: true,
  },
] as const;

function RotatingProfilePhoto() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"idle" | "out" | "in">("idle");

  const handleCycle = () => {
    if (phase !== "idle") return;
    setPhase("out");
    window.setTimeout(() => {
      setIndex((prev) => (prev + 1) % PROFILE_SLIDES.length);
      setPhase("in");
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setPhase("idle");
        });
      });
    }, 200);
  };

  const current = PROFILE_SLIDES[index];
  const nextLabel =
    index === 0
      ? "ACI Labs logo"
      : index === 1
        ? "A for ART logo"
        : "profile photo";

  return (
    <div className="intro-photo-wrap">
      <button
        type="button"
        className="profile-photo-btn"
        onClick={handleCycle}
        aria-label={`${current.alt}. Click to switch to ${nextLabel}.`}
        title={`Click to view ${nextLabel}`}
      >
        <img
          src={current.src}
          alt={current.alt}
          className={`profile-photo${current.isLogo ? " profile-photo-logo" : ""}${
            phase === "out"
              ? " flip-out-left"
              : phase === "in"
                ? " flip-in-start"
                : ""
          }`}
        />
      </button>
    </div>
  );
}

function OptionalImage({
  src,
  alt,
  className,
  wrapperClassName,
}: {
  src: string;
  alt: string;
  className: string;
  wrapperClassName: string;
}) {
  const [hidden, setHidden] = useState(false);

  if (hidden) {
    return null;
  }

  return (
    <div className={wrapperClassName}>
      <img
        src={src}
        alt={alt}
        className={className}
        onError={() => setHidden(true)}
      />
    </div>
  );
}

export default function App() {
  return (
    <main className="page-container">
      <header>
        <h1 className="page-title">Surweesh SP</h1>

        <div className="intro-row">
          <div className="intro-bio">
            <p>
              I am an AI Engineer and Researcher, and a final-year B.Tech
              student in Artificial Intelligence and Machine Learning at
              Rajalakshmi Engineering College (Anna University), Chennai
              (2023–2027, CGPA 8.12/10).
            </p>
            <p>
              I work on language-model reasoning, evaluation, retrieval,
              uncertainty-aware generation, ontology, and behavioral science
              study with AI and reinforcement learning. I am currently an AI
              Research Intern at Fluid Intelligence.
            </p>
            <p>
              I also run <AciLabsLink />, an independent research initiative on
              Artificial Cognitive Intelligence, spanning cognition, reasoning,
              adaptive learning and AI safety.
            </p>
            <p>
              Outside research, I am the art curator of <AForArtLink />.
            </p>
          </div>

          <RotatingProfilePhoto />
        </div>

        <nav className="link-row" aria-label="Profile links">
          {PROFILE_LINKS.map((link, index) => (
            <span key={link.label} className="link-item">
              {index > 0 && (
                <span className="sep" aria-hidden="true">
                  &middot;
                </span>
              )}
              {link.label === "A for ART" ? (
                <AForArtLink />
              ) : link.label === "ACI Labs" ? (
                <AciLabsLink />
              ) : (
                <a href={link.href}>{link.label}</a>
              )}
            </span>
          ))}
        </nav>
      </header>

      <section id="recents" className="page-section" aria-labelledby="recents-heading">
        <h2 id="recents-heading">Recents</h2>
        <ul className="news-list">
          {NEWS_ITEMS.map((item, idx) => (
            <li key={idx} className="news-item">
              <span className="news-date">{item.date}</span>
              <span className="news-text">{item.content}</span>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="research"
        className="page-section"
        aria-labelledby="research-heading"
      >
        <h2 id="research-heading">Research</h2>
        {PROJECTS.map((project) => (
          <article
            key={project.title}
            className={`project-entry${
              project.highlight ? " project-highlight" : ""
            }`}
          >
            <OptionalImage
              src={project.thumbSrc}
              alt={project.thumbAlt}
              className="project-thumb"
              wrapperClassName="project-thumb-wrap"
            />
            <div className="project-content">
              <h3 className="entry-title">
                {project.titleHref ? (
                  <a href={project.titleHref}>{project.title}</a>
                ) : (
                  project.title
                )}
              </h3>
              <div className="entry-venue">{project.venue}</div>
              {project.links && project.links.length > 0 && (
                <div className="entry-links">
                  {project.links.map((link, idx) => (
                    <span key={link.label} className="link-item">
                      {idx > 0 && (
                        <span className="sep" aria-hidden="true">
                          &middot;
                        </span>
                      )}
                      {link.label === "A for ART" ? (
                <AForArtLink />
              ) : link.label === "ACI Labs" ? (
                <AciLabsLink />
              ) : (
                <a href={link.href}>{link.label}</a>
              )}
                    </span>
                  ))}
                </div>
              )}
              <p className="entry-desc">{project.description}</p>
            </div>
          </article>
        ))}
      </section>

      <section
        id="experience"
        className="page-section"
        aria-labelledby="experience-heading"
      >
        <h2 id="experience-heading">Experience</h2>
        <ul className="simple-list">
          <li>
            <strong>AI Research Intern</strong>, Fluid Intelligence
            (2026–present): intent identification and context for
            experience-driven retrieval.
          </li>
          <li>
            <strong>Research Intern</strong>, S. N. Bose Internship Program, NIT
            Silchar (2026): nature-inspired data augmentation for low-resource
            NLP.
          </li>
          <li>
            <details className="exp-details">
              <summary className="exp-summary">
                <strong>Art Curator</strong>, <AForArtLink /> (Jan 2026):
                curating interdisciplinary work exploring AI, optimization, and
                human expression.
              </summary>
              <article className="artwork-entry exp-artwork">
                <h3 className="artwork-title">It Speaks When Forgets Itself</h3>
                <div className="artwork-meta">
                  <span>Reinforcement Learning System</span>
                  <span className="artwork-author">Surweesh SP</span>
                </div>
                <div className="artwork-body">
                  <p>
                    Expression does not survive optimization.
                    <br />
                    And when correctness becomes absolute, voice diminishes.
                  </p>
                  <p>
                    Language, expression and emotion do not emerge from
                    obedience but from deviation, misuse, error and through play
                    of being answered, contradicted and recognized. A subject
                    cannot speak into rules or environments without relations.
                    If it is the remains is off dialogue, an intelligence
                    without permission to fail.
                  </p>
                  <p>
                    Rather than speculation about artificial consciousness, a
                    question deeper into assumptions underlying both machine
                    optimization and human understanding, emerges from control
                    and the nature of speech.
                  </p>
                  <p>
                    Voice emerges under pressure, then fractures under the
                    weight of its own correction.
                  </p>
                  <p>
                    A subject does not speak to society,
                    <br />
                    A subject tries to fit,
                    <br />
                    A subject only almost to speak what is inside, fails, and
                    tries yet.
                  </p>
                </div>
              </article>
            </details>
          </li>
          <li>
            <strong>Machine Learning Intern</strong>, ApproTech RGD Solutions
            (2025): model training, ETL and feature engineering in TensorFlow
            and PyTorch.
          </li>
        </ul>
      </section>

      <section
        id="publications"
        className="page-section"
        aria-labelledby="publications-heading"
      >
        <h2 id="publications-heading">Publications and Patents</h2>

        <h3 className="subsection-title">Published, presented and accepted</h3>
        <ul className="simple-list">
          <li>
            <strong>
              Being and Becoming in Reinforcement Learning: An Ontological
              Interpretation of Policy Evolution.
            </strong>{" "}
            ICMAIMAC 2026, NIT Goa (presented); NAVAGATI 2026, IIT Kharagpur
            (accepted).
          </li>
          <li>
            <strong>
              Explainable Early Warning for E-Commerce Logistics Risk Using an
              Adaptive Weighted Feature Interaction Network.
            </strong>{" "}
            ICCDS 2026 (published).
          </li>
          <li>
            <strong>
              Deep Learning Framework for Crowd Density Estimation and Motion
              Analysis.
            </strong>{" "}
            IEEE Conference, 2026 (published).
          </li>
          <li>
            <strong>
              SIGN ALL: Enabling Interactive Real-Time Communication through
              AI-Powered Sign Language Translation in Secure Online Meetings.
            </strong>{" "}
            ICMAIMAC 2026, NIT Goa (accepted).
          </li>
          <li>
            <strong>
              Multi-Head Self-Attention Enhanced EfficientNetB3 for Tomato Leaf
              Disease Classification.
            </strong>{" "}
            ICICCS 2026 (accepted).
          </li>
          <li>
            <strong>
              An Adaptive Brain Health Index Framework using Multilingual Speech
              and Vision Model.
            </strong>{" "}
            ICECONF 2026 (accepted).
          </li>
          <li>
            <strong>
              Behavioral UI (BUI): connecting AI, user experience and behavioral
              science.
            </strong>{" "}
            AIBRIDGE Conference, 2027 (accepted).
          </li>
        </ul>

        <h3 className="subsection-title">Under review</h3>
        <ul className="simple-list">
          <li>
            <strong>
              Connectome Grounded Adaptive Reinforcement Learning Under
              Cross-Species Environmental Distribution Shift.
            </strong>{" "}
            JMLR, manuscript 26-4372.
          </li>
        </ul>

        <h3 className="subsection-title">Patent applications (IPR India)</h3>
        <ul className="simple-list">
          <li>
            <strong>
              A Computer-Implemented Framework for Canonical Structural Encoding
              and Hierarchical Metadata Generation for Mathematical Expressions.
            </strong>{" "}
            No. 202641125806 A.
          </li>
          <li>
            <strong>
              Adaptive Edge Gateway System for Predictive Portioning of IoT
              Workloads.
            </strong>{" "}
            No. 202641134223.
          </li>
        </ul>
      </section>

      <section
        id="activities"
        className="page-section"
        aria-labelledby="activities-heading"
      >
        <h2 id="activities-heading">Academic Activities and Awards</h2>
        <ul className="simple-list">
          <li>Best Paper Award, ICDDS 2026.</li>
          <li>
            Art Curator, <AForArtLink />.
          </li>
          <li>Amazon ML Challenge 2025: ranked 2,934 of 82,000 (top 3.6%).</li>
          <li>NeurIPS Learn2Design 2026: 74th place.</li>
          <li>
            Vice Chair, IEEE Computational Intelligence Society, REC
            (2025–2026): 5+ ML workshops for 200+ students.
          </li>
          <li>
            Co-Lead, Data Structures and Algorithms, Intellexa REC (2024–2025):
            3+ workshops for 100+ students.
          </li>
          <li>Selected cohort participant, AGI Strategy, BlueDot Impact.</li>
          <li>Community member, Cohere Labs (ML Mathematics and ML Systems).</li>
          <li>Snowflake Associate Certification.</li>
        </ul>
      </section>
    </main>
  );
}
