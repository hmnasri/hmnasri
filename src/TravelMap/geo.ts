import {geoMercator, geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
import worldAtlas from 'world-atlas/countries-110m.json';

// world-atlas ships plain TopoJSON with no published type declarations;
// this is a minimal shape covering the fields we actually read.
type MinimalTopology = {
	type: 'Topology';
	objects: {countries: {type: 'GeometryCollection'}};
	arcs: number[][][];
};

export type LonLat = [number, number];

export type City = {
	name: string;
	country: string;
	position: LonLat;
};

export const CITIES = {
	losAngeles: {
		name: 'Los Angeles',
		country: 'USA',
		position: [-118.2437, 34.0522] as LonLat,
	},
	paris: {
		name: 'Paris',
		country: 'France',
		position: [2.3522, 48.8566] as LonLat,
	},
	gafsa: {
		name: 'Gafsa',
		country: 'Tunisia',
		position: [8.7842, 34.425] as LonLat,
	},
} satisfies Record<string, City>;

// Base map canvas the projection is fitted to. All camera math happens in
// this coordinate space; the camera itself is applied as an SVG transform
// on top, so panning/zooming never needs to re-run the projection.
export const MAP_WIDTH = 1920;
export const MAP_HEIGHT = 1080;

export const projection = geoMercator()
	.scale(MAP_WIDTH / (2 * Math.PI))
	.translate([MAP_WIDTH / 2, MAP_HEIGHT / 2 + 40])
	.center([10, 25]);

export const geoPathGenerator = geoPath(projection);

const worldTopology = worldAtlas as unknown as MinimalTopology;

export const countries = (
	feature(
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		worldTopology as any,
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		worldTopology.objects.countries as any,
	) as unknown as {
		features: GeoJSON.Feature[];
	}
).features;

export const project = (lonLat: LonLat): [number, number] => {
	const projected = projection(lonLat);
	if (!projected) {
		throw new Error(`Could not project coordinate ${lonLat.join(', ')}`);
	}
	return projected;
};

// Quadratic bezier control point for a gentle "flight path" arc between two
// projected points, bowed away from the straight line by a fraction of the
// distance between them.
export const arcControlPoint = (
	from: [number, number],
	to: [number, number],
	bow = 0.18,
): [number, number] => {
	const mx = (from[0] + to[0]) / 2;
	const my = (from[1] + to[1]) / 2;
	const dx = to[0] - from[0];
	const dy = to[1] - from[1];
	// Perpendicular vector, pointing "up" (negative y) on the map.
	const nx = -dy;
	const ny = dx;
	const len = Math.hypot(nx, ny) || 1;
	return [mx + (nx / len) * len * bow, my + (ny / len) * len * bow];
};

export const quadraticPointAt = (
	p0: [number, number],
	p1: [number, number],
	p2: [number, number],
	t: number,
): [number, number] => {
	const oneMinusT = 1 - t;
	const x =
		oneMinusT * oneMinusT * p0[0] +
		2 * oneMinusT * t * p1[0] +
		t * t * p2[0];
	const y =
		oneMinusT * oneMinusT * p0[1] +
		2 * oneMinusT * t * p1[1] +
		t * t * p2[1];
	return [x, y];
};

export const quadraticPath = (
	p0: [number, number],
	p1: [number, number],
	p2: [number, number],
) => `M ${p0[0]},${p0[1]} Q ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`;

// Approximate arc length by sampling, used to give the animated dash a
// constant perceived speed regardless of the arc's actual length.
export const quadraticLength = (
	p0: [number, number],
	p1: [number, number],
	p2: [number, number],
	samples = 60,
): number => {
	let length = 0;
	let prev = p0;
	for (let i = 1; i <= samples; i++) {
		const t = i / samples;
		const point = quadraticPointAt(p0, p1, p2, t);
		length += Math.hypot(point[0] - prev[0], point[1] - prev[1]);
		prev = point;
	}
	return length;
};
