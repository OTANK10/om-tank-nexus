import { Github, Linkedin, Mail, GraduationCap, ArrowDown } from "lucide-react";
import EducationDialog from "./EducationDialog";

// Companies and partners shown faintly behind the hero. Positions are percentages of the hero area.
const backgroundLogos = [
  { src: "/logos/apple.svg", alt: "Apple", className: "top-[16%] left-[9%] w-10 h-10" },
  { src: "/lovable-uploads/7b7ab3a5-2e6c-4b1d-bb5b-5272972a273c.png", alt: "AMD", className: "top-[18%] right-[9%] w-16 h-16" },
  { src: "/logos/reclamation-factory.png", alt: "The Reclamation Factory", className: "top-[44%] left-[5%] w-12 h-12 rounded-md" },
  { src: "/logos/ppg.svg", alt: "PPG", className: "top-[46%] right-[5%] w-14 h-11" },
  { src: "/lovable-uploads/92b24c52-5193-4847-a4c9-a8379f244495.png", alt: "Neely & Daughters", className: "bottom-[16%] left-[11%] w-20 h-9" },
  { src: "/lovable-uploads/7f3d2ffd-78a2-415b-8ae0-083eea674d9f.png", alt: "M5 Makerspace", className: "bottom-[18%] right-[12%] w-11 h-11" },
  { src: "/lovable-uploads/f6fab023-9a50-4a7f-bc28-9a15ff35cbda.png", alt: "Tyre", className: "top-[74%] left-[4%] w-9 h-9" },
  { src: "/lovable-uploads/24d4654e-0ca1-482e-8d06-92fe1b554be3.png", alt: "Axaram Codelabs", className: "top-[72%] right-[4%] w-10 h-10" },
];

const now = [
  { label: "Next", value: "Silicon Engineering Group intern, Apple (Summer 2027)" },
  { label: "Research", value: "Optimizing compilers for CGRAs and custom ASICs, CMU (from Spring 2027)" },
  { label: "Teaching", value: "Teaching Assistant, CMU 18-989" },
];

const links = [
  { href: "mailto:otank@andrew.cmu.edu", label: "Email", icon: Mail },
  { href: "https://www.linkedin.com/in/omtank/", label: "LinkedIn", icon: Linkedin },
  { href: "https://github.com/OTANK10", label: "GitHub", icon: Github },
];

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-28 pb-16">
      {/* Background company logos (desktop only, static and muted) */}
      <div className="absolute inset-0 hidden md:block pointer-events-none" aria-hidden="true">
        {backgroundLogos.map((logo) => (
          <img
            key={logo.alt}
            src={logo.src}
            alt=""
            className={`absolute object-contain grayscale opacity-30 ${logo.className}`}
          />
        ))}
      </div>

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          <img
            src="/lovable-uploads/4e0ac380-d36e-4687-a1d0-67d21723ebef.png"
            alt="Om Tank"
            className="w-28 h-28 md:w-36 md:h-36 rounded-full object-cover border border-border shadow-soft mb-8"
          />

          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-foreground mb-3">
            Om Tank
          </h1>
          <p className="text-base md:text-lg text-muted-foreground mb-8">
            MS Electrical &amp; Computer Engineering, Carnegie Mellon University
          </p>

          <p className="text-lg md:text-xl leading-relaxed text-foreground/90 mb-4">
            I work across the computer engineering stack, from RTL and verification to
            microarchitecture and performance-critical software.
          </p>
          <p className="text-base md:text-lg leading-relaxed text-muted-foreground mb-10">
            I have verified L3-cache and prefetch behavior in an AMD Zen-based processor, built out-of-order core structures,
            and tuned SIMD kernels to 77% of machine peak. My research direction is compilers:
            generating fast code for spatial and domain-specific hardware such as CGRAs and custom ASICs.
          </p>
        </div>

        {/* Current status */}
        <dl className="border-y border-border divide-y divide-border text-left mb-10">
          {now.map((item) => (
            <div key={item.label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3">
              <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground pt-0.5">{item.label}</dt>
              <dd className="text-sm md:text-base text-foreground">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {links.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-border bg-card text-sm font-medium text-foreground hover:border-foreground/40 transition-colors"
            >
              <Icon className="w-4 h-4" />
              {label}
            </a>
          ))}
          <EducationDialog>
            <button className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-border bg-card text-sm font-medium text-foreground hover:border-foreground/40 transition-colors">
              <GraduationCap className="w-4 h-4" />
              Education
            </button>
          </EducationDialog>
        </div>

        <div className="mt-14 flex justify-center">
          <button
            onClick={() => document.querySelector('[data-section="experience"]')?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Experience
            <ArrowDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
