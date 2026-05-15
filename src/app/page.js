"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Star,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Clock,
  Shield,
  Sparkles,
  CalendarCheck,
  Users,
  Building2,
  ChevronDown,
  Briefcase,
} from "lucide-react";
import { useState } from "react";

/* ─── animation helpers ───────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
});

/* ─── data ────────────────────────────────────────────────────────── */
const services = [
  {
    icon: CalendarCheck,
    title: "Daily Office Cleaning",
    desc: "Your office, ready every morning. Trash emptied, surfaces wiped, floors swept or vacuumed — so your team walks into a clean space without thinking about it.",
    tag: "Most Popular",
  },
  {
    icon: Building2,
    title: "Weekly & Bi-Weekly Plans",
    desc: "A thorough clean once or twice a week. Great for small offices and co-working spaces that don't need daily service but still want professional results.",
    tag: null,
  },
  {
    icon: Sparkles,
    title: "Quarterly Deep Cleans",
    desc: "Add-on deep cleans between your regular visits — baseboards, windows, vents, under furniture. Keeps the space looking sharp long-term.",
    tag: null,
  },
  {
    icon: Briefcase,
    title: "Conference Room & Event Prep",
    desc: "Big meeting tomorrow? Board presentation? We'll prep your conference room, common areas, and bathrooms so the space reflects well on your business.",
    tag: null,
  },
];

const testimonials = [
  {
    name: "Rachel M.",
    role: "Office Manager · Midtown, NYC",
    stars: 5,
    quote:
      "Dirt Busters has been cleaning our 40-person office every Monday morning for over a year. They're in and out before 8am, and the place is spotless. Never had to chase them down once.",
  },
  {
    name: "Carlos V.",
    role: "Operations Director · Downtown Manhattan",
    stars: 5,
    quote:
      "We switched from a larger company that kept sending different people. Dirt Busters sends the same crew every week — they know our space, they know our standards. Night and day difference.",
  },
  {
    name: "Jess T.",
    role: "Founder · Creative Studio, SoHo NYC",
    stars: 5,
    quote:
      "We have client meetings every Tuesday and I used to stress about the office looking right. Now I don't think about it at all. That's exactly what I wanted.",
  },
];

const faqs = [
  {
    q: "What areas do you serve?",
    a: "We serve offices across all five boroughs of New York City — Manhattan, Brooklyn, Queens, the Bronx, and Staten Island. Not sure if we cover your area? Just ask.",
  },
  {
    q: "Can you clean before or after business hours?",
    a: "Yes — most of our clients prefer early morning (before 8am) or evening service so the cleaning doesn't interrupt the workday. We work around your schedule.",
  },
  {
    q: "Do you bring your own supplies and equipment?",
    a: "Always. We supply everything: commercial-grade vacuums, microfiber cloths, mops, and your choice of standard or eco-friendly cleaning products.",
  },
  {
    q: "Is there a minimum contract length?",
    a: "No long-term contracts required. We offer month-to-month recurring plans. Most clients stay because they're happy, not because they're locked in.",
  },
  {
    q: "Are your cleaners background-checked?",
    a: "Yes. Every team member passes a full background check and goes through in-person training before stepping into a client's office.",
  },
  {
    q: "How is pricing determined?",
    a: "We price based on office size (sq footage), frequency, and any specific requirements. Fill out the form below and we'll send you a flat-rate quote — no hourly surprises.",
  },
];

/* ─── small components ────────────────────────────────────────────── */
function StarRow({ count = 5 }) {
  return (
    <span className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
      ))}
    </span>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-stone-200 py-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center text-left gap-4 group"
      >
        <span className="font-semibold text-stone-800 group-hover:text-green-700 transition-colors">
          {q}
        </span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-stone-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <p className="mt-3 text-stone-500 text-sm leading-relaxed">{a}</p>
      )}
    </div>
  );
}

/* ─── page ────────────────────────────────────────────────────────── */
export default function Home() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="bg-[#F7F5F0] text-stone-800 font-sans antialiased">
      {/* ── NAV ─────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 bg-[#F7F5F0]/90 backdrop-blur border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-black text-green-800 tracking-tight text-xl">
            DIRT BUSTERS<span className="text-stone-400 font-light"> Co.</span>
          </span>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
            <a href="#plans" className="hover:text-green-700 transition-colors">Plans</a>
            <a href="#about" className="hover:text-green-700 transition-colors">About</a>
            <a href="#testimonials" className="hover:text-green-700 transition-colors">Reviews</a>
            <a href="#contact" className="hover:text-green-700 transition-colors">Get a Quote</a>
          </div>
          <a
            href="tel:+12125550100"
            className="flex items-center gap-2 bg-green-700 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-green-800 transition-colors"
          >
            <Phone size={14} />
            (212) 555-0100
          </a>
        </div>
      </nav>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 md:pt-28 md:pb-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* left */}
          <div>
            <motion.div
              {...fadeUp(0)}
              className="inline-flex items-center gap-2 bg-green-100 text-green-800 text-xs font-semibold px-3 py-1.5 rounded-full mb-6"
            >
              <MapPin size={12} />
              Office Cleaning · New York City
            </motion.div>

            <motion.h1
              {...fadeUp(0.08)}
              className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.07] tracking-tight text-stone-900"
            >
              Your office,<br />
              <span className="text-green-700">spotless</span> before<br />
              your team arrives.
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="mt-5 text-stone-500 text-lg leading-relaxed max-w-md"
            >
              Recurring office cleaning for businesses across New York City.
              Same crew, consistent results, no management headaches.
            </motion.p>

            <motion.div
              {...fadeUp(0.22)}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-green-700 text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-green-800 transition-colors shadow-sm"
              >
                Get a Free Quote
                <ArrowRight size={16} />
              </a>
              <a
                href="tel:+12015550100"
                className="inline-flex items-center gap-2 border border-stone-300 bg-white text-stone-700 font-semibold px-6 py-3.5 rounded-xl hover:bg-stone-50 transition-colors"
              >
                <Phone size={16} />
                Call Now
              </a>
            </motion.div>

            <motion.div
              {...fadeUp(0.28)}
              className="mt-10 flex items-center gap-6 text-sm text-stone-500"
            >
              {[
                { icon: Shield, label: "Background-checked staff" },
                { icon: Clock, label: "Same-week availability" },
                { icon: CheckCircle2, label: "No long-term contracts" },
              ].map(({ icon: Icon, label }) => (
                <span key={label} className="flex items-center gap-1.5">
                  <Icon size={15} className="text-green-600 shrink-0" />
                  {label}
                </span>
              ))}
            </motion.div>
          </div>

          {/* right: image + badge */}
          <motion.div
            {...fadeUp(0.1)}
            className="relative rounded-2xl overflow-hidden shadow-xl"
          >
            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80"
              alt="Professional office cleaning team at work"
              className="w-full h-[420px] object-cover"
            />
            {/* floating trust badge */}
            <div className="absolute bottom-4 left-4 bg-white rounded-xl px-4 py-3 shadow-lg flex items-center gap-3">
              <div>
                <StarRow />
                <p className="text-xs font-semibold text-stone-700 mt-0.5">
                  4.9 · 120+ Google reviews
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── TRUST BAR ─────────────────────────────────────── */}
      <section className="border-y border-stone-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-wrap justify-center md:justify-between items-center gap-6 text-sm font-medium text-stone-500">
          {[
            "✓ Office Cleaning Specialists",
            "✓ Same Crew Every Visit",
            "✓ Before/After-Hours Available",
            "✓ Flat-Rate Monthly Plans",
            "✓ No Long-Term Contracts",
          ].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────── */}
      <section id="plans" className="max-w-6xl mx-auto px-6 py-20">
        <motion.div {...fadeUp()} className="mb-12">
          <p className="text-green-700 font-semibold text-sm uppercase tracking-widest mb-2">
            Cleaning plans
          </p>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-stone-900">
            Office cleaning plans that fit your business
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {services.map(({ icon: Icon, title, desc, tag }, i) => (
            <motion.div
              key={title}
              {...fadeUp(i * 0.07)}
              className="bg-white rounded-2xl p-7 border border-stone-100 hover:border-green-200 hover:shadow-md transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center group-hover:bg-green-100 transition-colors">
                  <Icon size={20} className="text-green-700" />
                </div>
                {tag && (
                  <span className="text-xs font-semibold bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full">
                    {tag}
                  </span>
                )}
              </div>
              <h3 className="font-bold text-lg text-stone-900 mb-2">{title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{desc}</p>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-1.5 text-green-700 text-sm font-semibold hover:gap-2.5 transition-all"
              >
                Get a quote <ArrowRight size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ─────────────────────────────────────────── */}
      <section id="about" className="bg-green-800 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <motion.div {...fadeUp()}>
            <p className="text-green-300 font-semibold text-sm uppercase tracking-widest mb-3">
              Our story
            </p>
            <h2 className="text-3xl md:text-4xl font-black leading-tight mb-6">
              A local team that actually shows up
            </h2>
            <p className="text-green-100 leading-relaxed mb-4">
              Dirt Busters was started by two New Yorkers who kept hearing the
              same complaints from office managers: cleaners who don't show up,
              a different person every week, and a space that never feels quite
              clean. We built a better version.
            </p>
            <p className="text-green-100 leading-relaxed">
              We focus exclusively on offices and commercial spaces across New
              York City — no residential, no one-offs. That specialization means
              our team knows exactly what an office manager needs: consistency,
              access flexibility, and zero babysitting. We clean 60+ NYC offices
              every week from Midtown to Brooklyn.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6">
              {[
                { stat: "60+", label: "Offices cleaned weekly" },
                { stat: "4.9★", label: "Google rating" },
                { stat: "100%", label: "Office-focused" },
              ].map(({ stat, label }) => (
                <div key={label}>
                  <p className="text-3xl font-black text-white">{stat}</p>
                  <p className="text-green-300 text-sm mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.1)} className="rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1527515637462-cff94aca208b?auto=format&fit=crop&w=800&q=80"
              alt="Cleaning professional at work"
              className="w-full h-[380px] object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────── */}
      <section id="testimonials" className="max-w-6xl mx-auto px-6 py-20">
        <motion.div {...fadeUp()} className="mb-12 text-center">
          <p className="text-green-700 font-semibold text-sm uppercase tracking-widest mb-2">
            What clients say
          </p>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-stone-900">
            Real reviews from real businesses
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map(({ name, role, stars, quote }, i) => (
            <motion.div
              key={name}
              {...fadeUp(i * 0.08)}
              className="bg-white rounded-2xl p-7 border border-stone-100 flex flex-col"
            >
              <StarRow count={stars} />
              <p className="mt-4 text-stone-600 text-sm leading-relaxed flex-1">
                "{quote}"
              </p>
              <div className="mt-5 pt-5 border-t border-stone-100">
                <p className="font-bold text-stone-800 text-sm">{name}</p>
                <p className="text-stone-400 text-xs mt-0.5">{role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section className="bg-white py-20">
        <div className="max-w-2xl mx-auto px-6">
          <motion.div {...fadeUp()} className="mb-10 text-center">
            <p className="text-green-700 font-semibold text-sm uppercase tracking-widest mb-2">
              Common questions
            </p>
            <h2 className="text-3xl font-black tracking-tight text-stone-900">
              FAQ
            </h2>
          </motion.div>
          <motion.div {...fadeUp(0.05)}>
            {faqs.map((f) => (
              <FaqItem key={f.q} {...f} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT / QUOTE FORM ─────────────────────────── */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-14 items-start">
          <motion.div {...fadeUp()}>
            <p className="text-green-700 font-semibold text-sm uppercase tracking-widest mb-2">
              Free quote
            </p>
            <h2 className="text-3xl md:text-4xl font-black leading-tight text-stone-900 mb-4">
              Get a quote for your office
            </h2>
            <p className="text-stone-500 leading-relaxed mb-8">
              Tell us about your space and we'll send a flat-rate monthly price
              within a few hours. No surprise fees, no long-term commitment.
            </p>

            <div className="space-y-5">
              {[
                { icon: Phone, label: "(212) 555-0100", sub: "Mon–Sat, 7am–7pm" },
                { icon: MapPin, label: "New York City", sub: "All five boroughs" },
                { icon: Clock, label: "Fast response", sub: "We reply same business day" },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-green-700" />
                  </div>
                  <div>
                    <p className="font-semibold text-stone-800 text-sm">{label}</p>
                    <p className="text-stone-400 text-xs">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* form */}
          <motion.div {...fadeUp(0.1)} className="bg-white rounded-2xl p-8 border border-stone-100 shadow-sm">
            {submitted ? (
              <div className="text-center py-10">
                <CheckCircle2 size={48} className="text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-stone-900 mb-2">
                  Request received!
                </h3>
                <p className="text-stone-500 text-sm">
                  We'll reach out within a few hours with your quote.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                      Your name *
                    </label>
                    <input
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jane Smith"
                      className="w-full border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                      Phone number *
                    </label>
                    <input
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="(212) 000-0000"
                      className="w-full border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                    Email address *
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@company.com"
                    className="w-full border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                    Service needed
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition bg-white"
                  >
                    <option value="">Select a plan…</option>
                    <option>Daily Office Cleaning</option>
                    <option>Weekly Office Cleaning</option>
                    <option>Bi-Weekly Office Cleaning</option>
                    <option>Quarterly Deep Clean (Add-on)</option>
                    <option>Conference Room / Event Prep</option>
                    <option>Not sure yet — just exploring</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                    Tell us about your space
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Approx. sq footage, number of employees, preferred cleaning time (before/after hours?), NYC neighborhood…"
                    className="w-full border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-700 text-white font-bold py-3.5 rounded-xl hover:bg-green-800 transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  Send My Quote Request
                  <ArrowRight size={16} />
                </button>

                <p className="text-center text-xs text-stone-400">
                  No spam. No contracts. Just a fair quote.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────── */}
      <footer className="bg-stone-900 text-stone-400 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <span className="font-black text-white text-base tracking-tight">
            DIRT BUSTERS<span className="text-stone-500 font-light"> Co.</span>
          </span>
          <div className="flex gap-6">
            <a href="#plans" className="hover:text-white transition-colors">Plans</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#contact" className="hover:text-white transition-colors">Get a Quote</a>
          </div>
          <span>© {new Date().getFullYear()} Dirt Busters Cleaning Co. · New York City</span>
        </div>
      </footer>
    </main>
  );
}
