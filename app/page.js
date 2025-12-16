"use client";

import { useMemo, useRef, useState } from "react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import WebGLEffect from "../components/WebGLEffect";

const summaryText =
  "Forward-deployed AI Architect with extensive experience architecting production-grade LLM workflows, Agentic systems, and RAG solutions. Proven track record of bridging the gap between frontier models (OpenAI, Anthropic, Gemini) and enterprise needs, driving AI adoption from 47% to 97% at Assent and saving over 20,000 man-hours annually through custom automation. Expert in prompt engineering, tool development, and deploying scalable AI architectures on GCP, AWS, and Vercel.";

const expertiseTags = [
  "LLM Agents",
  "RAG (Retrieval Augmented Generation)",
  "Prompt Optimization",
  "Model Context Protocol (MCP)",
  "OpenAI API",
  "Anthropic",
  "Gemini",
  "Google Cloud Platform (GCP)",
  "AWS",
  "Vercel",
  "Next.js",
  "Python",
  "Salesforce",
  "Salesforce Agentforce",
  "Zapier",
  "GitHub",
  "Jira",
];

const experiences = [
  {
    title: "AI Solutions Architect",
    company: "Assent",
    location: "Canada",
    timeframe: "Feb 2025 - Present",
    bullets: [
      "Architected and deployed GenAI-powered agentic workflows and live RAG systems, resulting in over 20,000 man-hours saved annually across the organization.",
      "Successfully drove internal AI adoption from 47% to 97%, demonstrating strong customer-centric deployment skills and change management.",
      "Built custom MCP servers and internal tools utilizing GCP, Vercel, and AWS to expose data safely to LLM agents, replacing manual operational tasks.",
      "Established patterns and documentation for secure, auditable AI usage in a compliance-heavy environment.",
    ],
  },
  {
    title: "AI Solutions Architect",
    company: "Sesh | Ai Solutions",
    location: "Toronto, Ontario",
    timeframe: "Nov 2021 - Present",
    bullets: [
      "Designed the architecture for over 120 GenAI applications and 90+ chatbots, moving them from prototype to active production for 30+ distinct clients.",
      "Acted as the technical bridge for clients, translating business needs into scalable AI solutions in sectors ranging from marketing to operations.",
      "Led a community of 100+ members, delivering tutorials and open office hours to teach practical AI implementation and prompt engineering.",
    ],
  },
  {
    title: "Salesforce Consultant (AI & Agentforce)",
    company: "Online Business Systems",
    location: "Toronto, Ontario",
    timeframe: "Jun 2024 - Nov 2024",
    bullets: [
      "Configured Agentforce AI assistants, optimizing system prompts and actions to ensure high-quality responses and alignment with business objectives.",
      "Wired safe data access for AI agents within Salesforce, ensuring they fit seamlessly into existing enterprise workflows rather than disrupting them.",
    ],
  },
  {
    title: "Salesforce Manager",
    company: "Globalization Partners",
    location: "Ontario, Canada",
    timeframe: "Nov 2018 - Nov 2023",
    bullets: [
      "Built and deployed 'GIA', an internal corporate chatbot, and pioneered GenAI-powered workflows for ticket handling before widespread adoption.",
      "Managed a Salesforce environment with 1,000+ licenses, integrating AI-driven insights into daily operations for sales and support teams.",
    ],
  },
];

const education = [
  {
    school: "Universidad Marista de MAcrida",
    detail: "Engineering in Systems (LISI) | 2004 - 2007",
  },
];

const projects = [
  "Production AI Architect: Documented and shipped architectures for complex agentic workflows available for inspection on GitHub.",
  "Speaker & Educator: Regular speaker on AI workflows for Latinas in Tech and Somos Latinos in Tech Ottawa.",
];

export default function Page() {
  const resumeRef = useRef(null);
  const [isExporting, setIsExporting] = useState(false);

  const contactLinks = useMemo(
    () => [
      { label: "Phone", value: "+1 437 243 3693", href: "tel:+14372433693" },
      { label: "Email", value: "alex@seshwithfriends.org", href: "mailto:alex@seshwithfriends.org" },
      { label: "LinkedIn", value: "linkedin.com/in/amorac", href: "https://www.linkedin.com/in/amorac/" },
      { label: "Portfolio", value: "eloruga.com", href: "http://www.eloruga.com" },
      { label: "GitHub", value: "github.com/Oruga420", href: "https://github.com/Oruga420" },
    ],
    []
  );

  const downloadPdf = async () => {
    if (!resumeRef.current) return;
    setIsExporting(true);
    try {
      const canvas = await html2canvas(resumeRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        windowWidth: resumeRef.current.scrollWidth,
      });
      const imgData = canvas.toDataURL("image/jpeg", 0.78);
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: [canvas.width * 0.75, canvas.height * 0.75],
        compress: true,
      });
      const width = pdf.internal.pageSize.getWidth();
      const height = (canvas.height * width) / canvas.width;
      pdf.addImage(imgData, "JPEG", 0, 0, width, height, undefined, "FAST");
      pdf.save("Alejandro-De-La-Mora-Resume.pdf");
    } catch (err) {
      console.error("PDF export failed", err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <main>
      <div className="pdf-bar">
        <button className="pdf-button" onClick={downloadPdf} disabled={isExporting}>
          {isExporting ? "Preparing PDF…" : "Download as PDF"}
        </button>
      </div>

      <div ref={resumeRef} className="resume-shell">
        <section className="card header">
          <div className="webgl-wrapper">
            <WebGLEffect />
          </div>
          <div className="header-content">
            <p className="pill">Professional Summary</p>
            <h1 className="title">Alejandro De La Mora</h1>
            <p className="role">Forward-deployed AI Architect</p>
            <p className="summary">{summaryText}</p>
          </div>
          <div className="contact">
            <h3>Contact</h3>
            <ul>
              {contactLinks.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noreferrer">
                    {item.value}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <h2>Areas of Expertise</h2>
          <div className="tag-grid">
            {expertiseTags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>Professional Experience</h2>
          <div className="experience-grid">
            {experiences.map((job) => (
              <article className="experience" key={`${job.company}-${job.title}`}>
                <div className="experience-header">
                  <div>
                    <h3 className="experience-title">
                      {job.title} | {job.company}
                    </h3>
                    <p className="experience-meta">{job.location}</p>
                  </div>
                  <p className="experience-meta">{job.timeframe}</p>
                </div>
                <ul>
                  {job.bullets.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>Education</h2>
          <div className="education-grid">
            {education.map((entry) => (
              <div className="experience" key={entry.school}>
                <h3 className="experience-title">{entry.school}</h3>
                <p className="experience-meta">{entry.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>Projects &amp; Leadership</h2>
          <div className="projects-grid">
            {projects.map((item, idx) => (
              <div className="experience" key={idx}>
                <p className="experience-meta">{item}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
