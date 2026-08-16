import MermaidDiagram from "./MermaidDiagram";

interface DiagramCardProps {
  title: string;
  description: string;
  chart: string;
}

/** A titled, described card wrapping a single Mermaid diagram. */
export default function DiagramCard({ title, description, chart }: DiagramCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
      <h2 className="text-xl font-bold text-white sm:text-2xl">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base">{description}</p>
      <div className="mt-6 rounded-xl border border-white/5 bg-black/20 p-4 sm:p-6">
        <MermaidDiagram chart={chart} />
      </div>
    </div>
  );
}
