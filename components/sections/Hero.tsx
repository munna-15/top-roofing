"use client";
import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { site } from "@/config";
import Icon from "@/components/ui/Icon";
import Img from "@/components/ui/Img";
import Stars from "@/components/ui/Stars";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.7 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const words: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const word: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

/* Demo only: POST to Formspree / Netlify / your CRM inside onSubmit. */
export default function Hero() {
  const h = site.hero;
  const [sent, setSent] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", reduce ? "0%" : "10%"],
  );
  const imgScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, reduce ? 1 : 1.12],
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", reduce ? "0%" : "-10%"],
  );
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.7],
    [1, reduce ? 1 : 0.25],
  );

  return (
    <>
      <section
        ref={ref}
        className="relative isolate overflow-hidden bg-ink text-white"
      >
        {/* Image: curtain reveal, then slow zoom-out, then scroll parallax */}
        <motion.div
          className="absolute inset-0 -z-10"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            className="absolute inset-x-0 -top-[14%] h-[128%]"
            style={{ y: imgY, scale: imgScale }}
          >
            <motion.div
              className="h-full w-full"
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Img
                src={h.image}
                alt={`New roof on a home in ${site.city}, ${site.state}`}
                priority
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Overlays fade in after the curtain */}
        <motion.div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/15"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.6 }}
        />
        <motion.div
          className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.6 }}
        />

        <div className="wrap pb-36 pt-16 md:pb-44 md:pt-24">
          <motion.div
            className="max-w-2xl"
            style={{ y: contentY, opacity: contentOpacity }}
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.span
              variants={item}
              className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold ring-1 ring-white/20 backdrop-blur"
            >
              <Stars className="h-4 w-4" />
              {site.rating} · {site.reviewCount} Google reviews
            </motion.span>

            <motion.h1
              variants={words}
              aria-label={h.headline}
              className="text-5xl text-white md:text-7xl"
            >
              {h.headline.split(" ").map((w, i, arr) => (
                <span key={i} aria-hidden="true">
                  <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                    <motion.span className="inline-block" variants={word}>
                      {w}
                    </motion.span>
                  </span>
                  {i < arr.length - 1 && " "}
                </span>
              ))}
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-lg text-white/85 md:text-xl"
            >
              {h.sub}
            </motion.p>

            <motion.ul variants={item} className="mt-7 space-y-2.5">
              {h.points.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-3 font-semibold text-white"
                >
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-accent">
                    <Icon name="check" className="h-4 w-4" />
                  </span>
                  {p}
                </li>
              ))}
            </motion.ul>

            <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
              <a href={h.primaryCta.href} className="btn">
                {h.primaryCta.label}
                <Icon name="arrow-right" className="h-5 w-5" />
              </a>
              <a href={site.phoneHref} className="btn btn-outline">
                <Icon name="phone" className="h-5 w-5" />
                {site.phoneNumber}
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <motion.div
        className="wrap relative z-20 -mt-24 md:-mt-16"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {sent ? (
          <div
            role="status"
            className="rounded-2xl bg-white p-8 text-center shadow-2xl ring-1 ring-slate-200"
          >
            <h3 className="text-2xl">Thank you!</h3>
            <p>We&apos;ll call you shortly to schedule your free inspection.</p>
          </div>
        ) : (
          <form
            className="grid gap-3 rounded-2xl bg-white p-5 shadow-2xl ring-1 ring-slate-200 md:grid-cols-[1.1fr_1fr_1fr_1fr_auto] md:items-center md:p-6"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div>
              <p className="font-head text-xl font-extrabold text-brand">
                {h.formTitle}
              </p>
              <p className="text-sm">{h.formNote}</p>
            </div>
            <input
              className="field"
              name="name"
              placeholder="Full name"
              autoComplete="name"
              required
            />
            <input
              className="field"
              name="phone"
              type="tel"
              placeholder="Phone"
              autoComplete="tel"
              required
            />
            <select
              className="field"
              name="service"
              aria-label="Service needed"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Service needed…
              </option>
              {site.serviceOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <button type="submit" className="btn">
              Request Inspection
            </button>
          </form>
        )}
      </motion.div>
    </>
  );
}
