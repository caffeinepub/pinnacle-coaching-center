import { Button } from "@/components/ui/button";
import {
  BookMarked,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FlaskConical,
  Globe,
  GraduationCap,
  Languages,
  MapPin,
  Menu,
  Monitor,
  Phone,
  Star,
  Trophy,
  Users,
  Wifi,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { SiWhatsapp } from "react-icons/si";

const PHONE_NUMBER = "9938979872";
const WHATSAPP_NUMBER = "919938979872";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%20want%20to%20book%20a%20free%20demo%20class%20at%20Pinnacle%20Coaching%20Center`;

const classes = [
  {
    label: "Class 5",
    subjects: [
      "Mathematics",
      "Science",
      "English",
      "Hindi",
      "Social Studies",
      "Computer",
    ],
  },
  {
    label: "Class 6",
    subjects: [
      "Mathematics",
      "Science",
      "English",
      "Hindi",
      "Social Studies",
      "Computer",
    ],
  },
  {
    label: "Class 7",
    subjects: [
      "Mathematics",
      "Science",
      "English",
      "Hindi",
      "Social Studies",
      "Computer",
    ],
  },
];

const subjectIcons: Record<string, React.ElementType> = {
  Mathematics: BookOpen,
  Science: FlaskConical,
  English: Languages,
  Hindi: Globe,
  "Social Studies": BookMarked,
  Computer: Monitor,
};

const features = [
  {
    icon: Users,
    title: "Expert Teachers",
    desc: "Qualified and experienced faculty dedicated to each student's success.",
  },
  {
    icon: Trophy,
    title: "Proven Results",
    desc: "Hundreds of students have secured top ranks with our guidance.",
  },
  {
    icon: Users,
    title: "Small Batch Size",
    desc: "Personalised attention with batches of maximum 15 students.",
  },
  {
    icon: ClipboardList,
    title: "Regular Tests",
    desc: "Weekly tests and mock exams to track progress and identify gaps.",
  },
  {
    icon: BookMarked,
    title: "Study Material",
    desc: "Comprehensive, exam-focused notes and worksheets provided free.",
  },
  {
    icon: Wifi,
    title: "Online & Offline",
    desc: "Flexible learning — attend in person or join live online sessions.",
  },
];

const testimonials = [
  {
    quote:
      "Pinnacle coaching completely transformed my approach to Mathematics. I scored 98% in my exams thanks to the amazing faculty here!",
    name: "Priya Sharma",
    grade: "Class 7 Student",
    stars: 5,
  },
  {
    quote:
      "The small batch size means teachers know exactly where you struggle. Best decision my parents made for my education!",
    name: "Arjun Mehta",
    grade: "Class 6 Student",
    stars: 5,
  },
  {
    quote:
      "Regular tests and detailed feedback helped me improve my weak areas. My grades have improved in all subjects!",
    name: "Sneha Patel",
    grade: "Class 5 Student",
    stars: 5,
  },
];

const STAR_KEYS = ["star-1", "star-2", "star-3", "star-4", "star-5"];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const prevTestimonial = () =>
    setTestimonialIdx(
      (p) => (p - 1 + testimonials.length) % testimonials.length,
    );
  const nextTestimonial = () =>
    setTestimonialIdx((p) => (p + 1) % testimonials.length);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Classes", href: "#courses" },
    { label: "Why Us", href: "#why-us" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  const currentTestimonial = testimonials[testimonialIdx];

  return (
    <div className="min-h-screen font-sans">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <a href="#home" className="flex items-center gap-2 flex-shrink-0">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: "oklch(0.45 0.09 205)" }}
            >
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span
              className="font-bold text-sm sm:text-base leading-tight"
              style={{ color: "oklch(0.22 0.055 210)" }}
            >
              PINNACLE
              <br />
              <span
                className="text-xs font-semibold"
                style={{ color: "oklch(0.45 0.09 205)" }}
              >
                COACHING CENTER
              </span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium transition-colors hover:text-teal"
                style={{ color: "oklch(0.22 0.055 210)" }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <Button
                className="hidden sm:flex rounded-full text-white text-sm font-semibold px-5"
                style={{ background: "oklch(0.72 0.16 55)", border: "none" }}
              >
                Book Free Demo
              </Button>
            </a>
            <button
              type="button"
              className="md:hidden p-2 rounded-md"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-white border-t border-border overflow-hidden"
            >
              <div className="px-4 py-3 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-medium py-1"
                    style={{ color: "oklch(0.22 0.055 210)" }}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    className="w-full rounded-full text-white font-semibold"
                    style={{
                      background: "oklch(0.72 0.16 55)",
                      border: "none",
                    }}
                  >
                    Book Free Demo
                  </Button>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* HERO */}
        <section
          id="home"
          className="relative min-h-[90vh] flex items-center overflow-hidden"
          style={{ background: "oklch(0.22 0.055 210)" }}
        >
          <div className="absolute inset-0">
            <img
              src="/assets/generated/hero-students.dim_900x600.jpg"
              alt="Students studying"
              className="w-full h-full object-cover opacity-20"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, oklch(0.22 0.055 210) 55%, oklch(0.22 0.055 210 / 0.7) 100%)",
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1 mb-6 text-xs font-semibold uppercase tracking-widest"
                style={{
                  background: "oklch(0.72 0.16 55 / 0.15)",
                  color: "oklch(0.72 0.16 55)",
                }}
              >
                <GraduationCap className="w-3.5 h-3.5" /> Classes 5 to 7
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-tight text-white mb-4">
                Unlock Your
                <br />
                Potential
              </h1>
              <p className="text-base sm:text-lg text-white/80 mb-8 max-w-md">
                Expert coaching for Class 5, 6 &amp; 7 — all subjects, small
                batches, and personalised attention to help every student excel.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#courses">
                  <Button
                    variant="outline"
                    className="rounded-full font-semibold border-2 border-white text-white bg-transparent hover:bg-white hover:text-foreground px-6"
                  >
                    View Classes
                  </Button>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    className="rounded-full font-semibold text-white px-6"
                    style={{
                      background: "oklch(0.72 0.16 55)",
                      border: "none",
                    }}
                  >
                    Book Your Free Demo Class
                  </Button>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="hidden md:flex flex-col gap-4"
            >
              <img
                src="/assets/generated/hero-students.dim_900x600.jpg"
                alt="Students at Pinnacle Coaching Center"
                className="rounded-2xl w-full object-cover shadow-2xl"
                style={{ maxHeight: 380 }}
              />
              <div className="grid grid-cols-3 gap-3">
                {[
                  { num: "500+", label: "Students" },
                  { num: "98%", label: "Pass Rate" },
                  { num: "10+", label: "Years Exp." },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl p-3 text-center"
                    style={{ background: "oklch(0.28 0.07 210)" }}
                  >
                    <div
                      className="text-xl font-extrabold"
                      style={{ color: "oklch(0.72 0.16 55)" }}
                    >
                      {s.num}
                    </div>
                    <div className="text-xs text-white/70">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CLASSES & SUBJECTS */}
        <section
          id="courses"
          className="py-20 px-4 sm:px-6"
          style={{ background: "oklch(0.965 0.018 200)" }}
        >
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2
                className="text-3xl sm:text-4xl font-bold mb-3"
                style={{ color: "oklch(0.12 0.04 210)" }}
              >
                Classes &amp; Subjects
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                We cover all subjects for Class 5, 6 and 7 — ensuring complete
                academic support under one roof.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-3 gap-8">
              {classes.map((cls, i) => (
                <motion.div
                  key={cls.label}
                  className="bg-card rounded-2xl p-6 shadow-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div
                    className="w-full rounded-xl py-3 text-center font-bold text-lg text-white mb-5"
                    style={{ background: "oklch(0.45 0.09 205)" }}
                  >
                    {cls.label}
                  </div>
                  <div className="flex flex-col gap-3">
                    {cls.subjects.map((subject) => {
                      const Icon = subjectIcons[subject] ?? BookOpen;
                      return (
                        <div key={subject} className="flex items-center gap-3">
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{
                              background: "oklch(0.45 0.09 205 / 0.12)",
                            }}
                          >
                            <Icon
                              className="w-4 h-4"
                              style={{ color: "oklch(0.45 0.09 205)" }}
                            />
                          </div>
                          <span
                            className="text-sm font-medium"
                            style={{ color: "oklch(0.12 0.04 210)" }}
                          >
                            {subject}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 block text-center text-sm font-semibold py-2 rounded-full border-2 hover:bg-opacity-10 transition-colors"
                    style={{
                      color: "oklch(0.45 0.09 205)",
                      borderColor: "oklch(0.45 0.09 205)",
                    }}
                  >
                    Book Demo for {cls.label}
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section id="why-us" className="py-20 px-4 sm:px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2
                className="text-3xl sm:text-4xl font-bold mb-3"
                style={{ color: "oklch(0.12 0.04 210)" }}
              >
                Why Choose Pinnacle?
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                We go beyond textbooks to build real understanding, confidence,
                and a love for learning.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  className="flex gap-4"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "oklch(0.45 0.09 205 / 0.12)" }}
                  >
                    <f.icon
                      className="w-6 h-6"
                      style={{ color: "oklch(0.45 0.09 205)" }}
                    />
                  </div>
                  <div>
                    <h3
                      className="font-bold mb-1"
                      style={{ color: "oklch(0.12 0.04 210)" }}
                    >
                      {f.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section
          id="testimonials"
          className="py-20 px-4 sm:px-6"
          style={{ background: "oklch(0.965 0.018 200)" }}
        >
          <div className="max-w-5xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2
                className="text-3xl sm:text-4xl font-bold mb-3"
                style={{ color: "oklch(0.12 0.04 210)" }}
              >
                Success Stories
              </h2>
              <p className="text-muted-foreground">
                Hear what our students have to say about their journey at
                Pinnacle.
              </p>
            </motion.div>

            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonialIdx}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.4 }}
                  className="bg-card rounded-2xl p-8 shadow-card mx-auto max-w-2xl text-center"
                >
                  <div className="flex justify-center mb-3">
                    {STAR_KEYS.slice(0, currentTestimonial.stars).map((k) => (
                      <Star
                        key={k}
                        className="w-5 h-5 fill-current"
                        style={{ color: "oklch(0.72 0.16 55)" }}
                      />
                    ))}
                  </div>
                  <p className="text-base sm:text-lg italic text-muted-foreground mb-6 leading-relaxed">
                    &ldquo;{currentTestimonial.quote}&rdquo;
                  </p>
                  <div
                    className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center font-bold text-xl text-white"
                    style={{ background: "oklch(0.45 0.09 205)" }}
                  >
                    {currentTestimonial.name[0]}
                  </div>
                  <div
                    className="font-bold"
                    style={{ color: "oklch(0.12 0.04 210)" }}
                  >
                    {currentTestimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {currentTestimonial.grade}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-center gap-4 mt-6">
                <button
                  type="button"
                  onClick={prevTestimonial}
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-border hover:bg-white transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                {testimonials.map((t, i) => (
                  <button
                    type="button"
                    key={t.name}
                    onClick={() => setTestimonialIdx(i)}
                    className="w-2.5 h-2.5 rounded-full transition-all"
                    style={{
                      background:
                        i === testimonialIdx
                          ? "oklch(0.45 0.09 205)"
                          : "oklch(0.75 0.03 200)",
                    }}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
                <button
                  type="button"
                  onClick={nextTestimonial}
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-border hover:bg-white transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="py-20 px-4 sm:px-6"
          style={{ background: "oklch(0.22 0.055 210)" }}
        >
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-xl font-bold text-white mb-6">Contact Us</h3>
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "oklch(0.28 0.07 210)" }}
                  >
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-white/60 mb-0.5">Phone</div>
                    <a
                      href={`tel:${PHONE_NUMBER}`}
                      className="text-white font-semibold hover:underline text-lg"
                    >
                      {PHONE_NUMBER}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "oklch(0.28 0.07 210)" }}
                  >
                    <SiWhatsapp className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-white/60 mb-0.5">WhatsApp</div>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white font-semibold hover:underline text-lg"
                    >
                      {PHONE_NUMBER}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "oklch(0.28 0.07 210)" }}
                  >
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-white/60 mb-0.5">Address</div>
                    <div className="text-white font-semibold">
                      Pinnacle Coaching Center
                      <br />
                      370/754, Kalyani Nagar Rd, nearby Sai Temple Lane,
                      <br />
                      Kalyani Nagar, Rajendra Nagar,
                      <br />
                      Cuttack, Odisha 753013
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="text-sm font-semibold text-white/60 uppercase tracking-widest mb-3">
                  Quick Links
                </h4>
                <div className="flex flex-wrap gap-3">
                  {["Home", "Classes", "Why Us", "Testimonials"].map((l) => (
                    <a
                      key={l}
                      href={`#${l === "Classes" ? "courses" : l.toLowerCase().replace(" ", "-")}`}
                      className="text-sm text-white/80 hover:text-white transition-colors"
                    >
                      {l}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col gap-6"
            >
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Ready to Start Your
                <br />
                <span style={{ color: "oklch(0.72 0.16 55)" }}>
                  Success Journey?
                </span>
              </h2>
              <p className="text-white/75 text-base">
                Book a free demo class today and experience the Pinnacle
                difference. No obligations — just learning.
              </p>

              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="flex items-center gap-3 rounded-full font-bold text-white text-base px-8 w-full sm:w-auto"
                  style={{ background: "#25D366", border: "none" }}
                >
                  <SiWhatsapp className="w-5 h-5" />
                  Book Free Demo on WhatsApp
                </Button>
              </a>

              <p className="text-xs text-white/50">
                Tap the button above — it opens WhatsApp with a pre-filled
                message for booking your free demo class.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <footer
        className="py-5 px-4 text-center text-sm"
        style={{
          background: "oklch(0.16 0.045 210)",
          color: "oklch(0.7 0.03 200)",
        }}
      >
        © {new Date().getFullYear()} Pinnacle Coaching Center. Built with ❤️
        using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-white transition-colors"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
