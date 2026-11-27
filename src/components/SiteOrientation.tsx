import { SITE_ORIENTATION } from "@/lib/constants";

// Schematic only — not to scale. Block B sits west, Block A east.
// Navy outlines, purple facing arrows, 1.5px strokes, no animation.
export default function SiteOrientation() {
  return (
    <div className="rounded-lg border border-border bg-white p-6">
      <h3 className="text-lg font-semibold text-navy">Site orientation</h3>

      <svg
        viewBox="0 0 320 210"
        role="img"
        aria-labelledby="site-orientation-title"
        className="mt-4 w-full max-w-sm"
      >
        <title id="site-orientation-title">
          Site plan: Block B to the west facing west, Block A to the east facing north
        </title>
        <defs>
          <marker id="arrow-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="fill-purple" />
          </marker>
          <marker id="arrow-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="fill-navy" />
          </marker>
        </defs>

        {/* North arrow */}
        <g className="stroke-navy" strokeWidth={1.5} fill="none">
          <line x1="292" y1="62" x2="292" y2="24" markerEnd="url(#arrow-navy)" />
        </g>
        <text x="292" y="16" textAnchor="middle" className="fill-navy" fontSize="13" fontWeight="600">
          N
        </text>

        {/* Block B — western block */}
        <rect x="62" y="80" width="88" height="96" rx="4" className="stroke-navy" strokeWidth={1.5} fill="none" />
        <text x="106" y="124" textAnchor="middle" className="fill-navy" fontSize="13" fontWeight="600">
          Block B
        </text>
        <text x="106" y="142" textAnchor="middle" className="fill-navy" fontSize="11" opacity="0.6">
          West
        </text>
        <line x1="62" y1="128" x2="18" y2="128" className="stroke-purple" strokeWidth={1.5} markerEnd="url(#arrow-purple)" />
        <text x="36" y="118" textAnchor="middle" className="fill-purple" fontSize="11">
          faces W
        </text>

        {/* Block A — eastern block */}
        <rect x="180" y="80" width="88" height="96" rx="4" className="stroke-navy" strokeWidth={1.5} fill="none" />
        <text x="224" y="124" textAnchor="middle" className="fill-navy" fontSize="13" fontWeight="600">
          Block A
        </text>
        <text x="224" y="142" textAnchor="middle" className="fill-navy" fontSize="11" opacity="0.6">
          East
        </text>
        <line x1="224" y1="80" x2="224" y2="40" className="stroke-purple" strokeWidth={1.5} markerEnd="url(#arrow-purple)" />
        <text x="232" y="56" className="fill-purple" fontSize="11">
          faces N
        </text>

        <text x="160" y="202" textAnchor="middle" className="fill-navy" fontSize="10" opacity="0.5">
          Schematic — not to scale
        </text>
      </svg>

      <ul className="mt-4 space-y-1.5 text-sm text-gray">
        {SITE_ORIENTATION.map((o) => (
          <li key={o.block}>
            <span className="font-medium text-navy">{o.block}:</span> {o.description}
          </li>
        ))}
      </ul>
    </div>
  );
}
