import { useId, useMemo, type CSSProperties, type ReactElement } from 'react';

import styles from './artwork.module.css';

type Point = [number, number];
type OxygenStyle = CSSProperties & { '--from-x': string; '--from-y': string };

const GRAYS = [
    '#111110',
    '#191918',
    '#222221',
    '#2a2a28',
    '#31312e',
    '#3b3a37',
    '#494844',
    '#62605b',
    '#6f6d66',
    '#7c7b74',
    '#b5b3ad',
    '#eeeeec',
] as const;
const WIDTH = 400;
const HEIGHT = 216;
const OXYGEN = { top: GRAYS[11], front: GRAYS[10], side: GRAYS[8] };
const LATTICE = { left: 71, top: 72, step: 48, rowStep: 44, columns: 6, rows: 3 };
const LATTICE_DEPTH: Point = [18, -14];
const CUBE_DEPTH: Point = [0.45, -0.35];
const SPREAD_MS = 110;

const ATOMS = [true, false].flatMap((isBack) =>
    Array.from({ length: LATTICE.columns * LATTICE.rows }, (_, index) => {
        const column = index % LATTICE.columns;
        const row = Math.floor(index / LATTICE.columns);
        const [dx, dy] = isBack ? LATTICE_DEPTH : [0, 0];
        const wave = column + row + (isBack ? 1 : 0);

        return {
            isBack,
            column,
            row,
            x: LATTICE.left + column * LATTICE.step + dx,
            y: LATTICE.top + row * LATTICE.rowStep + dy,
            delay: { transitionDelay: `${wave * SPREAD_MS + 250}ms` },
        };
    }),
);

const BONDS = ATOMS.flatMap((atom) =>
    ATOMS.filter(
        (other) =>
            (other.isBack === atom.isBack &&
                ((other.column === atom.column + 1 && other.row === atom.row) ||
                    (other.row === atom.row + 1 && other.column === atom.column))) ||
            (!atom.isBack && other.isBack && other.column === atom.column && other.row === atom.row),
    ).map((other) => ({ from: atom, to: other })),
);

const OXYGEN_ATOMS = Array.from({ length: (LATTICE.columns - 1) * (LATTICE.rows - 1) }, (_, index) => {
    const column = index % (LATTICE.columns - 1);
    const row = Math.floor(index / (LATTICE.columns - 1));
    const x = LATTICE.left + (column + 0.5) * LATTICE.step;
    const y = LATTICE.top + (row + 0.5) * LATTICE.rowStep;
    const style: OxygenStyle = {
        '--from-x': `${x < WIDTH / 2 ? -140 : 140}px`,
        '--from-y': `${row === 0 ? -60 : 60}px`,
        transitionDelay: `${(column + row) * SPREAD_MS}ms`,
    };

    return { x, y, style };
});

const pts = (...corners: Point[]): string => corners.map(([cx, cy]) => `${cx},${cy}`).join(' ');

function cubeFaces(x: number, y: number, side: number): Record<'ridge' | 'front' | 'top' | 'side', string> {
    const half = side / 2;
    const [dx, dy] = [CUBE_DEPTH[0] * side, CUBE_DEPTH[1] * side];
    const [left, right, yTop, bottom] = [x - half, x + half, y - half, y + half];

    return {
        ridge: pts([left, yTop], [right, yTop], [right + dx, yTop + dy]),
        front: pts([left, yTop], [right, yTop], [right, bottom], [left, bottom]),
        top: pts([left, yTop], [left + dx, yTop + dy], [right + dx, yTop + dy], [right, yTop]),
        side: pts([right, yTop], [right + dx, yTop + dy], [right + dx, bottom + dy], [right, bottom]),
    };
}

function Cube({
    x,
    y,
    side,
    fills,
    highlight,
}: {
    x: number;
    y: number;
    side: number;
    fills: { top: string; front: string; side: string };
    highlight?: string;
}): ReactElement {
    const faces = cubeFaces(x, y, side);

    return (
        <>
            <polygon
                points={faces.side}
                fill={fills.side}
            />
            <polygon
                points={faces.top}
                fill={fills.top}
            />
            <polygon
                points={faces.front}
                fill={fills.front}
            />
            {highlight !== undefined && highlight !== '' && (
                <polyline
                    points={faces.ridge}
                    fill="none"
                    stroke={highlight}
                    strokeOpacity={0.5}
                    strokeWidth={0.75}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                />
            )}
        </>
    );
}

const GRADIENTS = [
    { name: 'iron', from: GRAYS[8], to: GRAYS[4] },
    { name: 'oxide', from: GRAYS[4], to: GRAYS[1] },
];

export function RustArtwork(): ReactElement {
    const id = useId();
    const ironFills = useMemo(() => ({ top: GRAYS[9], front: `url(#${id}-iron)`, side: GRAYS[2] }), [id]);
    const oxideFills = useMemo(() => ({ top: GRAYS[5], front: `url(#${id}-oxide)`, side: GRAYS[0] }), [id]);

    return (
        <div className={styles['root']}>
            <div className={styles['glow']} />
            <svg
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
                className={styles['noise']}
                width="100%"
                height="100%"
                preserveAspectRatio="none"
            >
                <defs>
                    <filter id={`${id}-noise`}>
                        <feTurbulence
                            type="turbulence"
                            baseFrequency={1}
                            numOctaves="1"
                            stitchTiles="stitch"
                        />
                        <feColorMatrix
                            type="matrix"
                            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.8 0"
                        />
                    </filter>
                </defs>
                <rect
                    width="100%"
                    height="100%"
                    filter={`url(#${id}-noise)`}
                />
            </svg>
            <svg
                aria-hidden
                viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
                preserveAspectRatio="xMidYMid meet"
                className={styles['svg']}
            >
                <defs>
                    <filter
                        id={`${id}-face-grain`}
                        x="0"
                        y="0"
                        width="100%"
                        height="100%"
                        colorInterpolationFilters="sRGB"
                    >
                        <feTurbulence
                            type="fractalNoise"
                            baseFrequency="0.9"
                            numOctaves="2"
                            stitchTiles="stitch"
                            result="turbulence"
                        />
                        <feColorMatrix
                            in="turbulence"
                            type="matrix"
                            values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0 1"
                            result="noise"
                        />
                        <feComposite
                            in="SourceGraphic"
                            in2="noise"
                            operator="arithmetic"
                            k1="0"
                            k2="1"
                            k3={0.6}
                            k4={-0.3}
                            result="speckled"
                        />
                        <feComposite
                            in="speckled"
                            in2="SourceGraphic"
                            operator="in"
                        />
                    </filter>
                    {GRADIENTS.map(({ name, from, to }) => (
                        <linearGradient
                            key={name}
                            id={`${id}-${name}`}
                            x1="0"
                            y1="0"
                            x2="1"
                            y2="1"
                        >
                            <stop
                                offset="0"
                                stopColor={from}
                            />
                            <stop
                                offset="1"
                                stopColor={to}
                            />
                        </linearGradient>
                    ))}
                </defs>
                <g>
                    {BONDS.map(({ from, to }) => (
                        <line
                            key={`${from.x},${from.y}-${to.x},${to.y}`}
                            x1={from.x}
                            y1={from.y}
                            x2={to.x}
                            y2={to.y}
                            stroke={from.isBack ? GRAYS[4] : GRAYS[6]}
                            strokeWidth={1.25}
                        />
                    ))}
                    {ATOMS.map(({ isBack, x, y, delay }) => {
                        const side = isBack ? 14 : 18;

                        return (
                            <g
                                key={`${isBack ? 'b' : 'f'}-${x}-${y}`}
                                opacity={isBack ? 0.55 : 1}
                            >
                                <g filter={`url(#${id}-face-grain)`}>
                                    <Cube
                                        x={x}
                                        y={y}
                                        side={side}
                                        fills={ironFills}
                                        highlight={GRAYS[11]}
                                    />
                                </g>
                                <g
                                    style={delay}
                                    className={styles['oxide']}
                                >
                                    <Cube
                                        x={x}
                                        y={y}
                                        side={side}
                                        fills={oxideFills}
                                    />
                                </g>
                            </g>
                        );
                    })}
                    {OXYGEN_ATOMS.map(({ x, y, style }) => (
                        <g
                            key={`${x}-${y}`}
                            style={style}
                            className={styles['oxygen']}
                        >
                            <Cube
                                x={x}
                                y={y}
                                side={7}
                                fills={OXYGEN}
                            />
                        </g>
                    ))}
                </g>
            </svg>
        </div>
    );
}
