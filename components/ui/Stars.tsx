import Icon from "./Icon";

export default function Stars({
  className = "h-5 w-5",
}: {
  className?: string;
}) {
  return (
    <span className="inline-flex text-amber-400" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <Icon key={i} name="star" className={`${className} fill-current`} />
      ))}
    </span>
  );
}
