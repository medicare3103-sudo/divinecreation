import { useMemo, useState } from 'react';
import { geoNaturalEarth1, geoPath, geoGraticule10 } from 'd3-geo';
import { feature } from 'topojson-client';
import worldAtlas from 'world-atlas/countries-110m.json';
import { TARGET_MARKETS } from '../data/brandData';

const WIDTH = 960;
const HEIGHT = 480;
const SURAT_LON_LAT = [72.83, 21.17];
const INDIA_ISO_ID = '356';

export default function WorldExportMap() {
  const [active, setActive] = useState('Worldwide');

  const mapData = useMemo(() => {
    const countries = feature(worldAtlas, worldAtlas.objects.countries).features.filter(
      (f) => String(f.id) !== '010' // exclude Antarctica for cleaner framing
    );

    const projection = geoNaturalEarth1()
      .scale(190)
      .translate([WIDTH / 2 - 8, HEIGHT / 2 + 26]);

    const pathGen = geoPath(projection);
    const graticulePath = pathGen(geoGraticule10());
    const suratPoint = projection(SURAT_LON_LAT);

    const countryPaths = countries.map((f) => ({
      id: String(f.id),
      isIndia: String(f.id) === INDIA_ISO_ID,
      d: pathGen(f) || '',
    }));

    const markets = TARGET_MARKETS.map((m) => {
      const point = projection(m.lonLat) || [0, 0];
      const arcGeo = {
        type: 'LineString',
        coordinates: [SURAT_LON_LAT, m.lonLat],
      };
      return {
        ...m,
        point,
        arcPath: pathGen(arcGeo) || '',
      };
    });

    return { countryPaths, graticulePath, suratPoint, markets };
  }, []);

  const isHighlighted = (name) => active === 'Worldwide' || active === name;

  return (
    <div
      className="position-relative p-3 p-md-4 border"
      style={{
        background: 'linear-gradient(160deg, #211f1d 0%, #151412 100%)',
        borderColor: 'rgba(184,155,98,0.42)',
      }}
    >
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <span
          style={{
            fontSize: '0.7rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--dc-gold-light)',
          }}
        >
          Origin: Surat, Gujarat, India &rarr; Target Global Markets
        </span>
        <span
          className="small"
          style={{ color: 'rgba(247,244,237,0.62)', fontSize: '0.72rem' }}
        >
          Illustrative target-market atlas (no foreign offices implied)
        </span>
      </div>

      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="w-100"
        role="img"
        aria-label="Geographically accurate world map illustrating target international B2B textile markets originating from Surat, Gujarat, India"
        style={{
          display: 'block',
          aspectRatio: `${WIDTH} / ${HEIGHT}`,
          background: '#171513',
          border: '1px solid rgba(184,155,98,0.2)',
        }}
      >
        <defs>
          <radialGradient id="dc-origin-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d1ba88" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#d1ba88" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle latitude/longitude graticule */}
        <path
          d={mapData.graticulePath || ''}
          fill="none"
          stroke="rgba(184,155,98,0.09)"
          strokeWidth="0.7"
        />

        {/* Real Natural Earth countries */}
        <g>
          {mapData.countryPaths.map((c) => (
            <path
              key={c.id}
              d={c.d}
              fill={c.isIndia ? 'rgba(101,31,50,0.72)' : '#2b2824'}
              stroke={c.isIndia ? '#d1ba88' : 'rgba(234,227,215,0.22)'}
              strokeWidth={c.isIndia ? 1.1 : 0.55}
              strokeLinejoin="round"
            />
          ))}
        </g>

        {/* Geodesic route arcs originating from Surat, India */}
        <g>
          {mapData.markets.map((m) => {
            const on = isHighlighted(m.name);
            return (
              <path
                key={`arc-${m.name}`}
                d={m.arcPath}
                className="dc-map-arc"
                style={{
                  opacity: on ? (active === 'Worldwide' ? 0.82 : 1) : 0.16,
                  strokeWidth: active === m.name ? 2.4 : 1.5,
                  stroke: active === m.name ? '#f0d8a3' : '#c9ae74',
                }}
              />
            );
          })}
        </g>

        {/* Target Market Markers & Non-Overlapping Labels */}
        <g>
          {mapData.markets.map((m) => {
            const [x, y] = m.point;
            const [dx, dy] = m.labelOffset;
            const on = isHighlighted(m.name);
            const selected = active === m.name;

            return (
              <g
                key={m.name}
                onMouseEnter={() => setActive(m.name)}
                onClick={() => setActive(m.name)}
                style={{ cursor: 'pointer', opacity: on ? 1 : 0.42, transition: 'opacity 0.25s ease' }}
              >
                <circle
                  cx={x}
                  cy={y}
                  r={selected ? 12 : 8}
                  fill="#d1ba88"
                  opacity={selected ? 0.28 : 0.16}
                />
                <circle
                  cx={x}
                  cy={y}
                  r={selected ? 5.2 : 4}
                  fill={selected ? '#f7f4ed' : '#d1ba88'}
                  stroke="#171513"
                  strokeWidth="1.2"
                />
                <text
                  x={x + dx}
                  y={y + dy}
                  textAnchor={m.anchor}
                  fill={selected ? '#ffffff' : '#f0ebe0'}
                  fontSize={selected ? 14 : 12.5}
                  fontWeight={selected ? 600 : 500}
                  fontFamily="Poppins, sans-serif"
                  letterSpacing="0.03em"
                  stroke="#141210"
                  strokeWidth="4"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                >
                  {m.name}
                </text>
              </g>
            );
          })}
        </g>

        {/* Origin Marker: Surat, India */}
        {mapData.suratPoint && (
          <g transform={`translate(${mapData.suratPoint[0]}, ${mapData.suratPoint[1]})`}>
            <circle r="24" fill="url(#dc-origin-glow)" />
            <circle
              r="11"
              fill="none"
              stroke="#d1ba88"
              strokeWidth="1.6"
              className="dc-map-pulse"
            />
            <circle r="6" fill="#651f32" stroke="#f7f4ed" strokeWidth="1.8" />
            <text
              y="26"
              textAnchor="middle"
              fill="#e4ca90"
              fontSize="13.5"
              fontWeight="600"
              fontFamily="Poppins, sans-serif"
              letterSpacing="0.04em"
              stroke="#141210"
              strokeWidth="4.5"
              strokeLinejoin="round"
              paintOrder="stroke"
            >
              Surat, India
            </text>
          </g>
        )}
      </svg>

      {/* Region Selector Pills + Legend */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3">
        <div className="d-flex flex-wrap gap-2">
          {['Worldwide', ...TARGET_MARKETS.map((m) => m.name)].map((region) => (
            <button
              key={region}
              type="button"
              onClick={() => setActive(region)}
              className="btn btn-sm rounded-1"
              style={{
                fontSize: '0.72rem',
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                border: '1px solid rgba(184,155,98,0.45)',
                backgroundColor: active === region ? 'var(--dc-gold)' : 'transparent',
                color: active === region ? 'var(--dc-charcoal)' : 'var(--dc-ivory)',
              }}
            >
              {region}
            </button>
          ))}
        </div>

        <div className="d-flex align-items-center gap-3 small" style={{ color: 'rgba(247,244,237,0.72)', fontSize: '0.72rem' }}>
          <span className="d-inline-flex align-items-center gap-1">
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#651f32', border: '1px solid #f7f4ed', display: 'inline-block' }} />
            Origin (Surat)
          </span>
          <span className="d-inline-flex align-items-center gap-1">
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#d1ba88', display: 'inline-block' }} />
            Target Market
          </span>
        </div>
      </div>
    </div>
  );
}
