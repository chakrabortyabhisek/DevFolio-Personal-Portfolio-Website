// Signature visual: a slow-drifting node graph behind the hero.
// It nods to the two threads running through the resume — network
// security (nodes/edges) and AI systems (connected data points) —
// without leaning on a generic gradient blob.

const NODES = [
  { id: 0, x: 8, y: 18, r: 3.2, group: 1 },
  { id: 1, x: 18, y: 42, r: 2.4, group: 2 },
  { id: 2, x: 6, y: 68, r: 2.8, group: 1 },
  { id: 3, x: 28, y: 12, r: 2.2, group: 3 },
  { id: 4, x: 33, y: 30, r: 3.6, group: 2 },
  { id: 5, x: 22, y: 60, r: 2.6, group: 1 },
  { id: 6, x: 38, y: 78, r: 2.2, group: 3 },
  { id: 7, x: 62, y: 14, r: 2.6, group: 2 },
  { id: 8, x: 67, y: 36, r: 3.2, group: 1 },
  { id: 9, x: 78, y: 22, r: 2.2, group: 3 },
  { id: 10, x: 88, y: 46, r: 2.8, group: 2 },
  { id: 11, x: 72, y: 60, r: 2.4, group: 1 },
  { id: 12, x: 82, y: 78, r: 3.0, group: 3 },
  { id: 13, x: 94, y: 14, r: 2.0, group: 2 },
  { id: 14, x: 12, y: 90, r: 2.2, group: 1 },
]

const EDGES = [
  [0, 1], [1, 4], [1, 2], [2, 5], [4, 5], [3, 4], [5, 6],
  [7, 8], [7, 9], [8, 9], [8, 11], [9, 10], [10, 13], [10, 11],
  [11, 12], [4, 8],
]

const GROUP_COLOR = {
  1: 'var(--accent)',
  2: 'var(--teal)',
  3: 'var(--amber)',
}

export default function NetworkBackground() {
  return (
    <svg
      className="hero-network"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g opacity="0.5">
        {EDGES.map(([a, b], i) => {
          const na = NODES[a]
          const nb = NODES[b]
          return (
            <line
              key={i}
              x1={na.x}
              y1={na.y}
              x2={nb.x}
              y2={nb.y}
              stroke={GROUP_COLOR[na.group]}
              strokeWidth="0.12"
              className="net-edge"
              style={{ animationDelay: `${i * 0.35}s` }}
            />
          )
        })}
      </g>
      <g>
        {NODES.map((n) => (
          <circle
            key={n.id}
            cx={n.x}
            cy={n.y}
            r={n.r * 0.32}
            fill={GROUP_COLOR[n.group]}
            className="net-node"
            style={{ animationDelay: `${n.id * 0.4}s` }}
          />
        ))}
      </g>
    </svg>
  )
}
