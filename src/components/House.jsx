// Plan isométrique dessiné en SVG. Unités : 1 = 1 case au sol ; z = hauteur.
const U = 36;
const OX = 268;
const OY = 122;
const pt = (x, y, z = 0) => [OX + (x - y) * U * 0.866, OY + (x + y) * U * 0.5 - z * U];
const poly = (...pts) => pts.map((p) => pt(...p).map((n) => n.toFixed(1)).join(",")).join(" ");

const ROOMS = {
  salon: { x: 0, y: 0, w: 6, d: 5, lamp: [3, 2.6] },
  chambre: { x: 6, y: 0, w: 4, d: 5, lamp: [8, 2.6] },
  bureau: { x: 0, y: 5, w: 4, d: 3, lamp: [2, 6.6] },
  entree: { x: 4, y: 5, w: 6, d: 3, lamp: [7, 6.5] },
};
const HUB = [3.4, 5.5];

const WIRES = {
  salon: [HUB, [3.4, 2.6], ROOMS.salon.lamp],
  chambre: [HUB, [3.4, 4.4], [8, 4.4], ROOMS.chambre.lamp],
  bureau: [HUB, [3.4, 6.6], ROOMS.bureau.lamp],
  entree: [HUB, [7, 5.5], ROOMS.entree.lamp],
};

function Box({ x, y, w, d, h, z = 0, tone = "" }) {
  const X = x + w, Y = y + d, Z = z + h;
  return (
    <g className={`box ${tone}`}>
      <polygon className="f-left" points={poly([x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z])} />
      <polygon className="f-right" points={poly([X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z])} />
      <polygon className="f-top" points={poly([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z])} />
    </g>
  );
}

function Lamp({ at: [x, y], lit }) {
  const [cx, top] = pt(x, y, 3.3);
  const cy = pt(x, y, 2.15)[1];
  return (
    <g className={lit ? "lamp is-lit" : "lamp"}>
      <line x1={cx} y1={top} x2={cx} y2={cy} />
      <circle className="halo" cx={cx} cy={cy} r="46" fill="url(#halo)" />
      <circle className="bulb" cx={cx} cy={cy} r="7.5" />
    </g>
  );
}

function Room({ id, lit, label, onToggle, children, walls }) {
  const { x, y, w, d, lamp } = ROOMS[id];
  const floor = poly([x, y], [x + w, y], [x + w, y + d], [x, y + d]);
  const [fx, fy] = pt(...lamp);
  return (
    <g
      className={lit ? "room is-lit" : "room"}
      role="button"
      tabIndex={0}
      aria-pressed={lit}
      aria-label={label}
      onClick={() => onToggle(id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onToggle(id); }
      }}
    >
      {walls}
      <polygon className="floor" points={floor} />
      {children}
      <clipPath id={`clip-${id}`}><polygon points={floor} /></clipPath>
      <ellipse className="pool" cx={fx} cy={fy} rx="86" ry="50" fill="url(#pool)" clipPath={`url(#clip-${id})`} />
    </g>
  );
}

const WallX = ({ x, w, h = 2.7 }) => <polygon className="wall-r" points={poly([x, 0], [x + w, 0], [x + w, 0, h], [x, 0, h])} />;
const WallY = ({ y, d, h = 2.7 }) => <polygon className="wall-l" points={poly([0, y], [0, y + d], [0, y + d, h], [0, y, h])} />;

export default function House({ lights, alarm, pulse, onToggle, name }) {
  const room = (id) => ({ id, lit: lights[id], label: name(id), onToggle });
  const [hx, hy] = pt(...HUB, 0.35);

  return (
    <svg className={alarm ? "house is-armed" : "house"} viewBox="0 0 590 470" role="group">
      <defs>
        <radialGradient id="halo"><stop offset="0" stopColor="#ffd873" stopOpacity=".85" /><stop offset="1" stopColor="#ffc53d" stopOpacity="0" /></radialGradient>
        <radialGradient id="pool"><stop offset="0" stopColor="#fff0c2" stopOpacity=".8" /><stop offset="1" stopColor="#ffd25e" stopOpacity="0" /></radialGradient>
      </defs>

      <polygon className="perimeter" points={poly([-0.7, -0.7], [10.7, -0.7], [10.7, 8.7], [-0.7, 8.7])} />
      <Box x={0} y={0} w={10} d={8} z={-0.35} h={0.35} tone="slab" />

      <Room {...room("salon")} walls={<><WallX x={0} w={6} /><WallY y={0} d={5} /><polygon className="window" points={poly([1.4, 0, 1], [4.4, 0, 1], [4.4, 0, 2.2], [1.4, 0, 2.2])} /></>}>
        <polygon className="rug" points={poly([1.5, 1.3], [4.8, 1.3], [4.8, 4], [1.5, 4])} />
        <Box x={1.2} y={0.3} w={3.4} d={0.35} h={0.95} />
        <Box x={1.2} y={0.65} w={3.4} d={0.8} h={0.45} />
        <Box x={2.3} y={2.2} w={1.5} d={0.9} h={0.32} />
      </Room>

      <Room {...room("chambre")} walls={<><WallX x={6} w={4} /><polygon className="window" points={poly([7.2, 0, 1.1], [8.8, 0, 1.1], [8.8, 0, 2.2], [7.2, 0, 2.2])} /></>}>
        <Box x={6.9} y={0.15} w={2.3} d={0.2} h={1.05} />
        <Box x={6.9} y={0.35} w={2.3} d={3} h={0.45} />
        <Box x={7.1} y={0.5} w={0.85} d={0.55} z={0.45} h={0.16} tone="soft" />
        <Box x={8.15} y={0.5} w={0.85} d={0.55} z={0.45} h={0.16} tone="soft" />
      </Room>
      <Box x={5.94} y={0} w={0.12} d={3.4} h={0.7} tone="part" />
      <Box x={0} y={4.94} w={2.2} d={0.12} h={0.7} tone="part" />
      <Box x={4.2} y={4.94} w={1.6} d={0.12} h={0.7} tone="part" />
      <Box x={7.4} y={4.94} w={2.6} d={0.12} h={0.7} tone="part" />

      <Room {...room("bureau")} walls={<WallY y={5} d={3} />}>
        <Box x={0.25} y={5.6} w={0.95} d={2} h={0.75} />
        <Box x={0.5} y={6.1} w={0.08} d={1} z={0.85} h={0.7} tone="screen" />
        <Box x={1.55} y={6.3} w={0.6} d={0.6} h={0.45} />
      </Room>
      <Box x={3.94} y={5} w={0.12} d={0.9} h={0.7} tone="part" />
      <Box x={3.94} y={7.2} w={0.12} d={0.8} h={0.7} tone="part" />

      <Room {...room("entree")}>
        <polygon className="rug" points={poly([6, 6.2], [8, 6.2], [8, 7.5], [6, 7.5])} />
        <Box x={9.2} y={5.6} w={0.5} d={1.6} h={0.8} />
      </Room>

      <g className="wires" aria-hidden="true">
        {Object.entries(WIRES).map(([id, path]) => (
          <g key={id}>
            <polyline points={poly(...path)} />
            {pulse?.rooms.includes(id) && <polyline key={pulse.n} className="signal" pathLength="100" points={poly(...path)} />}
          </g>
        ))}
        <Box x={HUB[0] - 0.22} y={HUB[1] - 0.22} w={0.44} d={0.44} h={0.3} tone="hub" />
        <circle key={pulse?.n} className={pulse ? "hub-led is-on" : "hub-led"} cx={hx} cy={hy} r="3.5" />
      </g>
      {Object.entries(ROOMS).map(([id, r]) => <Lamp key={id} at={r.lamp} lit={lights[id]} />)}
    </svg>
  );
}
