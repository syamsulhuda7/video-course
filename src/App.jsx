import { motion } from "framer-motion";
import {
  FiZap,
  FiPlay,
  FiAlertTriangle,
  FiClock,
  FiTrendingDown,
  FiX,
  FiLayers,
  FiTarget,
  FiRefreshCcw,
  FiMonitor,
  FiLock,
  FiSmartphone,
  FiTrendingUp,
  FiLayout,
  FiDownload,
  FiEdit3,
  FiUpload,
  FiVideo,
  FiCheckCircle,
  FiGift,
  FiShield,
  FiArrowRight,
} from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
// import { EffectCoverflow, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import { Autoplay } from "swiper/modules";
import heroImg from "./assets/img/11.webp";
import s1 from "./assets/img/2.webp";
import s2 from "./assets/img/4.webp";
import s3 from "./assets/img/6.webp";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0b0f1a] text-white overflow-hidden">
      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold text-lg">
            <FiZap className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
            Glow<span className="text-cyan-400">Product</span>
          </div>

          <ul className="hidden md:flex items-center gap-8 text-sm text-white/70">
            <li>
              <a href="#features" className="hover:text-white transition">
                Features
              </a>
            </li>
            <li>
              <a href="#preview" className="hover:text-white transition">
                Preview
              </a>
            </li>
            <li>
              <a href="#pricing" className="hover:text-white transition">
                Pricing
              </a>
            </li>
          </ul>

          <a
            href="#pricing"
            className="
    relative px-5 py-2 rounded-xl text-sm font-medium
    text-black bg-cyan-400
    shadow-[0_0_25px_rgba(34,211,238,0.8)]
    hover:shadow-[0_0_40px_rgba(34,211,238,1)]
    transition
  "
          >
            Get Access
          </a>
        </div>
      </nav>

      {/* ================= HERO SECTION ================= */}
      <main id="hero" className="relative pt-32">
        {/* Background Glow */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-[-10rem] right-[-10rem] w-[40rem] h-[40rem] bg-cyan-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-[-10rem] left-[-10rem] w-[40rem] h-[40rem] bg-purple-500/20 rounded-full blur-3xl" />
        </div>

        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* LEFT CONTENT */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: {
                  transition: {
                    staggerChildren: 0.2,
                    delayChildren: 0.1,
                  },
                },
              }}
            >
              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-4xl md:text-6xl font-bold leading-tight"
              >
                Learn Faster With{" "}
                <span className="text-cyan-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.7)]">
                  High-Quality Video Lessons
                </span>
              </motion.h1>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.7 }}
                className="mt-6 max-w-xl text-white/70"
              >
                A premium video learning program designed to help you understand
                real-world concepts through clear explanations, visual demos,
                and step-by-step guidance — without unnecessary theory.
              </motion.p>

              {/* CTA */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.6 }}
                className="mt-10 flex flex-wrap gap-4"
              >
                <button
                  className="
            group relative flex items-center gap-2 px-6 py-3 rounded-xl
            bg-cyan-500 text-black font-medium
            shadow-[0_0_30px_rgba(34,211,238,0.6)]
            hover:shadow-[0_0_50px_rgba(34,211,238,0.9)]
            transition
          "
                >
                  Get Full Video Access
                  <FiArrowRight className="group-hover:translate-x-1 transition" />
                </button>

                <button
                  className="
            flex items-center gap-2 px-6 py-3 rounded-xl
            border border-white/20 text-white/80
            hover:text-white hover:border-white/40
            transition
          "
                >
                  <FiPlay />
                  Watch Sample Video
                </button>
              </motion.div>
            </motion.div>

            {/* RIGHT VIDEO PREVIEW */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="relative"
            >
              {/* OUTER GLOW */}
              <div className="absolute -inset-12 rounded-[2.5rem] bg-cyan-500/10 blur-2xl" />

              {/* VIDEO CARD */}
              <div className="relative rounded-3xl border border-white/10 bg-neutral-900/80 backdrop-blur-xl p-5">
                <p className="mb-4 text-sm text-cyan-400 font-medium">
                  Video Lesson Preview
                </p>

                {/* VIDEO IMAGE */}
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <img
                    src={heroImg}
                    alt="Video learning preview"
                    className="w-full h-[260px] md:h-[360px] object-cover"
                    loading="lazy"
                  />

                  {/* PLAY ICON OVERLAY */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-cyan-500 text-black shadow-[0_0_30px_rgba(34,211,238,0.8)]">
                      <FiPlay size={26} />
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm text-white/60">
                  Short, focused video lessons you can watch anytime and replay
                  whenever you need.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= PROBLEM SECTION ================= */}
        <section className="relative mt-40">
          {/* Background */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60rem] h-[30rem] bg-purple-500/10 blur-3xl rounded-full" />
          </div>

          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.15 } },
              }}
              className="text-center max-w-3xl mx-auto"
            >
              <motion.h2
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 1 }}
                className="text-3xl md:text-4xl font-bold"
              >
                Why Most People{" "}
                <span className="text-purple-400">
                  Never Finish Online Videos
                </span>
              </motion.h2>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 1 }}
                className="mt-4 text-white/60"
              >
                It’s not about motivation. Most video courses fail because the
                learning experience is confusing, overwhelming, or poorly
                structured.
              </motion.p>
            </motion.div>

            {/* Problem Cards */}
            <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: FiX,
                  title: "Videos Are Too Long",
                  desc: "One lesson can last 1 hour with no clear focus, making it hard to stay engaged.",
                },
                {
                  icon: FiClock,
                  title: "No Clear Learning Path",
                  desc: "You don’t know what to watch first or what skills you’ll gain next.",
                },
                {
                  icon: FiTrendingDown,
                  title: "Too Much Theory",
                  desc: "Lots of explanations, but no real examples or practical demonstrations.",
                },
                {
                  icon: FiAlertTriangle,
                  title: "Hard to Rewatch & Apply",
                  desc: "Important points are buried inside long videos, wasting your time.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.15 }}
                  className="
            relative group rounded-2xl p-8
            border border-white/10 bg-white/5 backdrop-blur-xl
            hover:border-purple-400/40 transition
          "
                >
                  {/* Glow */}
                  <div className="absolute inset-0 rounded-2xl bg-purple-500/10 opacity-0 group-hover:opacity-100 blur-xl transition"></div>

                  <div className="relative">
                    <item.icon className="text-purple-400 text-2xl mb-4 drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-white/60">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SOLUTION SECTION ================= */}
        <section className="relative mt-48">
          {/* Background Glow */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[30rem] bg-cyan-500/10 blur-3xl rounded-full" />
          </div>

          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.15 } },
              }}
              className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
            >
              {/* LEFT – COPY */}
              <div>
                <motion.h2
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    show: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 1 }}
                  className="text-3xl md:text-4xl font-bold leading-tight"
                >
                  Video Lessons Designed to{" "}
                  <span className="text-cyan-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.8)]">
                    Actually Teach
                  </span>
                  , Not Just Explain
                </motion.h2>

                <motion.p
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 1 }}
                  className="mt-6 text-white/70 max-w-xl"
                >
                  Each video is carefully structured to help you understand
                  faster, retain more, and apply what you learn immediately —
                  without feeling overwhelmed.
                </motion.p>

                {/* Benefit List */}
                <motion.ul
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.1 } },
                  }}
                  transition={{ duration: 1 }}
                  className="mt-8 space-y-4"
                >
                  {[
                    "Short, focused videos (5–10 minutes per lesson)",
                    "Clear learning goal explained at the start of each video",
                    "Real examples & on-screen demonstrations",
                    "Easy to rewatch specific topics when you need them",
                  ].map((item, i) => (
                    <motion.li
                      key={i}
                      variants={{
                        hidden: { opacity: 0, x: -20 },
                        show: { opacity: 1, x: 0 },
                      }}
                      className="flex items-start gap-3 text-white/80"
                    >
                      <span className="mt-1 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              {/* RIGHT – VIDEO FORMAT CARD */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  show: { opacity: 1, scale: 1 },
                }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative"
              >
                <div className="relative rounded-3xl p-10 border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden">
                  {/* Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 blur-xl" />

                  <div className="relative">
                    <p className="text-sm text-cyan-400 font-medium mb-4">
                      Inside The Video Program
                    </p>

                    <div className="space-y-4 text-sm text-white/70">
                      <div className="flex justify-between border-b border-white/10 pb-2">
                        <span>Total video lessons</span>
                        <span className="text-cyan-400">30+</span>
                      </div>
                      <div className="flex justify-between border-b border-white/10 pb-2">
                        <span>Average video length</span>
                        <span className="text-cyan-400">7 minutes</span>
                      </div>
                      <div className="flex justify-between border-b border-white/10 pb-2">
                        <span>Practical demonstrations</span>
                        <span className="text-cyan-400">Included</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Lifetime access</span>
                        <span className="text-cyan-400">Yes</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ================= FEATURES SECTION ================= */}
        <section id="features" className="relative mt-48 scroll-mt-24">
          {/* Background */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-1/3 w-[40rem] h-[25rem] bg-cyan-500/10 blur-3xl rounded-full" />
          </div>

          <div className="max-w-7xl mx-auto px-6">
            {/* Heading */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.15 } },
              }}
              className="text-center max-w-3xl mx-auto"
            >
              <motion.h2
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 1 }}
                className="text-3xl md:text-4xl font-bold"
              >
                Everything Included to{" "}
                <span className="text-cyan-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.8)]">
                  Learn Effectively
                </span>
              </motion.h2>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 1 }}
                className="mt-4 text-white/60"
              >
                This video learning program is carefully designed to help you
                understand faster, stay focused, and actually apply what you
                watch.
              </motion.p>
            </motion.div>

            {/* Feature Cards */}
            <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {[
                {
                  icon: FiPlay,
                  title: "Short & Focused Videos",
                  desc: "Each lesson is broken into clear, bite-sized videos so you never feel overwhelmed.",
                },
                {
                  icon: FiTarget,
                  title: "Clear Learning Objectives",
                  desc: "You always know what skill or concept you’ll gain before pressing play.",
                },
                {
                  icon: FiLayers,
                  title: "Structured Learning Path",
                  desc: "Videos are arranged in logical order, guiding you step by step from basics to advanced.",
                },
                {
                  icon: FiRefreshCcw,
                  title: "Easy to Rewatch Anytime",
                  desc: "Replay specific lessons whenever you need a refresher — no need to scrub long videos.",
                },
                {
                  icon: FiMonitor,
                  title: "Real Visual Demonstrations",
                  desc: "Learn by watching real examples on screen, not just listening to explanations.",
                },
                {
                  icon: FiLock,
                  title: "Lifetime Video Access",
                  desc: "Once enrolled, you can access all videos anytime without expiration.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.15 }}
                  whileHover={{ y: -8 }}
                  className="
            relative group rounded-2xl p-8
            border border-white/10 bg-white/5 backdrop-blur-xl
            transition
          "
                >
                  {/* Glow */}
                  <div className="absolute inset-0 rounded-2xl bg-cyan-500/10 opacity-0 group-hover:opacity-100 blur-xl transition" />

                  <div className="relative">
                    <item.icon className="text-cyan-400 text-3xl mb-4 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]" />
                    <h3 className="font-semibold mb-3">{item.title}</h3>
                    <p className="text-sm text-white/60 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= HOW IT WORKS ================= */}
        <section className="relative mt-48">
          {/* Background */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-0 w-[35rem] h-[35rem] bg-cyan-500/10 blur-3xl rounded-full" />
            <div className="absolute bottom-0 right-0 w-[35rem] h-[35rem] bg-blue-500/10 blur-3xl rounded-full" />
          </div>

          <div className="max-w-7xl mx-auto px-6">
            {/* Heading */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.15 } },
              }}
              className="text-center max-w-3xl mx-auto"
            >
              <motion.h2
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 1 }}
                className="text-3xl md:text-4xl font-bold"
              >
                Learn Effectively in{" "}
                <span className="text-cyan-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.8)]">
                  3 Simple Steps
                </span>
              </motion.h2>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 1 }}
                className="mt-4 text-white/60"
              >
                No complicated setup. Just press play, follow along, and apply
                what you learn.
              </motion.p>
            </motion.div>

            {/* Steps */}
            <div className="relative mt-24 grid grid-cols-1 md:grid-cols-3 gap-12">
              {/* Connector Line (Desktop) */}
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

              {[
                {
                  icon: FiPlay,
                  step: "01",
                  title: "Get Instant Access",
                  desc: "Enroll once and unlock all video lessons instantly with lifetime access.",
                },
                {
                  icon: FiVideo,
                  step: "02",
                  title: "Watch & Follow Along",
                  desc: "Learn through short, focused videos with clear explanations and visual demos.",
                },
                {
                  icon: FiCheckCircle,
                  step: "03",
                  title: "Apply & Rewatch Anytime",
                  desc: "Put what you learn into practice and replay any lesson whenever you need.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.15 }}
                  className="relative"
                >
                  <div
                    className="
              relative h-full rounded-2xl p-8
              border border-white/10 bg-white/5 backdrop-blur-xl
              text-center
            "
                  >
                    {/* Glow */}
                    <div className="absolute inset-0 rounded-2xl bg-cyan-500/10 blur-xl opacity-50" />

                    <div className="relative">
                      <div className="mx-auto mb-6 flex items-center justify-center w-14 h-14 rounded-full bg-cyan-500/20 border border-cyan-400/30">
                        <item.icon className="text-cyan-400 text-xl drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                      </div>

                      <span className="text-sm text-cyan-400 font-medium">
                        Step {item.step}
                      </span>

                      <h3 className="mt-2 font-semibold text-lg">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm text-white/60 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PRODUCT PREVIEW ================= */}
        <section id="preview" className="relative mt-56">
          {/* Background Glow */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[40rem] bg-purple-500/10 blur-3xl rounded-full" />
          </div>

          <div className="max-w-7xl mx-auto px-6">
            {/* Heading */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.15 } },
              }}
              className="text-center max-w-3xl mx-auto"
            >
              <motion.h2
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 1 }}
                className="text-3xl md:text-4xl font-bold"
              >
                Preview the{" "}
                <span className="text-cyan-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.8)]">
                  Learning Experience
                </span>
              </motion.h2>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 1 }}
                className="mt-4 text-white/60"
              >
                High-quality video lessons, structured materials, and a
                distraction-free learning interface.
              </motion.p>
            </motion.div>

            {/* Swiper */}
            <div className="mt-24 max-w-4xl mx-auto relative">
              {/* Outer Glow */}
              <div className="absolute -inset-12 bg-cyan-500/10 blur-2xl rounded-3xl" />

              <Swiper
                modules={[Autoplay]}
                slidesPerView={1}
                loop
                speed={1000}
                autoplay={{
                  delay: 5000,
                  disableOnInteraction: false,
                }}
                className="relative"
              >
                {[
                  {
                    img: s2,
                    title: "Video-Based Lessons",
                    desc: "Clear explanations with step-by-step video guidance.",
                  },
                  {
                    img: s1,
                    title: "Structured Course Modules",
                    desc: "Well-organized curriculum so learners always know what to study next.",
                  },
                  {
                    img: s3,
                    title: "Practical & Real Examples",
                    desc: "Learn by watching real workflows and real problem-solving.",
                  },
                ].map((item, i) => (
                  <SwiperSlide key={i}>
                    <div className="rounded-2xl border border-white/10 bg-neutral-900 shadow-xl overflow-hidden">
                      {/* Image */}
                      <div className="relative h-72">
                        <img
                          src={item.img}
                          alt={item.title}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40" />
                      </div>

                      {/* Text */}
                      <div className="p-6 text-center">
                        <h3 className="font-semibold text-lg">{item.title}</h3>
                        <p className="mt-2 text-sm text-white/60">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </section>

        {/* ================= PRICING SECTION ================= */}
        <section id="pricing" className="relative mt-56">
          {/* Background Glow */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[40rem] bg-cyan-500/10 blur-3xl rounded-full" />
          </div>

          <div className="max-w-7xl mx-auto px-6">
            {/* Heading */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.15 } },
              }}
              className="text-center max-w-3xl mx-auto"
            >
              <motion.h2
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 1 }}
                className="text-3xl md:text-4xl font-bold"
              >
                Invest Once,{" "}
                <span className="text-cyan-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.8)]">
                  Learn for a Lifetime
                </span>
              </motion.h2>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 1 }}
                className="mt-4 text-white/60"
              >
                One-time payment. Full access to all learning videos.
              </motion.p>
            </motion.div>

            {/* Pricing Cards */}
            <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* STARTER */}
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 1 }}
                className="relative rounded-3xl p-8 border border-white/10 bg-white/5 backdrop-blur-xl"
              >
                <h3 className="font-semibold mb-2">Starter</h3>
                <p className="text-white/60 text-sm mb-6">
                  Perfect for beginners
                </p>

                <p className="text-4xl font-bold mb-6">$29</p>

                <ul className="space-y-3 text-sm text-white/70 mb-8">
                  <li>✔ Core video lessons</li>
                  <li>✔ Fundamental concepts</li>
                  <li>✔ Lifetime access</li>
                </ul>

                <button className="w-full py-3 rounded-xl border border-white/20 text-white/80 hover:border-white/40 transition">
                  Start Learning
                </button>
              </motion.div>

              {/* FULL COURSE – BEST VALUE */}
              <motion.div
                initial={{ scale: 1.05 }}
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 1 }}
                className="
          relative rounded-3xl p-10
          border border-cyan-400/60 bg-white/10 backdrop-blur-xl
          shadow-[0_0_80px_rgba(34,211,238,0.4)]
        "
              >
                {/* Badge */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-cyan-500 text-black text-xs font-semibold shadow-lg">
                  MOST POPULAR
                </div>

                <h3 className="font-semibold mb-2 text-lg">Full Course</h3>
                <p className="text-white/60 text-sm mb-6">
                  Complete learning experience
                </p>

                <p className="text-5xl font-bold mb-6">$59</p>

                <ul className="space-y-3 text-sm text-white/80 mb-10">
                  <li>✔ All video modules</li>
                  <li>✔ Step-by-step explanations</li>
                  <li>✔ Real-world case studies</li>
                  <li>✔ Future content updates</li>
                  <li>✔ Lifetime access</li>
                </ul>

                <button
                  className="
            w-full py-4 rounded-xl font-medium
            bg-cyan-500 text-black
            shadow-[0_0_40px_rgba(34,211,238,0.7)]
            hover:shadow-[0_0_60px_rgba(34,211,238,0.9)]
            transition
          "
                >
                  Get Full Access
                </button>
              </motion.div>

              {/* PREMIUM */}
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 1 }}
                className="relative rounded-3xl p-8 border border-white/10 bg-white/5 backdrop-blur-xl"
              >
                <h3 className="font-semibold mb-2">Premium</h3>
                <p className="text-white/60 text-sm mb-6">
                  For serious learners
                </p>

                <p className="text-4xl font-bold mb-6">$99</p>

                <ul className="space-y-3 text-sm text-white/70 mb-8">
                  <li>✔ Full course access</li>
                  <li>✔ Bonus advanced lessons</li>
                  <li>✔ Priority support</li>
                  <li>✔ Lifetime access</li>
                </ul>

                <button className="w-full py-3 rounded-xl border border-white/20 text-white/80 hover:border-white/40 transition">
                  Upgrade to Premium
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ================= BONUS & GUARANTEE ================= */}
        <section className="relative mt-56">
          {/* Background */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[40rem] bg-purple-500/10 blur-3xl rounded-full" />
          </div>

          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.15 } },
              }}
              className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
            >
              {/* LEFT — BONUSES */}
              <div>
                <motion.h2
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    show: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 1 }}
                  className="text-3xl md:text-4xl font-bold leading-tight"
                >
                  When You Enroll, You Also Get{" "}
                  <span className="text-cyan-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.8)]">
                    These Bonuses
                  </span>
                </motion.h2>

                <motion.ul
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.1 } },
                  }}
                  transition={{ duration: 1 }}
                  className="mt-8 space-y-5"
                >
                  {[
                    "Downloadable learning materials & summaries",
                    "Real-world case studies explained step by step",
                    "Free future lesson updates (no extra cost)",
                  ].map((item, i) => (
                    <motion.li
                      key={i}
                      variants={{
                        hidden: { opacity: 0, x: -20 },
                        show: { opacity: 1, x: 0 },
                      }}
                      transition={{ duration: 1 }}
                      className="flex items-start gap-4 text-white/80"
                    >
                      <FiGift className="text-cyan-400 mt-1 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              {/* RIGHT — GUARANTEE */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  show: { opacity: 1, scale: 1 },
                }}
                transition={{ duration: 1 }}
                className="relative"
              >
                <div className="relative rounded-3xl p-10 border border-white/10 bg-white/5 backdrop-blur-xl">
                  {/* Outer Glow */}
                  <div className="absolute -inset-6 rounded-3xl bg-cyan-500/10 blur-2xl" />

                  <div className="relative text-center">
                    <FiShield className="mx-auto text-cyan-400 text-4xl mb-4 drop-shadow-[0_0_20px_rgba(34,211,238,0.8)]" />
                    <h3 className="text-xl font-semibold mb-3">
                      14-Day Money-Back Guarantee
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      Learn with confidence. If the course doesn’t meet your
                      expectations, simply request a refund within 14 days — no
                      hard feelings.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ================= FINAL CTA ================= */}
        <section className="relative mt-56 mb-40">
          {/* Background Glow */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70rem] h-[45rem] bg-cyan-500/20 blur-3xl rounded-full" />
          </div>

          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative rounded-3xl p-16 border border-white/10 bg-white/5 backdrop-blur-xl"
            >
              {/* Inner Glow */}
              <div className="absolute inset-0 rounded-3xl bg-cyan-500/10 blur-xl" />

              <div className="relative">
                <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                  Ready to Start{" "}
                  <span className="text-cyan-400 drop-shadow-[0_0_25px_rgba(34,211,238,0.9)]">
                    Learning
                  </span>{" "}
                  the Right Way?
                </h2>

                <p className="mt-6 text-white/70 max-w-xl mx-auto">
                  Join the full video course and learn step by step with clear
                  explanations, real examples, and practical lessons you can
                  apply immediately.
                </p>

                <button
                  className="
            group mt-10 inline-flex items-center gap-3
            px-10 py-4 rounded-2xl text-lg font-medium
            bg-cyan-500 text-black
            shadow-[0_0_50px_rgba(34,211,238,0.8)]
            hover:shadow-[0_0_80px_rgba(34,211,238,1)]
            transition
          "
                >
                  Enroll Now
                  <FiArrowRight className="group-hover:translate-x-1 transition" />
                </button>

                <p className="mt-4 text-xs text-white/40">
                  One-time payment • Lifetime course access • Learn at your own
                  pace
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}
