import TechnologyIcon from "./TechnologyIcon";

export default function TechnologyList({
  technologies,
}: {
  technologies?: string[] | null;
}) {
  const items = [
    ...new Set(technologies?.map((item) => item.trim()).filter(Boolean)),
  ];
  if (!items.length) return null;

  return (
    <ul className="technology-list" aria-label="Technologies">
      {items.map((technology) => (
        <li key={technology}>
          <TechnologyIcon technology={technology} />
          <span>{technology}</span>
        </li>
      ))}
    </ul>
  );
}
