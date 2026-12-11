import Reveal from "./Reveal";

export default function SectionHead({
  eyebrow,
  title,
  sub,
  light = false,
  center = false,
  className = "mb-12",
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  light?: boolean;
  center?: boolean;
  className?: string;
}) {
  return (
    <Reveal
      className={`max-w-2xl ${center ? "mx-auto text-center" : ""} ${className}`}
    >
      <span
        className={`mb-3 inline-block text-sm font-bold uppercase tracking-[0.18em] ${
          light ? "text-red-400" : "text-accent"
        }`}
      >
        {eyebrow}
      </span>
      <h2 className={`text-4xl md:text-5xl ${light ? "text-white" : ""}`}>
        {title}
      </h2>
      {sub && (
        <p className={`mt-4 text-lg ${light ? "text-white/75" : ""}`}>{sub}</p>
      )}
    </Reveal>
  );
}
