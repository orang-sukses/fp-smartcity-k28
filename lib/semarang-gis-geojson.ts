import { KECAMATAN_LIST, KecamatanData } from "./stalent-data";

type LngLat = [number, number];

// Batas administratif Kota Semarang (mengikuti garis pantai utara & batas daratan Kab. Kendal / Kab. Semarang / Demak)
const SEMARANG_CITY_BOUNDARY: LngLat[] = [
  [110.292, -6.968], // Barat laut (Mangkang / Tugu, batas Kaliwungu)
  [110.335, -6.965], // Pesisir Tugu
  [110.375, -6.962], // Pesisir Semarang Barat (Ahmad Yani)
  [110.420, -6.946], // Pelabuhan Tanjung Emas / Semarang Utara
  [110.462, -6.947], // Pesisir Kaligawe
  [110.492, -6.954], // Timur laut (Genuk, batas Sayung)
  [110.493, -6.995], // Genuk / Pedurungan timur
  [110.485, -7.032], // Pedurungan tenggara
  [110.470, -7.068], // Tembalang timur
  [110.435, -7.094], // Banyumanik selatan (batas Ungaran)
  [110.388, -7.106], // Gunungpati selatan
  [110.338, -7.094], // Mijen selatan
  [110.294, -7.070], // Mijen barat
  [110.290, -7.018], // Ngaliyan barat
  [110.292, -6.968],
];

/**
 * Sutherland-Hodgman polygon clipping against a Voronoi half-plane:
 * keeps points closer to site A (ax, ay) than site B (bx, by).
 */
function clipPolygonByBisector(
  poly: LngLat[],
  ax: number,
  ay: number,
  bx: number,
  by: number
): LngLat[] {
  if (poly.length === 0) return poly;

  const mx = (ax + bx) / 2;
  const my = (ay + by) / 2;
  const nx = bx - ax;
  const ny = by - ay;

  // Signed distance <= 0 means point is on A's side of the perpendicular bisector
  const isInside = (p: LngLat) => (p[0] - mx) * nx + (p[1] - my) * ny <= 0;

  const intersect = (p1: LngLat, p2: LngLat): LngLat => {
    const d1 = (p1[0] - mx) * nx + (p1[1] - my) * ny;
    const d2 = (p2[0] - mx) * nx + (p2[1] - my) * ny;
    const denom = d1 - d2;
    if (Math.abs(denom) < 1e-12) return p1;
    const t = d1 / denom;
    return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
  };

  const out: LngLat[] = [];
  for (let i = 0; i < poly.length; i++) {
    const curr = poly[i];
    const prev = poly[(i + poly.length - 1) % poly.length];
    const currIn = isInside(curr);
    const prevIn = isInside(prev);

    if (currIn) {
      if (!prevIn) out.push(intersect(prev, curr));
      out.push(curr);
    } else if (prevIn) {
      out.push(intersect(prev, curr));
    }
  }
  return out;
}

function buildVoronoiCell(target: KecamatanData): LngLat[] {
  // Start with outer boundary without duplicated closing vertex
  let poly = SEMARANG_CITY_BOUNDARY.slice(0, -1);

  for (const other of KECAMATAN_LIST) {
    if (other.id === target.id) continue;
    poly = clipPolygonByBisector(
      poly,
      target.lng,
      target.lat,
      other.lng,
      other.lat
    );
    if (poly.length < 3) break;
  }

  if (poly.length > 0) {
    poly.push(poly[0]);
  }
  return poly;
}

const CLUSTER_FILL_COLOR: Record<KecamatanData["cluster"], string> = {
  prioritas: "#DC2626",
  industri: "#0F172A",
  kampus: "#059669",
  penyangga: "#D97706",
};

export function getSemarangDistrictsGeoJson() {
  return {
    type: "FeatureCollection" as const,
    features: KECAMATAN_LIST.map((kec) => ({
      type: "Feature" as const,
      properties: {
        id: kec.id,
        name: kec.name,
        cluster: kec.cluster,
        color: CLUSTER_FILL_COLOR[kec.cluster],
        verifiedJobs: kec.verifiedJobs,
      },
      geometry: {
        type: "Polygon" as const,
        coordinates: [buildVoronoiCell(kec)],
      },
    })),
  };
}

export function getSemarangBoundaryGeoJson() {
  return {
    type: "FeatureCollection" as const,
    features: [
      {
        type: "Feature" as const,
        properties: { name: "Kota Semarang" },
        geometry: {
          type: "LineString" as const,
          coordinates: SEMARANG_CITY_BOUNDARY,
        },
      },
    ],
  };
}

export function getSemarangPointsGeoJson() {
  return {
    type: "FeatureCollection" as const,
    features: KECAMATAN_LIST.map((kec, index) => ({
      type: "Feature" as const,
      properties: {
        id: kec.id,
        name: kec.name,
        cluster: kec.cluster,
        color: CLUSTER_FILL_COLOR[kec.cluster],
        verifiedJobs: kec.verifiedJobs,
        priorityOrder: kec.cluster === "prioritas" ? 1 : index + 2,
      },
      geometry: {
        type: "Point" as const,
        coordinates: [kec.lng, kec.lat] as LngLat,
      },
    })),
  };
}

