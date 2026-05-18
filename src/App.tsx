import { motion, AnimatePresence } from 'motion/react';
import {
  Building2,
  Calculator,
  CheckCircle2,
  ChevronRight,
  DraftingCompass,
  Hammer,
  HardHat,
  Home,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  PaintBucket,
  Phone,
  Ruler,
  Send,
  ShieldCheck,
  Sun,
  X,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';

const PHONE_DISPLAY = '+263 718 153 338';
const PHONE_TEL = '+263718153338';
const EMAIL = 'projects@smartworks.co.zw';
const ADDRESS = '3 Fawden Close, Hatfield, Harare, Zimbabwe';
const WHATSAPP = 'https://wa.me/message/XM54HLSV5TRNG1';
const CHANNEL = 'https://whatsapp.com/channel/0029VaJzffdFnSz6SjTVCu3N';
const LOGO = '/smartworks/smartworks_logo_cropped.png';

const image = (name: string) => `/smartworks/${name}`;
const exact = (name: string) => `/smartworks/exact/${name}`;

const SERVICES = [
  {
    title: 'Architecture',
    description: 'Innovative, sustainable design for spaces that are functional, buildable, and visually refined.',
    icon: DraftingCompass,
    image: exact('asset_016.jpg'),
  },
  {
    title: 'Structural Engineering',
    description: 'Meticulous structural solutions focused on safety, efficiency, integrity, and long-term performance.',
    icon: Building2,
    image: exact('asset_013.jpg'),
  },
  {
    title: 'Town Planning',
    description: 'Land reconfiguration and change-of-use applications for residential, commercial, and civic projects.',
    icon: Ruler,
    image: exact('asset_067.jpg'),
  },
  {
    title: 'Interior Design',
    description: 'Harmonious interiors shaped around comfort, flow, finishes, and the way each space is used daily.',
    icon: Home,
    image: exact('asset_047.jpg'),
  },
  {
    title: 'Quantity Surveying',
    description: 'Precise estimates, measured cost advice, and budget guidance to protect project value.',
    icon: Calculator,
    image: exact('asset_078.jpg'),
  },
  {
    title: 'Design & Build',
    description: 'Concept development, 3D visualisation, working drawings, approvals support, and construction delivery.',
    icon: HardHat,
    image: exact('asset_025.jpg'),
  },
];

const BUILD_SERVICES = [
  { label: 'Brickwork', icon: Hammer },
  { label: 'Plumbing', icon: Ruler },
  { label: 'Aluminum & Glass', icon: Building2 },
  { label: 'Electrical Engineering', icon: Zap },
  { label: 'Painting', icon: PaintBucket },
  { label: 'Carpentry', icon: Hammer },
  { label: 'Steel Fabrication', icon: HardHat },
  { label: 'Solar Systems', icon: Sun },
];

const PROJECTS = [
  {
    title: 'Residential Proposal',
    type: 'Residential Design',
    image: exact('asset_003.jpg'),
  },
  {
    title: 'Gated Community Proposal',
    type: 'Estate Planning',
    image: exact('asset_006.jpg'),
  },
  {
    title: 'Commercial Proposal',
    type: 'Commercial Build',
    image: exact('asset_009.jpg'),
  },
  {
    title: 'Full-Scale Construction Services',
    type: 'Build Execution',
    image: exact('asset_096.jpg'),
  },
];

const CLIENTS = [
  { name: 'Montclair Hotel and Casino', logo: exact('asset_113.png') },
  { name: 'Trade and Development Bank', logo: exact('asset_118.png') },
  { name: 'Zimbabwe Mining Development Corporation', logo: exact('asset_111.png') },
  { name: 'NetOne', logo: exact('asset_105.png') },
  { name: 'Eaglesvale', logo: exact('asset_112.png') },
  { name: 'Civil Aviation Authority of Zimbabwe', logo: exact('asset_110.png') },
  { name: 'EmpowerBank', logo: exact('asset_092.png') },
  { name: 'ARLAC', logo: exact('asset_117.png') },
];

const TEAM = [
  { name: 'Oscar Shava', role: 'Commercial Manager', image: image('smartworks_32.jpg') },
  { name: 'Emmanuel Chaona', role: 'Structural Engineer', image: image('smartworks_34.jpg') },
  { name: 'Hlanzekile Mangena', role: 'Business Development Officer', image: image('smartworks_35.jpg') },
];

const CATALOG = [
  'Brickwork - fix & supply rate: $12 per square meter',
  'Top Hung Toilet - fix & supply rate: $680 per unit',
  'Stand Alone Tub - fix & supply rate: $800',
  'Aluminum Sliding Door (4m) - fix & supply rate: $650',
  'Aluminum Windows - fix & supply rate: from $150',
];

const TRUST_POINTS = [
  { title: 'Established', value: '2019' },
  { title: 'Clients', value: '260' },
  { title: 'Projects Completed', value: '+255' },
  { title: 'Region', value: 'Southern Africa' },
];

const NAV_ITEMS = ['Services', 'Build', 'Projects', 'Clients', 'Team', 'Contact'];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-sm' : 'bg-transparent'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className={`flex h-14 items-center rounded px-3 transition-all ${scrolled ? 'bg-[#292929]' : 'bg-black/25 backdrop-blur-sm'}`}
          aria-label="SmartWorks home"
        >
          <img src={LOGO} alt="SmartWorks logo" className="h-11 w-auto object-contain" />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-sm font-semibold transition-colors ${scrolled ? 'text-slate-700 hover:text-[#e70e17]' : 'text-white/90 hover:text-white'}`}
            >
              {item}
            </a>
          ))}
          <a href={WHATSAPP} className="inline-flex items-center gap-2 rounded bg-[#6ab44e] px-5 py-3 text-sm font-black text-white transition hover:bg-[#5b9d42]">
            <Phone size={16} /> Request Quote
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className={`grid h-10 w-10 place-items-center rounded md:hidden ${scrolled ? 'text-[#292929]' : 'text-white'}`}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="border-t border-slate-100 bg-white p-4 shadow-lg md:hidden"
          >
            <div className="grid gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="rounded px-3 py-3 font-semibold text-slate-800 hover:bg-slate-50"
                >
                  {item}
                </a>
              ))}
              <a href={WHATSAPP} className="mt-2 inline-flex items-center justify-center gap-2 rounded bg-[#6ab44e] px-5 py-4 font-black text-white">
                <Phone size={18} /> Request Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const WhatsAppButton = () => (
  <motion.a
    href={WHATSAPP}
    target="_blank"
    rel="noreferrer"
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    whileHover={{ scale: 1.05 }}
    className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-3 rounded bg-[#6ab44e] px-4 py-4 font-black text-white shadow-xl"
  >
    <MessageSquare size={24} />
    <span className="hidden sm:inline">WhatsApp</span>
  </motion.a>
);

export default function App() {
  return (
    <div className="bg-white font-sans text-[#292929] selection:bg-[#bfc7e9] selection:text-[#292929]">
      <Navbar />
      <WhatsAppButton />

      <section className="relative min-h-screen overflow-hidden bg-[#292929] pt-24">
        <img src={exact('asset_003.jpg')} alt="SmartWorks residential proposal" className="absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#292929] via-[#292929]/80 to-[#292929]/15" />
        <div className="relative mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <p className="mb-5 inline-flex rounded bg-[#bfc7e9] px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#292929]">
              Design and build partner in Zimbabwe
            </p>
            <h1 className="mb-6 text-5xl font-black leading-tight tracking-normal text-white sm:text-6xl lg:text-7xl">
              Ready to start your construction project?
            </h1>
            <p className="mb-9 max-w-2xl text-lg leading-8 text-white/85 sm:text-xl">
              SmartWorks partners with governments, companies, and private citizens to design and construct infrastructure across Zimbabwe and Southern Africa.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a href={WHATSAPP} className="inline-flex items-center justify-center gap-3 rounded bg-[#6ab44e] px-7 py-4 font-black text-white transition hover:bg-[#5b9d42]">
                Start on WhatsApp <ChevronRight size={20} />
              </a>
              <a href="#projects" className="inline-flex items-center justify-center gap-3 rounded border border-white/30 bg-white/10 px-7 py-4 font-black text-white backdrop-blur transition hover:bg-white/20">
                View Projects
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-10">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {TRUST_POINTS.map((item) => (
            <div key={item.title} className="rounded border border-slate-200 p-5">
              <p className="text-3xl font-black text-[#292929]">{item.value}</p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-slate-500">{item.title}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="scroll-mt-24 bg-[#f6f7fb] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 max-w-3xl">
            <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-[#e70e17]">Strategic Design</p>
            <h2 className="text-4xl font-black tracking-normal text-[#292929] sm:text-5xl">Comprehensive architectural and interior design solutions.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              From town planning to working drawings, SmartWorks develops bylaw-compliant plans for local council and rural district council jurisdictions.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={service.image} alt={service.title} className="h-full w-full object-cover transition duration-700 hover:scale-105" />
                </div>
                <div className="p-6">
                  <div className="mb-4 inline-grid h-11 w-11 place-items-center rounded bg-[#bfc7e9] text-[#292929]">
                    <service.icon size={22} />
                  </div>
                  <h3 className="mb-3 text-xl font-black">{service.title}</h3>
                  <p className="leading-7 text-slate-600">{service.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="build" className="scroll-mt-24 bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-[#e70e17]">Comprehensive Build</p>
            <h2 className="text-4xl font-black tracking-normal sm:text-5xl">Full-scale construction services from site clearance to handover.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              SmartWorks manages every phase of the build, including foundations, services, finishes, fabrication, and final delivery.
            </p>
            <div className="mt-8 rounded-lg border border-slate-200 bg-[#f6f7fb] p-6">
              <div className="mb-4 flex items-center gap-3 font-black">
                <ShieldCheck className="text-[#6ab44e]" />
                Fix & Supply Catalog
              </div>
              <ul className="grid gap-3 text-sm text-slate-700">
                {CATALOG.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-[#6ab44e]" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-6 text-slate-500">
                Pricing includes free transport within Harare. Projects outside Harare incur additional travel costs. Work commences after a 70% mobilization fee.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {BUILD_SERVICES.map((service) => (
              <div key={service.label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <service.icon className="mb-4 text-[#e70e17]" size={26} />
                <h3 className="font-black">{service.label}</h3>
              </div>
            ))}
            <img src={exact('asset_064.jpg')} alt="SmartWorks construction service example" className="rounded-lg border border-slate-200 object-cover sm:col-span-2" />
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 bg-[#292929] py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-[#bfc7e9]">Projects</p>
              <h2 className="text-4xl font-black tracking-normal sm:text-5xl">Residential, gated community, and commercial proposals.</h2>
            </div>
            <a href={CHANNEL} className="inline-flex items-center gap-2 rounded border border-white/20 px-5 py-3 font-black text-white transition hover:bg-white/10">
              Follow Updates <ChevronRight size={18} />
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <motion.article
                key={project.title}
                whileHover={{ y: -4 }}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-slate-900"
              >
                <img src={project.image} alt={project.title} className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#292929] via-[#292929]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="mb-3 inline-flex rounded bg-[#e70e17] px-3 py-1 text-xs font-black uppercase tracking-wide text-white">{project.type}</span>
                  <h3 className="text-2xl font-black">{project.title}</h3>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="clients" className="scroll-mt-24 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-[#e70e17]">Our Clients</p>
            <h2 className="text-4xl font-black tracking-normal sm:text-5xl">Trusted by organisations across Zimbabwe and Southern Africa.</h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8">
            {CLIENTS.map((client) => (
              <div key={client.name} className="grid min-h-32 place-items-center rounded-lg border border-slate-200 bg-[#f6f7fb] p-5">
                <img src={client.logo} alt={`${client.name} logo`} className="max-h-20 max-w-full object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="scroll-mt-24 bg-[#f6f7fb] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-[#e70e17]">Our Team</p>
            <h2 className="text-4xl font-black tracking-normal sm:text-5xl">Work with construction experts who can bring your vision to life.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {TEAM.map((member) => (
              <article key={member.name} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                <img src={member.image} alt={member.name} className="aspect-square w-full object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-black">{member.name}</h3>
                  <p className="mt-1 text-slate-600">{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div>
            <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-[#e70e17]">Let's talk</p>
            <h2 className="text-4xl font-black tracking-normal sm:text-5xl">Send your requirements for a tailored project quote.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Whether you are starting with a site plan or need full architectural drawings, SmartWorks can help move the project from concept to construction.
            </p>

            <div className="mt-10 grid gap-4">
              <a href={`tel:${PHONE_TEL}`} className="flex gap-4 rounded-lg border border-slate-200 p-5 transition hover:bg-slate-50">
                <Phone className="text-[#6ab44e]" />
                <span><strong className="block">Call/WhatsApp</strong>{PHONE_DISPLAY}</span>
              </a>
              <a href={`mailto:${EMAIL}`} className="flex gap-4 rounded-lg border border-slate-200 p-5 transition hover:bg-slate-50">
                <Mail className="text-[#e70e17]" />
                <span><strong className="block">Email</strong>{EMAIL}</span>
              </a>
              <div className="flex gap-4 rounded-lg border border-slate-200 p-5">
                <MapPin className="text-[#292929]" />
                <span><strong className="block">Visit Us</strong>{ADDRESS}</span>
              </div>
            </div>
          </div>

          <form className="grid gap-5 rounded-lg border border-slate-200 bg-[#f6f7fb] p-6 shadow-sm sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-bold text-slate-600">
              Name
              <input className="rounded border border-slate-200 bg-white px-4 py-3 font-normal text-slate-900 outline-none focus:border-[#6ab44e]" placeholder="Your name" />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-600">
              Phone
              <input className="rounded border border-slate-200 bg-white px-4 py-3 font-normal text-slate-900 outline-none focus:border-[#6ab44e]" placeholder="+263 7..." />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-600">
              Project Type
              <select className="rounded border border-slate-200 bg-white px-4 py-3 font-normal text-slate-900 outline-none focus:border-[#6ab44e]">
                <option>Residential Proposal</option>
                <option>Gated Community Proposal</option>
                <option>Commercial Proposal</option>
                <option>Full-Scale Construction</option>
                <option>Fix & Supply</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-600">
              Location
              <input className="rounded border border-slate-200 bg-white px-4 py-3 font-normal text-slate-900 outline-none focus:border-[#6ab44e]" placeholder="Harare, Bulawayo..." />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-600 sm:col-span-2">
              Message
              <textarea className="min-h-36 rounded border border-slate-200 bg-white px-4 py-3 font-normal text-slate-900 outline-none focus:border-[#6ab44e]" placeholder="Tell us about your site, drawings, timeline, or build requirements." />
            </label>
            <a
              href={WHATSAPP}
              className="inline-flex items-center justify-center gap-3 rounded bg-[#6ab44e] px-7 py-4 font-black text-white transition hover:bg-[#5b9d42] sm:col-span-2"
            >
              Continue on WhatsApp <Send size={18} />
            </a>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#292929] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <img src={LOGO} alt="SmartWorks logo" className="h-20 w-auto object-contain" />
            <p className="mt-3 max-w-xl text-white/65">Expert construction design and building services in Zimbabwe and Southern Africa.</p>
          </div>
          <div className="flex gap-3">
            <a href={WHATSAPP} className="grid h-11 w-11 place-items-center rounded bg-white/10 transition hover:bg-white/20" aria-label="WhatsApp SmartWorks">
              <MessageSquare size={20} />
            </a>
            <a href={`mailto:${EMAIL}`} className="grid h-11 w-11 place-items-center rounded bg-white/10 transition hover:bg-white/20" aria-label="Email SmartWorks">
              <Mail size={20} />
            </a>
            <a href={`tel:${PHONE_TEL}`} className="grid h-11 w-11 place-items-center rounded bg-white/10 transition hover:bg-white/20" aria-label="Call SmartWorks">
              <Phone size={20} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
