import Hero from "@/components/Hero";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import cmuLogo from "@/assets/cmu-logo-new.png";

const UMASS_LOGO = "/lovable-uploads/840b11ca-d415-47c5-af0d-a26909dae55b.webp";

type Role = {
  title: string;
  org: string;
  location?: string;
  period: string;
  logo: string;
  logoClass?: string;
  points: string[];
  tags: string[];
  upcoming?: boolean;
};

const experience: Role[] = [
  {
    title: "Silicon Engineering Group Intern (incoming)",
    org: "Apple",
    period: "Summer 2027",
    logo: "/logos/apple.svg",
    upcoming: true,
    points: [],
    tags: [],
  },
  {
    title: "Teaching Assistant, 18-989",
    org: "Carnegie Mellon University",
    location: "Pittsburgh, PA",
    period: "Aug 2026 – Present",
    logo: cmuLogo,
    points: [],
    tags: [],
  },
  {
    title: "Industry Capstone, Ambient Reactive Extrusion",
    org: "PPG",
    location: "Pittsburgh, PA",
    period: "Aug 2026 – Dec 2026",
    logo: "/logos/ppg.svg",
    logoClass: "w-9",
    points: [
      "Semester-long engagement with PPG's Ambient Reactive Extrusion (ARE) team to find markets for the technology beyond aerospace, through market research, opportunity assessments, and presentations to the team.",
      "Owned the robotics vertical: interviewed robotics companies in China and a YC-backed US robotics startup to test where ARE fits.",
    ],
    tags: ["Market discovery", "Additive manufacturing", "Robotics"],
  },
  {
    title: "ML Systems Intern",
    org: "The Reclamation Factory",
    location: "Pittsburgh, PA",
    period: "May 2026 – Aug 2026",
    logo: "/logos/reclamation-factory.png",
    logoClass: "rounded-sm",
    points: [
      "Benchmarked NVIDIA Jetson Orin Nano platforms on computer vision and acoustic inference workloads, profiling latency, throughput, and compute and memory utilization for edge deployment.",
      "Built internal data collection and workflow tools, including cloud-integrated interfaces that automated dataset ingestion into AWS S3 for distributed engineering teams.",
      "Deployed Jetson-based inference systems at pilot recycling facilities, integrating production models and data pipelines for real-time field validation.",
    ],
    tags: ["NVIDIA Jetson", "Edge inference", "Profiling", "AWS S3"],
  },
  {
    title: "AI Program Manager",
    org: "iCons, UMass Amherst",
    location: "Amherst, MA",
    period: "Jul 2025 – Dec 2025",
    logo: UMASS_LOGO,
    points: [
      "Set up shared GPU server infrastructure for 15+ research labs, letting researchers move LLM and CNN workloads from local machines to accelerated compute.",
      "Translated ML capabilities into clear value propositions for academic leadership and grant proposals.",
    ],
    tags: ["GPU infrastructure", "ML systems"],
  },
  {
    title: "Product Manager / Hardware Engineering Co-op",
    org: "Neely & Daughters",
    location: "New York, NY",
    period: "Sep 2024 – May 2025",
    logo: "/lovable-uploads/92b24c52-5193-4847-a4c9-a8379f244495.png",
    logoClass: "w-10",
    points: [
      "Developed a battery-powered smart shoe: sensor selection, SPI/UART integration, and flexible-PCB requirements across electrical, firmware, and mechanical subsystems.",
      "Evaluated embedded performance and power tradeoffs, contributing to optimizations that extended battery life by 16 hours.",
      "Coordinated 4 engineers and 2 designers through hardware prototyping. Paper under review at IEEE Pervasive Computing.",
    ],
    tags: ["Embedded C++", "nRF52840", "BLE", "PCB"],
  },
  {
    title: "Design Verification Intern",
    org: "Advanced Micro Devices (AMD)",
    location: "Boxborough, MA",
    period: "May 2024 – Aug 2024",
    logo: "/lovable-uploads/7b7ab3a5-2e6c-4b1d-bb5b-5272972a273c.png",
    points: [
      "Developed directed test sequences and memory-access patterns to verify L3-cache miss and prefetch corner cases in a Zen-based mobile processor.",
      "Built Python automation for regression analysis, coverage optimization, and runtime profiling, cutting verification turnaround time.",
      "Analyzed hit/miss counters and simulation waveforms to validate behavior under targeted access patterns.",
    ],
    tags: ["SystemVerilog", "UVM", "Python", "Cache verification"],
  },
];

const earlier = [
  { title: "Makerspace Hardware Engineer", org: "M5 Makerspace, UMass Amherst", period: "Fall 2024", note: "Hardware prototyping support for student projects." },
  { title: "Co-Founder", org: "Tyre", period: "Spring 2024", note: "Student rideshare platform; YC Startup School, reached YC interview round." },
  { title: "Neuromorphic Computing Researcher", org: "Bio-Medical Engineering Lab, UMass Amherst", period: "Fall 2023", note: "Analog circuits on Nafion wafers; co-author, “Squishy Bioelectronic Circuits” (Cell Press Devices)." },
  { title: "Embedded Systems Engineering Intern", org: "Core Summer Internships, UMass Amherst", period: "Summer 2023", note: "Real-time EMG signal processing for prosthetic arm control." },
  { title: "Software Engineer", org: "Axaram Codelabs", period: "Jan 2021 – Jun 2021", note: "Client-facing web applications." },
];

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />

      <section data-section="experience" className="py-20 px-6 border-t border-border bg-card">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-12">Experience</h2>

          <ol className="space-y-10">
            {experience.map((role) => (
              <li key={role.title + role.org} className="grid grid-cols-[2.5rem_1fr] gap-4 md:gap-6">
                <div className="pt-1">
                  <img
                    src={role.logo}
                    alt={`${role.org} logo`}
                    className={`h-8 object-contain ${role.logoClass ?? "w-8"}`}
                  />
                </div>
                <div>
                  <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-x-4">
                    <h3 className="text-lg font-semibold text-foreground">{role.title}</h3>
                    <span className="text-sm text-muted-foreground whitespace-nowrap">{role.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {role.org}
                    {role.location ? ` · ${role.location}` : ""}
                  </p>
                  {role.points.length > 0 && (
                    <ul className="space-y-1.5 mb-3">
                      {role.points.map((p) => (
                        <li key={p} className="text-sm md:text-[15px] leading-relaxed text-foreground/80 pl-4 relative before:content-['–'] before:absolute before:left-0 before:text-muted-foreground">
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                  {role.tags.length > 0 && (
                    <p className="text-xs text-muted-foreground">{role.tags.join(" · ")}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mt-16 mb-4">Earlier</h3>
          <ul className="divide-y divide-border border-y border-border">
            {earlier.map((e) => (
              <li key={e.title} className="py-3 grid md:grid-cols-[1fr_auto] gap-x-4">
                <div>
                  <span className="font-medium text-foreground">{e.title}</span>
                  <span className="text-muted-foreground">, {e.org}</span>
                  <p className="text-sm text-muted-foreground">{e.note}</p>
                </div>
                <span className="text-sm text-muted-foreground whitespace-nowrap">{e.period}</span>
              </li>
            ))}
          </ul>

          <div className="mt-16">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Projects: TAGE-SC-L branch predictor, AVX2 YOLOv8 kernels, out-of-order core in RTL and gem5
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
