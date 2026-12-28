export const COMPUTATION_GRAPH_HREF =
  "/learning/neural-networks/operations.html#input%20783";

export default function ComputationGraph() {
  return (
    <div className="computation-graph not-prose">
      <iframe
        className="computation-graph-frame"
        title="Interactive neural-network computation graph"
        src={COMPUTATION_GRAPH_HREF}
        loading="lazy"
        sandbox="allow-scripts"
        referrerPolicy="no-referrer"
        height={580}
      />
      <div className="computation-graph-actions">
        <a
          className="text-link"
          href={COMPUTATION_GRAPH_HREF}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open graph in a new tab
        </a>
      </div>
    </div>
  );
}
