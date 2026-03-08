import { ComposableMap, Geographies, Geography, Marker, Line as MapLine } from "react-simple-maps";
import { geoInterpolate } from "d3-geo";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

interface WorldMapProps {
  origin: [number, number];
  destination: [number, number];
  progress: number;
}

export function WorldMap({ origin, destination, progress }: WorldMapProps) {
  const interpolate = geoInterpolate(origin, destination);
  const currentLocation = interpolate(progress) as [number, number];

  return (
    <ComposableMap projection="geoMercator" projectionConfig={{ scale: 140, center: [-20, 45] }} width={800} height={400} style={{ width: "100%", height: "100%" }}>
      <Geographies geography={geoUrl}>
        {({ geographies }) =>
          geographies.map((geo) => (
            <Geography
              key={geo.rsmKey}
              geography={geo}
              fill="#cbd5e1"
              stroke="#f8fafc"
              strokeWidth={0.5}
              style={{
                default: { outline: "none" },
                hover: { outline: "none", fill: "#94a3b8" },
                pressed: { outline: "none" },
              }}
            />
          ))
        }
      </Geographies>
      <MapLine
        from={origin}
        to={destination}
        stroke="#818cf8"
        strokeWidth={2}
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
      <Marker coordinates={origin}>
        <circle r={4} fill="#4f46e5" />
      </Marker>
      <Marker coordinates={destination}>
        <circle r={4} fill="#94a3b8" />
      </Marker>
      <Marker coordinates={currentLocation}>
        <circle r={6} fill="#4f46e5" className="animate-pulse" />
        <circle r={12} fill="#4f46e5" opacity={0.3} className="animate-ping" />
      </Marker>
    </ComposableMap>
  );
}
