import { useEffect, useRef, useState, useCallback, useId } from 'react';
import {
  ArrowRight,
  Dna,
  Network,
  LayoutDashboard,
  Code2,
  BarChart3,
  ServerCog,
  Cpu,
  Database,
  Workflow,
  Handshake,
  FlaskConical,
  Briefcase,
  GitBranch,
  Mail,
  User,
  Building2,
  MessageSquare,
  ExternalLink,
  CheckCircle2,
  Shield,
  ClipboardList,
  Users,
  Microscope,
  TrendingUp,
  ShieldCheck,
  Zap,
} from 'lucide-react';

// ---------- Logo: interlocked S-over-Y monogram ----------
function LogoMark({ className = 'h-8 w-8', strokeColor = '#0f172a', bgColor = '#ffffff' }) {
  const uid = useId();
  const gradId = `yodasol-bg-${uid}`;
  const maskId = `yodasol-ymask-${uid}`;
  const yPath = 'M50 138 L50 86 L16 42 M50 86 L84 42';
  const sPath = 'M80 26 C 50 16, 24 30, 30 50 C 36 70, 70 64, 74 84 C 77 102, 50 112, 20 100';

  return (
    <svg viewBox="0 0 100 150" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#06b6d4" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
        <clipPath id={maskId}>
          <path d={yPath} stroke="#000" strokeWidth="11" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </clipPath>
      </defs>
      <path d={yPath} fill="none" stroke={strokeColor} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d={sPath} fill="none" stroke={`url(#${gradId})`} strokeWidth="11" strokeLinecap="round" />
      <g clipPath={`url(#${maskId})`}>
        <path d={sPath} fill="none" stroke={bgColor} strokeWidth="20" strokeLinecap="round" />
        <path d={yPath} fill="none" stroke={strokeColor} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

function Logo({ size = 'h-8 w-8', textSize = 'text-lg', dark = false, bgColor, showTagline = false }) {
  return (
    <div className="flex items-center gap-2">
      <LogoMark
        className={size}
        strokeColor={dark ? '#ffffff' : '#0f172a'}
        bgColor={bgColor ?? (dark ? '#0b1020' : '#ffffff')}
      />
      <div className="flex flex-col leading-none">
        <span className={`font-bold ${textSize} ${dark ? 'text-white' : 'text-slate-900'}`}>
          Yoda
          <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
            Sol
          </span>
        </span>
        {showTagline && (
          <span
            className={`mt-0.5 text-[10px] font-semibold uppercase tracking-widest ${
              dark ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            AI-Ready. Audit-Ready. Science-First.
          </span>
        )}
      </div>
    </div>
  );
}

// ---------- Hero canvas background: binary rain + DNA helix + network nodes ----------
function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    let raf;
    let t = 0;

    const binaryCount = Math.max(250, Math.floor((width * height) / 4500));
    const binaryDrops = Array.from({ length: binaryCount }, () => ({
      x: Math.random() * (width + height),
      y: Math.random() * -(width + height),
      speed: 0.5 + Math.random() * 1.1,
      char: Math.random() > 0.5 ? '1' : '0',
      flip: Math.random() * 200,
    }));

    const nodeCount = Math.max(18, Math.floor((width * height) / 60000));
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
    }));

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const draw = () => {
      t += 1;
      ctx.clearRect(0, 0, width, height);

      // binary rain
      ctx.font = '14px monospace';
      ctx.textBaseline = 'top';
      binaryDrops.forEach((d, i) => {
        d.x -= d.speed;
        d.y += d.speed;
        if (d.x < -20 || d.y > height + 20) {
          d.x = width + Math.random() * 100;
          d.y = -Math.random() * height;
        }
        if (t % Math.floor(d.flip + 60) === 0) {
          d.char = Math.random() > 0.5 ? '1' : '0';
        }
        const alpha = 0.1 + 0.08 * Math.sin((t + i * 10) * 0.02);
        ctx.fillStyle = `rgba(13, 148, 136, ${alpha})`;
        ctx.fillText(d.char, d.x, d.y);
      });

      // network nodes
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      });
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160) {
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.18 * (1 - dist / 160)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(8, 145, 178, 0.6)';
        ctx.fill();
      });

      // DNA double helix, right side
      const helixX = width * 0.78;
      const amplitude = Math.min(70, width * 0.06);
      const waveLength = 70;
      const helixHeight = height * 1.3;
      const offset = (t * 0.6) % waveLength;

      for (let y = -waveLength; y < helixHeight; y += 6) {
        const phase = ((y + offset) / waveLength) * Math.PI * 2;
        const x1 = helixX + Math.sin(phase) * amplitude;
        const x2 = helixX + Math.sin(phase + Math.PI) * amplitude;
        const yy = y % height < 0 ? (y % height) + height : y % height;

        const depth1 = Math.cos(phase);
        const depth2 = Math.cos(phase + Math.PI);

        if (Math.round(y) % 24 === 0) {
          ctx.strokeStyle = `rgba(124, 58, 237, ${0.2 + 0.15 * Math.max(depth1, depth2)})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x1, yy);
          ctx.lineTo(x2, yy);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(x1, yy, 2.2 + depth1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(8, 145, 178, ${0.45 + 0.3 * depth1})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x2, yy, 2.2 + depth2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(124, 58, 237, ${0.45 + 0.3 * depth2})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}

// ---------- Fade-in-on-scroll wrapper ----------
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title, subtitle, dark = false }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      {eyebrow && (
        <span className="mb-3 inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-700">
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl font-bold sm:text-4xl ${
          dark ? 'text-white' : 'text-slate-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-lg ${dark ? 'text-slate-200' : 'text-slate-600'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

const band1Services = [
  {
    icon: ClipboardList,
    title: 'AI Readiness & Governance Assessment',
    tag: 'Most popular starting point',
    desc: 'A structured diagnostic of your data estate, AI tooling, and governance posture — with a clear gap analysis and prioritized roadmap to get you audit-ready before regulators ask.',
  },
  {
    icon: Database,
    title: 'Data & AI Foundation Build',
    tag: 'Build it right, once',
    desc: 'Standing up the data infrastructure, pipelines, and documentation standards your AI initiatives require — structured for 21 CFR Part 11, GxP, and emerging AI governance frameworks.',
  },
  {
    icon: Users,
    title: 'Fractional Data & AI Governance Office',
    tag: 'Ongoing engagement',
    desc: 'Senior governance leadership, on demand. We embed as your fractional Data & AI Governance lead — writing policies, running vendor reviews, and keeping your AI strategy on track without the full-time cost.',
  },
  {
    icon: TrendingUp,
    title: 'AI Leadership Readiness',
    tag: 'Before the handover',
    desc: 'Most organizations encode the wrong intent before a single model goes live. We work with your leadership team to examine what your systems are actually being built to optimize — and close the gap between the intent in the room and the intent in the infrastructure.',
  },
];

const band2Services = [
  {
    icon: Cpu,
    title: 'Digitalization & IT Strategy',
    desc: 'Digital strategy, IT implementation, Agile transformation, and operations management.',
  },
  {
    icon: BarChart3,
    title: 'Data & Analytics Engineering',
    desc: 'Data architecture, engineering, visualization, data science, and ML/AI strategies.',
  },
  {
    icon: FlaskConical,
    title: 'Scientific Software Architecture',
    desc: 'Architecture and implementation roadmaps purpose-built for scientific software and lab systems.',
  },
  {
    icon: Handshake,
    title: 'Partner & Vendor Strategy',
    desc: 'Connecting the right partners and tools to help you achieve your goals faster.',
  },
  {
    icon: GitBranch,
    title: 'Lab of the Future / Lab in Cloud',
    desc: 'Modernizing laboratory operations with connected, cloud-native infrastructure.',
  },
  {
    icon: Workflow,
    title: 'Business Transformation & Change Management',
    desc: 'Structured programs to bring your team along as your organization evolves.',
  },
];

const whoWeWorkWith = [
  {
    icon: Microscope,
    title: 'Seed to Series B biotech, pharma, and diagnostics',
    desc: 'The years when data integrity decisions become permanent — before the FDA ever knocks.',
  },
  {
    icon: Users,
    title: 'Teams of 15 to 80 people',
    desc: "Big enough to need real infrastructure. Small enough that hiring a full data team doesn't make sense yet.",
  },
  {
    icon: ClipboardList,
    title: 'First IND, clinical trial, or fundraise',
    desc: 'When data quality suddenly becomes non-negotiable and governance needs to exist yesterday.',
  },
  {
    icon: Dna,
    title: 'Founders and CSOs going AI-first',
    desc: 'Deep scientific expertise, but navigating AI governance and data architecture for the first time.',
  },
];

const whyYodaSol = [
  {
    icon: ShieldCheck,
    title: 'Governance built in from day one',
    desc: 'Not retrofitted after the FDA asks. We design for auditability from the first line of infrastructure.',
  },
  {
    icon: Zap,
    title: 'Fractional model',
    desc: 'C-suite expertise without C-suite headcount. Senior leadership that scales with your stage.',
  },
  {
    icon: Dna,
    title: 'Scientific fluency',
    desc: 'We speak both languages — bench science meets enterprise data architecture, in the same conversation.',
  },
  {
    icon: TrendingUp,
    title: 'No lock-in',
    desc: 'Honest assessments, then right-fit tools. We recommend what works for you, not what pays us a referral.',
  },
];

const founderTags = [
  'AI Governance',
  'Data Strategy',
  'Regulatory Readiness',
  'Digital Transformation',
  'Clinical Trial Systems',
  'Regulated Data Transfer',
  'Scientific Software',
  'Laboratory Operations',
  'Computational Biology',
  'Process Improvement',
];

const WEB3FORMS_KEY = 'd04caf78-8ab1-4da0-b7f3-0262ec745b07';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function App() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const updateField = useCallback(
    (field) => (e) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    },
    []
  );

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!EMAIL_RE.test(form.email)) e.email = 'Enter a valid email address.';
    if (!form.message.trim()) e.message = 'Message is required.';
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setStatus('submitting');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: form.name,
          email: form.email,
          company: form.company || '—',
          message: form.message,
          subject: `New YodaSol inquiry from ${form.name}`,
          replyto: form.email,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setForm({ name: '', email: '', company: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      {/* NAV */}
      <header className="fixed top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Logo size="h-8 w-8" textSize="text-lg" bgColor="#ffffff" />
          <div className="hidden gap-8 text-sm font-medium text-slate-600 sm:flex">
            <button onClick={() => scrollTo('about')} className="transition hover:text-cyan-600">About</button>
            <button onClick={() => scrollTo('who-we-serve')} className="transition hover:text-cyan-600">Who We Serve</button>
            <button onClick={() => scrollTo('services')} className="transition hover:text-cyan-600">Services</button>
            <button onClick={() => scrollTo('founder')} className="transition hover:text-cyan-600">Founder</button>
            <button onClick={() => scrollTo('contact')} className="transition hover:text-cyan-600">Contact</button>
          </div>
          <button
            onClick={() => scrollTo('contact')}
            className="rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:shadow-cyan-400/40"
          >
            Get in Touch
          </button>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-slate-50 via-cyan-50 to-violet-50">
        <HeroCanvas />
        <div
          className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-white/20"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-5xl px-6 pt-24 text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/40 bg-violet-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-violet-700">
            <Shield className="h-3.5 w-3.5" aria-hidden="true" />
            Biotech &middot; AI Governance &middot; Data Foundations
          </span>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-6xl">
            We make your data{' '}
            <span className="bg-gradient-to-r from-cyan-600 via-teal-500 to-violet-600 bg-clip-text text-transparent">
              AI-ready
            </span>{' '}
            and your AI{' '}
            <span className="bg-gradient-to-r from-violet-600 to-cyan-600 bg-clip-text text-transparent">
              audit-ready.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 sm:text-xl">
            Data foundations and AI governance for early-stage biotech, pharma, and diagnostics —
            so you can adopt AI without betting the company on it.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              onClick={() => scrollTo('contact')}
              className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-cyan-500/30 transition hover:scale-[1.03] hover:shadow-cyan-400/50"
            >
              Let's Talk
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
            </button>
            <button
              onClick={() => scrollTo('services')}
              className="rounded-full border border-slate-300 bg-white/70 px-7 py-3.5 text-base font-semibold text-slate-700 backdrop-blur transition hover:bg-white"
            >
              See What We Do
            </button>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-white py-24">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Our Story"
              title="Decision-ready data is the new foundation of biotech."
              subtitle="In the age of machine learning and AI, digital strategy is no longer a back-office function — it's integral to organizational success."
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-8 backdrop-blur-sm sm:p-10">
              <p className="text-lg leading-relaxed text-slate-700">
                Yoda Solutions was founded to handle the tedious IT and data challenges that
                growing biotech startups inevitably face — freeing scientific teams to focus on
                discovery, not infrastructure. We bring solutions to life through innovation, new
                technologies, and unconventional thinking, with a solution-driven focus on building
                sustainable, scalable IT and data foundations for both the short and long term.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHO WE WORK WITH */}
      <section id="who-we-serve" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Who We Work With"
              title="Built for the most demanding years of a biotech company's life."
              subtitle="We specialize in the window between founding and scale — when the data decisions you make now become permanent."
            />
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whoWeWorkWith.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-500/10">
                  <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-cyan-500/15 to-violet-500/15 p-3">
                    <item.icon className="h-6 w-6 text-cyan-600" aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 text-base font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">

          {/* Band 1 — Lead offering */}
          <Reveal>
            <SectionHeading
              eyebrow="Our Lead Offering"
              title="AI-Ready. Audit-Ready."
              subtitle="Three engagements that build the governance foundation regulators and investors will expect — before they ask."
            />
          </Reveal>
          <div className="grid gap-8 sm:grid-cols-2 mb-20">
            {band1Services.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div className="relative h-full rounded-2xl border border-cyan-300/60 bg-gradient-to-br from-cyan-50 to-violet-50 p-8 shadow-md transition hover:border-cyan-500/60 hover:shadow-xl hover:shadow-cyan-500/15">
                  <span className="mb-5 inline-block rounded-full border border-cyan-500/30 bg-white px-3 py-1 text-xs font-semibold text-cyan-700">
                    {s.tag}
                  </span>
                  <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 p-3">
                    <s.icon className="h-7 w-7 text-cyan-700" aria-hidden="true" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-slate-900">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Band 2 — Supporting capabilities */}
          <Reveal>
            <div className="mb-10 text-center">
              <span className="mb-3 inline-block rounded-full border border-slate-300 bg-slate-100 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-slate-500">
                Supporting Capabilities
              </span>
              <h3 className="text-2xl font-bold text-slate-800">
                And we support the rest of your scientific computing needs.
              </h3>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {band2Services.map((s, i) => (
              <Reveal key={s.title} delay={i * 60}>
                <div className="h-full rounded-xl border border-slate-200 bg-slate-50/80 p-5 transition hover:border-violet-300/60 hover:shadow-md">
                  <div className="mb-3 inline-flex rounded-lg bg-gradient-to-br from-violet-500/10 to-cyan-500/10 p-2.5">
                    <s.icon className="h-5 w-5 text-violet-600" aria-hidden="true" />
                  </div>
                  <h4 className="mb-1.5 text-base font-semibold text-slate-900">{s.title}</h4>
                  <p className="text-xs leading-relaxed text-slate-500">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY YODASOL */}
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-white to-cyan-50 py-24">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-violet-400/15 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Why YodaSol"
              title="A different kind of consultancy"
              subtitle="We built YodaSol for founders who are tired of paying for frameworks they don't need and getting generalists who don't understand their science."
            />
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyYodaSol.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white/80 p-6 backdrop-blur-sm transition hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/10">
                  <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-cyan-500/15 to-violet-500/15 p-3">
                    <item.icon className="h-6 w-6 text-cyan-700" aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section id="founder" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal>
            <SectionHeading eyebrow="Leadership" title="About the Founder" />
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
              <p className="text-lg leading-relaxed text-slate-700">
                As AI moves from experiment to infrastructure in biotech, the question is no longer
                whether to adopt AI — it's whether your data can support it, and whether your
                governance can survive an audit.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                YodaSol was founded to answer both. With 25 years of experience building digital
                strategy and driving technology adoption across academia, industry, and federal
                R&amp;D — including hands-on work with regulated data, clinical trial systems, and
                scientific software — we understand what it takes to build an AI-ready foundation
                that holds up under regulatory scrutiny.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {founderTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-cyan-400/30 bg-cyan-50 px-3.5 py-1.5 text-xs font-medium text-cyan-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <section id="contact" className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-cyan-50 to-violet-50 py-24">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-violet-400/15 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Get Started"
              title="Let's make your data work as hard as your science."
              subtitle="Tell us about your organization — we'll be in touch within one business day."
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-2xl border border-slate-200 bg-white/90 p-8 shadow-lg shadow-cyan-500/5 backdrop-blur-sm sm:p-10">
              {status === 'success' ? (
                <div className="flex flex-col items-center gap-3 py-10 text-center">
                  <CheckCircle2 className="h-12 w-12 text-teal-500" aria-hidden="true" />
                  <p className="text-xl font-semibold text-slate-900">Thanks — we'll be in touch shortly.</p>
                  <p className="text-sm text-slate-500">Your message has been sent to the YodaSol team.</p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 rounded-full border border-slate-300 px-5 py-2 text-sm font-medium text-slate-600 transition hover:border-cyan-400 hover:text-cyan-700"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {status === 'error' && (
                    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                      Something went wrong — please try again or email us directly at{' '}
                      <a href="mailto:info@yodasol.com" className="font-semibold underline">info@yodasol.com</a>.
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cf-name" className="mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-700">
                        <User className="h-4 w-4" aria-hidden="true" /> Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="cf-name"
                        type="text"
                        value={form.name}
                        onChange={updateField('name')}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'err-name' : undefined}
                        className={`w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:ring-2 focus:ring-cyan-500/20 ${errors.name ? 'border-red-400 focus:border-red-400' : 'border-slate-300 focus:border-cyan-500/70'}`}
                        placeholder="Jane Doe"
                      />
                      {errors.name && <p id="err-name" className="mt-1 text-xs text-red-600">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="cf-email" className="mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-700">
                        <Mail className="h-4 w-4" aria-hidden="true" /> Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="cf-email"
                        type="email"
                        value={form.email}
                        onChange={updateField('email')}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        className={`w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:ring-2 focus:ring-cyan-500/20 ${errors.email ? 'border-red-400 focus:border-red-400' : 'border-slate-300 focus:border-cyan-500/70'}`}
                        placeholder="jane@company.com"
                      />
                      {errors.email && <p id="err-email" className="mt-1 text-xs text-red-600">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cf-company" className="mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-700">
                      <Building2 className="h-4 w-4" aria-hidden="true" /> Company <span className="text-xs font-normal text-slate-400">(optional)</span>
                    </label>
                    <input
                      id="cf-company"
                      type="text"
                      value={form.company}
                      onChange={updateField('company')}
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-cyan-500/70 focus:ring-2 focus:ring-cyan-500/20"
                      placeholder="Your biotech startup"
                    />
                  </div>

                  <div>
                    <label htmlFor="cf-message" className="mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-700">
                      <MessageSquare className="h-4 w-4" aria-hidden="true" /> Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="cf-message"
                      rows={4}
                      value={form.message}
                      onChange={updateField('message')}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'err-message' : undefined}
                      className={`w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:ring-2 focus:ring-cyan-500/20 ${errors.message ? 'border-red-400 focus:border-red-400' : 'border-slate-300 focus:border-cyan-500/70'}`}
                      placeholder="Tell us about your digital and data challenges..."
                    />
                    {errors.message && <p id="err-message" className="mt-1 text-xs text-red-600">{errors.message}</p>}
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={status === 'submitting'}
                    className="group relative w-full overflow-hidden rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-cyan-500/30 transition hover:shadow-cyan-400/50 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === 'submitting' ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        Sending…
                      </span>
                    ) : "Let's Talk"}
                  </button>
                </div>
              )}
            </div>
          </Reveal>

          <div className="mt-12 flex flex-col items-center gap-3 text-center text-sm text-slate-500">
            <Logo size="h-9 w-9" textSize="text-xl" showTagline bgColor="#f0fdfa" />
            <a
              href="https://www.yodasol.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-cyan-700 hover:text-cyan-600"
            >
              www.yodasol.com
            </a>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
              <Network className="h-3.5 w-3.5" aria-hidden="true" />
              &copy; {new Date().getFullYear()} Yoda Solutions. All rights reserved.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
